import { assertPurchasingLedger } from '../support/purchasingFixture.js';
import { describe, expect, it } from 'vitest';
import type { Db, Document, CollectionOptions } from 'mongodb';
import { withSampleFixture } from '../support/sampleFixture.js';
import {
  businessSnapshot,
  newPurchase,
  receiptIntent,
  rereview,
  terminalIntent,
} from '../support/purchasingFixture.js';
import { postPurchaseAction } from '../../src/modules/purchasing/purchasePostingService.js';
import { purchaseOrders } from '../../src/modules/purchasing/purchaseRepository.js';
import { balanceRecords } from '../../src/modules/inventory/postingModels.js';

// Call the actual driver method first: these are application-boundary faults after real
// transaction writes, not mocked stock/database responses or native failover evidence.
class WriteBoundaryObserver {
  readonly restore: () => void;
  constructor(db: Db, after: (label: string) => void) {
    const original = db.collection;
    const create = db.collection.bind(db);
    this.restore = () => {
      db.collection = original;
    };
    // Constructor-injected capability on this owned Db only. No prototype/global
    // hooks, fake driver responses, public test route or production failpoint.
    db.collection = <T extends Document = Document>(name: string, options?: CollectionOptions) => {
      const collection = create<T>(name, options);
      const insert = collection.insertOne.bind(collection);
      const update = collection.updateOne.bind(collection);
      const find = collection.findOneAndUpdate.bind(collection);
      collection.insertOne = async (...args) => {
        const result = await insert(...args);
        if (args[1]?.session?.inTransaction()) after(`${name}.insertOne`);
        return result;
      };
      collection.updateOne = async (...args) => {
        const result = await update(...args);
        if (args[2]?.session?.inTransaction()) after(`${name}.updateOne`);
        return result;
      };
      // Preserve the driver's overloads; every call delegates its original arguments
      // and result, including includeResultMetadata, before invoking the capability.
      collection.findOneAndUpdate = (async (...args: Parameters<typeof find>) => {
        const result = await find(...args);
        if (args[2]?.session?.inTransaction()) after(`${name}.findOneAndUpdate`);
        return result;
      }) as typeof collection.findOneAndUpdate;
      return collection;
    };
  }
}
function observeWrites(db: Db, after: (label: string) => void) {
  return new WriteBoundaryObserver(db, after).restore;
}
class InjectedReceiptFault extends Error {}

describe('P14 receiving exact bounds and real transactional rollback', () => {
  it('receives60, rejects41 without any business change, then receives40 with exact immutable contributions', async () => {
    await withSampleFixture(async (f) => {
      let p = await newPurchase(f);
      const partial = receiptIntent(f, p, '60');
      await postPurchaseAction(f.authority, partial);
      p = await rereview(f, p);
      expect(p.order.status).toBe('partiallyReceived');
      expect(p.order.lines[0]!.received.toString()).toBe('60');
      const before = await businessSnapshot(f);
      await expect(
        postPurchaseAction(f.authority, receiptIntent(f, p, '41')),
      ).rejects.toMatchObject({
        status: 409,
        code: 'RECEIPT_REMAINING_CHANGED',
        outcome: 'rolledBack',
      });
      expect(await businessSnapshot(f)).toEqual(before);
      await postPurchaseAction(f.authority, receiptIntent(f, p, '40'));
      p = await rereview(f, p);
      expect(p.order.status).toBe('received');
      expect(p.order.lines[0]!.received.toString()).toBe('100');
      const balance = (await balanceRecords(f.db).findOne({ binId: p.bins[0]!._id }))!;
      expect([balance.onHand.toString(), balance.reserved.toString()]).toEqual(['100', '0']);
      expect(balance.firstUse?.operationId).toEqual(partial.operationId);
      await assertPurchasingLedger(f);
      const beforeReplay = await businessSnapshot(f);
      expect((await postPurchaseAction(f.authority, partial)).replayed).toBe(true);
      expect(await businessSnapshot(f)).toEqual(beforeReplay);
      const movements = await f.db
        .collection('stock_movements', { promoteLongs: false })
        .find({})
        .sort({ quantityDelta: -1 })
        .toArray();
      expect(movements.map((m) => m.quantityDelta.toString())).toEqual(['60', '40']);
      expect(await f.db.collection('receipts').countDocuments({})).toBe(2);
      expect(await f.db.collection('posting_operations').countDocuments({})).toBe(3);
    }, 'masters');
  }, 120_000);

  it('aborts after every actual write, including later lines and the accepted insert, with all business BSON unchanged', async () => {
    await withSampleFixture(async (f) => {
      const probe = await newPurchase(f, 2, true);
      const trace: string[] = [];
      let restore = observeWrites(f.db, (label) => trace.push(label));
      try {
        await postPurchaseAction(f.authority, receiptIntent(f, probe, '60'));
      } finally {
        restore();
      }
      expect(trace[0]).toBe('workspaces.findOneAndUpdate');
      expect(trace.at(-1)).toBe('posting_operations.insertOne');
      expect(trace.filter((label) => label === 'stock_movements.insertOne')).toHaveLength(4);
      expect(trace.filter((label) => label === 'stock_balances.insertOne')).toHaveLength(4);
      expect(trace.filter((label) => label === 'stock_balances.updateOne')).toHaveLength(4);
      expect(trace).toContain('purchase_orders.updateOne');
      expect(trace).toContain('receipts.insertOne');
      // A different fresh PO/bin pair has no balances/history before the fault corpus.
      const p = await newPurchase(f, 2, true),
        frozen = receiptIntent(f, p, '60');
      const baseline = await businessSnapshot(f);
      for (let faultAt = 0; faultAt < trace.length; faultAt++) {
        const seen: string[] = [];
        restore = observeWrites(f.db, (label) => {
          seen.push(label);
          if (seen.length === faultAt + 1)
            throw new InjectedReceiptFault(`Owned receipt write boundary ${faultAt}`);
        });
        try {
          await expect(postPurchaseAction(f.authority, frozen)).rejects.toMatchObject({
            status: 503,
            code: 'SERVICE_UNAVAILABLE',
            outcome: 'rolledBack',
          });
        } finally {
          restore();
        }
        expect(seen, `fault boundary ${faultAt}`).toEqual(trace.slice(0, faultAt + 1));
        expect(
          await businessSnapshot(f),
          `rollback boundary ${faultAt}: ${trace[faultAt]}`,
        ).toEqual(baseline);
      }
      const accepted = await postPurchaseAction(f.authority, frozen);
      expect(accepted.operation.operationId).toBe(frozen.operationId.toHexString());
      expect(accepted.operation.result.movementIds).toHaveLength(4);
      const current = (await purchaseOrders(f.db).findOne({ _id: p.order._id }))!;
      expect(current.lines.map((line) => line.received.toString())).toEqual(['60', '60']);
      const balances = await balanceRecords(f.db)
        .find({ binId: { $in: p.bins.map((bin) => bin._id) } })
        .toArray();
      expect(balances).toHaveLength(4);
      expect(balances.map((b) => [b.onHand.toString(), b.reserved.toString()])).toEqual(
        Array.from({ length: 4 }, () => ['30', '0']),
      );
      await assertPurchasingLedger(f);
      const after = await businessSnapshot(f);
      expect((await postPurchaseAction(f.authority, frozen)).replayed).toBe(true);
      expect(await businessSnapshot(f)).toEqual(after);
      console.info(
        `Qualified receipt rollback boundaries: ${trace.length}; trace: ${trace.join(', ')}`,
      );
    }, 'masters');
  }, 240_000);

  it('rolls back every existing-balance receipt and closure write without resetting first use or progress', async () => {
    await withSampleFixture(async (f) => {
      for (const action of ['purchase.receive', 'purchase.close'] as const) {
        let probe = await newPurchase(f, 2, true);
        await postPurchaseAction(f.authority, receiptIntent(f, probe, '60'));
        probe = await rereview(f, probe);
        const probeIntent =
          action === 'purchase.receive'
            ? receiptIntent(f, probe, '40')
            : terminalIntent(f, probe.order, action);
        const trace: string[] = [];
        let restore = observeWrites(f.db, (label) => trace.push(label));
        try {
          await postPurchaseAction(f.authority, probeIntent);
        } finally {
          restore();
        }
        expect(trace[0]).toBe('workspaces.findOneAndUpdate');
        expect(trace.at(-1)).toBe('posting_operations.insertOne');
        expect(trace.filter((label) => label === 'stock_balances.insertOne')).toHaveLength(0);
        expect(trace.filter((label) => label === 'stock_balances.updateOne')).toHaveLength(
          action === 'purchase.receive' ? 4 : 0,
        );
        let target = await newPurchase(f, 2, true);
        const original = receiptIntent(f, target, '60');
        await postPurchaseAction(f.authority, original);
        target = await rereview(f, target);
        const input =
          action === 'purchase.receive'
            ? receiptIntent(f, target, '40')
            : terminalIntent(f, target.order, action);
        const baseline = await businessSnapshot(f);
        for (let faultAt = 0; faultAt < trace.length; faultAt++) {
          const seen: string[] = [];
          restore = observeWrites(f.db, (label) => {
            seen.push(label);
            if (seen.length === faultAt + 1)
              throw new InjectedReceiptFault(`Owned ${action} write boundary ${faultAt}`);
          });
          try {
            await expect(postPurchaseAction(f.authority, input)).rejects.toMatchObject({
              status: 503,
              code: 'SERVICE_UNAVAILABLE',
              outcome: 'rolledBack',
            });
          } finally {
            restore();
          }
          expect(seen, `${action} boundary ${faultAt}`).toEqual(trace.slice(0, faultAt + 1));
          expect(await businessSnapshot(f), `${action} rollback boundary ${faultAt}`).toEqual(
            baseline,
          );
        }
        await postPurchaseAction(f.authority, input);
        const final = (await rereview(f, target)).order;
        expect(final.status).toBe(action === 'purchase.receive' ? 'received' : 'closed');
        expect(
          final.lines.map((line) => [line.received.toString(), line.closedRemainder.toString()]),
        ).toEqual(
          action === 'purchase.receive'
            ? [
                ['100', '0'],
                ['100', '0'],
              ]
            : [
                ['60', '40'],
                ['60', '40'],
              ],
        );
        const balances = await balanceRecords(f.db)
          .find({ binId: { $in: target.bins.map((bin) => bin._id) } })
          .toArray();
        expect(balances).toHaveLength(4);
        for (const balance of balances) {
          expect(balance.firstUse?.operationId).toEqual(original.operationId);
          expect(balance.onHand.toString()).toBe(action === 'purchase.receive' ? '50' : '30');
          expect(balance.reserved.toString()).toBe('0');
        }
        await assertPurchasingLedger(f);
        const beforeReplay = await businessSnapshot(f);
        expect((await postPurchaseAction(f.authority, input)).replayed).toBe(true);
        expect(await businessSnapshot(f)).toEqual(beforeReplay);
        console.info(
          `Qualified ${action} established-state rollback boundaries: ${trace.length}; trace: ${trace.join(', ')}`,
        );
      }
    }, 'masters');
  }, 240_000);

  it('rolls back every unreceived cancellation write before acceptance', async () => {
    await withSampleFixture(async (f) => {
      const probe = await newPurchase(f);
      const trace: string[] = [];
      let restore = observeWrites(f.db, (label) => trace.push(label));
      try {
        await postPurchaseAction(f.authority, terminalIntent(f, probe.order, 'purchase.cancel'));
      } finally {
        restore();
      }
      expect(trace[0]).toBe('workspaces.findOneAndUpdate');
      expect(trace.at(-1)).toBe('posting_operations.insertOne');
      expect(trace).toContain('purchase_orders.updateOne');
      const target = await newPurchase(f),
        input = terminalIntent(f, target.order, 'purchase.cancel');
      const baseline = await businessSnapshot(f);
      for (let faultAt = 0; faultAt < trace.length; faultAt++) {
        const seen: string[] = [];
        restore = observeWrites(f.db, (label) => {
          seen.push(label);
          if (seen.length === faultAt + 1)
            throw new InjectedReceiptFault(`Owned cancellation write boundary ${faultAt}`);
        });
        try {
          await expect(postPurchaseAction(f.authority, input)).rejects.toMatchObject({
            status: 503,
            code: 'SERVICE_UNAVAILABLE',
            outcome: 'rolledBack',
          });
        } finally {
          restore();
        }
        expect(seen).toEqual(trace.slice(0, faultAt + 1));
        expect(await businessSnapshot(f), `cancel rollback boundary ${faultAt}`).toEqual(baseline);
      }
      await postPurchaseAction(f.authority, input);
      expect((await rereview(f, target)).order.status).toBe('cancelled');
      expect(await balanceRecords(f.db).countDocuments({})).toBe(0);
      await assertPurchasingLedger(f);
      const beforeReplay = await businessSnapshot(f);
      expect((await postPurchaseAction(f.authority, input)).replayed).toBe(true);
      expect(await businessSnapshot(f)).toEqual(beforeReplay);
      console.info(
        `Qualified purchase.cancel rollback boundaries: ${trace.length}; trace: ${trace.join(', ')}`,
      );
    }, 'masters');
  }, 120_000);

  it('receives only included lines and keeps omitted lines and their stock untouched', async () => {
    await withSampleFixture(async (f) => {
      const p = await newPurchase(f, 2);
      await postPurchaseAction(f.authority, receiptIntent(f, p, '60', [p.order.lines[0]!]));
      const current = await rereview(f, p);
      expect(current.order.lines.map((line) => line.received.toString())).toEqual(['60', '0']);
      expect(current.order.status).toBe('partiallyReceived');
      expect(
        await balanceRecords(f.db).countDocuments({
          productId: p.order.lines[1]!.product.productId,
        }),
      ).toBe(0);
      expect(await f.db.collection('stock_movements').countDocuments({})).toBe(1);
    }, 'masters');
  }, 120_000);
});

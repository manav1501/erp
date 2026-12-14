import { observePosting } from '../../src/modules/inventory/postingAuthority.js';
import {
  movementRecords,
  balanceRecords,
  acceptedRecords,
} from '../../src/modules/inventory/postingModels.js';
import { randomUUID } from 'node:crypto';
import { BSON, type ClientSession } from 'mongodb';
import { BinCreateSchema, POCreateSchema } from '@stockroom/contracts';
import { expect } from 'vitest';
import type { withSampleFixture } from './sampleFixture.js';
import { DATABASE_DEFINITIONS } from '../../src/infrastructure/database/manifest.js';
import { productCollection } from '../../src/modules/products/productRepository.js';
import type { ContactRecord } from '../../src/modules/contacts/contactRepository.js';
import { warehouseCollection } from '../../src/modules/warehouses/warehouseRepository.js';
import { createBin } from '../../src/modules/warehouses/warehouseService.js';
import { trustedDomainMutation } from '../../src/modules/workspaces/domainExecution.js';
import { savePurchaseDraft } from '../../src/modules/purchasing/purchaseDraftService.js';
import {
  purchaseOrders,
  type PurchaseOrderRecord,
  receipts,
} from '../../src/modules/purchasing/purchaseRepository.js';
import { postPurchaseAction } from '../../src/modules/purchasing/purchasePostingService.js';
import { freezePosting } from '../../src/modules/inventory/postingIntent.js';
import { ApiProblem } from '../../src/http/apiResponse.js';

export type PurchasingFixture = Parameters<Parameters<typeof withSampleFixture>[0]>[0];
export async function businessSnapshot({ db }: PurchasingFixture) {
  const result: Record<string, string> = {};
  for (const d of DATABASE_DEFINITIONS.filter((d) => d.name !== 'sessions'))
    result[d.name] = BSON.EJSON.stringify(
      await db.collection(d.name, { promoteLongs: false }).find({}).sort({ _id: 1 }).toArray(),
      { relaxed: false },
    );
  return result;
}
export async function newPurchase(f: PurchasingFixture, lineCount = 1, split = false) {
  const { db, authority: a, manifest: m } = f;
  const deps = { client: a.client, db, now: a.now },
    request = trustedDomainMutation(a);
  const supplier = (await db
    .collection<ContactRecord>('suppliers', { promoteLongs: false })
    .findOne({ _id: m.records.get('suppliers:supplier.s01')!.id }))!;
  const warehouse = (await warehouseCollection(db).findOne({
    _id: m.records.get('warehouses:warehouse.srt')!.id,
  }))!;
  const products = [];
  for (let i = 1; i <= lineCount; i++)
    products.push(
      (await productCollection(db).findOne({
        _id: m.records.get(`products:product.p${String(i).padStart(2, '0')}`)!.id,
      }))!,
    );
  const bins = [];
  for (let i = 0; i < (split ? 2 : 1); i++)
    bins.push(
      await createBin(
        deps,
        request,
        warehouse._id,
        BinCreateSchema.parse({
          code: `Q-${randomUUID().slice(0, 12)}`,
          name: null,
          description: null,
        }),
      ),
    );
  const draft = (
    await savePurchaseDraft(
      deps,
      request,
      POCreateSchema.parse({
        supplier: {
          mode: 'select',
          partyId: supplier._id.toHexString(),
          expectedRevision: supplier.revision.toString(),
          addressId: null,
        },
        warehouse: {
          mode: 'select',
          warehouseId: warehouse._id.toHexString(),
          expectedRevision: warehouse.revision.toString(),
        },
        expectedDate: '2026-12-20',
        currency: { code: 'INR', minorUnit: 2 },
        lines: products.map((p) => ({
          lineId: null,
          clientKey: randomUUID(),
          product: {
            mode: 'select',
            productId: p._id.toHexString(),
            expectedRevision: p.revision.toString(),
          },
          ordered: '100',
          unitCostMinor: '125',
        })),
      }),
    )
  ).record;
  await postPurchaseAction(
    a,
    freezePosting({
      action: 'purchase.issue',
      workspaceId: a.workspaceId.toHexString(),
      sourceId: draft._id.toHexString(),
      operationKey: randomUUID(),
      input: { expectedRevision: draft.revision.toString() },
    }),
  );
  const order = (await purchaseOrders(db).findOne({ _id: draft._id }))!;
  return { order, bins };
}
export function receiptIntent(
  f: PurchasingFixture,
  p: Awaited<ReturnType<typeof newPurchase>>,
  quantity: string,
  selectedLines = p.order.lines,
) {
  return freezePosting({
    action: 'purchase.receive',
    workspaceId: f.authority.workspaceId.toHexString(),
    sourceId: p.order._id.toHexString(),
    operationKey: randomUUID(),
    input: {
      expectedRevision: p.order.revision.toString(),
      lines: selectedLines.map((line) => ({
        purchaseOrderLineId: line.lineId.toHexString(),
        received: quantity,
        placements: p.bins.map((bin, i) => ({
          bin: {
            mode: 'select',
            binId: bin._id.toHexString(),
            expectedRevision: bin.revision.toString(),
          },
          quantity:
            p.bins.length === 1
              ? quantity
              : String(i === 0 ? BigInt(quantity) / 2n : BigInt(quantity) - BigInt(quantity) / 2n),
        })),
      })),
    },
  });
}
export async function rereview(f: PurchasingFixture, p: Awaited<ReturnType<typeof newPurchase>>) {
  return { ...p, order: (await purchaseOrders(f.db).findOne({ _id: p.order._id }))! };
}
export function terminalIntent(
  f: PurchasingFixture,
  order: PurchaseOrderRecord,
  action: 'purchase.cancel' | 'purchase.close',
) {
  const base = {
    workspaceId: f.authority.workspaceId.toHexString(),
    sourceId: order._id.toHexString(),
    operationKey: randomUUID(),
  };
  return action === 'purchase.close'
    ? freezePosting({
        ...base,
        action,
        input: {
          expectedRevision: order.revision.toString(),
          reason: 'Reviewed supplier remainder unavailable',
        },
      })
    : freezePosting({ ...base, action, input: { expectedRevision: order.revision.toString() } });
}
export function definiteContention(error: unknown) {
  expect(error).toBeInstanceOf(ApiProblem);
  if (!(error instanceof ApiProblem)) throw new Error('Expected typed definite abort');
  expect(error.outcome).toBe('rolledBack');
  expect(['409:REVISION_CONFLICT', '503:SERVICE_UNAVAILABLE']).toContain(
    `${error.status}:${error.code}`,
  );
}
export function sessionKey(session: ClientSession) {
  return BSON.EJSON.stringify(session.id);
}

/** Independent raw ledger conservation, read sequentially in one authoritative snapshot. */
export async function assertPurchasingLedger(f: PurchasingFixture) {
  await observePosting(f.authority, async (context) => {
    const options = () => ({ session: context.session, timeoutMS: context.remaining() });
    const filter = { workspaceId: context.workspaceId };
    const orders = await purchaseOrders(context.db).find(filter, options()).toArray();
    const history = await receipts(context.db).find(filter, options()).toArray();
    const movements = await movementRecords(context.db).find(filter, options()).toArray();
    const balances = await balanceRecords(context.db).find(filter, options()).toArray();
    const operations = await acceptedRecords(context.db).find(filter, options()).toArray();
    const totals = new Map<string, bigint>();
    const tuples = new Map<string, bigint>();
    let contributions = 0;
    for (const receipt of history) {
      const order = orders.find((row) => row._id.equals(receipt.purchaseOrderId));
      const accepted = operations.find((row) => row._id.equals(receipt.operationId));
      expect(accepted?.action).toBe('purchase.receive');
      expect(accepted?.source.id).toEqual(order?._id);
      expect(accepted?.result.receiptId).toEqual(receipt._id);
      const effectIds = [];
      for (const line of receipt.lines) {
        const original = order?.lines.find((row) => row.lineId.equals(line.purchaseOrderLineId));
        expect(line.product).toEqual(original?.product);
        expect(line.unitCostMinor).toEqual(original?.unitCostMinor);
        let placed = 0n;
        for (const placement of line.placements) {
          contributions++;
          placed += placement.quantity.toBigInt();
          const matches = movements.filter((row) =>
            row.contributionId.equals(placement.placementId),
          );
          expect(matches).toHaveLength(1);
          const move = matches[0]!;
          expect(move.operationId).toEqual(receipt.operationId);
          expect(move.source).toEqual({
            type: 'receipt',
            id: receipt._id,
            reference: receipt.reference,
          });
          expect(move.sourceLineId).toEqual(line.lineId);
          expect(move.quantityDelta).toEqual(placement.quantity);
          expect(move.balanceId).toEqual(placement.balanceId);
          expect(move.bin).toEqual(placement.bin);
          expect(move.product).toEqual(line.product);
          expect(move.warehouse).toEqual(receipt.warehouse);
          expect(move.postedAt).toEqual(receipt.postedAt);
          expect(move.type).toBe('purchaseReceipt');
          effectIds.push(move._id.toHexString());
          const balance = balances.find((row) => row._id.equals(placement.balanceId));
          expect(balance?.binId).toEqual(placement.bin.binId);
          expect(balance?.productId).toEqual(line.product.productId);
          const key =
            line.product.productId.toHexString() + ':' + placement.bin.binId.toHexString();
          tuples.set(key, (tuples.get(key) ?? 0n) + placement.quantity.toBigInt());
        }
        expect(placed).toBe(line.received.toBigInt());
        const key =
          receipt.purchaseOrderId.toHexString() + ':' + line.purchaseOrderLineId.toHexString();
        totals.set(key, (totals.get(key) ?? 0n) + placed);
      }
      expect(accepted?.result.movementIds.map((id) => id.toHexString()).sort()).toEqual(
        effectIds.sort(),
      );
    }
    expect(movements).toHaveLength(contributions);
    expect(operations.filter((row) => row.action === 'purchase.receive')).toHaveLength(
      history.length,
    );
    for (const order of orders)
      for (const line of order.lines) {
        expect(line.received.toBigInt()).toBe(
          totals.get(order._id.toHexString() + ':' + line.lineId.toHexString()) ?? 0n,
        );
        expect(line.received.toBigInt() + line.closedRemainder.toBigInt()).toBeLessThanOrEqual(
          line.ordered.toBigInt(),
        );
      }
    for (const balance of balances) {
      expect(balance.onHand.toBigInt()).toBe(
        tuples.get(balance.productId.toHexString() + ':' + balance.binId.toHexString()) ?? 0n,
      );
      expect(balance.reserved.toBigInt()).toBe(0n);
    }
    expect(balances).toHaveLength(tuples.size);
  });
}

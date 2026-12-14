import { randomUUID } from 'node:crypto';
import { BSON } from 'mongodb';
import { describe, expect, it } from 'vitest';
import { ProductPatchSchema } from '@stockroom/contracts';
import { withSampleFixture } from '../support/sampleFixture.js';
import { purchaseOrders, receipts } from '../../src/modules/purchasing/purchaseRepository.js';
import { postPurchaseAction } from '../../src/modules/purchasing/purchasePostingService.js';
import { freezePosting } from '../../src/modules/inventory/postingIntent.js';
import { balanceRecords } from '../../src/modules/inventory/postingModels.js';
import { patchProduct } from '../../src/modules/products/productService.js';
import { productCollection } from '../../src/modules/products/productRepository.js';
import { binCollection } from '../../src/modules/warehouses/warehouseRepository.js';
import { trustedDomainMutation } from '../../src/modules/workspaces/domainExecution.js';
import { ApiProblem } from '../../src/http/apiResponse.js';
import { DATABASE_DEFINITIONS } from '../../src/infrastructure/database/manifest.js';

type Fixture = Parameters<Parameters<typeof withSampleFixture>[0]>[0];
async function reviewed({ db, authority: a, manifest: m }: Fixture) {
  const order = (await purchaseOrders(db).findOne({
    _id: m.records.get('purchase_orders:po.po02')!.id,
  }))!;
  const bin = (await binCollection(db).findOne({ _id: m.records.get('bins:bin.srt-a01')!.id }))!;
  const receive = (quantity: string) =>
    freezePosting({
      action: 'purchase.receive',
      workspaceId: a.workspaceId.toHexString(),
      sourceId: order._id.toHexString(),
      operationKey: randomUUID(),
      input: {
        expectedRevision: order.revision.toString(),
        lines: [
          {
            purchaseOrderLineId: order.lines[0]!.lineId.toHexString(),
            received: quantity,
            placements: [
              {
                bin: {
                  mode: 'select',
                  binId: bin._id.toHexString(),
                  expectedRevision: bin.revision.toString(),
                },
                quantity,
              },
            ],
          },
        ],
      },
    });
  return { order, bin, receive };
}
async function snapshot({ db }: Fixture) {
  const result: string[] = [];
  for (const d of DATABASE_DEFINITIONS.filter((d) => d.name !== 'sessions'))
    result.push(
      BSON.EJSON.stringify(
        await db.collection(d.name, { promoteLongs: false }).find({}).sort({ _id: 1 }).toArray(),
        { relaxed: false },
      ),
    );
  return result;
}
describe('P14 receiving: remainder bounds, racing commits and immutable commercial snapshots', () => {
  it('rolls back over-receipt, accepts one competing final receipt, preserves snapshots and replays without duplicate stock', async () => {
    await withSampleFixture(async (f) => {
      const { db, authority: a } = f,
        { order, bin, receive } = await reviewed(f);
      expect(order.lines[0]!.received.toString()).toBe('5');
      expect(order.lines[0]!.ordered.toString()).toBe('20');
      const before = await snapshot(f);
      await expect(postPurchaseAction(a, receive('16'))).rejects.toMatchObject({
        status: 409,
        code: 'RECEIPT_REMAINING_CHANGED',
      });
      expect(await snapshot(f)).toEqual(before);
      const product = (await productCollection(db).findOne({
        _id: order.lines[0]!.product.productId,
      }))!;
      await patchProduct(
        { client: a.client, db: a.db, now: a.now },
        trustedDomainMutation(a),
        product._id,
        ProductPatchSchema.parse({
          expectedRevision: product.revision.toString(),
          defaultPurchaseCostMinor: '999',
          currency: product.currency,
        }),
      );
      const inputs = [receive('15'), receive('15')];
      const outcomes = await Promise.allSettled(
        inputs.map((input) => postPurchaseAction(a, input)),
      );
      expect(outcomes.filter((o) => o.status === 'fulfilled')).toHaveLength(1);
      const rejected = outcomes.find((o) => o.status === 'rejected');
      expect(rejected?.status).toBe('rejected');
      const problem: unknown = rejected?.status === 'rejected' ? rejected.reason : undefined;
      expect(problem).toBeInstanceOf(ApiProblem);
      if (!(problem instanceof ApiProblem)) throw new Error('Missing definite contention failure');
      // D31 section 15 permits a bounded, definite abort before observing the newer revision.
      expect(problem.outcome).toBe('rolledBack');
      expect(['409:REVISION_CONFLICT', '503:SERVICE_UNAVAILABLE']).toContain(
        `${problem.status}:${problem.code}`,
      );
      expect(
        await db.collection('posting_operations').countDocuments({
          operationKey: inputs[outcomes.findIndex((o) => o.status === 'rejected')]!.operationKey,
        }),
      ).toBe(0);
      const index = outcomes.findIndex((o) => o.status === 'fulfilled');
      const accepted = outcomes[index]!;
      if (accepted.status !== 'fulfilled') throw new Error('Missing accepted receipt');
      const replay = await postPurchaseAction(a, inputs[index]!);
      expect(replay.operation).toEqual(accepted.value.operation);
      expect(replay.replayed).toBe(true);
      const afterReplay = await snapshot(f);
      const changed = freezePosting({
        action: inputs[index]!.action,
        workspaceId: inputs[index]!.workspaceId,
        sourceId: inputs[index]!.sourceId,
        operationKey: inputs[index]!.operationKey,
        input: { ...inputs[index]!.input, expectedRevision: '1' },
      });
      await expect(postPurchaseAction(a, changed)).rejects.toMatchObject({
        status: 409,
        code: 'KEY_REUSE',
      });
      expect(await snapshot(f)).toEqual(afterReplay);

      const receipt = (await receipts(db).findOne({ operationId: inputs[index]!.operationId }))!;
      expect(receipt.lines[0]!.unitCostMinor.toString()).toBe(
        order.lines[0]!.unitCostMinor.toString(),
      );
      expect(receipt.lines[0]!.product).toEqual(order.lines[0]!.product);
      const completed = (await purchaseOrders(db).findOne({ _id: order._id }))!;
      expect(completed.status).toBe('received');
      expect(completed.lines[0]!.received.toString()).toBe('20');
      const balance = await balanceRecords(db).findOne({
        workspaceId: a.workspaceId,
        productId: product._id,
        binId: bin._id,
      });
      expect(balance?.onHand.toString()).toBe('60');
      expect(balance?.reserved.toString()).toBe('0');
      expect(await db.collection('stock_movements').countDocuments({})).toBe(31);
      expect(await db.collection('posting_operations').countDocuments({})).toBe(35);
    });
  }, 240_000);
  it('serializes receipt versus reasoned closure without losing ordered/received/closed quantities', async () => {
    await withSampleFixture(async (f) => {
      const { db, authority: a } = f,
        { order, bin, receive } = await reviewed(f);
      const closure = freezePosting({
        action: 'purchase.close',
        workspaceId: a.workspaceId.toHexString(),
        sourceId: order._id.toHexString(),
        operationKey: randomUUID(),
        input: {
          expectedRevision: order.revision.toString(),
          reason: 'Supplier cannot deliver the reviewed remainder',
        },
      });
      const inputs = [receive('8'), closure];
      const outcomes = await Promise.allSettled(
        inputs.map((input) => postPurchaseAction(a, input)),
      );
      expect(outcomes.filter((o) => o.status === 'fulfilled')).toHaveLength(1);
      const rejected = outcomes.find((o) => o.status === 'rejected');
      expect(rejected?.status).toBe('rejected');
      const problem: unknown = rejected?.status === 'rejected' ? rejected.reason : undefined;
      expect(problem).toBeInstanceOf(ApiProblem);
      if (!(problem instanceof ApiProblem)) throw new Error('Missing definite contention failure');
      // D31 section 15 permits a bounded, definite abort before observing the newer revision.
      expect(problem.outcome).toBe('rolledBack');
      expect(['409:REVISION_CONFLICT', '503:SERVICE_UNAVAILABLE']).toContain(
        `${problem.status}:${problem.code}`,
      );
      expect(
        await db.collection('posting_operations').countDocuments({
          operationKey: inputs[outcomes.findIndex((o) => o.status === 'rejected')]!.operationKey,
        }),
      ).toBe(0);
      const received = outcomes[0]!.status === 'fulfilled';
      const current = (await purchaseOrders(db).findOne({ _id: order._id }))!;
      if (received)
        await postPurchaseAction(
          a,
          freezePosting({
            action: 'purchase.close',
            workspaceId: a.workspaceId.toHexString(),
            sourceId: order._id.toHexString(),
            operationKey: randomUUID(),
            input: {
              expectedRevision: current.revision.toString(),
              reason: 'Close only the remaining seven units',
            },
          }),
        );
      const final = (await purchaseOrders(db).findOne({ _id: order._id }))!;
      expect(final.status).toBe('closed');
      expect(final.lines[0]!.ordered.toString()).toBe('20');
      expect(final.lines[0]!.received.toString()).toBe(received ? '13' : '5');
      expect(final.lines[0]!.closedRemainder.toString()).toBe(received ? '7' : '15');
      expect(
        (
          await balanceRecords(db).findOne({
            workspaceId: a.workspaceId,
            productId: order.lines[0]!.product.productId,
            binId: bin._id,
          })
        )?.onHand.toString(),
      ).toBe(received ? '53' : '45');
      expect(await db.collection('stock_movements').countDocuments({})).toBe(received ? 31 : 30);
    });
  }, 240_000);
});

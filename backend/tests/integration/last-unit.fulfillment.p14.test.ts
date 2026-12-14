import { randomUUID } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { SOCreateSchema } from '@stockroom/contracts';
import { withSampleFixture } from '../support/sampleFixture.js';
import { trustedDomainMutation } from '../../src/modules/workspaces/domainExecution.js';
import { saveSalesDraft } from '../../src/modules/sales/salesDraftService.js';
import { salesOrders } from '../../src/modules/sales/salesRepository.js';
import { postSalesAction } from '../../src/modules/sales/salesPostingService.js';
import { observePosting } from '../../src/modules/inventory/postingAuthority.js';
import { salesAllocation } from '../../src/modules/sales/salesAllocation.js';
import { freezePosting } from '../../src/modules/inventory/postingIntent.js';
import type { CustomerRecord } from '../../src/modules/contacts/contactRepository.js';
import type { WarehouseRecord } from '../../src/modules/warehouses/warehouseRepository.js';
import type { ProductRecord } from '../../src/modules/products/productRepository.js';
import { balanceRecords, reservationRecords } from '../../src/modules/inventory/postingModels.js';

describe('P14 whole-order contention and owning-reservation fulfillment', () => {
  it('accepts only one last-unit confirmation, releases its exact commitment, then picks and ships once', async () => {
    await withSampleFixture(async ({ db, authority: a, manifest: m }) => {
      const product = (await db
        .collection<ProductRecord>('products', { promoteLongs: false })
        .findOne({ _id: m.records.get('products:product.p10')!.id }))!;
      const warehouse = (await db
        .collection<WarehouseRecord>('warehouses', { promoteLongs: false })
        .findOne({ _id: m.records.get('warehouses:warehouse.amd')!.id }))!;
      const customer = (await db
        .collection<CustomerRecord>('customers', { promoteLongs: false })
        .findOne({ _id: m.records.get('customers:customer.c01')!.id }))!;
      const deps = { client: a.client, db, now: a.now },
        request = trustedDomainMutation(a);
      const draft = () =>
        saveSalesDraft(
          deps,
          request,
          SOCreateSchema.parse({
            customer: {
              mode: 'select',
              partyId: customer._id.toHexString(),
              expectedRevision: customer.revision.toString(),
              addressId:
                customer.defaultShippingAddressId?.toHexString() ??
                customer.addresses[0]!.addressId.toHexString(),
            },
            warehouse: {
              mode: 'select',
              warehouseId: warehouse._id.toHexString(),
              expectedRevision: warehouse.revision.toString(),
            },
            shipDate: '2026-12-20',
            currency: { code: 'INR', minorUnit: 2 },
            lines: [
              {
                lineId: null,
                clientKey: randomUUID(),
                product: {
                  mode: 'select',
                  productId: product._id.toHexString(),
                  expectedRevision: product.revision.toString(),
                },
                quantity: '1',
                unitPriceMinor: '200',
              },
            ],
          }),
        );
      const first = (await draft()).record,
        second = (await draft()).record;
      const prepare = async (order: typeof first) => {
        const { preview } = await observePosting(a, (c) => salesAllocation(c, order));
        expect(preview.allocations).toHaveLength(1);
        return freezePosting({
          action: 'sales.confirm',
          workspaceId: a.workspaceId.toHexString(),
          sourceId: order._id.toHexString(),
          operationKey: randomUUID(),
          input: {
            expectedRevision: order.revision.toString(),
            allocations: preview.allocations.map((p) => ({
              salesOrderLineId: p.salesOrderLineId,
              productId: p.productId,
              binId: p.bin.binId,
              binRevision: p.binRevision,
              balanceId: p.balanceId,
              balanceRevision: p.balanceRevision,
              quantity: String(p.quantity),
            })),
          },
        });
      };
      const inputs = [await prepare(first), await prepare(second)];
      const outcomes = await Promise.allSettled(inputs.map((input) => postSalesAction(a, input)));
      expect(outcomes.filter((o) => o.status === 'fulfilled')).toHaveLength(1);
      const rejected = outcomes.find((o) => o.status === 'rejected');
      expect(rejected?.status === 'rejected' ? rejected.reason : undefined).toMatchObject({
        status: 409,
        code: 'STOCK_SHORTAGE',
      });
      const winningIndex = outcomes.findIndex((o) => o.status === 'fulfilled');
      const winner = (await salesOrders(db).findOne({ _id: [first, second][winningIndex]!._id }))!;
      const loser = (await salesOrders(db).findOne({
        _id: [first, second][1 - winningIndex]!._id,
      }))!;
      expect(winner.status).toBe('confirmed');
      expect(loser.status).toBe('draft');
      expect(loser.revision.toString()).toBe('1');
      const tuple = {
        workspaceId: a.workspaceId,
        productId: product._id,
        warehouseId: warehouse._id,
      };
      const balance = await balanceRecords(db).findOne(tuple);
      expect(balance?.onHand.toString()).toBe('1');
      expect(balance?.reserved.toString()).toBe('1');
      expect(await db.collection('stock_movements').countDocuments({})).toBe(30);
      await postSalesAction(
        a,
        freezePosting({
          action: 'sales.cancel',
          workspaceId: a.workspaceId.toHexString(),
          sourceId: winner._id.toHexString(),
          operationKey: randomUUID(),
          input: { expectedRevision: winner.revision.toString(), returnAcknowledgements: [] },
        }),
      );
      expect((await balanceRecords(db).findOne(tuple))?.reserved.toString()).toBe('0');
      expect((await reservationRecords(db).findOne({ salesOrderId: winner._id }))?.status).toBe(
        'released',
      );
      await postSalesAction(a, await prepare(loser));
      const confirmed = (await salesOrders(db).findOne({ _id: loser._id }))!;
      await postSalesAction(
        a,
        freezePosting({
          action: 'sales.pick',
          workspaceId: a.workspaceId.toHexString(),
          sourceId: loser._id.toHexString(),
          operationKey: randomUUID(),
          input: {
            expectedRevision: confirmed.revision.toString(),
            acknowledgements: confirmed.allocations.map((p) => ({
              allocationId: p.allocationId.toHexString(),
              quantity: p.quantity.toString(),
            })),
          },
        }),
      );
      expect(await db.collection('stock_movements').countDocuments({})).toBe(30);
      const picked = (await salesOrders(db).findOne({ _id: loser._id }))!;
      const ship = freezePosting({
        action: 'sales.ship',
        workspaceId: a.workspaceId.toHexString(),
        sourceId: loser._id.toHexString(),
        operationKey: randomUUID(),
        input: { expectedRevision: picked.revision.toString(), trackingReference: null },
      });
      const acceptance = await postSalesAction(a, ship),
        replay = await postSalesAction(a, ship);
      expect(replay.operation).toEqual(acceptance.operation);
      expect(replay.replayed).toBe(true);
      expect((await salesOrders(db).findOne({ _id: loser._id }))?.status).toBe('shipped');
      expect((await balanceRecords(db).findOne(tuple))?.onHand.toString()).toBe('0');
      expect((await balanceRecords(db).findOne(tuple))?.reserved.toString()).toBe('0');
      expect((await reservationRecords(db).findOne({ salesOrderId: loser._id }))?.status).toBe(
        'consumed',
      );
      expect((await reservationRecords(db).findOne({ salesOrderId: winner._id }))?.status).toBe(
        'released',
      );
      expect(await db.collection('stock_movements').countDocuments({})).toBe(31);
    });
  }, 240_000);
});

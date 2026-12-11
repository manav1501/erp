import type { StockCount, FloorAppliedQuery, FloorBlocker } from '@stockroom/contracts';
import { ObjectId, type Document } from 'mongodb';
import type { PostingAttempt } from '../inventory/postingAuthority.js';
import {
  balanceRecords,
  reservationRecords,
  type BalanceRecord,
} from '../inventory/postingModels.js';
import {
  assertBalanceCommitments,
  stockIntegrity,
  stockLong,
} from '../inventory/inventoryKernel.js';
import { ApiProblem } from '../../http/apiResponse.js';
import { countProductDTO, type CountRecord } from './countRepository.js';

export async function observeCount(c: PostingAttempt, r: CountRecord, page?: FloorAppliedQuery) {
  const options = () => ({ session: c.session, timeoutMS: c.remaining() });
  const balances = new Map<string, BalanceRecord>();
  const staleLineIds: string[] = [],
    floorLineIds: string[] = [];
  let active = true;
  for (const [collection, id] of [
    ['warehouses', r.warehouse.warehouseId],
    ['bins', r.bin.binId],
  ] as const) {
    const row = await c.db
      .collection(collection)
      .findOne({ _id: id, workspaceId: c.workspaceId }, options());
    if (
      !row ||
      (collection === 'bins' &&
        !(row.warehouseId instanceof ObjectId && row.warehouseId.equals(r.warehouse.warehouseId)))
    )
      stockIntegrity('A count parent identity is missing or inconsistent.');
    active &&= row.status === 'active';
  }
  for (const l of r.lines) {
    const product = await c.db
      .collection('products')
      .findOne({ _id: l.product.productId, workspaceId: c.workspaceId }, options());
    if (!product || product.unit !== l.product.unit || product.sku !== l.product.sku)
      stockIntegrity('A count product identity or unit is inconsistent.');
    active &&= product.status === 'active';
    const b = await balanceRecords(c.db).findOne(
      {
        _id: l.snapshot.balanceId,
        workspaceId: c.workspaceId,
        productId: l.product.productId,
        warehouseId: r.warehouse.warehouseId,
        binId: r.bin.binId,
      },
      options(),
    );
    if (!b || !l.initialSnapshot.balanceId.equals(l.snapshot.balanceId))
      stockIntegrity('A captured durable balance is missing or inconsistent.');
    await assertBalanceCommitments(c, b);
    balances.set(l.lineId.toHexString(), b);
    if (
      !b.revision.equals(l.snapshot.revision) ||
      !b.onHand.equals(l.snapshot.onHand) ||
      !b.reserved.equals(l.snapshot.reserved)
    )
      staleLineIds.push(l.lineId.toHexString());
    if (l.counted !== null && stockLong(l.counted) < stockLong(b.reserved))
      floorLineIds.push(l.lineId.toHexString());
  }
  if (page?.lineId && !r.lines.some((l) => l.lineId.toHexString() === page.lineId))
    throw new ApiProblem(404, 'NOT_FOUND', 'The count line was not found.');
  const floorLines = r.lines.filter((l) => floorLineIds.includes(l.lineId.toHexString()));
  const filter: Document = {
    workspaceId: c.workspaceId,
    status: 'active',
    balanceId: {
      $in: floorLines
        .filter((l) => !page?.lineId || l.lineId.toHexString() === page.lineId)
        .map((l) => l.snapshot.balanceId),
    },
  };
  type Order = { _id: ObjectId; reference: string };
  type Row = {
    _id: ObjectId;
    salesOrderId: ObjectId;
    allocationId: ObjectId;
    balanceId: ObjectId;
    quantity: unknown;
    reference: string;
  };
  const facet = await reservationRecords(c.db)
    .aggregate<{
      total: { n: number }[];
      rows: Row[];
      orders: Order[];
      orderTotal: { n: number }[];
    }>(
      [
        { $match: filter },
        {
          $lookup: {
            from: 'sales_orders',
            let: { id: '$salesOrderId' },
            pipeline: [
              { $match: { workspaceId: c.workspaceId, $expr: { $eq: ['$_id', '$$id'] } } },
            ],
            as: 'order',
          },
        },
        { $set: { reference: { $arrayElemAt: ['$order.reference', 0] } } },
        {
          $facet: {
            total: [{ $count: 'n' }],
            rows: [
              {
                $sort: {
                  reference: page?.order === 'desc' ? -1 : 1,
                  salesOrderId: 1,
                  allocationId: 1,
                  _id: 1,
                },
              },
              { $skip: page ? (page.page - 1) * page.pageSize : 0 },
              { $limit: page?.pageSize ?? 25 },
            ],
            orders: [
              { $group: { _id: '$salesOrderId', reference: { $first: '$reference' } } },
              { $sort: { reference: 1, _id: 1 } },
              { $limit: 25 },
            ],
            orderTotal: [{ $group: { _id: '$salesOrderId' } }, { $count: 'n' }],
          },
        },
      ],
      { session: c.session, maxTimeMS: c.remaining() },
    )
    .toArray();
  const data = facet[0];
  if (!data) stockIntegrity('Count reservation context is unavailable.');
  const rows: FloorBlocker[] = data.rows.map((row) => {
    const line = floorLines.find((l) => l.snapshot.balanceId.equals(row.balanceId));
    if (!line || !row.reference) return stockIntegrity('A count reservation owner is unavailable.');
    return {
      lineId: line.lineId.toHexString(),
      product: countProductDTO(line.product),
      salesOrderId: row.salesOrderId.toHexString(),
      reference: row.reference,
      allocationId: row.allocationId.toHexString(),
      reservationId: row._id.toHexString(),
      quantity: Number(stockLong(row.quantity)),
    };
  });
  const complete = r.lines.every((l) => l.counted !== null);
  const fresh = staleLineIds.length === 0;
  const eligibility: NonNullable<StockCount['eligibility']> = {
    fresh,
    complete,
    postable:
      active &&
      fresh &&
      complete &&
      r.status === 'reviewed' &&
      r.review?.generation.equals(r.snapshotGeneration) === true &&
      r.review.reviewedRevision.equals(r.revision) &&
      !floorLineIds.length &&
      (r.lines.every((l) => l.variance?.isZero()) || r.reason !== null),
    staleLineIds,
    floorLineIds,
  };
  const blockingOrderCount = data.orderTotal[0]?.n ?? 0;
  return {
    eligibility,
    active,
    balances,
    rows,
    totalRows: data.total[0]?.n ?? 0,
    context: {
      kind: 'count' as const,
      countId: r._id.toHexString(),
      snapshotGeneration: r.snapshotGeneration.toString(),
      lines: r.lines.map((l) => ({
        lineId: l.lineId.toHexString(),
        productId: l.product.productId.toHexString(),
        stale: staleLineIds.includes(l.lineId.toHexString()),
        counted: l.counted === null ? null : Number(stockLong(l.counted)),
        reserved: Number(stockLong(balances.get(l.lineId.toHexString())!.reserved)),
      })),
      blockingOrderCount,
      blockingOrders: data.orders.map((o) => ({
        kind: 'salesOrder' as const,
        id: o._id.toHexString(),
        reference: o.reference,
        parentId: null,
      })),
      truncated: blockingOrderCount > 25,
    },
  };
}

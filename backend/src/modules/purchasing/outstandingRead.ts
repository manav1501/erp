import {
  DaySchema,
  OutstandingRowSchema,
  type OutstandingAppliedQuery,
  type OutstandingRow,
  type OutstandingSummary,
} from '@stockroom/contracts';
import { ObjectId, type Db, type Document } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import { aggregateNumber } from '../inventory/inventoryKernel.js';
import {
  type PurchaseReadContext,
  type PurchaseOrderRecord,
  RECEIVABLE_STATES,
} from './purchaseRepository.js';
type Projection = Omit<PurchaseOrderRecord, 'lines'> & {
  lines: PurchaseOrderRecord['lines'][number];
  open: unknown;
};
const options = (c: PurchaseReadContext) => ({
  session: c.session,
  timeoutMS: c.remaining(),
  maxTimeMS: c.remaining(),
});
export async function validateOutstanding(
  db: Db,
  c: PurchaseReadContext,
  p: OutstandingAppliedQuery,
) {
  for (const [collection, id] of [
    ['products', p.productId],
    ['suppliers', p.supplierId],
    ['warehouses', p.warehouseId],
  ] as const)
    if (
      id &&
      !(await db
        .collection(collection)
        .findOne({ _id: new ObjectId(id), workspaceId: c.workspaceId }, options(c)))
    )
      throw new ApiProblem(404, 'NOT_FOUND', 'The selected report context was not found.');
  const invalid = await db
    .collection('purchase_orders')
    .aggregate(
      [
        ...base(c, p),
        {
          $match: {
            $expr: {
              $or: [
                { $eq: [{ $type: '$expectedDate' }, 'missing'] },
                {
                  $eq: [
                    {
                      $dateFromString: {
                        dateString: '$expectedDate',
                        format: '%Y-%m-%d',
                        onError: null,
                        onNull: null,
                      },
                    },
                    null,
                  ],
                },
                {
                  $ne: [
                    {
                      $dateToString: {
                        date: {
                          $dateFromString: {
                            dateString: '$expectedDate',
                            format: '%Y-%m-%d',
                            onError: null,
                            onNull: null,
                          },
                        },
                        format: '%Y-%m-%d',
                        onNull: null,
                      },
                    },
                    '$expectedDate',
                  ],
                },
                ...['ordered', 'received', 'closedRemainder'].flatMap((f) => [
                  { $ne: [{ $type: `$lines.${f}` }, 'long'] },
                  { $lt: [`$lines.${f}`, 0] },
                  { $gt: [`$lines.${f}`, 1000000000] },
                ]),
                { $lt: ['$open', 0] },
              ],
            },
          },
        },
        { $limit: 1 },
        { $project: { _id: 1 } },
      ],
      options(c),
    )
    .toArray();
  if (invalid.length)
    throw new ApiProblem(
      503,
      'DATA_INTEGRITY',
      'An eligible purchase contains invalid quantities or expected delivery dates.',
    );
}
function base(c: PurchaseReadContext, p: OutstandingAppliedQuery): Document[] {
  return [
    {
      $match: {
        workspaceId: c.workspaceId,
        status: { $in: RECEIVABLE_STATES },
        ...(p.warehouseId ? { 'warehouse.warehouseId': new ObjectId(p.warehouseId) } : {}),
        ...(p.supplierId ? { 'supplier.partyId': new ObjectId(p.supplierId) } : {}),
      },
    },
    { $unwind: '$lines' },
    {
      $match: {
        ...(p.productId ? { 'lines.product.productId': new ObjectId(p.productId) } : {}),
        ...(p.q
          ? {
              $or: ['reference', 'lines.product.sku', 'lines.product.name'].map((f) => ({
                [f]: new RegExp(p.q!.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'),
              })),
            }
          : {}),
      },
    },
    {
      $set: {
        open: {
          $subtract: [
            {
              $subtract: [
                {
                  $convert: { input: '$lines.ordered', to: 'decimal', onError: null, onNull: null },
                },
                {
                  $convert: {
                    input: '$lines.received',
                    to: 'decimal',
                    onError: null,
                    onNull: null,
                  },
                },
              ],
            },
            {
              $convert: {
                input: '$lines.closedRemainder',
                to: 'decimal',
                onError: null,
                onNull: null,
              },
            },
          ],
        },
      },
    },
  ];
}
function pipeline(c: PurchaseReadContext, p: OutstandingAppliedQuery): Document[] {
  return [
    ...base(c, p),
    {
      $match: {
        open: { $gt: 0 },
        ...(p.from || p.to
          ? {
              expectedDate: {
                ...(p.from ? { $gte: p.from } : {}),
                ...(p.to ? { $lte: p.to } : {}),
              },
            }
          : {}),
      },
    },
  ];
}
function ordering(p: OutstandingAppliedQuery) {
  const fields = {
      'expected-date': 'expectedDate',
      reference: 'reference',
      sku: 'lines.product.sku',
      'open-quantity': 'open',
    } as const,
    d = p.order === 'asc' ? 1 : -1;
  return { [fields[p.sort]]: d, _id: d, 'lines.lineId': d };
}
function project(r: Projection): OutstandingRow {
  return OutstandingRowSchema.parse({
    purchaseOrderId: r._id.toHexString(),
    reference: r.reference,
    purchaseOrderLineId: r.lines.lineId.toHexString(),
    supplier: { partyId: r.supplier.partyId.toHexString(), businessName: r.supplier.businessName },
    warehouse: {
      warehouseId: r.warehouse.warehouseId.toHexString(),
      code: r.warehouse.code,
      name: r.warehouse.name,
    },
    product: {
      productId: r.lines.product.productId.toHexString(),
      sku: r.lines.product.sku,
      name: r.lines.product.name,
      unit: r.lines.product.unit,
    },
    expectedDate: DaySchema.parse(r.expectedDate),
    ordered: aggregateNumber(r.lines.ordered),
    received: aggregateNumber(r.lines.received),
    closedRemainder: aggregateNumber(r.lines.closedRemainder),
    openReceivable: aggregateNumber(r.open),
  });
}
export async function readOutstandingPage(
  db: Db,
  c: PurchaseReadContext,
  p: OutstandingAppliedQuery,
): Promise<{ rows: OutstandingRow[]; totalRows: number; summary: OutstandingSummary }> {
  await validateOutstanding(db, c, p);
  const full = pipeline(c, p),
    collection = db.collection('purchase_orders', { promoteLongs: false });
  const result = await collection
    .aggregate<{ count: { n: number }[]; orders: { n: number }[]; page: Projection[] }>(
      [
        ...full,
        {
          $facet: {
            count: [{ $count: 'n' }],
            orders: [{ $group: { _id: '$_id' } }, { $count: 'n' }],
            page: [
              { $sort: ordering(p) },
              { $skip: (p.page - 1) * p.pageSize },
              { $limit: p.pageSize },
            ],
          },
        },
      ],
      options(c),
    )
    .toArray();
  const rows = (result[0]?.page ?? []).map(project),
    keys = [
      ...new Map(
        rows.map((r) => [
          `${r.product.productId}:${r.product.unit}:${r.warehouse.warehouseId}`,
          {
            productId: r.product.productId,
            unit: r.product.unit,
            warehouseId: r.warehouse.warehouseId,
          },
        ]),
      ).values(),
    ];
  const groups = keys.length
    ? await collection
        .aggregate<{
          _id: { productId: ObjectId; unit: string; warehouseId: ObjectId };
          ordered: unknown;
          received: unknown;
          closedRemainder: unknown;
          openReceivable: unknown;
        }>(
          [
            ...full,
            {
              $match: {
                $or: keys.map((k) => ({
                  'lines.product.productId': new ObjectId(k.productId),
                  'lines.product.unit': k.unit,
                  'warehouse.warehouseId': new ObjectId(k.warehouseId),
                })),
              },
            },
            {
              $group: {
                _id: {
                  productId: '$lines.product.productId',
                  unit: '$lines.product.unit',
                  warehouseId: '$warehouse.warehouseId',
                },
                ordered: { $sum: { $toDecimal: '$lines.ordered' } },
                received: { $sum: { $toDecimal: '$lines.received' } },
                closedRemainder: { $sum: { $toDecimal: '$lines.closedRemainder' } },
                openReceivable: { $sum: '$open' },
              },
            },
            { $sort: { '_id.productId': 1, '_id.unit': 1, '_id.warehouseId': 1 } },
          ],
          options(c),
        )
        .toArray()
    : [];
  const totalRows = result[0]?.count[0]?.n ?? 0;
  return {
    rows,
    totalRows,
    summary: {
      matchingLines: totalRows,
      distinctPurchaseOrders: result[0]?.orders[0]?.n ?? 0,
      totalsScope: 'visibleGroupsFullMatch',
      groups: groups.map((g) => ({
        key: {
          productId: g._id.productId.toHexString(),
          unit: g._id.unit,
          warehouseId: g._id.warehouseId.toHexString(),
        },
        ordered: aggregateNumber(g.ordered),
        received: aggregateNumber(g.received),
        closedRemainder: aggregateNumber(g.closedRemainder),
        openReceivable: aggregateNumber(g.openReceivable),
      })),
    },
  };
}
export async function collectOutstanding(
  db: Db,
  c: PurchaseReadContext,
  p: OutstandingAppliedQuery,
) {
  await validateOutstanding(db, c, p);
  const rows = await db
    .collection('purchase_orders', { promoteLongs: false })
    .aggregate<Projection>(
      [...pipeline(c, p), { $sort: ordering(p) }, { $limit: 10001 }],
      options(c),
    )
    .toArray();
  return rows.map(project);
}
export async function readOpenReceiptCount(
  db: Db,
  c: PurchaseReadContext,
  warehouseIds: ObjectId[],
) {
  const p: OutstandingAppliedQuery = {
    page: 1,
    pageSize: 25,
    q: null,
    warehouseId: null,
    supplierId: null,
    productId: null,
    from: null,
    to: null,
    sort: 'expected-date',
    order: 'asc',
  };
  await validateOutstanding(db, c, p);
  const rows = await db
    .collection('purchase_orders')
    .aggregate<{ n: number }>(
      [
        ...pipeline(c, p),
        { $match: { 'warehouse.warehouseId': { $in: warehouseIds } } },
        { $group: { _id: '$_id' } },
        { $count: 'n' },
      ],
      options(c),
    )
    .toArray();
  return rows[0]?.n ?? 0;
}

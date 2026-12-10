import {
  InventoryRowSchema,
  MovementSchema,
  type InventoryAppliedQuery,
  type InventoryQuery,
  type InventoryRow,
  type InventorySummary,
  type Movement,
  type MovementAppliedQuery,
  type MovementQuery,
  type MovementSummary,
} from '@stockroom/contracts';
import { Long, ObjectId, type ClientSession, type Document } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import type { AccessDependencies } from '../auth/accessRoutes.js';
import { projectActor, qtyNumber } from '../products/productMapper.js';
import type { ProductRecord } from '../products/productRepository.js';
import type { BinRecord, WarehouseRecord } from '../warehouses/warehouseRepository.js';
import { workspaceSnapshot } from '../workspaces/workspaceAccess.js';
import { aggregateNumber } from './inventoryKernel.js';
import {
  balanceRecords,
  movementRecords,
  type BalanceRecord,
  type MovementRecord,
} from './postingModels.js';
import { eventDateRange } from './localDay.js';

export function appliedInventoryQuery(query: InventoryQuery): InventoryAppliedQuery {
  return {
    page: Number(query.page ?? 1),
    pageSize: Number(query.pageSize ?? 25) as 25 | 50 | 100,
    q: query.q || null,
    warehouseId: query.warehouseId ?? null,
    warehouseScope: query.warehouseScope ?? null,
    binId: query.binId ?? null,
    productId: query.productId ?? null,
    state: query.state ?? 'active',
    lowStock: query.lowStock === undefined ? null : query.lowStock === 'true',
    sort: query.sort ?? 'sku',
    order: query.order ?? 'asc',
  };
}
export function appliedMovementQuery(query: MovementQuery): MovementAppliedQuery {
  return {
    page: Number(query.page ?? 1),
    pageSize: Number(query.pageSize ?? 25) as 25 | 50 | 100,
    q: query.q || null,
    warehouseId: query.warehouseId ?? null,
    warehouseScope: query.warehouseScope ?? null,
    binId: query.binId ?? null,
    productId: query.productId ?? null,
    movementType: query.movementType ?? null,
    from: query.from ?? null,
    to: query.to ?? null,
    sort: 'posted-at',
    order: query.order ?? 'desc',
  };
}
const oid = (id: string) => new ObjectId(id);
const regex = (value: string) => new RegExp(value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
const productLabel = (row: ProductRecord) => ({
  productId: row._id.toHexString(),
  sku: row.sku,
  name: row.name,
  unit: row.unit,
});
const warehouseLabel = (row: WarehouseRecord) => ({
  warehouseId: row._id.toHexString(),
  code: row.code,
  name: row.name,
});
const binLabel = (row: BinRecord) => ({
  binId: row._id.toHexString(),
  warehouseId: row.warehouseId.toHexString(),
  code: row.code,
  name: row.name,
});
type ReadScope = {
  deps: AccessDependencies;
  workspaceId: ObjectId;
  session: ClientSession;
  remaining: () => number;
};
const options = (scope: ReadScope) => {
  const remaining = scope.remaining();
  return { session: scope.session, maxTimeMS: remaining, timeoutMS: remaining };
};

async function validateParents(
  scope: ReadScope,
  query: { productId: string | null; warehouseId: string | null; binId: string | null },
): Promise<void> {
  for (const [collection, id] of [
    ['products', query.productId],
    ['warehouses', query.warehouseId],
    ['bins', query.binId],
  ] as const) {
    if (!id) continue;
    const row = await scope.deps.db
      .collection<{ _id: ObjectId; warehouseId?: ObjectId }>(collection)
      .findOne(
        { _id: oid(id), workspaceId: scope.workspaceId },
        {
          session: scope.session,
          timeoutMS: scope.remaining(),
          projection: { _id: 1, warehouseId: 1 },
        },
      );
    if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'A selected inventory context was not found.');
    if (
      collection === 'bins' &&
      (!query.warehouseId || row.warehouseId?.toHexString() !== query.warehouseId)
    )
      throw new ApiProblem(
        422,
        'RELATIONSHIP_INVALID',
        'Select the matching parent warehouse for this bin.',
      );
  }
}
function masterJoins(workspaceId: ObjectId): Document[] {
  return [
    ...(['products', 'warehouses', 'bins'] as const).flatMap((collection) => {
      const name =
        collection === 'products' ? 'product' : collection === 'warehouses' ? 'warehouse' : 'bin';
      return [
        {
          $lookup: {
            from: collection,
            let: { id: `$${name}Id` },
            pipeline: [{ $match: { workspaceId, $expr: { $eq: ['$_id', '$$id'] } } }],
            as: name,
          },
        },
        { $set: { [name]: { $arrayElemAt: [`$${name}`, 0] } } },
      ];
    }),
  ];
}
const activeTuple = {
  $and: [
    { $eq: ['$product.status', 'active'] },
    { $eq: ['$warehouse.status', 'active'] },
    { $eq: ['$bin.status', 'active'] },
  ],
};
type InventoryProjection = BalanceRecord & {
  kind: InventoryRow['kind'];
  displayKey: string;
  product: ProductRecord;
  warehouse: WarehouseRecord;
  bin: BinRecord | null;
};

function inventoryPipeline(scope: ReadScope, query: InventoryAppliedQuery): Document[] {
  const workspaceId = scope.workspaceId;
  // Start from scoped products so existing rows and read-only zeros share one transaction-safe pipeline.
  const pipeline: Document[] = [
    { $match: { workspaceId, ...(query.productId ? { _id: oid(query.productId) } : {}) } },
    { $replaceWith: { product: '$$ROOT' } },
    {
      $lookup: {
        from: 'warehouses',
        pipeline: [
          {
            $match: {
              workspaceId,
              ...(query.warehouseId ? { _id: oid(query.warehouseId) } : {}),
              ...(query.warehouseScope === 'active' ? { status: 'active' } : {}),
            },
          },
        ],
        as: 'warehouse',
      },
    },
    { $unwind: '$warehouse' },
    {
      $lookup: {
        from: 'stock_balances',
        let: { productId: '$product._id', warehouseId: '$warehouse._id' },
        pipeline: [
          {
            $match: {
              workspaceId,
              ...(query.binId ? { binId: oid(query.binId) } : {}),
              $expr: {
                $and: [
                  { $eq: ['$productId', '$$productId'] },
                  { $eq: ['$warehouseId', '$$warehouseId'] },
                ],
              },
            },
          },
        ],
        as: 'balance',
      },
    },
    { $unwind: { path: '$balance', preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: 'bins',
        let: {
          binId: { $ifNull: ['$balance.binId', query.binId ? oid(query.binId) : null] },
          warehouseId: '$warehouse._id',
        },
        pipeline: [
          {
            $match: {
              workspaceId,
              $expr: {
                $and: [{ $eq: ['$_id', '$$binId'] }, { $eq: ['$warehouseId', '$$warehouseId'] }],
              },
            },
          },
        ],
        as: 'bin',
      },
    },
    {
      $set: {
        bin: { $ifNull: [{ $arrayElemAt: ['$bin', 0] }, null] },
        hasBalance: { $eq: [{ $type: '$balance._id' }, 'objectId'] },
      },
    },
    {
      $match: {
        $expr: {
          $or: [
            '$hasBalance',
            {
              $and: [
                { $eq: ['$product.status', 'active'] },
                { $eq: ['$warehouse.status', 'active'] },
                ...(query.binId ? [{ $eq: ['$bin.status', 'active'] }] : []),
              ],
            },
          ],
        },
      },
    },
    {
      $set: {
        _id: { $ifNull: ['$balance._id', null] },
        productId: '$product._id',
        warehouseId: '$warehouse._id',
        binId: { $ifNull: ['$bin._id', null] },
        onHand: { $ifNull: ['$balance.onHand', Long.ZERO] },
        reserved: { $ifNull: ['$balance.reserved', Long.ZERO] },
        revision: { $ifNull: ['$balance.revision', null] },
        kind: { $cond: ['$hasBalance', 'balance', query.binId ? 'binZero' : 'warehouseZero'] },
        displayKey: {
          $cond: [
            '$hasBalance',
            { $concat: ['balance:', { $toString: '$balance._id' }] },
            {
              $concat: [
                'zero:',
                { $toString: '$product._id' },
                ':',
                { $toString: '$warehouse._id' },
                ...(query.binId ? [':', query.binId] : []),
              ],
            },
          ],
        },
      },
    },
  ];
  const active = {
    $and: [
      { $eq: ['$product.status', 'active'] },
      { $eq: ['$warehouse.status', 'active'] },
      { $or: [{ $eq: ['$bin', null] }, { $eq: ['$bin.status', 'active'] }] },
    ],
  };
  if (query.state === 'active') pipeline.push({ $match: { $expr: active } });
  if (query.state === 'archived')
    pipeline.push({ $match: { $expr: { $and: ['$hasBalance', { $not: [active] }] } } });
  if (query.q)
    pipeline.push({
      $match: {
        $or: ['product.sku', 'product.name', 'warehouse.code', 'warehouse.name', 'bin.code'].map(
          (field) => ({ [field]: regex(query.q!) }),
        ),
      },
    });
  if (query.lowStock !== null)
    pipeline.push(
      { $match: { $expr: active } },
      {
        $lookup: {
          from: 'stock_balances',
          let: { productId: '$product._id', warehouseId: '$warehouse._id' },
          pipeline: [
            {
              $match: {
                workspaceId,
                $expr: {
                  $and: [
                    { $eq: ['$productId', '$$productId'] },
                    { $eq: ['$warehouseId', '$$warehouseId'] },
                  ],
                },
              },
            },
            {
              $group: {
                _id: null,
                available: {
                  $sum: { $subtract: [{ $toDecimal: '$onHand' }, { $toDecimal: '$reserved' }] },
                },
              },
            },
          ],
          as: 'warehouseTotal',
        },
      },
      {
        $match: {
          $expr: {
            [query.lowStock ? '$lte' : '$gt']: [
              { $ifNull: [{ $arrayElemAt: ['$warehouseTotal.available', 0] }, 0] },
              '$product.lowStockThreshold',
            ],
          },
        },
      },
    );
  pipeline.push({ $set: { available: { $subtract: ['$onHand', '$reserved'] } } });
  return pipeline;
}

async function assertReadIntegrity(scope: ReadScope, query: InventoryAppliedQuery): Promise<void> {
  const pipeline: Document[] = [
    {
      $match: {
        workspaceId: scope.workspaceId,
        ...(query.productId ? { productId: oid(query.productId) } : {}),
        ...(query.warehouseId ? { warehouseId: oid(query.warehouseId) } : {}),
      },
    },
    ...masterJoins(scope.workspaceId),
    {
      $match: {
        $expr: {
          $or: [
            { $ne: [{ $type: '$product._id' }, 'objectId'] },
            { $ne: [{ $type: '$warehouse._id' }, 'objectId'] },
            { $ne: [{ $type: '$bin._id' }, 'objectId'] },
            { $ne: ['$bin.warehouseId', '$warehouseId'] },
            { $ne: [{ $type: '$onHand' }, 'long'] },
            { $ne: [{ $type: '$reserved' }, 'long'] },
            { $lt: ['$reserved', 0] },
            { $lt: ['$onHand', '$reserved'] },
            { $gt: ['$onHand', Long.fromNumber(1_000_000_000)] },
            {
              $and: [
                { $not: [activeTuple] },
                { $or: [{ $ne: ['$onHand', 0] }, { $ne: ['$reserved', 0] }] },
              ],
            },
          ],
        },
      },
    },
    { $limit: 1 },
    { $project: { _id: 1 } },
  ];
  if ((await balanceRecords(scope.deps.db).aggregate(pipeline, options(scope)).toArray()).length)
    throw new ApiProblem(
      503,
      'DATA_INTEGRITY',
      'Stock has inconsistent quantities, parents, or archived masters.',
    );
}

async function warehouseContext(
  scope: ReadScope,
  rows: InventoryRow[],
): Promise<InventorySummary['warehouseContext']> {
  const pairs = [
    ...new Map(
      rows.map((row) => [
        `${row.product.productId}:${row.warehouse.warehouseId}`,
        { productId: row.product.productId, warehouseId: row.warehouse.warehouseId },
      ]),
    ).values(),
  ];
  if (!pairs.length) return [];
  type Totals = {
    _id: { productId: ObjectId; warehouseId: ObjectId };
    quantity: unknown;
    invalid: number;
  };
  const matchPairs = (product: string, warehouse: string) => ({
    $or: pairs.map((pair) => ({
      [product]: oid(pair.productId),
      [warehouse]: oid(pair.warehouseId),
    })),
  });
  const po = await scope.deps.db
    .collection('purchase_orders')
    .aggregate<Totals>(
      [
        {
          $match: {
            workspaceId: scope.workspaceId,
            status: { $in: ['issued', 'partiallyReceived'] },
          },
        },
        { $unwind: '$lines' },
        { $match: matchPairs('lines.product.productId', 'warehouse.warehouseId') },
        {
          $set: {
            remaining: {
              $subtract: [
                {
                  $subtract: [{ $toDecimal: '$lines.ordered' }, { $toDecimal: '$lines.received' }],
                },
                { $toDecimal: '$lines.closedRemainder' },
              ],
            },
          },
        },
        {
          $group: {
            _id: { productId: '$lines.product.productId', warehouseId: '$warehouse.warehouseId' },
            quantity: { $sum: '$remaining' },
            invalid: { $sum: { $cond: [{ $lt: ['$remaining', 0] }, 1, 0] } },
          },
        },
      ],
      options(scope),
    )
    .toArray();
  const transfers = async (side: 'sourceWarehouse' | 'destinationWarehouse') =>
    scope.deps.db
      .collection('transfers')
      .aggregate<Totals>(
        [
          { $match: { workspaceId: scope.workspaceId, status: 'inTransit' } },
          { $unwind: '$lines' },
          { $match: matchPairs('lines.product.productId', `${side}.warehouseId`) },
          {
            $group: {
              _id: { productId: '$lines.product.productId', warehouseId: `$${side}.warehouseId` },
              quantity: { $sum: { $toDecimal: '$lines.quantity' } },
            },
          },
        ],
        options(scope),
      )
      .toArray();
  const inbound = await transfers('destinationWarehouse');
  const outbound = await transfers('sourceWarehouse');
  const total = (values: Totals[], productId: string, warehouseId: string) => {
    const row = values.find(
      (entry) =>
        entry._id.productId.toHexString() === productId &&
        entry._id.warehouseId.toHexString() === warehouseId,
    );
    if (row?.invalid)
      throw new ApiProblem(
        503,
        'DATA_INTEGRITY',
        'Outstanding purchases contain negative remaining quantities.',
      );
    return aggregateNumber(row?.quantity);
  };
  return pairs.map((pair) => ({
    ...pair,
    incomingPurchases: total(po, pair.productId, pair.warehouseId),
    inboundTransit: total(inbound, pair.productId, pair.warehouseId),
    outboundTransit: total(outbound, pair.productId, pair.warehouseId),
  }));
}

export function listInventoryPage(
  deps: AccessDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  query: InventoryAppliedQuery,
): Promise<{ rows: InventoryRow[]; totalRows: number; summary: InventorySummary }> {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const scope = { deps, workspaceId: fresh.workspace._id, session, remaining };
    await validateParents(scope, query);
    await assertReadIntegrity(scope, query);
    const pipeline = inventoryPipeline(scope, query);
    const collection = deps.db.collection('products', { promoteLongs: false });
    const sortFields = {
      sku: 'product.sku',
      name: 'product.nameKey',
      warehouse: 'warehouse.code',
      bin: 'bin.code',
      'on-hand': 'onHand',
      reserved: 'reserved',
      available: 'available',
    } as const;
    const direction = query.order === 'asc' ? 1 : -1;
    const pages = await collection
      .aggregate<{ count: { value: number }[]; page: InventoryProjection[] }>(
        [
          ...pipeline,
          {
            $facet: {
              count: [{ $count: 'value' }],
              page: [
                { $sort: { [sortFields[query.sort]]: direction, displayKey: direction } },
                { $skip: (query.page - 1) * query.pageSize },
                { $limit: query.pageSize },
              ],
            },
          },
        ],
        options(scope),
      )
      .toArray();
    const totalRows = pages[0]?.count[0]?.value ?? 0;
    const rows = (pages[0]?.page ?? []).map((row) =>
      InventoryRowSchema.parse({
        kind: row.kind,
        displayKey: row.displayKey,
        product: productLabel(row.product),
        warehouse: warehouseLabel(row.warehouse),
        bin: row.bin ? binLabel(row.bin) : null,
        balanceId: row.kind === 'balance' ? row._id.toHexString() : null,
        balanceRevision: row.kind === 'balance' ? row.revision.toString() : null,
        onHand: qtyNumber(row.onHand),
        reserved: qtyNumber(row.reserved),
        available: qtyNumber(row.onHand) - qtyNumber(row.reserved),
      }),
    );
    const productIds = [...new Set(rows.map((row) => row.product.productId))].map(oid);
    const grouped = productIds.length
      ? await collection
          .aggregate<{
            _id: { productId: ObjectId; unit: string };
            onHand: unknown;
            reserved: unknown;
            available: unknown;
          }>(
            [
              ...pipeline,
              { $match: { 'product._id': { $in: productIds } } },
              {
                $group: {
                  _id: { productId: '$product._id', unit: '$product.unit' },
                  onHand: { $sum: { $toDecimal: '$onHand' } },
                  reserved: { $sum: { $toDecimal: '$reserved' } },
                  available: { $sum: { $toDecimal: '$available' } },
                },
              },
              { $sort: { '_id.productId': 1, '_id.unit': 1 } },
            ],
            options(scope),
          )
          .toArray()
      : [];
    const distinct = await collection
      .aggregate<{ value: number }>(
        [...pipeline, { $group: { _id: '$product._id' } }, { $count: 'value' }],
        options(scope),
      )
      .toArray();
    return {
      rows,
      totalRows,
      summary: {
        matchingRows: totalRows,
        distinctProducts: distinct[0]?.value ?? 0,
        totalsScope: 'visibleGroupsFullMatch',
        groups: grouped.map((group) => ({
          key: {
            productId: group._id.productId.toHexString(),
            unit: group._id.unit,
            warehouseId: null,
          },
          onHand: aggregateNumber(group.onHand),
          reserved: aggregateNumber(group.reserved),
          available: aggregateNumber(group.available),
        })),
        warehouseContext: await warehouseContext(scope, rows),
      },
    };
  });
}

export function projectMovement(row: MovementRecord): Movement {
  return MovementSchema.parse({
    id: row._id.toHexString(),
    operationId: row.operationId.toHexString(),
    source: {
      type: row.source.type,
      id: row.source.id.toHexString(),
      reference: row.source.reference,
    },
    sourceLineId: row.sourceLineId.toHexString(),
    type: row.type,
    product: {
      productId: row.product.productId.toHexString(),
      sku: row.product.sku,
      name: row.product.name,
      unit: row.product.unit,
    },
    warehouse: {
      warehouseId: row.warehouse.warehouseId.toHexString(),
      code: row.warehouse.code,
      name: row.warehouse.name,
    },
    bin: {
      binId: row.bin.binId.toHexString(),
      warehouseId: row.bin.warehouseId.toHexString(),
      code: row.bin.code,
      name: row.bin.name,
    },
    balanceId: row.balanceId.toHexString(),
    quantityDelta: aggregateNumber(row.quantityDelta),
    reason: row.reason,
    counterpartWarehouse: row.counterpartWarehouse
      ? {
          warehouseId: row.counterpartWarehouse.warehouseId.toHexString(),
          code: row.counterpartWarehouse.code,
          name: row.counterpartWarehouse.name,
        }
      : null,
    postedAt: row.postedAt.toISOString(),
    createdAt: row.createdAt.toISOString(),
    createdBy: projectActor(row.createdBy),
  });
}
export function listMovementsPage(
  deps: AccessDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  query: MovementAppliedQuery,
): Promise<{ rows: Movement[]; totalRows: number; summary: MovementSummary }> {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const scope = { deps, workspaceId: fresh.workspace._id, session, remaining };
    await validateParents(scope, query);
    const filter: Document = {
      workspaceId: scope.workspaceId,
      ...(query.productId ? { 'product.productId': oid(query.productId) } : {}),
      ...(query.warehouseId ? { 'warehouse.warehouseId': oid(query.warehouseId) } : {}),
      ...(query.binId ? { 'bin.binId': oid(query.binId) } : {}),
      ...(query.movementType ? { type: query.movementType } : {}),
      ...(query.from || query.to
        ? { postedAt: eventDateRange(query.from, query.to, fresh.workspace.timezone) }
        : {}),
      ...(query.q
        ? {
            $or: [
              'product.sku',
              'product.name',
              'warehouse.code',
              'bin.code',
              'source.reference',
            ].map((field) => ({ [field]: regex(query.q!) })),
          }
        : {}),
    };
    if (query.warehouseScope === 'active') {
      const warehouses = await deps.db
        .collection<{ _id: ObjectId }>('warehouses')
        .find(
          { workspaceId: scope.workspaceId, status: 'active' },
          { session, timeoutMS: remaining(), projection: { _id: 1 } },
        )
        .toArray();
      filter['warehouse.warehouseId'] = { $in: warehouses.map((row) => row._id) };
    }
    const collection = movementRecords(deps.db);
    const direction = query.order === 'asc' ? 1 : -1;
    const totalRows = await collection.countDocuments(filter, { session, timeoutMS: remaining() });
    const page = await collection
      .find(filter, { session, timeoutMS: remaining() })
      .sort({ postedAt: direction, _id: direction })
      .skip((query.page - 1) * query.pageSize)
      .limit(query.pageSize)
      .toArray();
    const rows = page.map(projectMovement);
    const keys = [
      ...new Map(
        rows.map((row) => [
          `${row.product.productId}:${row.product.unit}:${row.warehouse.warehouseId}`,
          {
            productId: row.product.productId,
            unit: row.product.unit,
            warehouseId: row.warehouse.warehouseId,
          },
        ]),
      ).values(),
    ];
    const totals = keys.length
      ? await collection
          .aggregate<{
            _id: { productId: ObjectId; unit: string; warehouseId: ObjectId };
            delta: unknown;
          }>(
            [
              { $match: filter },
              {
                $match: {
                  $or: keys.map((key) => ({
                    'product.productId': oid(key.productId),
                    'product.unit': key.unit,
                    'warehouse.warehouseId': oid(key.warehouseId),
                  })),
                },
              },
              {
                $group: {
                  _id: {
                    productId: '$product.productId',
                    unit: '$product.unit',
                    warehouseId: '$warehouse.warehouseId',
                  },
                  delta: { $sum: { $toDecimal: '$quantityDelta' } },
                },
              },
              { $sort: { '_id.productId': 1, '_id.unit': 1, '_id.warehouseId': 1 } },
            ],
            options(scope),
          )
          .toArray()
      : [];
    return {
      rows,
      totalRows,
      summary: {
        matchingMovements: totalRows,
        totalsScope: 'visibleGroupsFullMatch',
        groups: totals.map((group) => ({
          key: {
            productId: group._id.productId.toHexString(),
            unit: group._id.unit,
            warehouseId: group._id.warehouseId.toHexString(),
          },
          netChange: aggregateNumber(group.delta),
        })),
      },
    };
  });
}
export function readMovement(
  deps: AccessDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  movementId: ObjectId,
): Promise<Movement> {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const row = await movementRecords(deps.db).findOne(
      { _id: movementId, workspaceId: fresh.workspace._id },
      { session, timeoutMS: remaining() },
    );
    if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The stock movement was not found.');
    return projectMovement(row);
  });
}

import { readIncomingPurchases } from '../purchasing/purchasing.public.js';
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
  type Observation,
  LowRowSchema,
  type LowRow,
  type LowAppliedQuery,
  type LowSummary,
} from '@stockroom/contracts';
import { Long, ObjectId, type ClientSession, type Document } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import { projectActor, qtyNumber } from '../products/productMapper.js';
import type { ProductRecord } from '../products/productRepository.js';
import type { BinRecord, WarehouseRecord } from '../warehouses/warehouseRepository.js';
import {
  domainSnapshot as workspaceSnapshot,
  type ReadDependencies,
} from '../workspaces/domainSnapshot.js';
import { aggregateNumber } from './inventoryKernel.js';
import {
  balanceRecords,
  movementRecords,
  type BalanceRecord,
  type MovementRecord,
} from './postingModels.js';
import { eventDateRange, localDayKey, shiftDay } from './localDay.js';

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
export type ReadScope = {
  mode: 'private' | 'demo';
  deps: ReadDependencies;
  workspaceId: ObjectId;
  session: ClientSession;
  remaining: () => number;
  timezone: string;
  observedAt: string;
};
const options = (scope: ReadScope) => {
  const remaining = scope.remaining();
  return { session: scope.session, maxTimeMS: remaining, timeoutMS: remaining };
};

export async function validateParents(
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
export type InventoryProjection = BalanceRecord & {
  kind: InventoryRow['kind'];
  displayKey: string;
  product: ProductRecord;
  warehouse: WarehouseRecord;
  bin: BinRecord | null;
};

export function inventoryPipeline(scope: ReadScope, query: InventoryAppliedQuery): Document[] {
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
        $or: ['product.sku', 'product.name'].map((field) => ({ [field]: regex(query.q!) })),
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

export async function assertReadIntegrity(
  scope: ReadScope,
  query: InventoryAppliedQuery,
): Promise<void> {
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

export async function warehouseContext(
  scope: ReadScope,
  rows: Pick<InventoryRow, 'product' | 'warehouse'>[],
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
  const po = await readIncomingPurchases(scope.deps.db, scope, pairs);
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
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  query: InventoryAppliedQuery,
): Promise<{
  rows: InventoryRow[];
  totalRows: number;
  summary: InventorySummary;
  observation: Observation;
}> {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const scope = {
      mode: fresh.workspace.kind === 'demo' ? ('demo' as const) : ('private' as const),
      deps,
      workspaceId: fresh.workspace._id,
      session,
      remaining,
      timezone: fresh.workspace.timezone,
      observedAt: new Date(deps.now()).toISOString(),
    };
    return readInventoryPage(scope, query);
  });
}
export async function readInventoryPage(
  scope: ReadScope,
  query: InventoryAppliedQuery,
): Promise<{
  rows: InventoryRow[];
  totalRows: number;
  summary: InventorySummary;
  observation: Observation;
}> {
  await validateParents(scope, query);
  await assertReadIntegrity(scope, query);
  const pipeline = inventoryPipeline(scope, query);
  const collection = scope.deps.db.collection('products', { promoteLongs: false });
  const ordering = inventoryOrdering(query);
  const pages = await collection
    .aggregate<{ count: { value: number }[]; page: InventoryProjection[] }>(
      [
        ...pipeline,
        {
          $facet: {
            count: [{ $count: 'value' }],
            page: [
              { $sort: ordering },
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
  const rows = (pages[0]?.page ?? []).map(projectInventoryRow);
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
    observation: readObservation(scope),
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
    contributionId: row.contributionId.toHexString(),
    leg: row.leg,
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
  deps: ReadDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  query: MovementAppliedQuery,
): Promise<{
  rows: Movement[];
  totalRows: number;
  summary: MovementSummary;
  observation: Observation;
}> {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const scope = {
      mode: fresh.workspace.kind === 'demo' ? ('demo' as const) : ('private' as const),
      deps,
      workspaceId: fresh.workspace._id,
      session,
      remaining,
      timezone: fresh.workspace.timezone,
      observedAt: new Date(deps.now()).toISOString(),
    };
    return readMovementPage(scope, query);
  });
}
export async function movementFilter(
  scope: ReadScope,
  query: MovementAppliedQuery,
): Promise<Document> {
  const filter: Document = {
    workspaceId: scope.workspaceId,
    ...(query.productId ? { 'product.productId': oid(query.productId) } : {}),
    ...(query.warehouseId ? { 'warehouse.warehouseId': oid(query.warehouseId) } : {}),
    ...(query.binId ? { 'bin.binId': oid(query.binId) } : {}),
    ...(query.movementType ? { type: { $in: query.movementType } } : {}),
    ...(query.from || query.to
      ? { postedAt: eventDateRange(query.from, query.to, scope.timezone) }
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
    const warehouses = await scope.deps.db
      .collection<{ _id: ObjectId }>('warehouses')
      .find(
        { workspaceId: scope.workspaceId, status: 'active' },
        { session: scope.session, timeoutMS: scope.remaining(), projection: { _id: 1 } },
      )
      .toArray();
    filter['warehouse.warehouseId'] = { $in: warehouses.map((row) => row._id) };
  }
  return filter;
}
export async function readMovementPage(
  scope: ReadScope,
  query: MovementAppliedQuery,
): Promise<{
  rows: Movement[];
  totalRows: number;
  summary: MovementSummary;
  observation: Observation;
}> {
  await validateParents(scope, query);
  const filter = await movementFilter(scope, query);
  const collection = movementRecords(scope.deps.db);
  const direction = query.order === 'asc' ? 1 : -1;
  const totalRows = await collection.countDocuments(filter, {
    session: scope.session,
    timeoutMS: scope.remaining(),
  });
  const page = await collection
    .find(filter, { session: scope.session, timeoutMS: scope.remaining() })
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
    observation: readObservation(scope),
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
}

export function readMovement(
  deps: ReadDependencies,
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

export function inventoryOrdering(query: InventoryAppliedQuery) {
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
  return {
    [sortFields[query.sort]]: direction,
    'product._id': direction,
    'warehouse._id': direction,
    'bin._id': direction,
    displayKey: direction,
  };
}
export function projectInventoryRow(row: InventoryProjection): InventoryRow {
  return InventoryRowSchema.parse({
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
  });
}

export const readObservation = (scope: ReadScope): Observation => ({
  observedAt: scope.observedAt,
  timezone: scope.timezone,
  scope: 'response',
});
export async function readRecentMovements(scope: ReadScope, warehouseIds: ObjectId[]) {
  const rows = await movementRecords(scope.deps.db)
    .find(
      { workspaceId: scope.workspaceId, 'warehouse.warehouseId': { $in: warehouseIds } },
      options(scope),
    )
    .sort({ postedAt: -1, _id: -1 })
    .limit(10)
    .toArray();
  return rows.map(projectMovement);
}

export type MovementTrendDay = {
  date: string;
  receipt: number;
  shipment: number;
  transferDispatch: number;
  transferReceipt: number;
  countAdjustment: number;
};

function emptyMovementDay(date: string): MovementTrendDay {
  return {
    date,
    receipt: 0,
    shipment: 0,
    transferDispatch: 0,
    transferReceipt: 0,
    countAdjustment: 0,
  };
}

function dayKeys(fromInclusive: string, days: number): string[] {
  return Array.from({ length: days }, (_, index) => shiftDay(fromInclusive, index));
}

/** Count stock movements by local calendar day and type for dashboard activity charts. */
export async function readMovementTrend(
  scope: ReadScope,
  warehouseIds: ObjectId[],
  rangeDays: 7 | 14 | 30 | 90,
): Promise<MovementTrendDay[]> {
  // "Today" is the workspace's local calendar day for the observed instant, not its UTC date.
  const endDay = localDayKey(new Date(scope.observedAt), scope.timezone);
  const startDay = shiftDay(endDay, -(rangeDays - 1));
  if (!warehouseIds.length) return dayKeys(startDay, rangeDays).map(emptyMovementDay);
  const postedAt = eventDateRange(startDay, endDay, scope.timezone);
  const rows = await movementRecords(scope.deps.db)
    .aggregate(
      [
        {
          $match: {
            workspaceId: scope.workspaceId,
            'warehouse.warehouseId': { $in: warehouseIds },
            type: {
              $in: [
                'purchaseReceipt',
                'salesShipment',
                'transferDispatch',
                'transferReceipt',
                'countAdjustment',
              ],
            },
            postedAt,
          },
        },
        {
          $group: {
            _id: {
              day: {
                $dateToString: { format: '%Y-%m-%d', date: '$postedAt', timezone: scope.timezone },
              },
              type: '$type',
            },
            count: { $sum: 1 },
          },
        },
      ],
      options(scope),
    )
    .toArray();
  const series = new Map(dayKeys(startDay, rangeDays).map((date) => [date, emptyMovementDay(date)]));
  for (const row of rows) {
    const day = String(row._id.day);
    const entry = series.get(day);
    if (!entry) continue;
    const count = Number(row.count) || 0;
    switch (row._id.type) {
      case 'purchaseReceipt':
        entry.receipt += count;
        break;
      case 'salesShipment':
        entry.shipment += count;
        break;
      case 'transferDispatch':
        entry.transferDispatch += count;
        break;
      case 'transferReceipt':
        entry.transferReceipt += count;
        break;
      case 'countAdjustment':
        entry.countAdjustment += count;
        break;
      default:
        break;
    }
  }
  return [...series.values()];
}
function lowInventoryQuery(p: LowAppliedQuery): InventoryAppliedQuery {
  return { ...p, binId: null, lowStock: true, state: 'active', sort: 'sku' };
}
export function lowPipeline(scope: ReadScope, p: LowAppliedQuery): Document[] {
  // Low-stock is a product/warehouse observation, including pairs whose only retained bin rows
  // are archived zeros. It must not inherit the inventory table's visible-bin row predicate.
  return [
    {
      $match: {
        workspaceId: scope.workspaceId,
        status: 'active',
        ...(p.productId ? { _id: oid(p.productId) } : {}),
        ...(p.q ? { $or: ['sku', 'name'].map((field) => ({ [field]: regex(p.q!) })) } : {}),
      },
    },
    { $replaceWith: { product: '$$ROOT' } },
    {
      $lookup: {
        from: 'warehouses',
        pipeline: [
          {
            $match: {
              workspaceId: scope.workspaceId,
              status: 'active',
              ...(p.warehouseId ? { _id: oid(p.warehouseId) } : {}),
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
              workspaceId: scope.workspaceId,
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
              onHand: { $sum: { $toDecimal: '$onHand' } },
              reserved: { $sum: { $toDecimal: '$reserved' } },
              available: {
                $sum: { $subtract: [{ $toDecimal: '$onHand' }, { $toDecimal: '$reserved' }] },
              },
            },
          },
        ],
        as: 'totals',
      },
    },
    {
      $set: {
        _id: { productId: '$product._id', warehouseId: '$warehouse._id' },
        onHand: { $ifNull: [{ $arrayElemAt: ['$totals.onHand', 0] }, 0] },
        reserved: { $ifNull: [{ $arrayElemAt: ['$totals.reserved', 0] }, 0] },
        available: { $ifNull: [{ $arrayElemAt: ['$totals.available', 0] }, 0] },
      },
    },
    { $match: { $expr: { $lte: ['$available', '$product.lowStockThreshold'] } } },
    { $unset: 'totals' },
  ];
}

function lowOrdering(p: LowAppliedQuery) {
  const fields = {
    sku: 'product.sku',
    name: 'product.nameKey',
    warehouse: 'warehouse.code',
    available: 'available',
    threshold: 'product.lowStockThreshold',
  } as const;
  const d = p.order === 'asc' ? 1 : -1;
  return { [fields[p.sort]]: d, '_id.productId': d, '_id.warehouseId': d };
}
type LowProjection = {
  product: ProductRecord;
  warehouse: WarehouseRecord;
  onHand: unknown;
  reserved: unknown;
  available: unknown;
};
async function projectLowRows(scope: ReadScope, page: LowProjection[]): Promise<LowRow[]> {
  const contexts = await warehouseContext(
    scope,
    page.map((r) => ({ product: productLabel(r.product), warehouse: warehouseLabel(r.warehouse) })),
  );
  return page.map((r) => {
    const supply = contexts.find(
      (v) =>
        v.productId === r.product._id.toHexString() &&
        v.warehouseId === r.warehouse._id.toHexString(),
    );
    if (!supply)
      throw new ApiProblem(503, 'DATA_INTEGRITY', 'Warehouse supply context is unavailable.');
    return LowRowSchema.parse({
      product: productLabel(r.product),
      warehouse: warehouseLabel(r.warehouse),
      threshold: qtyNumber(r.product.lowStockThreshold),
      onHand: aggregateNumber(r.onHand),
      reserved: aggregateNumber(r.reserved),
      available: aggregateNumber(r.available),
      incomingPurchases: supply.incomingPurchases,
      inboundTransit: supply.inboundTransit,
      outboundTransit: supply.outboundTransit,
    });
  });
}
export async function validateLow(scope: ReadScope, p: LowAppliedQuery) {
  await validateParents(scope, { productId: p.productId, warehouseId: p.warehouseId, binId: null });
  if (p.warehouseId) {
    const w = await scope.deps.db
      .collection('warehouses')
      .findOne({ _id: oid(p.warehouseId), workspaceId: scope.workspaceId }, options(scope));
    if (w?.status !== 'active')
      throw new ApiProblem(
        409,
        'FILTER_CONTEXT_CHANGED',
        'The selected warehouse is no longer active.',
      );
  }
  await assertReadIntegrity(scope, lowInventoryQuery(p));
}
export async function readLowPage(
  scope: ReadScope,
  p: LowAppliedQuery,
): Promise<{ rows: LowRow[]; totalRows: number; summary: LowSummary; observation: Observation }> {
  await validateLow(scope, p);
  const pipeline = lowPipeline(scope, p);
  const result = await scope.deps.db
    .collection('products', { promoteLongs: false })
    .aggregate<{ count: { n: number }[]; distinct: { n: number }[]; page: LowProjection[] }>(
      [
        ...pipeline,
        {
          $facet: {
            count: [{ $count: 'n' }],
            distinct: [{ $group: { _id: '$product._id' } }, { $count: 'n' }],
            page: [
              { $sort: lowOrdering(p) },
              { $skip: (p.page - 1) * p.pageSize },
              { $limit: p.pageSize },
            ],
          },
        },
      ],
      options(scope),
    )
    .toArray();
  const totalRows = result[0]?.count[0]?.n ?? 0,
    rows = await projectLowRows(scope, result[0]?.page ?? []);
  return {
    rows,
    totalRows,
    observation: readObservation(scope),
    summary: {
      matchingPairs: totalRows,
      distinctProducts: result[0]?.distinct[0]?.n ?? 0,
      totalsScope: 'visibleGroupsFullMatch',
      groups: rows.map((r) => ({
        key: {
          productId: r.product.productId,
          unit: r.product.unit,
          warehouseId: r.warehouse.warehouseId,
        },
        onHand: r.onHand,
        reserved: r.reserved,
        available: r.available,
        incomingPurchases: r.incomingPurchases,
        inboundTransit: r.inboundTransit,
        outboundTransit: r.outboundTransit,
      })),
    },
  };
}
export async function readLowSkuCount(scope: ReadScope, p: LowAppliedQuery) {
  await validateLow(scope, p);
  const rows = await scope.deps.db
    .collection('products')
    .aggregate<{ n: number }>(
      [...lowPipeline(scope, p), { $group: { _id: '$product._id' } }, { $count: 'n' }],
      options(scope),
    )
    .toArray();
  return rows[0]?.n ?? 0;
}
/** Bounded export collection shares each GET predicate/projection/order, without page or group summaries. */
export async function collectInventory(scope: ReadScope, p: InventoryAppliedQuery) {
  await validateParents(scope, p);
  await assertReadIntegrity(scope, p);
  const rows = await scope.deps.db
    .collection('products', { promoteLongs: false })
    .aggregate<InventoryProjection>(
      [...inventoryPipeline(scope, p), { $sort: inventoryOrdering(p) }, { $limit: 10001 }],
      options(scope),
    )
    .toArray();
  return rows.map(projectInventoryRow);
}
export async function collectMovements(scope: ReadScope, p: MovementAppliedQuery) {
  await validateParents(scope, p);
  const filter = await movementFilter(scope, p),
    d = p.order === 'asc' ? 1 : -1;
  const rows = await movementRecords(scope.deps.db)
    .find(filter, options(scope))
    .sort({ postedAt: d, _id: d })
    .limit(10001)
    .toArray();
  return rows.map(projectMovement);
}
export async function collectLow(scope: ReadScope, p: LowAppliedQuery) {
  await validateLow(scope, p);
  const rows = await scope.deps.db
    .collection('products', { promoteLongs: false })
    .aggregate<LowProjection>(
      [...lowPipeline(scope, p), { $sort: lowOrdering(p) }, { $limit: 10001 }],
      options(scope),
    )
    .toArray();
  if (rows.length > 10000)
    throw new ApiProblem(422, 'REPORT_ROW_LIMIT', 'Narrow the report to at most 10,000 rows.', {
      kind: 'limit',
      limit: 10000,
      unit: 'rows',
    });
  const projected: LowRow[] = [];
  for (let i = 0; i < rows.length; i += 100)
    projected.push(...(await projectLowRows(scope, rows.slice(i, i + 100))));
  return projected;
}

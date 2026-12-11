import type { ArchivePreview } from '@stockroom/contracts';
import { Long, type ClientSession, type Db, type ObjectId } from 'mongodb';
import {
  examples,
  group,
  target,
  type Blocker,
  type Ref,
} from '../workspaces/scopeObservations.js';
import { binCollection, type BinRecord, type WarehouseRecord } from './warehouseRepository.js';

const EXAMPLE_LIMIT = 25;

const OPEN_SOURCES = [
  {
    category: 'openPurchaseOrders',
    collection: 'purchase_orders',
    kind: 'purchaseOrder',
    statuses: ['draft', 'issued', 'partiallyReceived'],
    field: 'warehouse.warehouseId',
  },
  {
    category: 'openSalesOrders',
    collection: 'sales_orders',
    kind: 'salesOrder',
    statuses: ['draft', 'confirmed', 'picked'],
    field: 'warehouse.warehouseId',
  },
  {
    category: 'openCounts',
    collection: 'stock_counts',
    kind: 'stockCount',
    statuses: ['draft', 'reviewed'],
    field: 'warehouse.warehouseId',
  },
] as const satisfies readonly {
  category: Blocker['category'];
  collection: string;
  kind: Ref['kind'];
  statuses: readonly string[];
  field: string;
}[];

type BalanceRow = { _id: ObjectId; binId: ObjectId };

async function stockBlockersForBins(
  db: Db,
  workspaceId: ObjectId,
  binIds: ObjectId[],
  session: ClientSession,
  remaining: () => number,
  capacity: number,
): Promise<Blocker[]> {
  if (binIds.length === 0) return [];
  const filter = {
    workspaceId,
    binId: { $in: binIds },
    $or: [{ onHand: { $gt: Long.ZERO } }, { reserved: { $gt: Long.ZERO } }],
  };
  const balances = db.collection<BalanceRow>('stock_balances');
  const count = await balances.countDocuments(filter, { session, timeoutMS: remaining() });
  if (count === 0) return [];
  const rows =
    capacity === 0
      ? []
      : await balances
          .find(filter, {
            session,
            timeoutMS: remaining(),
            projection: { _id: 1, binId: 1 },
          })
          .sort({ binId: 1 })
          .limit(capacity)
          .toArray();
  const bins = rows.length
    ? await db
        .collection<{ _id: ObjectId; code: string }>('bins')
        .find(
          { workspaceId, _id: { $in: rows.map((row) => row.binId) } },
          { session, timeoutMS: remaining(), projection: { _id: 1, code: 1 } },
        )
        .toArray()
    : [];
  const codes = new Map(bins.map((bin) => [bin._id.toHexString(), bin.code]));
  return [
    group(
      'stock',
      count,
      rows.map((row) =>
        target('bin', row.binId, codes.get(row.binId.toHexString()) ?? row.binId.toHexString()),
      ),
    ),
  ];
}

export async function observeBinBlockers(
  db: Db,
  bin: BinRecord,
  session: ClientSession,
  remaining: () => number,
): Promise<Blocker[]> {
  const blockers: Blocker[] = [];
  let capacity = EXAMPLE_LIMIT;
  const stock = await stockBlockersForBins(
    db,
    bin.workspaceId,
    [bin._id],
    session,
    remaining,
    capacity,
  );
  for (const blocker of stock) {
    blockers.push(blocker);
    capacity -= blocker.examples.length;
  }
  const reservationFilter = {
    workspaceId: bin.workspaceId,
    binId: bin._id,
    status: 'active',
    quantity: { $gt: Long.ZERO },
  };
  const reservationCount = await db
    .collection('reservations')
    .countDocuments(reservationFilter, { session, timeoutMS: remaining() });
  if (reservationCount) {
    const rows = await examples(
      db,
      'sales_orders',
      {
        workspaceId: bin.workspaceId,
        status: { $in: ['confirmed', 'picked'] },
        'allocations.bin.binId': bin._id,
      },
      'salesOrder',
      session,
      remaining,
      capacity,
    );
    blockers.push(group('reservations', reservationCount, rows));
    capacity -= rows.length;
  }
  const transferFilter = {
    workspaceId: bin.workspaceId,
    status: { $in: ['draft', 'inTransit'] },
    $or: [
      { 'lines.sourceAllocations.bin.binId': bin._id },
      { 'lines.destinationPlacements.bin.binId': bin._id },
    ],
  };
  const openTransfers = await db
    .collection('transfers')
    .countDocuments(transferFilter, { session, timeoutMS: remaining() });
  if (openTransfers) {
    const rows = await examples(
      db,
      'transfers',
      transferFilter,
      'transfer',
      session,
      remaining,
      capacity,
    );
    blockers.push(group('unfinishedTransfers', openTransfers, rows));
    capacity -= rows.length;
  }
  const countFilter = {
    workspaceId: bin.workspaceId,
    'bin.binId': bin._id,
    status: { $in: ['draft', 'reviewed'] },
  };
  const openCounts = await db
    .collection('stock_counts')
    .countDocuments(countFilter, { session, timeoutMS: remaining() });
  if (openCounts) {
    const rows = await examples(
      db,
      'stock_counts',
      countFilter,
      'stockCount',
      session,
      remaining,
      capacity,
    );
    blockers.push(group('openCounts', openCounts, rows));
  }
  return blockers;
}

async function stockBlockersForWarehouse(
  db: Db,
  workspaceId: ObjectId,
  warehouseId: ObjectId,
  session: ClientSession,
  remaining: () => number,
  capacity: number,
): Promise<Blocker[]> {
  const filter = {
    workspaceId,
    warehouseId,
    $or: [{ onHand: { $gt: Long.ZERO } }, { reserved: { $gt: Long.ZERO } }],
  };
  const balances = db.collection<BalanceRow>('stock_balances');
  const count = await balances.countDocuments(filter, { session, timeoutMS: remaining() });
  if (count === 0) return [];
  const rows =
    capacity === 0
      ? []
      : await balances
          .find(filter, {
            session,
            timeoutMS: remaining(),
            projection: { _id: 1, binId: 1 },
          })
          .sort({ binId: 1 })
          .limit(capacity)
          .toArray();
  const bins = rows.length
    ? await db
        .collection<{ _id: ObjectId; code: string }>('bins')
        .find(
          { workspaceId, _id: { $in: rows.map((row) => row.binId) } },
          { session, timeoutMS: remaining(), projection: { _id: 1, code: 1 } },
        )
        .toArray()
    : [];
  const codes = new Map(bins.map((bin) => [bin._id.toHexString(), bin.code]));
  return [
    group(
      'stock',
      count,
      rows.map((row) =>
        target('bin', row.binId, codes.get(row.binId.toHexString()) ?? row.binId.toHexString()),
      ),
    ),
  ];
}

export async function observeWarehouseBlockers(
  db: Db,
  warehouse: WarehouseRecord,
  session: ClientSession,
  remaining: () => number,
): Promise<Blocker[]> {
  const blockers: Blocker[] = [];
  let capacity = EXAMPLE_LIMIT;
  const activeBinFilter = {
    workspaceId: warehouse.workspaceId,
    warehouseId: warehouse._id,
    status: 'active' as const,
  };
  const activeBins = await binCollection(db).countDocuments(activeBinFilter, {
    session,
    timeoutMS: remaining(),
  });
  if (activeBins) {
    const rows = await examples(db, 'bins', activeBinFilter, 'bin', session, remaining, capacity);
    blockers.push(group('activeBins', activeBins, rows));
    capacity -= rows.length;
  }
  const stock = await stockBlockersForWarehouse(
    db,
    warehouse.workspaceId,
    warehouse._id,
    session,
    remaining,
    capacity,
  );
  for (const blocker of stock) {
    blockers.push(blocker);
    capacity -= blocker.examples.length;
  }
  for (const source of OPEN_SOURCES) {
    const filter = {
      workspaceId: warehouse.workspaceId,
      [source.field]: warehouse._id,
      status: { $in: [...source.statuses] },
    };
    const count = await db
      .collection(source.collection)
      .countDocuments(filter, { session, timeoutMS: remaining() });
    if (!count) continue;
    const rows = await examples(
      db,
      source.collection,
      filter,
      source.kind,
      session,
      remaining,
      capacity,
    );
    blockers.push(group(source.category, count, rows));
    capacity -= rows.length;
  }
  const transferFilter = {
    workspaceId: warehouse.workspaceId,
    status: { $in: ['draft', 'inTransit'] },
    $or: [
      { 'sourceWarehouse.warehouseId': warehouse._id },
      { 'destinationWarehouse.warehouseId': warehouse._id },
    ],
  };
  const transfers = await db
    .collection('transfers')
    .countDocuments(transferFilter, { session, timeoutMS: remaining() });
  if (transfers) {
    const rows = await examples(
      db,
      'transfers',
      transferFilter,
      'transfer',
      session,
      remaining,
      capacity,
    );
    blockers.push(group('unfinishedTransfers', transfers, rows));
  }
  return blockers;
}

export function archivePreview(status: 'active' | 'archived', blockers: Blocker[]): ArchivePreview {
  const alreadyArchived = status === 'archived';
  return {
    eligible: !alreadyArchived && blockers.length === 0,
    alreadyArchived,
    blockers: alreadyArchived ? [] : blockers,
  };
}

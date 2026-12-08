import type { ArchivePreview } from '@stockroom/contracts';
import { Long, type ClientSession, type Db, type ObjectId } from 'mongodb';
import { examples, group, type Blocker, type Ref } from '../workspaces/scopeObservations.js';
import type { ProductRecord } from './productRepository.js';

const EXAMPLE_LIMIT = 25;

/** D31 §14.1 nonterminal families that keep a product in operational use. */
const OPEN_SOURCES = [
  {
    category: 'openPurchaseOrders',
    collection: 'purchase_orders',
    kind: 'purchaseOrder',
    statuses: ['draft', 'issued', 'partiallyReceived'],
  },
  {
    category: 'openSalesOrders',
    collection: 'sales_orders',
    kind: 'salesOrder',
    statuses: ['draft', 'confirmed', 'picked'],
  },
  {
    category: 'unfinishedTransfers',
    collection: 'transfers',
    kind: 'transfer',
    statuses: ['draft', 'inTransit'],
  },
  {
    category: 'openCounts',
    collection: 'stock_counts',
    kind: 'stockCount',
    statuses: ['draft', 'reviewed'],
  },
] as const satisfies readonly {
  category: Blocker['category'];
  collection: string;
  kind: Ref['kind'];
  statuses: readonly string[];
}[];

type BalanceRow = { _id: ObjectId; binId: ObjectId; warehouseId: ObjectId };
type BinRow = { _id: ObjectId; code: string };

async function stockBlocker(
  db: Db,
  workspaceId: ObjectId,
  productId: ObjectId,
  session: ClientSession,
  remaining: () => number,
  capacity: number,
): Promise<Blocker | null> {
  const filter = {
    workspaceId,
    productId,
    $or: [{ onHand: { $gt: Long.ZERO } }, { reserved: { $gt: Long.ZERO } }],
  };
  const balances = db.collection<BalanceRow>('stock_balances');
  const count = await balances.countDocuments(filter, { session, timeoutMS: remaining() });
  if (count === 0) return null;
  const rows =
    capacity === 0
      ? []
      : await balances
          .find(filter, {
            session,
            timeoutMS: remaining(),
            projection: { _id: 1, binId: 1, warehouseId: 1 },
          })
          .sort({ binId: 1 })
          .limit(capacity)
          .toArray();
  const bins = rows.length
    ? await db
        .collection<BinRow>('bins')
        .find(
          { workspaceId, _id: { $in: rows.map((row) => row.binId) } },
          { session, timeoutMS: remaining(), projection: { _id: 1, code: 1 } },
        )
        .toArray()
    : [];
  const codes = new Map(bins.map((bin) => [bin._id.toHexString(), bin.code]));
  return group(
    'stock',
    count,
    rows.map((row) => ({
      kind: 'bin',
      id: row.binId.toHexString(),
      reference: codes.get(row.binId.toHexString()) ?? row.binId.toHexString(),
      parentId: row.warehouseId.toHexString(),
    })),
  );
}

async function reservationBlocker(
  db: Db,
  workspaceId: ObjectId,
  productId: ObjectId,
  session: ClientSession,
  remaining: () => number,
  capacity: number,
): Promise<Blocker | null> {
  const orderIds = await db
    .collection<{ salesOrderId: ObjectId }>('reservations')
    .distinct(
      'salesOrderId',
      { workspaceId, productId, status: 'active' },
      { session, timeoutMS: remaining() },
    );
  if (orderIds.length === 0) return null;
  const rows = await examples(
    db,
    'sales_orders',
    { workspaceId, _id: { $in: orderIds } },
    'salesOrder',
    session,
    remaining,
    capacity,
  );
  return group('reservations', orderIds.length, rows);
}

/**
 * Whole-workspace product archive predicates (D14 §8.1, D31 §14.1). Call
 * only after the product control write when the result authorizes archive.
 */
export async function observeProductBlockers(
  db: Db,
  product: Pick<ProductRecord, '_id' | 'workspaceId'>,
  session: ClientSession,
  remaining: () => number,
): Promise<Blocker[]> {
  const { _id: productId, workspaceId } = product;
  const blockers: Blocker[] = [];
  let capacity = EXAMPLE_LIMIT;
  const add = (blocker: Blocker | null) => {
    if (!blocker) return;
    blockers.push(blocker);
    capacity -= blocker.examples.length;
  };
  add(await stockBlocker(db, workspaceId, productId, session, remaining, capacity));
  add(await reservationBlocker(db, workspaceId, productId, session, remaining, capacity));
  for (const source of OPEN_SOURCES) {
    const filter = {
      workspaceId,
      status: { $in: [...source.statuses] },
      'lines.product.productId': productId,
    };
    const count = await db
      .collection(source.collection)
      .countDocuments(filter, { session, timeoutMS: remaining() });
    if (count === 0) continue;
    add(
      group(
        source.category,
        count,
        await examples(db, source.collection, filter, source.kind, session, remaining, capacity),
      ),
    );
  }
  return blockers;
}

export function archivePreview(
  product: Pick<ProductRecord, 'status'>,
  blockers: Blocker[],
): ArchivePreview {
  if (product.status === 'archived') {
    return { eligible: false, alreadyArchived: true, blockers: [] };
  }
  return { eligible: blockers.length === 0, alreadyArchived: false, blockers };
}

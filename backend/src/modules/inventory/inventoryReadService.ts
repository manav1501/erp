import type {
  InventoryAppliedQuery,
  InventoryQuery,
  InventoryRow,
  InventorySummary,
  Movement,
  MovementAppliedQuery,
  MovementQuery,
  MovementSummary,
  MovementType,
} from '@stockroom/contracts';
import { ObjectId, type ClientSession, type Db, type Long } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import type { AccessDependencies } from '../auth/accessRoutes.js';
import type { StoredActor } from '../auth/ownerRepository.js';
import { projectActor, qtyNumber } from '../products/productMapper.js';
import { productCollection, type ProductRecord } from '../products/productRepository.js';
import {
  binCollection,
  warehouseCollection,
  type BinRecord,
  type WarehouseRecord,
} from '../warehouses/warehouseRepository.js';
import { workspaceSnapshot } from '../workspaces/workspaceAccess.js';

type BalanceRecord = {
  _id: ObjectId;
  workspaceId: ObjectId;
  productId: ObjectId;
  warehouseId: ObjectId;
  binId: ObjectId;
  onHand: Long | number | bigint;
  reserved: Long | number | bigint;
  revision: Long;
};

type MovementRecord = {
  _id: ObjectId;
  workspaceId: ObjectId;
  operationId: ObjectId;
  source: {
    kind:
      | 'opening'
      | 'purchaseOrder'
      | 'receipt'
      | 'salesOrder'
      | 'shipment'
      | 'transfer'
      | 'stockCount';
    id: ObjectId;
    reference: string;
  };
  sourceLineId: ObjectId;
  type: MovementType;
  product: { productId: ObjectId; sku: string; name: string; unit: string };
  warehouse: { warehouseId: ObjectId; code: string; name: string };
  bin: { binId: ObjectId; warehouseId: ObjectId; code: string; name: string | null };
  balanceId: ObjectId;
  quantityDelta: Long | number | bigint;
  reason: string | null;
  counterpartWarehouse: { warehouseId: ObjectId; code: string; name: string } | null;
  postedAt: Date;
  createdAt: Date;
  createdBy: StoredActor;
};

function signedNumber(value: Long | number | bigint): number {
  const numeric = typeof value === 'number' ? value : Number(value.toString());
  if (!Number.isSafeInteger(numeric)) {
    throw new ApiProblem(503, 'DATA_INTEGRITY', 'A stock quantity exceeded the safe range.');
  }
  return numeric;
}

export function appliedInventoryQuery(query: InventoryQuery): InventoryAppliedQuery {
  const pageSize = query.pageSize ? (Number(query.pageSize) as 25 | 50 | 100) : 25;
  return {
    page: query.page ? Number(query.page) : 1,
    pageSize,
    q: query.q && query.q.length > 0 ? query.q : null,
    warehouseId: query.warehouseId ?? null,
    binId: query.binId ?? null,
    productId: query.productId ?? null,
    lowStock: query.lowStock === undefined ? null : query.lowStock === 'true',
    sort: query.sort ?? 'sku',
    order: query.order ?? 'asc',
  };
}

export function appliedMovementQuery(query: MovementQuery): MovementAppliedQuery {
  const pageSize = query.pageSize ? (Number(query.pageSize) as 25 | 50 | 100) : 25;
  return {
    page: query.page ? Number(query.page) : 1,
    pageSize,
    q: query.q && query.q.length > 0 ? query.q : null,
    warehouseId: query.warehouseId ?? null,
    binId: query.binId ?? null,
    productId: query.productId ?? null,
    movementType: query.movementType ?? null,
    from: query.from ?? null,
    to: query.to ?? null,
    sort: 'posted-at',
    order: query.order ?? 'desc',
  };
}

function dayBoundary(day: string, endOfDay: boolean): Date {
  return new Date(`${day}T${endOfDay ? '23:59:59.999' : '00:00:00.000'}Z`);
}

function productLabel(product: ProductRecord) {
  return {
    productId: product._id.toHexString(),
    sku: product.sku,
    name: product.name,
    unit: product.unit,
  };
}

function warehouseLabel(warehouse: WarehouseRecord) {
  return {
    warehouseId: warehouse._id.toHexString(),
    code: warehouse.code,
    name: warehouse.name,
  };
}

function binLabel(bin: BinRecord) {
  return {
    binId: bin._id.toHexString(),
    warehouseId: bin.warehouseId.toHexString(),
    code: bin.code,
    name: bin.name,
  };
}

function compareRows(a: InventoryRow, b: InventoryRow, sort: InventoryAppliedQuery['sort'], order: 'asc' | 'desc') {
  const dir = order === 'asc' ? 1 : -1;
  let cmp = 0;
  switch (sort) {
    case 'sku':
      cmp = a.product.sku.localeCompare(b.product.sku);
      break;
    case 'name':
      cmp = a.product.name.localeCompare(b.product.name);
      break;
    case 'warehouse':
      cmp = a.warehouse.code.localeCompare(b.warehouse.code);
      break;
    case 'bin':
      cmp = (a.bin?.code ?? '').localeCompare(b.bin?.code ?? '');
      break;
    case 'on-hand':
      cmp = a.onHand - b.onHand;
      break;
    case 'reserved':
      cmp = a.reserved - b.reserved;
      break;
    case 'available':
      cmp = a.available - b.available;
      break;
  }
  if (cmp !== 0) return cmp * dir;
  return a.displayKey.localeCompare(b.displayKey) * dir;
}

async function computeWarehouseContext(
  db: Db,
  workspaceId: ObjectId,
  pairs: Array<{ productId: string; warehouseId: string }>,
  session: ClientSession,
  remaining: () => number,
) {
  if (pairs.length === 0) return [];
  const productIds = [...new Set(pairs.map((p) => p.productId))].map((id) =>
    ObjectId.createFromHexString(id),
  );
  const warehouseIds = [...new Set(pairs.map((p) => p.warehouseId))].map((id) =>
    ObjectId.createFromHexString(id),
  );

  const [openPOs, inTransitTransfers] = await Promise.all([
    db
      .collection<{
        warehouse: { warehouseId: ObjectId };
        lines: Array<{
          product: { productId: ObjectId };
          ordered: Long | number | bigint;
          received: Long | number | bigint;
          closedRemainder: Long | number | bigint;
        }>;
      }>('purchase_orders')
      .find(
        {
          workspaceId,
          status: { $in: ['issued', 'partiallyReceived'] },
          'warehouse.warehouseId': { $in: warehouseIds },
          'lines.product.productId': { $in: productIds },
        },
        { session, timeoutMS: remaining(), projection: { warehouse: 1, lines: 1 } },
      )
      .toArray(),
    db
      .collection<{
        sourceWarehouse: { warehouseId: ObjectId };
        destinationWarehouse: { warehouseId: ObjectId };
        lines: Array<{
          product: { productId: ObjectId };
          quantity: Long | number | bigint;
        }>;
      }>('transfers')
      .find(
        {
          workspaceId,
          status: 'inTransit',
          $or: [
            { 'sourceWarehouse.warehouseId': { $in: warehouseIds } },
            { 'destinationWarehouse.warehouseId': { $in: warehouseIds } },
          ],
          'lines.product.productId': { $in: productIds },
        },
        {
          session,
          timeoutMS: remaining(),
          projection: { sourceWarehouse: 1, destinationWarehouse: 1, lines: 1 },
        },
      )
      .toArray(),
  ]);

  const contextMap = new Map<
    string,
    {
      productId: string;
      warehouseId: string;
      incomingPurchases: number;
      inboundTransit: number;
      outboundTransit: number;
    }
  >();
  for (const pair of pairs) {
    const key = `${pair.productId}:${pair.warehouseId}`;
    if (!contextMap.has(key)) {
      contextMap.set(key, {
        productId: pair.productId,
        warehouseId: pair.warehouseId,
        incomingPurchases: 0,
        inboundTransit: 0,
        outboundTransit: 0,
      });
    }
  }

  for (const po of openPOs) {
    const whId = po.warehouse.warehouseId.toHexString();
    for (const line of po.lines) {
      const key = `${line.product.productId.toHexString()}:${whId}`;
      const entry = contextMap.get(key);
      if (!entry) continue;
      const open = Math.max(
        0,
        qtyNumber(line.ordered) - qtyNumber(line.received) - qtyNumber(line.closedRemainder),
      );
      entry.incomingPurchases += open;
    }
  }

  for (const transfer of inTransitTransfers) {
    const srcId = transfer.sourceWarehouse.warehouseId.toHexString();
    const dstId = transfer.destinationWarehouse.warehouseId.toHexString();
    for (const line of transfer.lines) {
      const qty = qtyNumber(line.quantity);
      const outEntry = contextMap.get(`${line.product.productId.toHexString()}:${srcId}`);
      if (outEntry) outEntry.outboundTransit += qty;
      const inEntry = contextMap.get(`${line.product.productId.toHexString()}:${dstId}`);
      if (inEntry) inEntry.inboundTransit += qty;
    }
  }

  return [...contextMap.values()];
}

export async function listInventoryPage(
  deps: AccessDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  query: InventoryAppliedQuery,
): Promise<{ rows: InventoryRow[]; totalRows: number; summary: InventorySummary }> {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const workspaceId = fresh.workspace._id;

    // Validate explicit entity filters against authorized workspace & parent relationships.
    const productFilter: Record<string, unknown> = { workspaceId };
    if (query.productId) {
      const pid = ObjectId.createFromHexString(query.productId);
      const found = await productCollection(deps.db).findOne(
        { _id: pid, workspaceId },
        { session, timeoutMS: remaining() },
      );
      if (!found) throw new ApiProblem(404, 'NOT_FOUND', 'The product was not found.');
      productFilter._id = pid;
    }

    const warehouseFilter: Record<string, unknown> = { workspaceId };
    if (query.warehouseId) {
      const wid = ObjectId.createFromHexString(query.warehouseId);
      const found = await warehouseCollection(deps.db).findOne(
        { _id: wid, workspaceId },
        { session, timeoutMS: remaining() },
      );
      if (!found) throw new ApiProblem(404, 'NOT_FOUND', 'The warehouse was not found.');
      warehouseFilter._id = wid;
    }

    let scopedBin: BinRecord | null = null;
    if (query.binId) {
      const bid = ObjectId.createFromHexString(query.binId);
      const found = await binCollection(deps.db).findOne(
        { _id: bid, workspaceId },
        { session, timeoutMS: remaining() },
      );
      if (!found) throw new ApiProblem(404, 'NOT_FOUND', 'The bin was not found.');
      if (query.warehouseId && found.warehouseId.toHexString() !== query.warehouseId) {
        throw new ApiProblem(404, 'NOT_FOUND', 'The bin does not belong to the specified warehouse.');
      }
      scopedBin = found;
      warehouseFilter._id = found.warehouseId;
    }

    const [products, warehouses, bins, balances] = await Promise.all([
      productCollection(deps.db).find(productFilter, { session, timeoutMS: remaining() }).toArray(),
      warehouseCollection(deps.db)
        .find(warehouseFilter, { session, timeoutMS: remaining() })
        .toArray(),
      binCollection(deps.db)
        .find(
          scopedBin
            ? { _id: scopedBin._id, workspaceId }
            : query.warehouseId
              ? { workspaceId, warehouseId: ObjectId.createFromHexString(query.warehouseId) }
              : { workspaceId },
          { session, timeoutMS: remaining() },
        )
        .toArray(),
      deps.db
        .collection<BalanceRecord>('stock_balances')
        .find(
          {
            workspaceId,
            ...(query.productId ? { productId: ObjectId.createFromHexString(query.productId) } : {}),
            ...(query.warehouseId
              ? { warehouseId: ObjectId.createFromHexString(query.warehouseId) }
              : {}),
            ...(scopedBin ? { binId: scopedBin._id } : {}),
          },
          { session, timeoutMS: remaining() },
        )
        .toArray(),
    ]);

    const productById = new Map(products.map((p) => [p._id.toHexString(), p]));
    const warehouseById = new Map(warehouses.map((w) => [w._id.toHexString(), w]));
    const binById = new Map(bins.map((b) => [b._id.toHexString(), b]));

    // Integrity check: archived entities must not carry nonzero stock.
    for (const bal of balances) {
      const onHand = qtyNumber(bal.onHand);
      const reserved = qtyNumber(bal.reserved);
      if (reserved > onHand) {
        throw new ApiProblem(503, 'DATA_INTEGRITY', 'Reserved stock exceeds on-hand stock.');
      }
      const p = productById.get(bal.productId.toHexString());
      const w = warehouseById.get(bal.warehouseId.toHexString());
      const b = binById.get(bal.binId.toHexString());
      if (
        (onHand > 0 || reserved > 0) &&
        ((p && p.status === 'archived') ||
          (w && w.status === 'archived') ||
          (b && b.status === 'archived'))
      ) {
        throw new ApiProblem(503, 'DATA_INTEGRITY', 'Archived entity has nonzero stock.');
      }
    }

    // Compute warehouse-level availability per (productId, warehouseId) BEFORE bin narrowing for lowStock.
    const warehouseAvailable = new Map<string, number>();
    const hasBalanceForPair = new Set<string>();
    const hasBalanceForBin = new Set<string>();
    const allRows: InventoryRow[] = [];

    for (const bal of balances) {
      const pid = bal.productId.toHexString();
      const wid = bal.warehouseId.toHexString();
      const bid = bal.binId.toHexString();
      const p = productById.get(pid);
      const w = warehouseById.get(wid);
      const b = binById.get(bid);
      if (!p || !w || !b) continue;
      const onHand = qtyNumber(bal.onHand);
      const reserved = qtyNumber(bal.reserved);
      const available = onHand - reserved;
      const pairKey = `${pid}:${wid}`;
      warehouseAvailable.set(pairKey, (warehouseAvailable.get(pairKey) ?? 0) + available);
      hasBalanceForPair.add(pairKey);
      hasBalanceForBin.add(`${pid}:${wid}:${bid}`);
      allRows.push({
        kind: 'balance',
        displayKey: `balance:${bal._id.toHexString()}`,
        product: productLabel(p),
        warehouse: warehouseLabel(w),
        bin: binLabel(b),
        balanceId: bal._id.toHexString(),
        balanceRevision: bal.revision.toString(),
        onHand,
        reserved,
        available,
      });
    }

    // Derive known zeros ONLY for active products and active warehouses/bins without persisted balance rows.
    const activeProducts = products.filter((p) => p.status === 'active');
    const activeWarehouses = warehouses.filter((w) => w.status === 'active');

    for (const p of activeProducts) {
      const pid = p._id.toHexString();
      if (scopedBin) {
        if (scopedBin.status === 'active') {
          const w = warehouseById.get(scopedBin.warehouseId.toHexString());
          if (w && w.status === 'active') {
            const wid = w._id.toHexString();
            const bid = scopedBin._id.toHexString();
            if (!hasBalanceForBin.has(`${pid}:${wid}:${bid}`)) {
              allRows.push({
                kind: 'binZero',
                displayKey: `zero:${pid}:${wid}:${bid}`,
                product: productLabel(p),
                warehouse: warehouseLabel(w),
                bin: binLabel(scopedBin),
                balanceId: null,
                balanceRevision: null,
                onHand: 0,
                reserved: 0,
                available: 0,
              });
            }
          }
        }
      } else {
        for (const w of activeWarehouses) {
          const wid = w._id.toHexString();
          const pairKey = `${pid}:${wid}`;
          if (!hasBalanceForPair.has(pairKey)) {
            allRows.push({
              kind: 'warehouseZero',
              displayKey: `zero:${pid}:${wid}`,
              product: productLabel(p),
              warehouse: warehouseLabel(w),
              bin: null,
              balanceId: null,
              balanceRevision: null,
              onHand: 0,
              reserved: 0,
              available: 0,
            });
          }
        }
      }
    }

    // Apply search query (q) and lowStock filter.
    const needle = query.q ? query.q.toLowerCase() : null;
    const filtered = allRows.filter((row) => {
      if (needle) {
        const hay = `${row.product.sku} ${row.product.name} ${row.warehouse.code} ${row.warehouse.name} ${row.bin?.code ?? ''}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      if (query.lowStock !== null) {
        const p = productById.get(row.product.productId);
        if (!p || p.status !== 'active') return false;
        const pairKey = `${row.product.productId}:${row.warehouse.warehouseId}`;
        const totalAvail = warehouseAvailable.get(pairKey) ?? 0;
        const isLow = totalAvail <= qtyNumber(p.lowStockThreshold);
        if (isLow !== query.lowStock) return false;
      }
      return true;
    });

    filtered.sort((a, b) => compareRows(a, b, query.sort, query.order));

    const totalRows = filtered.length;
    const start = (query.page - 1) * query.pageSize;
    const pageRows = filtered.slice(start, start + query.pageSize);

    // Build visible-group totals across ALL matching rows before pagination.
    const visibleProductIds = new Set(pageRows.map((r) => r.product.productId));
    const groupTotals = new Map<
      string,
      { key: { productId: string; unit: string; warehouseId: null }; onHand: number; reserved: number; available: number }
    >();
    const allDistinctProducts = new Set<string>();

    for (const row of filtered) {
      allDistinctProducts.add(row.product.productId);
      if (!visibleProductIds.has(row.product.productId)) continue;
      const gKey = `${row.product.productId}:${row.product.unit}`;
      const existing = groupTotals.get(gKey);
      if (existing) {
        existing.onHand += row.onHand;
        existing.reserved += row.reserved;
        existing.available += row.available;
      } else {
        groupTotals.set(gKey, {
          key: { productId: row.product.productId, unit: row.product.unit, warehouseId: null },
          onHand: row.onHand,
          reserved: row.reserved,
          available: row.available,
        });
      }
    }

    const visiblePairs = pageRows.map((row) => ({
      productId: row.product.productId,
      warehouseId: row.warehouse.warehouseId,
    }));
    const warehouseContext = await computeWarehouseContext(
      deps.db,
      workspaceId,
      visiblePairs,
      session,
      remaining,
    );

    return {
      rows: pageRows,
      totalRows,
      summary: {
        matchingRows: totalRows,
        distinctProducts: allDistinctProducts.size,
        totalsScope: 'visibleGroupsFullMatch',
        groups: [...groupTotals.values()],
        warehouseContext,
      },
    };
  });
}

function projectMovement(record: MovementRecord): Movement {
  return {
    id: record._id.toHexString(),
    operationId: record.operationId.toHexString(),
    source: {
      kind: record.source.kind,
      id: record.source.id.toHexString(),
      reference: record.source.reference,
    },
    sourceLineId: record.sourceLineId.toHexString(),
    type: record.type,
    product: {
      productId: record.product.productId.toHexString(),
      sku: record.product.sku,
      name: record.product.name,
      unit: record.product.unit,
    },
    warehouse: {
      warehouseId: record.warehouse.warehouseId.toHexString(),
      code: record.warehouse.code,
      name: record.warehouse.name,
    },
    bin: {
      binId: record.bin.binId.toHexString(),
      warehouseId: record.bin.warehouseId.toHexString(),
      code: record.bin.code,
      name: record.bin.name,
    },
    balanceId: record.balanceId.toHexString(),
    quantityDelta: signedNumber(record.quantityDelta),
    reason: record.reason,
    counterpartWarehouse: record.counterpartWarehouse
      ? {
          warehouseId: record.counterpartWarehouse.warehouseId.toHexString(),
          code: record.counterpartWarehouse.code,
          name: record.counterpartWarehouse.name,
        }
      : null,
    postedAt: record.postedAt.toISOString(),
    createdAt: record.createdAt.toISOString(),
    createdBy: projectActor(record.createdBy),
  };
}

export async function listMovementsPage(
  deps: AccessDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  query: MovementAppliedQuery,
): Promise<{ rows: Movement[]; totalRows: number; summary: MovementSummary }> {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const workspaceId = fresh.workspace._id;
    const filter: Record<string, unknown> = { workspaceId };
    if (query.productId) {
      filter['product.productId'] = ObjectId.createFromHexString(query.productId);
    }
    if (query.warehouseId) {
      filter['warehouse.warehouseId'] = ObjectId.createFromHexString(query.warehouseId);
    }
    if (query.binId) {
      filter['bin.binId'] = ObjectId.createFromHexString(query.binId);
    }
    if (query.movementType) {
      filter.type = query.movementType;
    }
    if (query.from || query.to) {
      const range: Record<string, Date> = {};
      if (query.from) range.$gte = dayBoundary(query.from, false);
      if (query.to) range.$lte = dayBoundary(query.to, true);
      filter.postedAt = range;
    }
    if (query.q) {
      const escaped = query.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [
        { 'product.sku': regex },
        { 'product.name': regex },
        { 'warehouse.code': regex },
        { 'bin.code': regex },
        { 'source.reference': regex },
      ];
    }

    const dir = query.order === 'asc' ? 1 : -1;
    const collection = deps.db.collection<MovementRecord>('stock_movements');
    const [totalRows, rawPage] = await Promise.all([
      collection.countDocuments(filter, { session, timeoutMS: remaining() }),
      collection
        .find(filter, { session, timeoutMS: remaining() })
        .sort({ postedAt: dir, _id: dir })
        .skip((query.page - 1) * query.pageSize)
        .limit(query.pageSize)
        .toArray(),
    ]);

    const rows = rawPage.map(projectMovement);
    const visibleKeys = new Map<string, { productId: string; unit: string; warehouseId: string }>();
    for (const row of rows) {
      const key = `${row.product.productId}:${row.product.unit}:${row.warehouse.warehouseId}`;
      if (!visibleKeys.has(key)) {
        visibleKeys.set(key, {
          productId: row.product.productId,
          unit: row.product.unit,
          warehouseId: row.warehouse.warehouseId,
        });
      }
    }

    const groups: MovementSummary['groups'] = [];
    if (visibleKeys.size > 0) {
      const allMatching = await collection
        .find(
          {
            ...filter,
            'product.productId': {
              $in: [...new Set([...visibleKeys.values()].map((k) => ObjectId.createFromHexString(k.productId)))],
            },
          },
          {
            session,
            timeoutMS: remaining(),
            projection: {
              'product.productId': 1,
              'product.unit': 1,
              'warehouse.warehouseId': 1,
              quantityDelta: 1,
            },
          },
        )
        .toArray();
      const sums = new Map<string, number>();
      for (const rec of allMatching) {
        const key = `${rec.product.productId.toHexString()}:${rec.product.unit}:${rec.warehouse.warehouseId.toHexString()}`;
        if (!visibleKeys.has(key)) continue;
        sums.set(key, (sums.get(key) ?? 0) + signedNumber(rec.quantityDelta));
      }
      for (const [k, keyObj] of visibleKeys.entries()) {
        groups.push({ key: keyObj, netChange: sums.get(k) ?? 0 });
      }
    }

    return {
      rows,
      totalRows,
      summary: {
        matchingMovements: totalRows,
        totalsScope: 'visibleGroupsFullMatch',
        groups,
      },
    };
  });
}

export async function readMovement(
  deps: AccessDependencies,
  current: Parameters<typeof workspaceSnapshot>[1],
  movementId: ObjectId,
): Promise<Movement> {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const found = await deps.db
      .collection<MovementRecord>('stock_movements')
      .findOne(
        { _id: movementId, workspaceId: fresh.workspace._id },
        { session, timeoutMS: remaining() },
      );
    if (!found) throw new ApiProblem(404, 'NOT_FOUND', 'The stock movement was not found.');
    return projectMovement(found);
  });
}

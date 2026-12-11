import { creationSeed } from '../workspaces/domainIdentities.js';
import type { Action } from '@stockroom/contracts';
import type { ObjectId } from 'mongodb';
import { Long, MongoServerError, type Document } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import { CoreRetryableConflict } from '../../infrastructure/database/transactionRunner.js';
import { assertQty, assertRev } from '../../infrastructure/database/checkedPrimitives.js';
import { acquireProductControl, type ProductRecord } from '../products/productRepository.js';
import { markProductUnitUsed } from '../products/productService.js';
import {
  acquireWarehouseControl,
  acquireBinControl,
  type WarehouseRecord,
  type BinRecord,
} from '../warehouses/warehouseRepository.js';
import {
  balanceRecords,
  reservationRecords,
  type BalanceRecord,
  type ReservationRecord,
} from './postingModels.js';
import type { PostingAttempt } from './postingAuthority.js';

export function stockIntegrity(message: string): never {
  throw new ApiProblem(503, 'DATA_INTEGRITY', message);
}
export function stockLong(value: unknown): bigint {
  if (Long.isLong(value)) return value.toBigInt();
  if (typeof value === 'bigint') return value;
  return stockIntegrity('Stored stock values must use BSON Long.');
}
export function aggregateNumber(value: unknown): number {
  const raw =
    value && typeof value === 'object' && 'toString' in value
      ? String(value)
      : String(value ?? '0');
  if (!/^-?\d+$/.test(raw)) return stockIntegrity('The aggregate is not an exact integer.');
  const parsed = BigInt(raw);
  if (parsed < -9_007_199_254_740_991n || parsed > 9_007_199_254_740_991n)
    return stockIntegrity('The aggregate exceeds its supported range.');
  return Number(parsed);
}
export type StockSelection = {
  productId: ObjectId;
  warehouseId: ObjectId;
  binId: ObjectId;
  productRevision?: string;
  warehouseRevision?: string;
  binRevision?: string;
};
const eligible = Symbol('eligible stock tuple');
export type StockTuple = {
  readonly [eligible]: true;
  product: ProductRecord;
  warehouse: WarehouseRecord;
  bin: BinRecord;
};
function byId(a: ObjectId, b: ObjectId) {
  return a.toHexString().localeCompare(b.toHexString());
}
function checkRevision(
  value: { revision: Long; status: string } | null,
  expected: string | undefined,
  target: {
    kind: 'product' | 'warehouse' | 'bin';
    id: string;
    reference: string;
    parentId: string | null;
  },
): void {
  if (
    !value ||
    value.status !== 'active' ||
    (expected !== undefined && value.revision.toString() !== expected)
  )
    throw new ApiProblem(
      409,
      'MASTER_CHANGED',
      'A selected stock master changed. Review it again.',
      value && expected !== undefined && value.revision.toString() !== expected
        ? {
            kind: 'revision',
            target,
            expectedRevision: expected,
            currentRevision: value.revision.toString(),
          }
        : value
          ? { kind: 'state', target, currentStatus: value.status, allowedActions: [] }
          : null,
    );
}
function distinctIds(values: ObjectId[]): ObjectId[] {
  return [...new Map(values.map((id) => [id.toHexString(), id])).values()].sort(byId);
}

/** Acquire each master once, in the canonical product → warehouse → bin ordering. */
export async function admitStockTuples(
  context: PostingAttempt,
  selections: readonly StockSelection[],
  afterProducts?: () => Promise<void>,
): Promise<StockTuple[]> {
  if (!selections.length || selections.length > 200)
    throw new ApiProblem(422, 'INPUT_INVALID', 'Invalid stock selection size.');
  const products = new Map<string, ProductRecord>();
  const warehouses = new Map<string, WarehouseRecord>();
  const bins = new Map<string, BinRecord>();
  for (const id of distinctIds(selections.map((selection) => selection.productId))) {
    const row = await acquireProductControl(context.db, context.workspaceId, id, {
      session: context.session,
      timeoutMS: context.remaining(),
    });
    for (const selection of selections.filter((value) => value.productId.equals(id)))
      checkRevision(row, selection.productRevision, {
        kind: 'product',
        id: id.toHexString(),
        reference: row?.sku ?? id.toHexString(),
        parentId: null,
      });
    products.set(id.toHexString(), row!);
  }
  await afterProducts?.();
  for (const id of distinctIds(selections.map((selection) => selection.warehouseId))) {
    const row = await acquireWarehouseControl(context.db, context.workspaceId, id, {
      session: context.session,
      timeoutMS: context.remaining(),
    });
    for (const selection of selections.filter((value) => value.warehouseId.equals(id)))
      checkRevision(row, selection.warehouseRevision, {
        kind: 'warehouse',
        id: id.toHexString(),
        reference: row?.code ?? id.toHexString(),
        parentId: null,
      });
    warehouses.set(id.toHexString(), row!);
  }
  for (const id of distinctIds(selections.map((selection) => selection.binId))) {
    const matches = selections.filter((value) => value.binId.equals(id));
    const parent = matches[0]!.warehouseId;
    if (matches.some((selection) => !selection.warehouseId.equals(parent)))
      throw new ApiProblem(422, 'RELATIONSHIP_INVALID', 'A bin cannot belong to two warehouses.');
    const row = await acquireBinControl(
      context.db,
      context.workspaceId,
      id,
      { session: context.session, timeoutMS: context.remaining() },
      parent,
    );
    for (const selection of matches)
      checkRevision(row, selection.binRevision, {
        kind: 'bin',
        id: id.toHexString(),
        reference: row?.code ?? id.toHexString(),
        parentId: parent.toHexString(),
      });
    if (!row?.warehouseId.equals(parent))
      throw new ApiProblem(
        422,
        'RELATIONSHIP_INVALID',
        'The selected bin does not belong to its warehouse.',
      );
    bins.set(id.toHexString(), row);
  }
  return selections.map((selection) => ({
    [eligible]: true,
    product: products.get(selection.productId.toHexString())!,
    warehouse: warehouses.get(selection.warehouseId.toHexString())!,
    bin: bins.get(selection.binId.toHexString())!,
  }));
}

const usedByAttempt = new WeakMap<PostingAttempt, Set<string>>();
export async function markTupleUnitUsed(context: PostingAttempt, tuple: StockTuple): Promise<void> {
  const used = usedByAttempt.get(context) ?? new Set<string>();
  usedByAttempt.set(context, used);
  const id = tuple.product._id.toHexString();
  if (used.has(id)) return;
  await markProductUnitUsed(
    {
      db: context.db,
      workspaceId: context.workspaceId,
      session: context.session,
      remaining: context.remaining,
    },
    tuple.product,
    context.actor,
    context.now,
  );
  used.add(id);
}
function tupleFilter(context: PostingAttempt, tuple: StockTuple) {
  if (
    tuple[eligible] !== true ||
    !tuple.product.workspaceId.equals(context.workspaceId) ||
    !tuple.warehouse.workspaceId.equals(context.workspaceId) ||
    !tuple.bin.workspaceId.equals(context.workspaceId) ||
    !tuple.bin.warehouseId.equals(tuple.warehouse._id)
  )
    return stockIntegrity('Stock tuple authority or parent is inconsistent.');
  return {
    workspaceId: context.workspaceId,
    productId: tuple.product._id,
    warehouseId: tuple.warehouse._id,
    binId: tuple.bin._id,
  };
}
export async function readStockBalance(
  context: PostingAttempt,
  tuple: StockTuple,
): Promise<BalanceRecord | null> {
  return balanceRecords(context.db).findOne(tupleFilter(context, tuple), {
    session: context.session,
    timeoutMS: context.remaining(),
  });
}
export async function materializeStockBalance(
  context: PostingAttempt,
  tuple: StockTuple,
  prospectiveId: ObjectId,
): Promise<BalanceRecord> {
  const existing = await readStockBalance(context, tuple);
  if (existing) return existing;
  const row: BalanceRecord = {
    _id: prospectiveId,
    schemaVersion: 1,
    ...tupleFilter(context, tuple),
    createdAt: context.now,
    createdBy: context.actor,
    updatedAt: context.now,
    updatedBy: context.actor,
    seed: creationSeed(prospectiveId),
    revision: Long.ONE,
    controlRevision: Long.ONE,
    onHand: Long.ZERO,
    reserved: Long.ZERO,
    firstUse: null,
  };
  try {
    await balanceRecords(context.db).insertOne(row, {
      session: context.session,
      timeoutMS: context.remaining(),
    });
  } catch (error) {
    if (
      error instanceof MongoServerError &&
      error.code === 11000 &&
      error.keyPattern?.productId &&
      error.keyPattern?.binId
    )
      throw new CoreRetryableConflict('Balance first-use contention');
    throw error;
  }
  await markTupleUnitUsed(context, tuple);
  return row;
}

/** Complete active commitment sum and source/accepted-confirmation relations, never a page sum. */
export async function assertBalanceCommitments(
  context: PostingAttempt,
  balance: BalanceRecord,
): Promise<void> {
  const pipeline: Document[] = [
    { $match: { workspaceId: context.workspaceId, balanceId: balance._id, status: 'active' } },
    {
      $lookup: {
        from: 'sales_orders',
        let: { orderId: '$salesOrderId' },
        pipeline: [
          { $match: { workspaceId: context.workspaceId, $expr: { $eq: ['$_id', '$$orderId'] } } },
        ],
        as: 'orders',
      },
    },
    {
      $lookup: {
        from: 'posting_operations',
        let: {
          operationId: '$confirmationOperationId',
          orderId: '$salesOrderId',
          reservationId: '$_id',
        },
        pipeline: [
          {
            $match: {
              workspaceId: context.workspaceId,
              action: 'sales.confirm',
              status: 'accepted',
              'source.type': 'salesOrder',
              $expr: {
                $and: [
                  { $eq: ['$_id', '$$operationId'] },
                  { $eq: ['$source.id', '$$orderId'] },
                  { $in: ['$$reservationId', '$result.reservationIds'] },
                ],
              },
            },
          },
        ],
        as: 'confirmations',
      },
    },
    {
      $set: {
        order: { $arrayElemAt: ['$orders', 0] },
        confirmation: { $arrayElemAt: ['$confirmations', 0] },
      },
    },
    {
      $set: {
        provenance: {
          $and: [
            { $eq: ['$order.confirmed.operationId', '$confirmationOperationId'] },
            { $eq: ['$order.warehouse.warehouseId', '$warehouseId'] },
            { $eq: ['$createdAt', '$confirmation.acceptedAt'] },
            { $eq: ['$createdBy', '$confirmation.createdBy'] },
            { $eq: [{ $type: '$quantity' }, 'long'] },
            { $gt: ['$quantity', 0] },
            { $lte: ['$quantity', Long.fromNumber(1_000_000_000)] },
          ],
        },
      },
    },
    {
      $set: {
        valid: {
          $and: [
            { $eq: ['$productId', balance.productId] },
            { $eq: ['$warehouseId', balance.warehouseId] },
            { $eq: ['$binId', balance.binId] },
            { $eq: [{ $size: '$orders' }, 1] },
            { $eq: [{ $size: '$confirmations' }, 1] },
            { $in: ['$order.status', ['confirmed', 'picked']] },
            {
              $eq: [
                {
                  $size: {
                    $filter: {
                      input: { $ifNull: ['$order.allocations', []] },
                      as: 'allocation',
                      cond: {
                        $and: [
                          { $eq: ['$$allocation.allocationId', '$allocationId'] },
                          { $eq: ['$$allocation.reservationId', '$_id'] },
                          { $eq: ['$$allocation.salesOrderLineId', '$salesOrderLineId'] },
                          { $eq: ['$$allocation.productId', '$productId'] },
                          { $eq: ['$$allocation.balanceId', '$balanceId'] },
                          { $eq: ['$$allocation.bin.binId', '$binId'] },
                          { $eq: ['$$allocation.quantity', '$quantity'] },
                        ],
                      },
                    },
                  },
                },
                1,
              ],
            },
          ],
        },
      },
    },
    {
      $group: {
        _id: null,
        quantity: { $sum: { $toDecimal: '$quantity' } },
        invalid: { $sum: { $cond: [{ $and: ['$valid', '$provenance'] }, 0, 1] } },
      },
    },
  ];
  const summaries = await reservationRecords(context.db)
    .aggregate<{ quantity: unknown; invalid: number }>(pipeline, {
      session: context.session,
      maxTimeMS: context.remaining(),
    })
    .toArray();
  const summary = summaries[0];
  if (
    (summary?.invalid ?? 0) !== 0 ||
    BigInt(aggregateNumber(summary?.quantity)) !== stockLong(balance.reserved)
  )
    stockIntegrity('Reservations do not reconcile to the affected balance.');
}
const ownProof = Symbol('own reservation proof');
type ReservationProof = {
  [ownProof]: true;
  context: PostingAttempt;
  balanceId: ObjectId;
  quantity: bigint;
};
export type BalanceChange =
  | { kind: 'intake' | 'reserve' | 'dispatch'; quantity: bigint }
  | { kind: 'release' | 'ship'; quantity: bigint; proof: ReservationProof }
  | {
      kind: 'count';
      counted: bigint;
      snapshotRevision: string;
      snapshotOnHand: bigint;
      snapshotReserved: bigint;
    }
  | { kind: 'control' };
const changedByAttempt = new WeakMap<PostingAttempt, Set<string>>();
export async function changeStockBalance(
  context: PostingAttempt,
  balance: BalanceRecord,
  change: BalanceChange,
  firstUse?: { action: Action; operationId: ObjectId },
): Promise<BalanceRecord> {
  const changed = changedByAttempt.get(context) ?? new Set<string>();
  changedByAttempt.set(context, changed);
  if (changed.has(balance._id.toHexString()))
    stockIntegrity('Combine scope and effect into one balance change per command.');
  if (!balance.workspaceId.equals(context.workspaceId))
    stockIntegrity('The balance is outside the authorized workspace.');
  const h = assertQty(stockLong(balance.onHand));
  const r = assertQty(stockLong(balance.reserved));
  if (r > h) stockIntegrity('Reserved stock exceeds on hand.');
  assertRev(stockLong(balance.revision));
  assertRev(stockLong(balance.controlRevision));
  await assertBalanceCommitments(context, balance);
  let nextH = h;
  let nextR = r;
  const inequality: Document = {};
  if (change.kind === 'count') {
    if (
      balance.revision.toString() !== change.snapshotRevision ||
      h !== change.snapshotOnHand ||
      r !== change.snapshotReserved
    )
      throw new ApiProblem(409, 'COUNT_STALE', 'The captured stock changed. Review or recount.');
    nextH = assertQty(change.counted);
    if (nextH < r)
      throw new ApiProblem(
        409,
        'RESERVATION_FLOOR',
        'The counted stock is below committed reservations.',
      );
    inequality.onHand = balance.onHand;
  } else if (change.kind !== 'control') {
    const q = assertQty(change.quantity);
    if (q === 0n)
      throw new ApiProblem(422, 'INPUT_INVALID', 'A stock change must use positive whole units.');
    if (change.kind === 'intake') {
      if (h > 1_000_000_000n - q)
        throw new ApiProblem(422, 'INPUT_INVALID', 'The quantity exceeds stock capacity.');
      nextH += q;
      inequality.$expr = { $lte: ['$onHand', Long.fromBigInt(1_000_000_000n - q)] };
    }
    if (change.kind === 'reserve' || change.kind === 'dispatch') {
      if (h - r < q)
        throw new ApiProblem(409, 'STOCK_SHORTAGE', 'Available stock is insufficient.');
      inequality.$expr = { $gte: [{ $subtract: ['$onHand', '$reserved'] }, Long.fromBigInt(q)] };
      if (change.kind === 'reserve') nextR += q;
      else nextH -= q;
    }
    if (change.kind === 'release' || change.kind === 'ship') {
      if (
        change.proof[ownProof] !== true ||
        change.proof.context !== context ||
        !change.proof.balanceId.equals(balance._id) ||
        change.proof.quantity !== q ||
        r < q ||
        (change.kind === 'ship' && h < q)
      )
        stockIntegrity('The source does not own these exact reservations.');
      nextR -= q;
      if (change.kind === 'ship') nextH -= q;
    }
  }
  const revision =
    change.kind === 'control'
      ? balance.revision
      : Long.fromBigInt(assertRev(stockLong(balance.revision) + 1n));
  const controlRevision = Long.fromBigInt(assertRev(stockLong(balance.controlRevision) + 1n));
  const allowedFirstUse = [
    'opening.post',
    'purchase.receive',
    'sales.confirm',
    'transfer.dispatch',
    'transfer.receive',
    'count.post',
  ];
  if (firstUse && (change.kind === 'control' || !allowedFirstUse.includes(firstUse.action)))
    stockIntegrity('This action cannot establish balance first use.');
  const use = balance.firstUse ?? (firstUse ? { ...firstUse, at: context.now } : null);
  const material =
    change.kind === 'control' ? {} : { updatedAt: context.now, updatedBy: context.actor };
  const result = await balanceRecords(context.db).updateOne(
    {
      _id: balance._id,
      workspaceId: context.workspaceId,
      productId: balance.productId,
      warehouseId: balance.warehouseId,
      binId: balance.binId,
      onHand: balance.onHand,
      reserved: balance.reserved,
      revision: balance.revision,
      controlRevision: balance.controlRevision,
      ...inequality,
    },
    {
      $set: {
        onHand: Long.fromBigInt(assertQty(nextH)),
        reserved: Long.fromBigInt(assertQty(nextR)),
        revision,
        controlRevision,
        firstUse: use,
        ...material,
      },
    },
    { session: context.session, timeoutMS: context.remaining() },
  );
  if (result.matchedCount !== 1 || result.modifiedCount !== 1)
    throw new CoreRetryableConflict('Balance baseline contention');
  changed.add(balance._id.toHexString());
  return {
    ...balance,
    ...material,
    onHand: Long.fromBigInt(nextH),
    reserved: Long.fromBigInt(nextR),
    revision,
    controlRevision,
    firstUse: use,
  };
}

export type ReservationAllocation = {
  reservationId: ObjectId;
  allocationId: ObjectId;
  salesOrderLineId: ObjectId;
  balance: BalanceRecord;
  quantity: bigint;
};
function sortedAllocations(items: readonly ReservationAllocation[]) {
  return [...items].sort(
    (a, b) =>
      byId(a.balance.productId, b.balance.productId) ||
      byId(a.balance.binId, b.balance.binId) ||
      byId(a.reservationId, b.reservationId),
  );
}
export async function createStockReservations(
  context: PostingAttempt,
  salesOrderId: ObjectId,
  operationId: ObjectId,
  allocations: readonly ReservationAllocation[],
): Promise<void> {
  if (
    !allocations.length ||
    allocations.length > 200 ||
    new Set(allocations.map((item) => item.reservationId.toHexString())).size !==
      allocations.length ||
    new Set(allocations.map((item) => item.allocationId.toHexString())).size !==
      allocations.length ||
    new Set(allocations.map((item) => `${item.salesOrderLineId}:${item.balance.binId}`)).size !==
      allocations.length
  )
    stockIntegrity('Invalid full reservation plan.');
  for (const allocation of sortedAllocations(allocations)) {
    const balance = allocation.balance;
    await changeStockBalance(
      context,
      balance,
      { kind: 'reserve', quantity: allocation.quantity },
      { action: 'sales.confirm', operationId },
    );
    const record: ReservationRecord = {
      _id: allocation.reservationId,
      schemaVersion: 1,
      workspaceId: context.workspaceId,
      seed: creationSeed(allocation.reservationId),
      createdAt: context.now,
      createdBy: context.actor,
      updatedAt: context.now,
      updatedBy: context.actor,
      revision: Long.ONE,
      salesOrderId,
      salesOrderLineId: allocation.salesOrderLineId,
      allocationId: allocation.allocationId,
      productId: balance.productId,
      warehouseId: balance.warehouseId,
      binId: balance.binId,
      balanceId: balance._id,
      quantity: Long.fromBigInt(allocation.quantity),
      status: 'active',
      confirmationOperationId: operationId,
      terminal: null,
    };
    await reservationRecords(context.db).insertOne(record, {
      session: context.session,
      timeoutMS: context.remaining(),
    });
  }
}
export async function finishOwnReservations(
  context: PostingAttempt,
  salesOrderId: ObjectId,
  operationId: ObjectId,
  kind: 'ship' | 'release',
  expected: readonly {
    reservationId: ObjectId;
    allocationId: ObjectId;
    salesOrderLineId: ObjectId;
    productId: ObjectId;
    warehouseId: ObjectId;
    binId: ObjectId;
    balanceId: ObjectId;
    quantity: bigint;
    revision: string;
  }[],
): Promise<void> {
  if (kind === 'ship' && expected.length === 0)
    stockIntegrity('Shipment requires its complete own-reservation set.');
  const rows = await reservationRecords(context.db)
    .find(
      { workspaceId: context.workspaceId, salesOrderId, status: 'active' },
      { session: context.session, timeoutMS: context.remaining() },
    )
    .limit(201)
    .toArray();
  if (
    rows.length > 200 ||
    rows.length !== expected.length ||
    new Set(expected.map((item) => item.reservationId.toHexString())).size !== expected.length
  )
    stockIntegrity('The complete own-reservation set must match the source.');
  const byBalance = new Map<string, ReservationRecord[]>();
  for (const row of rows) {
    const item = expected.find((candidate) => candidate.reservationId.equals(row._id));
    if (
      !item ||
      !row.allocationId.equals(item.allocationId) ||
      !row.salesOrderLineId.equals(item.salesOrderLineId) ||
      !row.productId.equals(item.productId) ||
      !row.warehouseId.equals(item.warehouseId) ||
      !row.binId.equals(item.binId) ||
      !row.balanceId.equals(item.balanceId) ||
      stockLong(row.quantity) !== item.quantity ||
      row.revision.toString() !== item.revision
    )
      stockIntegrity('An own reservation no longer matches its frozen allocation.');
    const key = row.balanceId.toHexString();
    byBalance.set(key, [...(byBalance.get(key) ?? []), row]);
  }
  const groups = [...byBalance.values()].sort(
    (a, b) => byId(a[0]!.productId, b[0]!.productId) || byId(a[0]!.binId, b[0]!.binId),
  );
  for (const group of groups) {
    const row = group[0]!;
    const balance = await balanceRecords(context.db).findOne(
      {
        _id: row.balanceId,
        workspaceId: context.workspaceId,
        productId: row.productId,
        warehouseId: row.warehouseId,
        binId: row.binId,
      },
      { session: context.session, timeoutMS: context.remaining() },
    );
    if (!balance) stockIntegrity('The reservation balance is missing.');
    const quantity = group.reduce((total, item) => total + stockLong(item.quantity), 0n);
    await changeStockBalance(context, balance, {
      kind,
      quantity,
      proof: { [ownProof]: true, context, balanceId: balance._id, quantity },
    });
  }
  for (const row of [...rows].sort(
    (a, b) =>
      byId(a.salesOrderLineId, b.salesOrderLineId) || byId(a.binId, b.binId) || byId(a._id, b._id),
  )) {
    const result = await reservationRecords(context.db).updateOne(
      {
        _id: row._id,
        workspaceId: context.workspaceId,
        salesOrderId,
        salesOrderLineId: row.salesOrderLineId,
        allocationId: row.allocationId,
        productId: row.productId,
        warehouseId: row.warehouseId,
        binId: row.binId,
        balanceId: row.balanceId,
        quantity: row.quantity,
        confirmationOperationId: row.confirmationOperationId,
        status: 'active',
        revision: row.revision,
      },
      {
        $set: {
          status: kind === 'ship' ? 'consumed' : 'released',
          terminal: { operationId, at: context.now, actor: context.actor },
          revision: Long.fromBigInt(assertRev(stockLong(row.revision) + 1n)),
          updatedAt: context.now,
          updatedBy: context.actor,
        },
      },
      { session: context.session, timeoutMS: context.remaining() },
    );
    if (result.matchedCount !== 1 || result.modifiedCount !== 1)
      throw new CoreRetryableConflict('Reservation transition contention');
  }
}

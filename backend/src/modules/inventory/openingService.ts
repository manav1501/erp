import { creationSeed } from '../workspaces/domainIdentities.js';
import { Long, ObjectId } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import { ownerCollections } from '../auth/ownerRepository.js';
import {
  acquirePostingControls,
  type PostingAttempt,
  type PostingAuthority,
} from './postingAuthority.js';
import {
  executePosting,
  type PostingAcceptance,
  type PostingAdapter,
} from './postingCoordinator.js';
import type { FrozenPosting } from './postingIntent.js';
import {
  admitStockTuples,
  changeStockBalance,
  materializeStockBalance,
  markTupleUnitUsed,
  readStockBalance,
  stockLong,
  type StockTuple,
} from './inventoryKernel.js';
import {
  humanReference,
  movementRecords,
  type BalanceRecord,
  type OpeningLine,
  type StoredSource,
} from './postingModels.js';

export function stockSnapshots(tuple: StockTuple) {
  return {
    product: {
      productId: tuple.product._id,
      productRevision: tuple.product.revision,
      sku: tuple.product.sku,
      name: tuple.product.name,
      nameKey: tuple.product.nameKey,
      unit: tuple.product.unit,
    },
    warehouse: {
      warehouseId: tuple.warehouse._id,
      code: tuple.warehouse.code,
      name: tuple.warehouse.name,
    },
    bin: {
      binId: tuple.bin._id,
      warehouseId: tuple.warehouse._id,
      code: tuple.bin.code,
      name: tuple.bin.name,
    },
  };
}

/** Preserve the first permanent provenance; currency controls are already owned. */
export async function lockPostingCurrency(
  context: PostingAttempt,
  operationId: ObjectId,
  source: StoredSource,
): Promise<void> {
  if (context.workspace.currencyLock) return;
  const lock = { operationId, source, at: context.now, actor: context.actor };
  const update = await ownerCollections(context.db).workspaces.updateOne(
    {
      _id: context.workspaceId,
      currencyControlRevision: context.workspace.currencyControlRevision,
      currencyLock: null,
    },
    { $set: { currencyLock: lock } },
    { session: context.session, timeoutMS: context.remaining() },
  );
  if (update.matchedCount !== 1 || update.modifiedCount !== 1)
    throw new ApiProblem(503, 'DATA_INTEGRITY', 'The first currency use could not be recorded.');
  context.workspace.currencyLock = lock;
}

/** Exact tuple history and live dependencies, observed under the shared master fences. */
async function requireVirgin(
  context: PostingAttempt,
  tuple: StockTuple,
  balance: BalanceRecord | null,
): Promise<void> {
  const productId = tuple.product._id;
  const warehouseId = tuple.warehouse._id;
  const binId = tuple.bin._id;
  const blocked = () =>
    new ApiProblem(
      409,
      'STATE_CONFLICT',
      'Opening requires a never-used stock tuple without open operational dependencies.',
    );
  if (
    balance &&
    (stockLong(balance.onHand) !== 0n ||
      stockLong(balance.reserved) !== 0n ||
      balance.firstUse !== null)
  )
    throw blocked();
  const scope = { workspaceId: context.workspaceId };
  const checks = [
    {
      collection: 'stock_movements',
      filter: { 'product.productId': productId, 'bin.binId': binId },
    },
    { collection: 'reservations', filter: { productId, binId } },
    {
      collection: 'posting_operations',
      filter: {
        action: 'opening.post',
        'opening.lines': { $elemMatch: { 'product.productId': productId, 'bin.binId': binId } },
      },
    },
    {
      collection: 'stock_counts',
      filter: {
        'bin.binId': binId,
        status: { $in: ['draft', 'reviewed', 'posted'] },
        'lines.product.productId': productId,
      },
    },
    {
      collection: 'sales_orders',
      filter: {
        'warehouse.warehouseId': warehouseId,
        allocations: { $elemMatch: { productId, 'bin.binId': binId } },
      },
    },
    {
      collection: 'receipts',
      filter: {
        'warehouse.warehouseId': warehouseId,
        lines: { $elemMatch: { 'product.productId': productId, 'placements.bin.binId': binId } },
      },
    },
    {
      collection: 'transfers',
      filter: {
        status: { $ne: 'cancelled' },
        lines: {
          $elemMatch: {
            'product.productId': productId,
            $or: [
              { 'sourceAllocations.bin.binId': binId },
              { 'destinationPlacements.bin.binId': binId },
            ],
          },
        },
      },
    },
  ];
  for (const check of checks) {
    if (
      await context.db
        .collection(check.collection)
        .findOne(
          { ...scope, ...check.filter },
          { session: context.session, timeoutMS: context.remaining(), projection: { _id: 1 } },
        )
    )
      throw blocked();
  }
}

type PreparedOpening = { tuples: StockTuple[]; balances: (BalanceRecord | null)[] };
const openingAdapter: PostingAdapter<'opening.post', PreparedOpening> = {
  action: 'opening.post',
  prepare: async (context, frozen) => {
    await acquirePostingControls(context, { currency: true });
    const tuples = await admitStockTuples(
      context,
      frozen.input.lines.map((line) => ({
        productId: new ObjectId(line.product.productId),
        productRevision: line.product.expectedRevision,
        warehouseId: new ObjectId(line.warehouse.warehouseId),
        warehouseRevision: line.warehouse.expectedRevision,
        binId: new ObjectId(line.bin.binId),
        binRevision: line.bin.expectedRevision,
      })),
    );
    const balances: (BalanceRecord | null)[] = [];
    for (const tuple of tuples) {
      if (
        tuple.product.currency.code !== context.workspace.currency.code ||
        tuple.product.currency.minorUnit !== context.workspace.currency.minorUnit
      )
        throw new ApiProblem(
          503,
          'DATA_INTEGRITY',
          'The selected product uses a different workspace currency.',
        );
      const balance = await readStockBalance(context, tuple);
      await requireVirgin(context, tuple, balance);
      balances.push(balance);
    }
    return { tuples, balances };
  },
  apply: async (context, frozen, prepared) => {
    const source: StoredSource = {
      type: 'opening',
      id: frozen.operationId,
      reference: humanReference('OP', frozen.operationId),
    };
    const lines: OpeningLine[] = [];
    const movementIds: ObjectId[] = [];
    // Freeze descriptive snapshots before the once-per-product unit-lock revision change.
    const snapshots = prepared.tuples.map(stockSnapshots);
    const ordered = prepared.tuples
      .map((tuple, index) => ({ tuple, index }))
      .sort(
        (a, b) =>
          a.tuple.product._id.toHexString().localeCompare(b.tuple.product._id.toHexString()) ||
          a.tuple.bin._id.toHexString().localeCompare(b.tuple.bin._id.toHexString()),
      );
    const outcomes = new Map<number, { balance: BalanceRecord; movementId: ObjectId }>();
    for (const { tuple, index } of ordered) {
      const input = frozen.input.lines[index]!;
      const balance =
        prepared.balances[index] ??
        (await materializeStockBalance(context, tuple, frozen.balanceIds[index]!));
      await markTupleUnitUsed(context, tuple);
      const changed = await changeStockBalance(
        context,
        balance,
        { kind: 'intake', quantity: BigInt(input.quantity) },
        { action: 'opening.post', operationId: frozen.operationId },
      );
      const movementId = frozen.effectIds[index]!;
      const lineId = new ObjectId(input.lineId);
      await movementRecords(context.db).insertOne(
        {
          _id: movementId,
          schemaVersion: 1,
          workspaceId: context.workspaceId,
          createdAt: context.now,
          createdBy: context.actor,
          seed: creationSeed(movementId),
          operationId: frozen.operationId,
          source,
          sourceLineId: lineId,
          contributionId: lineId,
          leg: 'opening',
          type: 'opening',
          ...snapshots[index]!,
          balanceId: changed._id,
          quantityDelta: Long.fromString(input.quantity),
          reason: frozen.input.reason,
          counterpartWarehouse: null,
          postedAt: context.now,
        },
        { session: context.session, timeoutMS: context.remaining() },
      );
      outcomes.set(index, { balance: changed, movementId });
    }
    for (let index = 0; index < frozen.input.lines.length; index++) {
      const input = frozen.input.lines[index]!;
      const outcome = outcomes.get(index)!;
      lines.push({
        lineId: new ObjectId(input.lineId),
        ...snapshots[index]!,
        balanceId: outcome.balance._id,
        quantity: Long.fromString(input.quantity),
      });
      movementIds.push(outcome.movementId);
    }
    await lockPostingCurrency(context, frozen.operationId, source);
    return {
      source,
      opening: { reference: source.reference, reason: frozen.input.reason, lines },
      result: {
        sourceRevision: null,
        sourceStatus: null,
        receiptId: null,
        shipmentId: null,
        movementIds,
        reservationIds: [],
        salesOrderEventId: null,
      },
    };
  },
};

/** Internal only. No startup/seed visit/HTTP path invokes this function implicitly. */
export function postOpeningStock(
  authority: PostingAuthority,
  frozen: FrozenPosting<'opening.post'>,
): Promise<PostingAcceptance> {
  if (authority.actorKind === 'owner')
    throw new ApiProblem(
      403,
      'INPUT_INVALID',
      'Opening is restricted to trusted operator or seed use.',
    );
  return executePosting(authority, frozen, openingAdapter);
}

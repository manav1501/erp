import { creationSeed } from '../workspaces/domainIdentities.js';
import { performance } from 'node:perf_hooks';
import {
  AcceptedOperationSchema,
  ACTION_SOURCE_TYPES,
  type Action,
  type AcceptedOperation,
  type PublicAction,
} from '@stockroom/contracts';
import { BSON, Long, MongoServerError, ObjectId, type Filter } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import {
  observePosting,
  postingAttempt,
  type PostingAttempt,
  type PostingAuthority,
} from './postingAuthority.js';
import {
  acceptedRecords,
  type AcceptedRecord,
  type StoredResult,
  type StoredSource,
  type OpeningSource,
} from './postingModels.js';
import { verifyFrozenPosting, type FrozenPosting } from './postingIntent.js';

export function projectAccepted(record: AcceptedRecord): AcceptedOperation {
  return AcceptedOperationSchema.parse({
    operationId: record._id.toHexString(),
    action: record.action,
    source: {
      type: record.source.type,
      id: record.source.id.toHexString(),
      reference: record.source.reference,
    },
    acceptedAt: record.acceptedAt.toISOString(),
    result: {
      sourceRevision: record.result.sourceRevision?.toString() ?? null,
      sourceStatus: record.result.sourceStatus,
      receiptId: record.result.receiptId?.toHexString() ?? null,
      shipmentId: record.result.shipmentId?.toHexString() ?? null,
      movementIds: record.result.movementIds.map((id) => id.toHexString()),
      reservationIds: record.result.reservationIds.map((id) => id.toHexString()),
      salesOrderEventId: record.result.salesOrderEventId?.toHexString() ?? null,
    },
  });
}
const SOURCE_COLLECTIONS = {
  purchaseOrder: 'purchase_orders',
  salesOrder: 'sales_orders',
  transfer: 'transfers',
  stockCount: 'stock_counts',
} as const;
export async function scopedActionSource(
  context: PostingAttempt,
  action: PublicAction,
  sourceId: string,
  lookup = false,
): Promise<StoredSource> {
  const family = ACTION_SOURCE_TYPES[action];
  const row = await context.db
    .collection<{ _id: ObjectId; workspaceId: ObjectId; reference: string }>(
      SOURCE_COLLECTIONS[family],
    )
    .findOne(
      { _id: new ObjectId(sourceId), workspaceId: context.workspaceId },
      {
        session: context.session,
        timeoutMS: context.remaining(),
        projection: { _id: 1, workspaceId: 1, reference: 1 },
      },
    );
  if (!row)
    throw new ApiProblem(
      404,
      lookup ? 'RESULT_NOT_FOUND' : 'NOT_FOUND',
      'The operation source was not found.',
      null,
      'notApplicable',
    );
  const prefixes = {
    purchaseOrder: 'PO',
    salesOrder: 'SO',
    transfer: 'TR',
    stockCount: 'CT',
  } as const;
  if (row.reference !== `${prefixes[family]}-${row._id.toHexString().toUpperCase()}`)
    throw new ApiProblem(
      503,
      'DATA_INTEGRITY',
      'The operation source is inconsistent.',
      null,
      'notApplicable',
    );
  return { type: family, id: row._id, reference: row.reference };
}
function keyFilter(frozen: FrozenPosting): Filter<AcceptedRecord> {
  return {
    workspaceId: new ObjectId(frozen.workspaceId),
    action: frozen.action,
    operationKey: frozen.operationKey,
  };
}
function validateMatch(record: AcceptedRecord, frozen: FrozenPosting): void {
  if (
    record.intentVersion !== frozen.intentVersion ||
    record.intentDigest !== frozen.intentDigest ||
    record.source.id.toHexString() !== frozen.sourceId ||
    record.source.type !== ACTION_SOURCE_TYPES[frozen.action]
  )
    throw new ApiProblem(409, 'KEY_REUSE', 'This operation key is bound to a different intent.');
}
async function matchingEvidence(
  context: PostingAttempt,
  frozen: FrozenPosting,
): Promise<AcceptedRecord | null> {
  if (frozen.action !== 'opening.post')
    await scopedActionSource(context, frozen.action, frozen.sourceId);
  const record = await acceptedRecords(context.db).findOne(keyFilter(frozen), {
    session: context.session,
    timeoutMS: context.remaining(),
  });
  if (record) validateMatch(record, frozen);
  return record;
}
class ReplayObserved extends Error {}
async function alreadyPostedContext(context: PostingAttempt, frozen: FrozenPosting) {
  if (frozen.action === 'opening.post') return null;
  const kind = ACTION_SOURCE_TYPES[frozen.action];
  const row = await context.db
    .collection<{ _id: ObjectId; status: string; reference: string }>(SOURCE_COLLECTIONS[kind])
    .findOne(
      { _id: new ObjectId(frozen.sourceId), workspaceId: context.workspaceId },
      {
        session: context.session,
        timeoutMS: context.remaining(),
        projection: { _id: 1, status: 1, reference: 1 },
      },
    );
  if (!row || typeof row.status !== 'string' || !row.status.length || row.status.length > 24)
    throw new ApiProblem(503, 'DATA_INTEGRITY', 'The accepted source context is inconsistent.');
  return {
    kind: 'state',
    target: { kind, id: row._id.toHexString(), reference: row.reference, parentId: null },
    currentStatus: row.status,
    allowedActions: [],
  };
}

/** Bounded current-attempt relations; required history cannot be replaced by a claimed result ID. */
async function validateRequiredEffects(
  context: PostingAttempt,
  frozen: FrozenPosting,
  record: AcceptedRecord,
): Promise<void> {
  const result = record.result;
  const read = () => ({ session: context.session, timeoutMS: context.remaining() });
  const fail = (): never => {
    throw new ApiProblem(
      503,
      'DATA_INTEGRITY',
      'Required accepted source/effect provenance is incomplete.',
    );
  };
  if (frozen.action !== 'opening.post') {
    const family = ACTION_SOURCE_TYPES[frozen.action];
    const source = await context.db
      .collection(SOURCE_COLLECTIONS[family], { promoteLongs: false })
      .findOne(
        {
          _id: record.source.id,
          workspaceId: context.workspaceId,
          revision: result.sourceRevision,
          status: result.sourceStatus,
        },
        { ...read(), projection: { _id: 1 } },
      );
    if (!source) fail();
  } else if (!record.opening || record.opening.lines.length !== result.movementIds.length) fail();
  const physical = {
    'opening.post': {
      type: 'opening',
      leg: 'opening',
      sourceType: 'opening',
      sourceId: record.source.id,
      positive: true,
    },
    'purchase.receive': {
      type: 'purchaseReceipt',
      leg: 'receipt',
      sourceType: 'receipt',
      sourceId: result.receiptId,
      positive: true,
    },
    'sales.ship': {
      type: 'salesShipment',
      leg: 'shipment',
      sourceType: 'shipment',
      sourceId: result.shipmentId,
      positive: false,
    },
    'transfer.dispatch': {
      type: 'transferDispatch',
      leg: 'dispatch',
      sourceType: 'transfer',
      sourceId: record.source.id,
      positive: false,
    },
    'transfer.receive': {
      type: 'transferReceipt',
      leg: 'transferReceipt',
      sourceType: 'transfer',
      sourceId: record.source.id,
      positive: true,
    },
    'count.post': {
      type: 'countAdjustment',
      leg: 'adjustment',
      sourceType: 'stockCount',
      sourceId: record.source.id,
      positive: null,
    },
  } as const;
  const physicalRule =
    frozen.action in physical ? physical[frozen.action as keyof typeof physical] : null;
  if (
    (!physicalRule && result.movementIds.length) ||
    (physicalRule && frozen.action !== 'count.post' && !result.movementIds.length)
  )
    fail();
  if (physicalRule && result.movementIds.length) {
    const count = await context.db.collection('stock_movements').countDocuments(
      {
        workspaceId: context.workspaceId,
        _id: { $in: result.movementIds },
        operationId: frozen.operationId,
        type: physicalRule.type,
        leg: physicalRule.leg,
        'source.type': physicalRule.sourceType,
        'source.id': physicalRule.sourceId,
        createdAt: context.now,
        postedAt: context.now,
        createdBy: context.actor,
        quantityDelta:
          physicalRule.positive === null
            ? { $ne: Long.ZERO }
            : physicalRule.positive
              ? { $gt: Long.ZERO }
              : { $lt: Long.ZERO },
      },
      read(),
    );
    if (count !== result.movementIds.length) fail();
  }
  for (const [collection, id, parent] of [
    ['receipts', result.receiptId, 'purchaseOrderId'],
    ['shipments', result.shipmentId, 'salesOrderId'],
  ] as const) {
    if (
      id &&
      !(await context.db.collection(collection).findOne(
        {
          _id: id,
          workspaceId: context.workspaceId,
          operationId: frozen.operationId,
          [parent]: record.source.id,
          postedAt: context.now,
          createdAt: context.now,
          createdBy: context.actor,
        },
        { ...read(), projection: { _id: 1 } },
      ))
    )
      fail();
  }
  if (result.salesOrderEventId) {
    const eventType = {
      'sales.confirm': 'confirmed',
      'sales.pick': 'picked',
      'sales.cancel': 'cancelled',
      'sales.ship': 'shipped',
    } as const;
    if (
      !frozen.action.startsWith('sales.') ||
      !(await context.db.collection('sales_order_events').findOne(
        {
          _id: result.salesOrderEventId,
          workspaceId: context.workspaceId,
          salesOrderId: record.source.id,
          sourceRevision: result.sourceRevision,
          operationId: frozen.operationId,
          eventType: eventType[frozen.action as keyof typeof eventType],
          createdAt: context.now,
          createdBy: context.actor,
        },
        { ...read(), projection: { _id: 1 } },
      ))
    )
      fail();
  }
  if (result.reservationIds.length) {
    if (!frozen.action.startsWith('sales.')) fail();
    const count = await context.db.collection('reservations').countDocuments(
      {
        workspaceId: context.workspaceId,
        _id: { $in: result.reservationIds },
        salesOrderId: record.source.id,
        ...(frozen.action === 'sales.confirm'
          ? { confirmationOperationId: frozen.operationId, status: 'active' }
          : frozen.action === 'sales.ship' || frozen.action === 'sales.cancel'
            ? {
                'terminal.operationId': frozen.operationId,
                status: frozen.action === 'sales.ship' ? 'consumed' : 'released',
              }
            : {}),
      },
      read(),
    );
    if (count !== result.reservationIds.length) fail();
  }
}

/** Source owners supply complete sequential effects, source CAS, and finite required history. */
export type PostingAdapter<A extends Action, Prepared> = {
  action: A;
  prepare: (context: PostingAttempt, frozen: FrozenPosting<A>) => Promise<Prepared>;
  apply: (
    context: PostingAttempt,
    frozen: FrozenPosting<A>,
    prepared: Prepared,
  ) => Promise<{ source: StoredSource; result: StoredResult; opening: OpeningSource | null }>;
};
export type PostingAcceptance = { operation: AcceptedOperation; replayed: boolean };

export async function executePosting<A extends Action, Prepared>(
  authority: PostingAuthority,
  frozen: FrozenPosting<A>,
  adapter: PostingAdapter<A, Prepared>,
): Promise<PostingAcceptance> {
  if (
    authority.workspaceId.toHexString() !== frozen.workspaceId ||
    adapter.action !== frozen.action
  )
    throw new ApiProblem(422, 'INPUT_INVALID', 'The posting context does not match this intent.');
  verifyFrozenPosting(frozen);
  const admittedAt = performance.now();
  const deadlineAt = admittedAt + 15_000;
  let prior: AcceptedRecord | null;
  try {
    prior = await observePosting(
      authority,
      (context) => matchingEvidence(context, frozen),
      2_000,
      deadlineAt,
    );
  } catch (error) {
    if (error instanceof ApiProblem)
      throw new ApiProblem(
        error.status,
        error.code,
        error.message,
        error.context,
        'notAdmitted',
        error.fieldErrors,
      );
    throw error;
  }
  if (prior) return { operation: projectAccepted(prior), replayed: true };
  const result = await runCoreTransaction(
    authority.client,
    async (session, remaining) => {
      const context = await postingAttempt(authority, session, remaining, true);
      // No plan/currency/master/new-source gate may reject an accepted replay before this recheck.
      const existing = await matchingEvidence(context, frozen);
      if (existing) throw new ReplayObserved();
      if (frozen.action !== 'opening.post' && frozen.action !== 'purchase.receive') {
        const terminal = await acceptedRecords(context.db).findOne(
          {
            workspaceId: context.workspaceId,
            action: frozen.action,
            'source.id': new ObjectId(frozen.sourceId),
          },
          { session, timeoutMS: remaining() },
        );
        if (terminal)
          throw new ApiProblem(
            409,
            'ALREADY_POSTED',
            'This source action was already accepted. Inspect its current source.',
            await alreadyPostedContext(context, frozen),
          );
      }
      const prepared = await adapter.prepare(context, frozen);
      const effect = await adapter.apply(context, frozen, prepared);
      if (
        effect.source.id.toHexString() !== frozen.sourceId ||
        effect.source.type !== ACTION_SOURCE_TYPES[frozen.action]
      )
        throw new ApiProblem(503, 'DATA_INTEGRITY', 'The action produced an inconsistent source.');
      const record: AcceptedRecord = {
        _id: frozen.operationId,
        schemaVersion: 1,
        workspaceId: context.workspaceId,
        createdAt: context.now,
        createdBy: context.actor,
        seed: creationSeed(frozen.operationId),
        operationKey: frozen.operationKey,
        action: frozen.action,
        status: 'accepted',
        intentVersion: 1,
        intentDigest: frozen.intentDigest,
        source: effect.source,
        acceptedAt: context.now,
        result: effect.result,
        opening: effect.opening,
      };
      const accepted = projectAccepted(record);
      await validateRequiredEffects(context, frozen, record);
      if (
        BSON.calculateObjectSize(record) > 1_048_576 ||
        Buffer.byteLength(JSON.stringify(accepted)) > 2_097_152
      )
        throw new ApiProblem(503, 'RESPONSE_LIMIT', 'The accepted result exceeded its bounds.');
      // The accepted-only row is the final business insert in this same transaction.
      await acceptedRecords(context.db).insertOne(record, { session, timeoutMS: remaining() });
      return accepted;
    },
    { admittedAt },
  );
  if (result.status === 'committed') return { operation: result.value, replayed: false };
  if (
    result.status === 'unknown' ||
    result.error instanceof ReplayObserved ||
    (result.error instanceof MongoServerError && result.error.code === 11000)
  ) {
    try {
      const accepted = await observePosting(
        authority,
        (context) => matchingEvidence(context, frozen),
        2_000,
        deadlineAt,
      );
      if (accepted) return { operation: projectAccepted(accepted), replayed: true };
      if (
        result.status !== 'unknown' &&
        result.error instanceof MongoServerError &&
        result.error.code === 11000
      ) {
        const terminal = await observePosting(
          authority,
          async (context) =>
            acceptedRecords(context.db).findOne(
              {
                workspaceId: context.workspaceId,
                action: frozen.action,
                'source.id': new ObjectId(frozen.sourceId),
              },
              { session: context.session, timeoutMS: context.remaining() },
            ),
          2_000,
          deadlineAt,
        );
        if (terminal && frozen.action !== 'purchase.receive' && frozen.action !== 'opening.post')
          throw new ApiProblem(
            409,
            'ALREADY_POSTED',
            'This source action was already accepted.',
            await observePosting(
              authority,
              (context) => alreadyPostedContext(context, frozen),
              2_000,
              deadlineAt,
            ),
            'rolledBack',
          );
        throw new ApiProblem(
          503,
          'DATA_INTEGRITY',
          'A uniqueness conflict requires source/effect investigation.',
          null,
          'rolledBack',
        );
      }
    } catch (error) {
      if (
        result.status !== 'unknown' &&
        error instanceof ApiProblem &&
        ['KEY_REUSE', 'ALREADY_POSTED', 'DATA_INTEGRITY'].includes(error.code)
      )
        throw error;
    }
    throw new ApiProblem(
      503,
      'SERVICE_UNAVAILABLE',
      'The original posting outcome remains unresolved.',
      null,
      'unknown',
    );
  }
  if (result.error instanceof ApiProblem) {
    const problem = result.error;
    throw new ApiProblem(
      problem.status,
      problem.code,
      problem.message,
      problem.context,
      'rolledBack',
      problem.fieldErrors,
    );
  }
  throw new ApiProblem(
    503,
    'SERVICE_UNAVAILABLE',
    'This posting attempt did not commit.',
    null,
    'rolledBack',
  );
}

/** Final whole-source CAS; an original reviewed revision is never rebased during retry. */
export async function transitionPostingSource(
  context: PostingAttempt,
  input: {
    family: 'purchase_orders' | 'sales_orders' | 'transfers' | 'stock_counts';
    id: ObjectId;
    expectedRevision: string;
    allowedStates: readonly string[];
    changes: Record<string, unknown>;
    snapshotGeneration?: string;
  },
): Promise<void> {
  const expected = BigInt(input.expectedRevision);
  if (
    expected < 1n ||
    expected >= 9_007_199_254_740_991n ||
    ['_id', 'workspaceId', 'revision', 'createdAt', 'createdBy', 'seed', 'schemaVersion'].some(
      (field) => Object.hasOwn(input.changes, field),
    )
  )
    throw new ApiProblem(422, 'INPUT_INVALID', 'Invalid source transition.');
  const update = await context.db.collection(input.family).updateOne(
    {
      _id: input.id,
      workspaceId: context.workspaceId,
      revision: Long.fromBigInt(expected),
      status: { $in: [...input.allowedStates] },
      ...(input.snapshotGeneration
        ? { snapshotGeneration: Long.fromString(input.snapshotGeneration) }
        : {}),
    },
    {
      $set: {
        ...input.changes,
        revision: Long.fromBigInt(expected + 1n),
        updatedAt: context.now,
        updatedBy: context.actor,
      },
    },
    { session: context.session, timeoutMS: context.remaining() },
  );
  if (update.matchedCount !== 1 || update.modifiedCount !== 1)
    throw new ApiProblem(
      409,
      'REVISION_CONFLICT',
      'The source changed. Reload and review the original command.',
    );
}

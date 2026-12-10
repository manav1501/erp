import { performance } from 'node:perf_hooks';
import { AcceptedOperationSchema, ACTION_SOURCE_TYPES, type Action, type AcceptedOperation, type PublicAction } from '@stockroom/contracts';
import { BSON, Long, MongoServerError, ObjectId, type Filter } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import { observePosting, postingAttempt, type PostingAttempt, type PostingAuthority } from './postingAuthority.js';
import { acceptedRecords, type AcceptedRecord, type StoredResult, type StoredSource, type OpeningSource } from './postingModels.js';
import { verifyFrozenPosting, type FrozenPosting } from './postingIntent.js';

export function projectAccepted(record: AcceptedRecord): AcceptedOperation {
  return AcceptedOperationSchema.parse({ operationId: record._id.toHexString(), action: record.action, source: { type: record.source.type, id: record.source.id.toHexString(), reference: record.source.reference }, acceptedAt: record.acceptedAt.toISOString(), result: { sourceRevision: record.result.sourceRevision?.toString() ?? null, sourceStatus: record.result.sourceStatus, receiptId: record.result.receiptId?.toHexString() ?? null, shipmentId: record.result.shipmentId?.toHexString() ?? null, movementIds: record.result.movementIds.map((id) => id.toHexString()), reservationIds: record.result.reservationIds.map((id) => id.toHexString()), salesOrderEventId: record.result.salesOrderEventId?.toHexString() ?? null } });
}
const SOURCE_COLLECTIONS = { purchaseOrder: 'purchase_orders', salesOrder: 'sales_orders', transfer: 'transfers', stockCount: 'stock_counts' } as const;
export async function scopedActionSource(context: PostingAttempt, action: PublicAction, sourceId: string): Promise<StoredSource> {
  const family = ACTION_SOURCE_TYPES[action];
  const row = await context.db.collection<{ _id: ObjectId; workspaceId: ObjectId; reference: string }>(SOURCE_COLLECTIONS[family]).findOne({ _id: new ObjectId(sourceId), workspaceId: context.workspaceId }, { session: context.session, timeoutMS: context.remaining(), projection: { _id: 1, workspaceId: 1, reference: 1 } });
  if (!row) throw new ApiProblem(404, 'RESULT_NOT_FOUND', 'The operation source was not found.', null, 'notApplicable');
  if (!/^(?:PO|SO|TR|CT)-[A-F0-9]{24}$/.test(row.reference)) throw new ApiProblem(503, 'DATA_INTEGRITY', 'The operation source is inconsistent.', null, 'notApplicable');
  return { type: family, id: row._id, reference: row.reference };
}
function keyFilter(frozen: FrozenPosting): Filter<AcceptedRecord> { return { workspaceId: new ObjectId(frozen.workspaceId), action: frozen.action, operationKey: frozen.operationKey }; }
function validateMatch(record: AcceptedRecord, frozen: FrozenPosting): void {
  if (record.intentVersion !== frozen.intentVersion || record.intentDigest !== frozen.intentDigest || record.source.id.toHexString() !== frozen.sourceId || record.source.type !== ACTION_SOURCE_TYPES[frozen.action]) throw new ApiProblem(409, 'KEY_REUSE', 'This operation key is bound to a different intent.');
}
async function matchingEvidence(context: PostingAttempt, frozen: FrozenPosting): Promise<AcceptedRecord | null> {
  if (frozen.action !== 'opening.post') await scopedActionSource(context, frozen.action, frozen.sourceId);
  const record = await acceptedRecords(context.db).findOne(keyFilter(frozen), { session: context.session, timeoutMS: context.remaining() });
  if (record) validateMatch(record, frozen);
  return record;
}
class ReplayObserved extends Error {}

/** Source owners supply complete sequential effects, source CAS, and finite required history. */
export type PostingAdapter<A extends Action, Prepared> = {
  action: A;
  prepare: (context: PostingAttempt, frozen: FrozenPosting<A>) => Promise<Prepared>;
  apply: (context: PostingAttempt, frozen: FrozenPosting<A>, prepared: Prepared) => Promise<{ source: StoredSource; result: StoredResult; opening: OpeningSource | null }>;
};
export type PostingAcceptance = { operation: AcceptedOperation; replayed: boolean };

export async function executePosting<A extends Action, Prepared>(authority: PostingAuthority, frozen: FrozenPosting<A>, adapter: PostingAdapter<A, Prepared>): Promise<PostingAcceptance> {
  if (authority.workspaceId.toHexString() !== frozen.workspaceId || adapter.action !== frozen.action) throw new ApiProblem(422, 'INPUT_INVALID', 'The posting context does not match this intent.');
  verifyFrozenPosting(frozen);
  const admittedAt = performance.now();
  const deadlineAt = admittedAt + 15_000;
  const prior = await observePosting(authority, (context) => matchingEvidence(context, frozen), 2_000, deadlineAt);
  if (prior) return { operation: projectAccepted(prior), replayed: true };
  const result = await runCoreTransaction(authority.client, async (session, remaining) => {
    const context = await postingAttempt(authority, session, remaining, true);
    // No plan/currency/master/new-source gate may reject an accepted replay before this recheck.
    const existing = await matchingEvidence(context, frozen);
    if (existing) throw new ReplayObserved();
    if (frozen.action !== 'opening.post' && frozen.action !== 'purchase.receive') {
      const terminal = await acceptedRecords(context.db).findOne({ workspaceId: context.workspaceId, action: frozen.action, 'source.id': new ObjectId(frozen.sourceId) }, { session, timeoutMS: remaining() });
      if (terminal) throw new ApiProblem(409, 'ALREADY_POSTED', 'This source action was already accepted.');
    }
    const prepared = await adapter.prepare(context, frozen);
    const effect = await adapter.apply(context, frozen, prepared);
    if (effect.source.id.toHexString() !== frozen.sourceId || effect.source.type !== ACTION_SOURCE_TYPES[frozen.action]) throw new ApiProblem(503, 'DATA_INTEGRITY', 'The action produced an inconsistent source.');
    const record: AcceptedRecord = { _id: frozen.operationId, schemaVersion: 1, workspaceId: context.workspaceId, createdAt: context.now, createdBy: context.actor, seed: null, operationKey: frozen.operationKey, action: frozen.action, status: 'accepted', intentVersion: 1, intentDigest: frozen.intentDigest, source: effect.source, acceptedAt: context.now, result: effect.result, opening: effect.opening };
    const accepted = projectAccepted(record);
    if (BSON.calculateObjectSize(record) > 1_048_576 || Buffer.byteLength(JSON.stringify(accepted)) > 2_097_152) throw new ApiProblem(503, 'RESPONSE_LIMIT', 'The accepted result exceeded its bounds.');
    // The accepted-only row is the final business insert in this same transaction.
    await acceptedRecords(context.db).insertOne(record, { session, timeoutMS: remaining() });
    return accepted;
  }, { admittedAt });
  if (result.status === 'committed') return { operation: result.value, replayed: false };
  if (result.status === 'unknown' || result.error instanceof ReplayObserved || (result.error instanceof MongoServerError && result.error.code === 11000)) {
    try {
      const accepted = await observePosting(authority, (context) => matchingEvidence(context, frozen), 2_000, deadlineAt);
      if (accepted) return { operation: projectAccepted(accepted), replayed: true };
      if (result.status !== 'unknown' && result.error instanceof MongoServerError && result.error.code === 11000) {
        const terminal = await observePosting(authority, async (context) => acceptedRecords(context.db).findOne({ workspaceId: context.workspaceId, action: frozen.action, 'source.id': new ObjectId(frozen.sourceId) }, { session: context.session, timeoutMS: context.remaining() }), 2_000, deadlineAt);
        if (terminal && frozen.action !== 'purchase.receive' && frozen.action !== 'opening.post') throw new ApiProblem(409, 'ALREADY_POSTED', 'This source action was already accepted.', null, 'rolledBack');
        throw new ApiProblem(503, 'DATA_INTEGRITY', 'A uniqueness conflict requires source/effect investigation.', null, 'rolledBack');
      }
    } catch (error) {
      if (result.status !== 'unknown' && error instanceof ApiProblem && ['KEY_REUSE', 'ALREADY_POSTED', 'DATA_INTEGRITY'].includes(error.code)) throw error;
    }
    throw new ApiProblem(503, 'SERVICE_UNAVAILABLE', 'The original posting outcome remains unresolved.', null, 'unknown');
  }
  if (result.error instanceof ApiProblem) { const problem = result.error; throw new ApiProblem(problem.status, problem.code, problem.message, problem.context, 'rolledBack', problem.fieldErrors); }
  throw new ApiProblem(503, 'SERVICE_UNAVAILABLE', 'This posting attempt did not commit.', null, 'rolledBack');
}

/** Final whole-source CAS; an original reviewed revision is never rebased during retry. */
export async function transitionPostingSource(context: PostingAttempt, input: { family: 'purchase_orders' | 'sales_orders' | 'transfers' | 'stock_counts'; id: ObjectId; expectedRevision: string; allowedStates: readonly string[]; changes: Record<string, unknown>; snapshotGeneration?: string }): Promise<void> {
  const expected = BigInt(input.expectedRevision);
  if (expected < 1n || expected >= 9_007_199_254_740_991n || ['_id', 'workspaceId', 'revision', 'createdAt', 'createdBy', 'seed', 'schemaVersion'].some((field) => Object.hasOwn(input.changes, field))) throw new ApiProblem(422, 'INPUT_INVALID', 'Invalid source transition.');
  const update = await context.db.collection(input.family).updateOne({ _id: input.id, workspaceId: context.workspaceId, revision: Long.fromBigInt(expected), status: { $in: [...input.allowedStates] }, ...(input.snapshotGeneration ? { snapshotGeneration: Long.fromString(input.snapshotGeneration) } : {}) }, { $set: { ...input.changes, revision: Long.fromBigInt(expected + 1n), updatedAt: context.now, updatedBy: context.actor } }, { session: context.session, timeoutMS: context.remaining() });
  if (update.matchedCount !== 1 || update.modifiedCount !== 1) throw new ApiProblem(409, 'REVISION_CONFLICT', 'The source changed. Reload and review the original command.');
}

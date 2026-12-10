import { OperationHistorySchema, OperationLookupResultSchema, type OperationHistory, type OperationLookupResult, type OperationLookupInputSchema } from '@stockroom/contracts';
import { ObjectId, type Document } from 'mongodb';
import type { z } from 'zod';
import { ApiProblem } from '../../http/apiResponse.js';
import { observePosting, type PostingAuthority } from './postingAuthority.js';
import { projectAccepted, scopedActionSource } from './postingCoordinator.js';
import { acceptedRecords, balanceRecords, movementRecords, projectOpening } from './postingModels.js';
import { aggregateNumber, assertBalanceCommitments, stockLong } from './inventoryKernel.js';

export function lookupOperation(authority: PostingAuthority, input: z.infer<typeof OperationLookupInputSchema>): Promise<OperationLookupResult> {
  return observePosting(authority, async (context) => {
    const source = await scopedActionSource(context, input.action, input.sourceId);
    const record = await acceptedRecords(context.db).findOne({ workspaceId: context.workspaceId, action: input.action, operationKey: input.operationKey }, { session: context.session, timeoutMS: context.remaining() });
    if (record && (!record.source.id.equals(source.id) || record.source.type !== source.type)) throw new ApiProblem(409, 'KEY_REUSE', 'This key is bound to a different source.', null, 'notApplicable');
    return OperationLookupResultSchema.parse(record ? { state: 'accepted', operation: projectAccepted(record) } : { state: 'unresolved', action: input.action, source: { type: source.type, id: source.id.toHexString(), reference: source.reference }, checkedAt: context.now.toISOString(), terminal: false });
  }, 2_000);
}

export function readOperationHistory(authority: PostingAuthority, id: ObjectId): Promise<OperationHistory> {
  return observePosting(authority, async (context) => {
    const record = await acceptedRecords(context.db).findOne({ _id: id, workspaceId: context.workspaceId }, { session: context.session, timeoutMS: context.remaining() });
    if (!record) throw new ApiProblem(404, 'NOT_FOUND', 'The operation history was not found.', null, 'notApplicable');
    return OperationHistorySchema.parse({ accepted: projectAccepted(record), opening: record.opening ? projectOpening(record.opening) : null });
  });
}

/** Internal, coherent observation only. A mismatch is reported, never repaired. */
export function reconcileOpening(authority: PostingAuthority, operationId: ObjectId) {
  return observePosting(authority, async (context) => {
    const operation = await acceptedRecords(context.db).findOne({ _id: operationId, workspaceId: context.workspaceId, action: 'opening.post' }, { session: context.session, timeoutMS: context.remaining() });
    if (!operation?.opening) throw new ApiProblem(404, 'NOT_FOUND', 'The opening history was not found.', null, 'notApplicable');
    const issues: string[] = [];
    const effects = await movementRecords(context.db).find({ workspaceId: context.workspaceId, operationId }, { session: context.session, timeoutMS: context.remaining() }).limit(101).toArray();
    if (effects.length !== operation.opening.lines.length || effects.length !== operation.result.movementIds.length) issues.push('The opening movement count differs from its accepted manifest.');
    for (const line of operation.opening.lines) {
      const effect = effects.find((row) => row.sourceLineId.equals(line.lineId));
      if (!effect || !operation.result.movementIds.some((id) => id.equals(effect._id)) || !effect.contributionId.equals(line.lineId) || effect.source.type !== 'opening' || !effect.source.id.equals(operation._id) || effect.source.reference !== operation.opening.reference || effect.leg !== 'opening' || effect.type !== 'opening' || !effect.product.productId.equals(line.product.productId) || effect.product.productRevision.toString() !== line.product.productRevision.toString() || effect.product.sku !== line.product.sku || effect.product.name !== line.product.name || effect.product.unit !== line.product.unit || !effect.bin.binId.equals(line.bin.binId) || !effect.warehouse.warehouseId.equals(line.warehouse.warehouseId) || !effect.balanceId.equals(line.balanceId) || stockLong(effect.quantityDelta) !== stockLong(line.quantity) || effect.reason !== operation.opening.reason || effect.postedAt.getTime() !== operation.acceptedAt.getTime() || effect.createdAt.getTime() !== operation.acceptedAt.getTime() || effect.createdBy.kind !== operation.createdBy.kind || effect.createdBy.displayName !== operation.createdBy.displayName || String(effect.createdBy.userId) !== String(operation.createdBy.userId)) issues.push(`Opening contribution ${line.lineId.toHexString()} differs from recorded acceptance.`);
      const balance = await balanceRecords(context.db).findOne({ workspaceId: context.workspaceId, _id: line.balanceId, productId: line.product.productId, warehouseId: line.warehouse.warehouseId, binId: line.bin.binId }, { session: context.session, timeoutMS: context.remaining() });
      if (!balance) { issues.push(`Balance ${line.balanceId.toHexString()} is missing.`); continue; }
      const pipeline: Document[] = [{ $match: { workspaceId: context.workspaceId, balanceId: balance._id } }, { $group: { _id: null, delta: { $sum: { $toDecimal: '$quantityDelta' } } } }];
      const totals = await movementRecords(context.db).aggregate<{ delta: unknown }>(pipeline, { session: context.session, maxTimeMS: context.remaining() }).toArray();
      if (BigInt(aggregateNumber(totals[0]?.delta)) !== stockLong(balance.onHand)) issues.push(`Physical history does not reconcile to balance ${balance._id.toHexString()}.`);
      if (balance.firstUse?.action !== 'opening.post' || !balance.firstUse.operationId.equals(operationId)) issues.push(`First use differs for ${balance._id.toHexString()}.`);
      try { await assertBalanceCommitments(context, balance); } catch (error) { if (error instanceof ApiProblem && error.code === 'DATA_INTEGRITY') issues.push(error.message); else throw error; }
    }
    if (!context.workspace.currencyLock) issues.push('The permanent currency lock is missing.');
    return { operationId: operationId.toHexString(), checkedAt: context.now.toISOString(), coherent: issues.length === 0, issues };
  });
}

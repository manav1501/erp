import {
  OperationHistorySchema,
  OperationLookupResultSchema,
  type OperationHistory,
  type OperationLookupResult,
  type OperationLookupInputSchema,
} from '@stockroom/contracts';
import type { ObjectId } from 'mongodb';
import { type Document } from 'mongodb';
import type { z } from 'zod';
import { ApiProblem } from '../../http/apiResponse.js';
import { observePosting, type PostingAuthority } from './postingAuthority.js';
import { projectAccepted, scopedActionSource } from './postingCoordinator.js';
import {
  acceptedRecords,
  balanceRecords,
  movementRecords,
  projectOpening,
} from './postingModels.js';
import { aggregateNumber, assertBalanceCommitments, stockLong } from './inventoryKernel.js';
import { verifyFrozenPosting, type FrozenPosting } from './postingIntent.js';

/** Trusted original-identity read. Absence is unresolved, including after process restart. */
export function lookupOpening(authority: PostingAuthority, frozen: FrozenPosting<'opening.post'>) {
  if (authority.actorKind === 'owner' || authority.workspaceId.toHexString() !== frozen.workspaceId)
    throw new ApiProblem(403, 'INPUT_INVALID', 'Trusted opening context is required.');
  verifyFrozenPosting(frozen);
  return observePosting(
    authority,
    async (context) => {
      const row = await acceptedRecords(context.db).findOne(
        {
          workspaceId: context.workspaceId,
          action: 'opening.post',
          operationKey: frozen.operationKey,
        },
        { session: context.session, timeoutMS: context.remaining() },
      );
      if (!row)
        return {
          state: 'unresolved' as const,
          operationId: frozen.sourceId,
          terminal: false as const,
        };
      if (
        row.intentVersion !== 1 ||
        row.intentDigest !== frozen.intentDigest ||
        row._id.toHexString() !== frozen.sourceId ||
        !row.source.id.equals(row._id)
      )
        throw new ApiProblem(
          409,
          'KEY_REUSE',
          'The opening key is bound to a different original intent.',
          null,
          'notApplicable',
        );
      return {
        state: 'accepted' as const,
        history: OperationHistorySchema.parse({
          accepted: projectAccepted(row),
          opening: row.opening ? projectOpening(row.opening) : null,
        }),
      };
    },
    2_000,
  );
}

export function lookupOperation(
  authority: PostingAuthority,
  input: z.infer<typeof OperationLookupInputSchema>,
): Promise<OperationLookupResult> {
  return observePosting(
    authority,
    async (context) => {
      const source = await scopedActionSource(context, input.action, input.sourceId, true);
      const record = await acceptedRecords(context.db).findOne(
        {
          workspaceId: context.workspaceId,
          action: input.action,
          operationKey: input.operationKey,
        },
        { session: context.session, timeoutMS: context.remaining() },
      );
      if (record && (!record.source.id.equals(source.id) || record.source.type !== source.type))
        throw new ApiProblem(
          409,
          'KEY_REUSE',
          'This key is bound to a different source.',
          null,
          'notApplicable',
        );
      return OperationLookupResultSchema.parse(
        record
          ? { state: 'accepted', operation: projectAccepted(record) }
          : {
              state: 'unresolved',
              action: input.action,
              source: {
                type: source.type,
                id: source.id.toHexString(),
                reference: source.reference,
              },
              checkedAt: context.now.toISOString(),
              terminal: false,
            },
      );
    },
    2_000,
  );
}

export function readOperationHistory(
  authority: PostingAuthority,
  id: ObjectId,
): Promise<OperationHistory> {
  return observePosting(authority, async (context) => {
    const record = await acceptedRecords(context.db).findOne(
      { _id: id, workspaceId: context.workspaceId },
      { session: context.session, timeoutMS: context.remaining() },
    );
    if (!record)
      throw new ApiProblem(
        404,
        'RESULT_NOT_FOUND',
        'The operation history was not found.',
        null,
        'notApplicable',
      );
    return OperationHistorySchema.parse({
      accepted: projectAccepted(record),
      opening: record.opening ? projectOpening(record.opening) : null,
    });
  });
}

/** Internal, coherent observation only. A mismatch is reported, never repaired. */
export function reconcileOpening(authority: PostingAuthority, operationId: ObjectId) {
  return observePosting(authority, async (context) => {
    const operation = await acceptedRecords(context.db).findOne(
      { _id: operationId, workspaceId: context.workspaceId, action: 'opening.post' },
      { session: context.session, timeoutMS: context.remaining() },
    );
    if (!operation?.opening)
      throw new ApiProblem(
        404,
        'RESULT_NOT_FOUND',
        'The opening history was not found.',
        null,
        'notApplicable',
      );
    const issues: string[] = [];
    const effects = await movementRecords(context.db)
      .find(
        { workspaceId: context.workspaceId, operationId },
        { session: context.session, timeoutMS: context.remaining() },
      )
      .limit(101)
      .toArray();
    if (
      effects.length !== operation.opening.lines.length ||
      effects.length !== operation.result.movementIds.length
    )
      issues.push('The opening movement count differs from its accepted manifest.');
    for (const line of operation.opening.lines) {
      const effect = effects.find((row) => row.sourceLineId.equals(line.lineId));
      if (
        !effect ||
        !operation.result.movementIds.some((id) => id.equals(effect._id)) ||
        !effect.contributionId.equals(line.lineId) ||
        effect.source.type !== 'opening' ||
        !effect.source.id.equals(operation._id) ||
        effect.source.reference !== operation.opening.reference ||
        effect.leg !== 'opening' ||
        effect.type !== 'opening' ||
        !effect.product.productId.equals(line.product.productId) ||
        effect.product.productRevision.toString() !== line.product.productRevision.toString() ||
        effect.product.sku !== line.product.sku ||
        effect.product.name !== line.product.name ||
        effect.product.unit !== line.product.unit ||
        !effect.bin.binId.equals(line.bin.binId) ||
        !effect.warehouse.warehouseId.equals(line.warehouse.warehouseId) ||
        !effect.balanceId.equals(line.balanceId) ||
        stockLong(effect.quantityDelta) !== stockLong(line.quantity) ||
        effect.reason !== operation.opening.reason ||
        effect.postedAt.getTime() !== operation.acceptedAt.getTime() ||
        effect.createdAt.getTime() !== operation.acceptedAt.getTime() ||
        effect.createdBy.kind !== operation.createdBy.kind ||
        effect.createdBy.displayName !== operation.createdBy.displayName ||
        String(effect.createdBy.userId) !== String(operation.createdBy.userId)
      )
        issues.push(
          `Opening contribution ${line.lineId.toHexString()} differs from recorded acceptance.`,
        );
      const balance = await balanceRecords(context.db).findOne(
        {
          workspaceId: context.workspaceId,
          _id: line.balanceId,
          productId: line.product.productId,
          warehouseId: line.warehouse.warehouseId,
          binId: line.bin.binId,
        },
        { session: context.session, timeoutMS: context.remaining() },
      );
      if (!balance) {
        issues.push(`Balance ${line.balanceId.toHexString()} is missing.`);
        continue;
      }
      const product = await context.db
        .collection<{ _id: ObjectId; unit: string; sku: string; unitLocked: boolean }>('products')
        .findOne(
          { _id: line.product.productId, workspaceId: context.workspaceId },
          {
            session: context.session,
            timeoutMS: context.remaining(),
            projection: { _id: 1, unit: 1, sku: 1, unitLocked: 1 },
          },
        );
      if (
        !product?.unitLocked ||
        product.unit !== line.product.unit ||
        product.sku !== line.product.sku
      )
        issues.push(
          `Product use/immutable unit differs for ${line.product.productId.toHexString()}.`,
        );
      const bin = await context.db
        .collection<{ _id: ObjectId; warehouseId: ObjectId }>('bins')
        .findOne(
          {
            _id: line.bin.binId,
            workspaceId: context.workspaceId,
            warehouseId: line.warehouse.warehouseId,
          },
          {
            session: context.session,
            timeoutMS: context.remaining(),
            projection: { _id: 1, warehouseId: 1 },
          },
        );
      const warehouse = await context.db
        .collection('warehouses')
        .findOne(
          { _id: line.warehouse.warehouseId, workspaceId: context.workspaceId },
          { session: context.session, timeoutMS: context.remaining(), projection: { _id: 1 } },
        );
      if (!bin || !warehouse)
        issues.push(`Opening location parent is unavailable for ${line.bin.binId.toHexString()}.`);
      const pipeline: Document[] = [
        { $match: { workspaceId: context.workspaceId, balanceId: balance._id } },
        {
          $lookup: {
            from: 'posting_operations',
            let: { operationId: '$operationId', movementId: '$_id' },
            pipeline: [
              {
                $match: {
                  workspaceId: context.workspaceId,
                  status: 'accepted',
                  $expr: {
                    $and: [
                      { $eq: ['$_id', '$$operationId'] },
                      { $in: ['$$movementId', '$result.movementIds'] },
                    ],
                  },
                },
              },
            ],
            as: 'accepted',
          },
        },
        { $set: { accepted: { $arrayElemAt: ['$accepted', 0] } } },
        {
          $group: {
            _id: null,
            delta: { $sum: { $toDecimal: '$quantityDelta' } },
            invalid: {
              $sum: {
                $cond: [
                  {
                    $and: [
                      { $eq: ['$product.productId', balance.productId] },
                      { $eq: ['$warehouse.warehouseId', balance.warehouseId] },
                      { $eq: ['$bin.binId', balance.binId] },
                      { $eq: ['$bin.warehouseId', balance.warehouseId] },
                      { $eq: [{ $type: '$accepted._id' }, 'objectId'] },
                      { $eq: ['$postedAt', '$accepted.acceptedAt'] },
                      { $eq: ['$createdBy', '$accepted.createdBy'] },
                      { $ne: ['$quantityDelta', 0] },
                    ],
                  },
                  0,
                  1,
                ],
              },
            },
          },
        },
      ];
      const totals = await movementRecords(context.db)
        .aggregate<{ delta: unknown; invalid: number }>(pipeline, {
          session: context.session,
          maxTimeMS: context.remaining(),
        })
        .toArray();
      if (BigInt(aggregateNumber(totals[0]?.delta)) !== stockLong(balance.onHand))
        issues.push(`Physical history does not reconcile to balance ${balance._id.toHexString()}.`);
      if (totals[0]?.invalid)
        issues.push(
          `Physical history contains inconsistent tuple/acceptance provenance for ${balance._id.toHexString()}.`,
        );
      if (
        balance.firstUse?.action !== 'opening.post' ||
        !balance.firstUse.operationId.equals(operationId)
      )
        issues.push(`First use differs for ${balance._id.toHexString()}.`);
      try {
        await assertBalanceCommitments(context, balance);
      } catch (error) {
        if (error instanceof ApiProblem && error.code === 'DATA_INTEGRITY')
          issues.push(error.message);
        else throw error;
      }
    }
    const lock = context.workspace.currencyLock;
    if (!lock) issues.push('The permanent currency lock is missing.');
    else {
      const accepted = await acceptedRecords(context.db).findOne(
        {
          _id: lock.operationId,
          workspaceId: context.workspaceId,
          action: {
            $in: [
              'opening.post',
              'purchase.issue',
              'sales.confirm',
              'transfer.dispatch',
              'count.post',
            ],
          },
        },
        { session: context.session, timeoutMS: context.remaining() },
      );
      if (
        !accepted ||
        accepted.acceptedAt.getTime() !== lock.at.getTime() ||
        !accepted.source.id.equals(lock.source.id) ||
        accepted.source.type !== lock.source.type ||
        accepted.source.reference !== lock.source.reference ||
        accepted.createdBy.kind !== lock.actor.kind ||
        accepted.createdBy.displayName !== lock.actor.displayName ||
        String(accepted.createdBy.userId) !== String(lock.actor.userId)
      )
        issues.push('The permanent currency lock does not match accepted provenance.');
    }
    return {
      operationId: operationId.toHexString(),
      checkedAt: context.now.toISOString(),
      coherent: issues.length === 0,
      issues,
    };
  });
}

import { creationSeed } from '../workspaces/domainIdentities.js';
import { Long, ObjectId } from 'mongodb';
import type { PostingAuthority } from '../inventory/postingAuthority.js';
import type { FrozenPosting } from '../inventory/postingIntent.js';
import { postSourceAction, type CountPostingOwner } from '../inventory/sourcePosting.js';
import { movementRecords } from '../inventory/postingModels.js';
import { changeStockBalance, stockLong, stockIntegrity } from '../inventory/inventoryKernel.js';
import { ApiProblem } from '../../http/apiResponse.js';
import { requireCount, checkCountRevision, countState, controlCountScope } from './countService.js';
import { observeCount } from './countObservation.js';
import { projectCount, type CountRecord } from './countRepository.js';
type Prepared = { row: CountRecord; observation: Awaited<ReturnType<typeof observeCount>> };
const owner: CountPostingOwner<Prepared> = {
  action: 'count.post',
  allowedStates: ['reviewed'],
  prepare: async (c, input, f) => {
    const r = await requireCount(c, new ObjectId(f.sourceId));
    checkCountRevision(r, input.expectedRevision);
    if (r.status !== 'reviewed') countState(r);
    if (
      r.snapshotGeneration.toString() !== input.snapshotGeneration ||
      !r.review?.generation.equals(r.snapshotGeneration) ||
      !r.review.reviewedRevision.equals(r.revision)
    )
      throw new ApiProblem(
        409,
        'STATE_CONFLICT',
        'Review the saved current generation before posting.',
      );
    await controlCountScope(c, r);
    const observation = await observeCount(c, r);
    projectCount(r, observation.eligibility);
    if (!observation.eligibility.fresh)
      throw new ApiProblem(
        409,
        'COUNT_STALE',
        'Stock changed. Recount the whole fixed scope.',
        observation.context,
      );
    if (observation.eligibility.floorLineIds.length)
      throw new ApiProblem(
        409,
        'RESERVATION_FLOOR',
        'Counted stock is below active reservations. Inspect the blocking orders.',
        observation.context,
      );
    if (!observation.eligibility.postable)
      throw new ApiProblem(
        422,
        'INPUT_INVALID',
        'Save complete quantities and a reason for any nonzero variance, then review again.',
      );
    return { row: r, observation };
  },
  apply: async (c, _input, { row: r, observation }, f) => {
    const movementIds: ObjectId[] = [];
    const ordered = [...r.lines].sort((a, b) =>
      a.product.productId.toHexString().localeCompare(b.product.productId.toHexString()),
    );
    for (const [index, l] of ordered.entries()) {
      const b = observation.balances.get(l.lineId.toHexString());
      if (!b || l.counted === null || l.variance === null)
        stockIntegrity('The reviewed count is incomplete.');
      await changeStockBalance(
        c,
        b,
        {
          kind: 'count',
          counted: stockLong(l.counted),
          snapshotRevision: l.snapshot.revision.toString(),
          snapshotOnHand: stockLong(l.snapshot.onHand),
          snapshotReserved: stockLong(l.snapshot.reserved),
        },
        { action: 'count.post', operationId: f.operationId },
      );
      if (!l.variance.isZero()) {
        const id = f.effectIds[index]!;
        await movementRecords(c.db).insertOne(
          {
            _id: id,
            schemaVersion: 1,
            workspaceId: c.workspaceId,
            createdAt: c.now,
            createdBy: c.actor,
            seed: creationSeed(id),
            operationId: f.operationId,
            source: { type: 'stockCount', id: r._id, reference: r.reference },
            sourceLineId: l.lineId,
            contributionId: l.lineId,
            leg: 'adjustment',
            type: 'countAdjustment',
            product: l.product,
            warehouse: r.warehouse,
            bin: r.bin,
            balanceId: b._id,
            quantityDelta: l.variance,
            reason: r.reason,
            counterpartWarehouse: null,
            postedAt: c.now,
          },
          { session: c.session, timeoutMS: c.remaining() },
        );
        movementIds.push(id);
      }
    }
    const sourceRevision = Long.fromBigInt(stockLong(r.revision) + 1n);
    const posted = { operationId: f.operationId, at: c.now, actor: c.actor };
    projectCount(
      {
        ...r,
        status: 'posted',
        revision: sourceRevision,
        posted,
        updatedAt: c.now,
        updatedBy: c.actor,
      },
      null,
    );
    return {
      changes: { status: 'posted', posted },
      result: {
        sourceRevision,
        sourceStatus: 'posted',
        receiptId: null,
        shipmentId: null,
        movementIds,
        reservationIds: [],
        salesOrderEventId: null,
      },
    };
  },
};
export function postCount(authority: PostingAuthority, frozen: FrozenPosting<'count.post'>) {
  return postSourceAction(authority, frozen, owner);
}

import type { CountQuery, CountAppliedQuery, FloorAppliedQuery } from '@stockroom/contracts';
import { ObjectId, type Document } from 'mongodb';
import type { AccessDependencies } from '../auth/accessRoutes.js';
import { workspaceSnapshot } from '../workspaces/workspaceAccess.js';
import type { PostingAttempt } from '../inventory/postingAuthority.js';
import { eventDateRange } from '../inventory/localDay.js';
import { ApiProblem } from '../../http/apiResponse.js';
import { counts, countRow, projectCount } from './countRepository.js';
import { requireCount, countState } from './countService.js';
import { observeCount } from './countObservation.js';
type Current = Parameters<typeof workspaceSnapshot>[1];
export function appliedCount(p: CountQuery): CountAppliedQuery {
  return {
    page: Number(p.page ?? 1),
    pageSize: Number(p.pageSize ?? 25) as 25 | 50 | 100,
    q: p.q || null,
    status: p.status ?? [],
    warehouseId: p.warehouseId ?? null,
    binId: p.binId ?? null,
    productId: p.productId ?? null,
    from: p.from ?? null,
    to: p.to ?? null,
    sort: 'created-at',
    order: 'desc',
  };
}
export function listCounts(deps: AccessDependencies, current: Current, p: CountAppliedQuery) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const workspaceId = fresh.workspace._id,
      options = () => ({ session, timeoutMS: remaining() });
    const filter: Document = { workspaceId };
    for (const [collection, id, field] of [
      ['products', p.productId, 'lines.product.productId'],
      ['warehouses', p.warehouseId, 'warehouse.warehouseId'],
      ['bins', p.binId, 'bin.binId'],
    ] as const)
      if (id) {
        const parent = await deps.db
          .collection(collection)
          .findOne({ _id: new ObjectId(id), workspaceId }, options());
        if (!parent)
          throw new ApiProblem(404, 'NOT_FOUND', 'The count filter context was not found.');
        if (
          collection === 'bins' &&
          p.warehouseId &&
          !(
            parent.warehouseId instanceof ObjectId &&
            parent.warehouseId.toHexString() === p.warehouseId
          )
        )
          throw new ApiProblem(
            422,
            'RELATIONSHIP_INVALID',
            'Select a bin in the filtered warehouse.',
          );
        filter[field] = new ObjectId(id);
      }
    if (p.status.length) filter.status = { $in: p.status };
    if (p.q) filter.reference = new RegExp(p.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    if (p.from || p.to) filter.createdAt = eventDateRange(p.from, p.to, fresh.workspace.timezone);
    const totalRows = await counts(deps.db).countDocuments(filter, options());
    const rows =
      (p.page - 1) * p.pageSize >= totalRows
        ? []
        : await counts(deps.db)
            .find(filter, options())
            .sort({ createdAt: -1, _id: -1 })
            .skip((p.page - 1) * p.pageSize)
            .limit(p.pageSize)
            .toArray();
    return { rows: rows.map(countRow), totalRows };
  });
}
export function readCount(
  deps: AccessDependencies,
  current: Current,
  id: ObjectId,
  floor?: FloorAppliedQuery,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const c: PostingAttempt = {
      db: deps.db,
      client: deps.client,
      workspaceId: fresh.workspace._id,
      workspace: fresh.workspace,
      actor: { kind: 'owner', userId: fresh.owner._id, displayName: fresh.owner.name },
      now: new Date(deps.now()),
      session,
      remaining,
    };
    const r = await requireCount(c, id);
    if (r.status === 'posted' || r.status === 'cancelled') {
      if (floor) countState(r);
      return { dto: projectCount(r, null), rows: [], totalRows: 0 };
    }
    const observation = await observeCount(c, r, floor);
    return {
      dto: projectCount(r, observation.eligibility),
      rows: observation.rows,
      totalRows: observation.totalRows,
    };
  });
}

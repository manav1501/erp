import type { TransferQuery, TransferAppliedQuery } from '@stockroom/contracts';
import { ObjectId, type Document } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import {
  domainSnapshot as workspaceSnapshot,
  type ReadDependencies,
} from '../workspaces/domainSnapshot.js';
import { eventDateRange } from '../inventory/localDay.js';
import { transfers, projectTransfer, projectTransferRow } from './transferRepository.js';
type Current = Parameters<typeof workspaceSnapshot>[1];
export function appliedTransfer(p: TransferQuery): TransferAppliedQuery {
  return {
    page: Number(p.page ?? 1),
    pageSize: Number(p.pageSize ?? 25) as 25 | 50 | 100,
    q: p.q || null,
    status: p.status ?? [],
    productId: p.productId ?? null,
    warehouseId: p.warehouseId ?? null,
    sourceWarehouseId: p.sourceWarehouseId ?? null,
    destinationWarehouseId: p.destinationWarehouseId ?? null,
    from: p.from ?? null,
    to: p.to ?? null,
    sort: 'created-at',
    order: 'desc',
  };
}
export function listTransfers(deps: ReadDependencies, current: Current, p: TransferAppliedQuery) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const workspaceId = fresh.workspace._id,
      options = () => ({ session, timeoutMS: remaining() });
    const filter: Document = { workspaceId };
    for (const [collection, id, field] of [
      ['products', p.productId, 'lines.product.productId'],
      ['warehouses', p.sourceWarehouseId, 'sourceWarehouse.warehouseId'],
      ['warehouses', p.destinationWarehouseId, 'destinationWarehouse.warehouseId'],
    ] as const)
      if (id) {
        if (
          !(await deps.db
            .collection(collection)
            .findOne({ _id: new ObjectId(id), workspaceId }, options()))
        )
          throw new ApiProblem(404, 'NOT_FOUND', 'The transfer filter context was not found.');
        filter[field] = new ObjectId(id);
      }
    if (p.warehouseId) {
      if (
        !(await deps.db
          .collection('warehouses')
          .findOne({ _id: new ObjectId(p.warehouseId), workspaceId }, options()))
      )
        throw new ApiProblem(404, 'NOT_FOUND', 'The transfer filter context was not found.');
      const warehouseOid = new ObjectId(p.warehouseId);
      filter.$or = [
        { 'sourceWarehouse.warehouseId': warehouseOid },
        { 'destinationWarehouse.warehouseId': warehouseOid },
      ];
    }
    if (p.status.length) filter.status = { $in: p.status };
    if (p.q) filter.reference = new RegExp(p.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    if (p.from || p.to) filter.createdAt = eventDateRange(p.from, p.to, fresh.workspace.timezone);
    const totalRows = await transfers(deps.db).countDocuments(filter, options());
    const page =
      (p.page - 1) * p.pageSize >= totalRows
        ? []
        : await transfers(deps.db)
            .find(filter, options())
            .sort({ createdAt: -1, _id: -1 })
            .skip((p.page - 1) * p.pageSize)
            .limit(p.pageSize)
            .toArray();
    return { rows: page.map(projectTransferRow), totalRows };
  });
}
export function readTransfer(deps: ReadDependencies, current: Current, id: ObjectId) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const row = await transfers(deps.db).findOne(
      { _id: id, workspaceId: fresh.workspace._id },
      { session, timeoutMS: remaining() },
    );
    if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The transfer was not found.');
    return projectTransfer(row);
  });
}

import type { SOQuery, SOAppliedQuery } from '@stockroom/contracts';
import { ObjectId, type Document } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import {
  domainSnapshot as workspaceSnapshot,
  type ReadDependencies,
} from '../workspaces/domainSnapshot.js';
import {
  salesOrders,
  salesEvents,
  projectSO,
  projectSORow,
  projectEvent,
} from './salesRepository.js';
type Current = Parameters<typeof workspaceSnapshot>[1];
const oid = (value: string) => new ObjectId(value);
const search = (value: string) => new RegExp(value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
export function appliedSOQuery(input: SOQuery): SOAppliedQuery {
  return {
    page: Number(input.page ?? 1),
    pageSize: Number(input.pageSize ?? 25) as 25 | 50 | 100,
    q: input.q || null,
    status: input.status ?? [],
    customerId: input.customerId ?? null,
    productId: input.productId ?? null,
    warehouseId: input.warehouseId ?? null,
    warehouseScope: input.warehouseScope ?? null,
    from: input.from ?? null,
    to: input.to ?? null,
    sort: input.sort ?? 'ship-date',
    order: input.order ?? 'asc',
  };
}
export function listSalesPage(deps: ReadDependencies, current: Current, applied: SOAppliedQuery) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const workspaceId = fresh.workspace._id;
    const filter: Document = { workspaceId };
    for (const [collection, id, field] of [
      ['customers', applied.customerId, 'customer.partyId'],
      ['products', applied.productId, 'lines.product.productId'],
      ['warehouses', applied.warehouseId, 'warehouse.warehouseId'],
    ] as const) {
      if (!id) continue;
      if (
        !(await deps.db
          .collection(collection)
          .findOne(
            { _id: oid(id), workspaceId },
            { session, timeoutMS: remaining(), projection: { _id: 1 } },
          ))
      )
        throw new ApiProblem(404, 'NOT_FOUND', 'The selected sales context was not found.');
      filter[field] = oid(id);
    }
    if (applied.warehouseScope === 'active') {
      const warehouses = await deps.db
        .collection<{ _id: ObjectId }>('warehouses')
        .find(
          { workspaceId, status: 'active' },
          { session, timeoutMS: remaining(), projection: { _id: 1 } },
        )
        .toArray();
      filter['warehouse.warehouseId'] = { $in: warehouses.map((row) => row._id) };
    }
    if (applied.status.length) filter.status = { $in: applied.status };
    if (applied.from || applied.to)
      filter.shipDate = {
        ...(applied.from ? { $gte: applied.from } : {}),
        ...(applied.to ? { $lte: applied.to } : {}),
      };
    if (applied.q)
      filter.$or = [
        { reference: search(applied.q) },
        { 'customer.businessName': search(applied.q) },
      ];
    const collection = salesOrders(deps.db);
    const direction = applied.order === 'asc' ? 1 : -1;
    const totalRows = await collection.countDocuments(filter, { session, timeoutMS: remaining() });
    const page =
      (applied.page - 1) * applied.pageSize >= totalRows
        ? []
        : await collection
            .find(filter, { session, timeoutMS: remaining() })
            .sort({
              [applied.sort === 'reference' ? 'reference' : 'shipDate']: direction,
              _id: direction,
            })
            .skip((applied.page - 1) * applied.pageSize)
            .limit(applied.pageSize)
            .toArray();
    return { rows: page.map(projectSORow), totalRows };
  });
}
export function readSales(deps: ReadDependencies, current: Current, id: ObjectId) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const row = await salesOrders(deps.db).findOne(
      { _id: id, workspaceId: fresh.workspace._id },
      { session, timeoutMS: remaining() },
    );
    if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The sales order was not found.');
    return projectSO(row);
  });
}

export function listSalesEvents(
  deps: ReadDependencies,
  current: Current,
  id: ObjectId,
  applied: { page: number; pageSize: number; order: 'asc' | 'desc' },
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const filter = { workspaceId: fresh.workspace._id, salesOrderId: id };
    const options = () => ({ session, timeoutMS: remaining() });
    if (
      !(await salesOrders(deps.db).findOne(
        { _id: id, workspaceId: fresh.workspace._id },
        options(),
      ))
    )
      throw new ApiProblem(404, 'NOT_FOUND', 'The sales order was not found.');
    const totalRows = await salesEvents(deps.db).countDocuments(filter, options());
    const direction = applied.order === 'asc' ? 1 : -1;
    const rows =
      (applied.page - 1) * applied.pageSize >= totalRows
        ? []
        : await salesEvents(deps.db)
            .find(filter, options())
            .sort({ createdAt: direction, _id: direction })
            .skip((applied.page - 1) * applied.pageSize)
            .limit(applied.pageSize)
            .toArray();
    return { rows: rows.map(projectEvent), totalRows };
  });
}

import type {
  POAppliedQuery,
  POQuery,
  ReceiptHistoryAppliedQuery,
  ReceiptHistoryQuery,
  ReceivableAppliedQuery,
  ReceivableQuery,
} from '@stockroom/contracts';
import { ObjectId, type Document } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import {
  domainSnapshot as workspaceSnapshot,
  type ReadDependencies,
} from '../workspaces/domainSnapshot.js';
import { eventDateRange } from '../inventory/localDay.js';
import {
  purchaseOrders,
  receipts,
  projectPO,
  projectPORow,
  projectReceipt,
  projectReceiptRow,
  RECEIVABLE_STATES,
} from './purchaseRepository.js';
type Current = Parameters<typeof workspaceSnapshot>[1];
const oid = (value: string) => new ObjectId(value);
const search = (value: string) => new RegExp(value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
export function appliedPOQuery(input: POQuery): POAppliedQuery {
  return {
    page: Number(input.page ?? 1),
    pageSize: Number(input.pageSize ?? 25) as 25 | 50 | 100,
    q: input.q || null,
    status: input.status ?? [],
    supplierId: input.supplierId ?? null,
    productId: input.productId ?? null,
    warehouseId: input.warehouseId ?? null,
    warehouseScope: input.warehouseScope ?? null,
    from: input.from ?? null,
    to: input.to ?? null,
    sort: input.sort ?? 'expected-date',
    order: input.order ?? 'asc',
  };
}
export function appliedReceivableQuery(input: ReceivableQuery): ReceivableAppliedQuery {
  const { status: _status, ...base } = appliedPOQuery(input);
  return { ...base, view: 'receivable' };
}
export function appliedReceiptHistory(input: ReceiptHistoryQuery): ReceiptHistoryAppliedQuery {
  return {
    view: 'history',
    page: Number(input.page ?? 1),
    pageSize: Number(input.pageSize ?? 25) as 25 | 50 | 100,
    q: input.q || null,
    purchaseOrderId: input.purchaseOrderId ?? null,
    supplierId: input.supplierId ?? null,
    warehouseId: input.warehouseId ?? null,
    from: input.from ?? null,
    to: input.to ?? null,
    sort: 'posted-at',
    order: 'desc',
  };
}
export function listPurchasePage(
  deps: ReadDependencies,
  current: Current,
  applied: POAppliedQuery | ReceivableAppliedQuery,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const workspaceId = fresh.workspace._id;
    const filter: Document = { workspaceId };
    for (const [collection, id, field] of [
      ['suppliers', applied.supplierId, 'supplier.partyId'],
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
        throw new ApiProblem(404, 'NOT_FOUND', 'The selected purchase context was not found.');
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
    if ('view' in applied) {
      filter.status = { $in: RECEIVABLE_STATES };
      filter.$expr = {
        $gt: [
          {
            $sum: {
              $map: {
                input: '$lines',
                as: 'line',
                in: {
                  $subtract: [
                    {
                      $subtract: [
                        { $toDecimal: '$$line.ordered' },
                        { $toDecimal: '$$line.received' },
                      ],
                    },
                    { $toDecimal: '$$line.closedRemainder' },
                  ],
                },
              },
            },
          },
          0,
        ],
      };
    } else if (applied.status.length) filter.status = { $in: applied.status };
    if (applied.from || applied.to)
      filter.expectedDate = {
        ...(applied.from ? { $gte: applied.from } : {}),
        ...(applied.to ? { $lte: applied.to } : {}),
      };
    if (applied.q)
      filter.$or = [
        { reference: search(applied.q) },
        { 'supplier.businessName': search(applied.q) },
      ];
    const collection = purchaseOrders(deps.db);
    const direction = applied.order === 'asc' ? 1 : -1;
    const totalRows = await collection.countDocuments(filter, { session, timeoutMS: remaining() });
    const page =
      (applied.page - 1) * applied.pageSize >= totalRows
        ? []
        : await collection
            .find(filter, { session, timeoutMS: remaining() })
            .sort({
              [applied.sort === 'reference' ? 'reference' : 'expectedDate']: direction,
              _id: direction,
            })
            .skip((applied.page - 1) * applied.pageSize)
            .limit(applied.pageSize)
            .toArray();
    return { rows: page.map(projectPORow), totalRows };
  });
}
export function listReceiptHistory(
  deps: ReadDependencies,
  current: Current,
  applied: ReceiptHistoryAppliedQuery,
) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const workspaceId = fresh.workspace._id;
    const filter: Document = { workspaceId };
    for (const [collection, id, field] of [
      ['purchase_orders', applied.purchaseOrderId, 'purchaseOrderId'],
      ['suppliers', applied.supplierId, 'supplier.partyId'],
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
        throw new ApiProblem(404, 'NOT_FOUND', 'The selected receipt context was not found.');
      filter[field] = oid(id);
    }
    if (applied.from || applied.to)
      filter.postedAt = eventDateRange(applied.from, applied.to, fresh.workspace.timezone);
    if (applied.q)
      filter.$or = ['reference', 'purchaseOrderReference', 'supplier.businessName'].map(
        (field) => ({ [field]: search(applied.q!) }),
      );
    const collection = receipts(deps.db);
    const totalRows = await collection.countDocuments(filter, { session, timeoutMS: remaining() });
    const page =
      (applied.page - 1) * applied.pageSize >= totalRows
        ? []
        : await collection
            .find(filter, { session, timeoutMS: remaining() })
            .sort({ postedAt: -1, _id: -1 })
            .skip((applied.page - 1) * applied.pageSize)
            .limit(applied.pageSize)
            .toArray();
    return { rows: page.map(projectReceiptRow), totalRows };
  });
}
export function readPurchase(deps: ReadDependencies, current: Current, id: ObjectId) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const row = await purchaseOrders(deps.db).findOne(
      { _id: id, workspaceId: fresh.workspace._id },
      { session, timeoutMS: remaining() },
    );
    if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The purchase order was not found.');
    return projectPO(row);
  });
}
export function readReceipt(deps: ReadDependencies, current: Current, id: ObjectId) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const row = await receipts(deps.db).findOne(
      { _id: id, workspaceId: fresh.workspace._id },
      { session, timeoutMS: remaining() },
    );
    if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The receipt was not found.');
    return projectReceipt(row);
  });
}

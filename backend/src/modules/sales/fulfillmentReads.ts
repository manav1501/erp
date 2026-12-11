import {
  PickListSchema,
  type FulfillmentQuery,
  type ShipmentHistoryQuery,
} from '@stockroom/contracts';
import { ObjectId, type Document } from 'mongodb';
import { ApiProblem } from '../../http/apiResponse.js';
import {
  domainSnapshot as workspaceSnapshot,
  type ReadDependencies,
} from '../workspaces/domainSnapshot.js';
import {
  observePosting,
  type PostingAuthority,
  type PostingAttempt,
} from '../inventory/postingAuthority.js';
import { readSalesCommitments } from './salesCommitments.js';
import { salesOrders, projectSO } from './salesRepository.js';
import { salesState } from './salesDraftService.js';
import { shipments, projectShipment, projectShipmentRow } from './shipmentRepository.js';
import { eventDateRange } from '../inventory/localDay.js';
type Current = Parameters<typeof workspaceSnapshot>[1];
export function appliedFulfillment(p: FulfillmentQuery) {
  return {
    view: p.view ?? ('to-pick' as const),
    page: Number(p.page ?? 1),
    pageSize: Number(p.pageSize ?? 25) as 25 | 50 | 100,
    q: p.q || null,
    customerId: p.customerId ?? null,
    warehouseId: p.warehouseId ?? null,
    from: p.from ?? null,
    to: p.to ?? null,
    sort: 'ship-date' as const,
    order: 'asc' as const,
  };
}
export function readPickList(authority: PostingAuthority, id: ObjectId) {
  return observePosting(authority, (c) => readPickListInSnapshot(c, id));
}
export async function readPickListInSnapshot(c: PostingAttempt, id: ObjectId) {
  const row = await salesOrders(c.db).findOne(
    { _id: id, workspaceId: c.workspaceId },
    { session: c.session, timeoutMS: c.remaining() },
  );
  if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The sales order was not found.');
  if (row.status === 'draft' || !row.confirmed)
    salesState(row, 'This order has no confirmed pick list.');
  await readSalesCommitments(c, row);
  const dto = projectSO(row);
  const allocations = dto.allocations
    .map((a) => ({
      allocationId: a.allocationId,
      reservationId: a.reservationId,
      salesOrderLineId: a.salesOrderLineId,
      product: dto.lines.find((l) => l.lineId === a.salesOrderLineId)!.product,
      bin: a.bin,
      quantity: a.quantity,
    }))
    .sort((a, b) =>
      a.bin.code < b.bin.code
        ? -1
        : a.bin.code > b.bin.code
          ? 1
          : a.product.sku < b.product.sku
            ? -1
            : a.product.sku > b.product.sku
              ? 1
              : a.salesOrderLineId.localeCompare(b.salesOrderLineId) ||
                a.allocationId.localeCompare(b.allocationId),
    );
  return PickListSchema.parse({
    salesOrderId: dto.id,
    reference: dto.reference,
    status: dto.status,
    revision: dto.revision,
    warehouse: dto.warehouse,
    customer: dto.customer,
    shippingAddress: dto.shippingAddress,
    shipDate: dto.shipDate,
    allocations,
    picked: dto.picked,
  });
}
export function readShipment(deps: ReadDependencies, current: Current, id: ObjectId) {
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const row = await shipments(deps.db).findOne(
      { _id: id, workspaceId: fresh.workspace._id },
      { session, timeoutMS: remaining() },
    );
    if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The shipment was not found.');
    return projectShipment(row);
  });
}
export function listShipmentHistory(
  deps: ReadDependencies,
  current: Current,
  p: ShipmentHistoryQuery,
) {
  const applied = {
    view: 'history' as const,
    page: Number(p.page ?? 1),
    pageSize: Number(p.pageSize ?? 25) as 25 | 50 | 100,
    q: p.q || null,
    customerId: p.customerId ?? null,
    warehouseId: p.warehouseId ?? null,
    salesOrderId: p.salesOrderId ?? null,
    from: p.from ?? null,
    to: p.to ?? null,
    sort: 'posted-at' as const,
    order: 'desc' as const,
  };
  return workspaceSnapshot(deps, current, async (fresh, session, remaining) => {
    const workspaceId = fresh.workspace._id;
    const options = () => ({ session, timeoutMS: remaining() });
    const filter: Document = { workspaceId };
    for (const [name, id, field] of [
      ['customers', p.customerId, 'customer.partyId'],
      ['warehouses', p.warehouseId, 'warehouse.warehouseId'],
      ['sales_orders', p.salesOrderId, 'salesOrderId'],
    ] as const)
      if (id) {
        if (
          !(await deps.db
            .collection(name)
            .findOne({ _id: new ObjectId(id), workspaceId }, options()))
        )
          throw new ApiProblem(404, 'NOT_FOUND', 'The shipment context was not found.');
        filter[field] = new ObjectId(id);
      }
    if (p.salesOrderId) {
      const order = await salesOrders(deps.db).findOne(
        { _id: new ObjectId(p.salesOrderId), workspaceId },
        options(),
      );
      if (
        order &&
        ((p.customerId && order.customer.partyId.toHexString() !== p.customerId) ||
          (p.warehouseId && order.warehouse.warehouseId.toHexString() !== p.warehouseId))
      )
        throw new ApiProblem(
          422,
          'RELATIONSHIP_INVALID',
          'The selected order does not belong to this customer or warehouse.',
        );
    }
    if (p.from || p.to)
      filter.postedAt = eventDateRange(p.from ?? null, p.to ?? null, fresh.workspace.timezone);
    if (applied.q) {
      const regex = new RegExp(applied.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ reference: regex }, { salesOrderReference: regex }];
    }
    const totalRows = await shipments(deps.db).countDocuments(filter, options());
    const page =
      (applied.page - 1) * applied.pageSize >= totalRows
        ? []
        : await shipments(deps.db)
            .find(filter, options())
            .sort({ postedAt: -1, _id: -1 })
            .skip((applied.page - 1) * applied.pageSize)
            .limit(applied.pageSize)
            .toArray();
    return { rows: page.map(projectShipmentRow), totalRows, applied };
  });
}

import {
  PostedShipmentRowSchema,
  ShipmentHistoryAppliedQuerySchema,
  ShipmentHistoryQuerySchema,
  type PostedShipmentRow,
  type ShipmentHistoryAppliedQuery,
} from '@stockroom/contracts';
import type { RequestHandler, Router } from 'express';
import { ObjectId, type Long } from 'mongodb';
import { ApiProblem, listSuccess, methods, pageMeta, queryInput } from '../../http/apiResponse.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import type { StoredActor } from '../auth/ownerRepository.js';
import { projectActor, qtyNumber } from '../products/productMapper.js';
import { eventDateRange } from '../inventory/localDay.js';
import { workspaceSnapshot } from '../workspaces/workspaceAccess.js';

type ShipmentRecord = {
  _id: ObjectId;
  workspaceId: ObjectId;
  reference: string;
  salesOrderId: ObjectId;
  salesOrderReference: string;
  customer: { partyId: ObjectId; businessName: string };
  warehouse: { warehouseId: ObjectId; code: string; name: string };
  trackingReference: string | null;
  postedAt: Date;
  createdBy: StoredActor;
  lines: Array<{ quantity: Long | number | bigint }>;
};

function projectShipmentRow(shipment: ShipmentRecord): PostedShipmentRow {
  let shippedTotal = 0;
  for (const line of shipment.lines) {
    shippedTotal += qtyNumber(line.quantity);
  }
  return {
    id: shipment._id.toHexString(),
    reference: shipment.reference,
    salesOrderId: shipment.salesOrderId.toHexString(),
    salesOrderReference: shipment.salesOrderReference,
    customer: {
      partyId: shipment.customer.partyId.toHexString(),
      businessName: shipment.customer.businessName,
    },
    warehouse: {
      warehouseId: shipment.warehouse.warehouseId.toHexString(),
      code: shipment.warehouse.code,
      name: shipment.warehouse.name,
    },
    trackingReference: shipment.trackingReference,
    lineCount: shipment.lines.length,
    shippedTotal,
    postedAt: shipment.postedAt.toISOString(),
    postedBy: projectActor(shipment.createdBy),
  };
}

export function mountShipmentHistoryRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const listShipments: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    const parsed = queryInput(req, ShipmentHistoryQuerySchema);
    const applied: ShipmentHistoryAppliedQuery = {
      view: 'history',
      page: parsed.page ? Number(parsed.page) : 1,
      pageSize: parsed.pageSize ? (Number(parsed.pageSize) as 25 | 50 | 100) : 25,
      q: parsed.q && parsed.q.length > 0 ? parsed.q : null,
      customerId: parsed.customerId ?? null,
      warehouseId: parsed.warehouseId ?? null,
      salesOrderId: parsed.salesOrderId ?? null,
      from: parsed.from ?? null,
      to: parsed.to ?? null,
      sort: 'posted-at',
      order: 'desc',
    };

    const { rows, totalRows } = await workspaceSnapshot(
      deps,
      current,
      async (fresh, session, remaining) => {
        const filter: Record<string, unknown> = { workspaceId: fresh.workspace._id };
        for (const [name, id] of [
          ['customers', applied.customerId],
          ['warehouses', applied.warehouseId],
          ['sales_orders', applied.salesOrderId],
        ] as const)
          if (
            id &&
            !(await deps.db
              .collection(name)
              .findOne(
                { _id: new ObjectId(id), workspaceId: fresh.workspace._id },
                { session, timeoutMS: remaining(), projection: { _id: 1 } },
              ))
          )
            throw new ApiProblem(404, 'NOT_FOUND', 'The shipment context was not found.');
        if (applied.customerId)
          filter['customer.partyId'] = ObjectId.createFromHexString(applied.customerId);
        if (applied.warehouseId)
          filter['warehouse.warehouseId'] = ObjectId.createFromHexString(applied.warehouseId);
        if (applied.salesOrderId)
          filter.salesOrderId = ObjectId.createFromHexString(applied.salesOrderId);
        if (applied.from || applied.to)
          filter.postedAt = eventDateRange(applied.from, applied.to, fresh.workspace.timezone);
        if (applied.q) {
          const regex = new RegExp(applied.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
          filter.$or = [
            { reference: regex },
            { salesOrderReference: regex },
            { 'customer.businessName': regex },
            { trackingReference: regex },
          ];
        }
        const collection = deps.db.collection<ShipmentRecord>('shipments');
        const totalRows = await collection.countDocuments(filter, {
          session,
          timeoutMS: remaining(),
        });
        const docs =
          (applied.page - 1) * applied.pageSize >= totalRows
            ? []
            : await collection
                .find(filter, { session, timeoutMS: remaining() })
                .sort({ postedAt: -1, _id: -1 })
                .skip((applied.page - 1) * applied.pageSize)
                .limit(applied.pageSize)
                .toArray();
        return { rows: docs.map(projectShipmentRow), totalRows };
      },
    );

    listSuccess(
      res,
      PostedShipmentRowSchema,
      ShipmentHistoryAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };

  methods(router, '/shipments', { GET: listShipments }, { allowQuery: true });
}

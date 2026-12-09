import {
  PostedShipmentRowSchema,
  SOAppliedQuerySchema,
  SOListRowSchema,
  SOQuerySchema,
  ShipmentHistoryAppliedQuerySchema,
  ShipmentHistoryQuerySchema,
  type PostedShipmentRow,
  type SOAppliedQuery,
  type SOListRow,
  type ShipmentHistoryAppliedQuery,
} from '@stockroom/contracts';
import type { RequestHandler, Router } from 'express';
import { ObjectId, type Long } from 'mongodb';
import { listSuccess, methods, pageMeta, queryInput } from '../../http/apiResponse.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import type { StoredActor } from '../auth/ownerRepository.js';
import { minorNumber, projectActor, qtyNumber } from '../products/productMapper.js';
import { workspaceSnapshot } from '../workspaces/workspaceAccess.js';

type SalesOrderRecord = {
  _id: ObjectId;
  workspaceId: ObjectId;
  reference: string;
  status: SOListRow['status'];
  revision: Long;
  customer: { partyId: ObjectId; businessName: string };
  warehouse: { warehouseId: ObjectId; code: string; name: string };
  shipDate: string;
  currency: SOListRow['currency'];
  lines: Array<{
    quantity: Long | number | bigint;
    lineAmountMinor: Long | number | bigint;
  }>;
  shipmentId: ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
};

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

function dayBoundary(day: string, endOfDay: boolean): Date {
  return new Date(`${day}T${endOfDay ? '23:59:59.999' : '00:00:00.000'}Z`);
}

function projectSORow(so: SalesOrderRecord): SOListRow {
  let quantityTotal = 0;
  let totalAmountMinor = 0;
  for (const line of so.lines) {
    quantityTotal += qtyNumber(line.quantity);
    totalAmountMinor += minorNumber(line.lineAmountMinor) ?? 0;
  }
  return {
    id: so._id.toHexString(),
    reference: so.reference,
    status: so.status,
    revision: so.revision.toString(),
    customer: {
      partyId: so.customer.partyId.toHexString(),
      businessName: so.customer.businessName,
    },
    warehouse: {
      warehouseId: so.warehouse.warehouseId.toHexString(),
      code: so.warehouse.code,
      name: so.warehouse.name,
    },
    shipDate: so.shipDate,
    currency: so.currency,
    lineCount: so.lines.length,
    quantityTotal,
    totalAmountMinor,
    shipmentId: so.shipmentId ? so.shipmentId.toHexString() : null,
    createdAt: so.createdAt.toISOString(),
    updatedAt: so.updatedAt.toISOString(),
  };
}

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

export function mountSalesReadRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const listSOs: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    const parsed = queryInput(req, SOQuerySchema);
    const applied: SOAppliedQuery = {
      page: parsed.page ? Number(parsed.page) : 1,
      pageSize: parsed.pageSize ? (Number(parsed.pageSize) as 25 | 50 | 100) : 25,
      q: parsed.q && parsed.q.length > 0 ? parsed.q : null,
      status: parsed.status ?? null,
      customerId: parsed.customerId ?? null,
      warehouseId: parsed.warehouseId ?? null,
      from: parsed.from ?? null,
      to: parsed.to ?? null,
      sort: parsed.sort ?? 'ship-date',
      order: parsed.order ?? 'asc',
    };

    const { rows, totalRows } = await workspaceSnapshot(
      deps,
      current,
      async (fresh, session, remaining) => {
        const filter: Record<string, unknown> = { workspaceId: fresh.workspace._id };
        if (applied.status) filter.status = applied.status;
        if (applied.customerId)
          filter['customer.partyId'] = ObjectId.createFromHexString(applied.customerId);
        if (applied.warehouseId)
          filter['warehouse.warehouseId'] = ObjectId.createFromHexString(applied.warehouseId);
        if (applied.from || applied.to) {
          const range: Record<string, string> = {};
          if (applied.from) range.$gte = applied.from;
          if (applied.to) range.$lte = applied.to;
          filter.shipDate = range;
        }
        if (applied.q) {
          const regex = new RegExp(applied.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
          filter.$or = [{ reference: regex }, { 'customer.businessName': regex }];
        }
        const dir = applied.order === 'asc' ? 1 : -1;
        const sortField = applied.sort === 'reference' ? 'reference' : 'shipDate';
        const collection = deps.db.collection<SalesOrderRecord>('sales_orders');
        const [totalRows, docs] = await Promise.all([
          collection.countDocuments(filter, { session, timeoutMS: remaining() }),
          collection
            .find(filter, { session, timeoutMS: remaining() })
            .sort({ [sortField]: dir, _id: dir })
            .skip((applied.page - 1) * applied.pageSize)
            .limit(applied.pageSize)
            .toArray(),
        ]);
        return { rows: docs.map(projectSORow), totalRows };
      },
    );

    listSuccess(
      res,
      SOListRowSchema,
      SOAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };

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
        if (applied.customerId)
          filter['customer.partyId'] = ObjectId.createFromHexString(applied.customerId);
        if (applied.warehouseId)
          filter['warehouse.warehouseId'] = ObjectId.createFromHexString(applied.warehouseId);
        if (applied.salesOrderId)
          filter.salesOrderId = ObjectId.createFromHexString(applied.salesOrderId);
        if (applied.from || applied.to) {
          const range: Record<string, Date> = {};
          if (applied.from) range.$gte = dayBoundary(applied.from, false);
          if (applied.to) range.$lte = dayBoundary(applied.to, true);
          filter.postedAt = range;
        }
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
        const [totalRows, docs] = await Promise.all([
          collection.countDocuments(filter, { session, timeoutMS: remaining() }),
          collection
            .find(filter, { session, timeoutMS: remaining() })
            .sort({ postedAt: -1, _id: -1 })
            .skip((applied.page - 1) * applied.pageSize)
            .limit(applied.pageSize)
            .toArray(),
        ]);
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

  methods(router, '/sales-orders', { GET: listSOs }, { allowQuery: true });
  methods(router, '/shipments', { GET: listShipments }, { allowQuery: true });
}

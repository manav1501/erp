import {
  POAppliedQuerySchema,
  POListRowSchema,
  POQuerySchema,
  PostedReceiptRowSchema,
  ReceiptHistoryAppliedQuerySchema,
  ReceiptHistoryQuerySchema,
  type POAppliedQuery,
  type POListRow,
  type PostedReceiptRow,
  type ReceiptHistoryAppliedQuery,
} from '@stockroom/contracts';
import type { RequestHandler, Router } from 'express';
import { ObjectId, type Long } from 'mongodb';
import { listSuccess, methods, pageMeta, queryInput } from '../../http/apiResponse.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import type { StoredActor } from '../auth/ownerRepository.js';
import { minorNumber, projectActor, qtyNumber } from '../products/productMapper.js';
import { workspaceSnapshot } from '../workspaces/workspaceAccess.js';

type PurchaseOrderRecord = {
  _id: ObjectId;
  workspaceId: ObjectId;
  reference: string;
  status: POListRow['status'];
  revision: Long;
  supplier: { partyId: ObjectId; businessName: string };
  warehouse: { warehouseId: ObjectId; code: string; name: string };
  expectedDate: string;
  currency: POListRow['currency'];
  lines: Array<{
    ordered: Long | number | bigint;
    received: Long | number | bigint;
    closedRemainder: Long | number | bigint;
    lineAmountMinor: Long | number | bigint;
  }>;
  createdAt: Date;
  updatedAt: Date;
};

type ReceiptRecord = {
  _id: ObjectId;
  workspaceId: ObjectId;
  reference: string;
  purchaseOrderId: ObjectId;
  purchaseOrderReference: string;
  supplier: { partyId: ObjectId; businessName: string };
  warehouse: { warehouseId: ObjectId; code: string; name: string };
  postedAt: Date;
  createdBy: StoredActor;
  lines: Array<{ received: Long | number | bigint }>;
};

function dayBoundary(day: string, endOfDay: boolean): Date {
  return new Date(`${day}T${endOfDay ? '23:59:59.999' : '00:00:00.000'}Z`);
}

function projectPORow(po: PurchaseOrderRecord): POListRow {
  let orderedTotal = 0;
  let receivedTotal = 0;
  let closedTotal = 0;
  let totalAmountMinor = 0;
  for (const line of po.lines) {
    orderedTotal += qtyNumber(line.ordered);
    receivedTotal += qtyNumber(line.received);
    closedTotal += qtyNumber(line.closedRemainder);
    totalAmountMinor += minorNumber(line.lineAmountMinor) ?? 0;
  }
  return {
    id: po._id.toHexString(),
    reference: po.reference,
    status: po.status,
    revision: po.revision.toString(),
    supplier: {
      partyId: po.supplier.partyId.toHexString(),
      businessName: po.supplier.businessName,
    },
    warehouse: {
      warehouseId: po.warehouse.warehouseId.toHexString(),
      code: po.warehouse.code,
      name: po.warehouse.name,
    },
    expectedDate: po.expectedDate,
    currency: po.currency,
    lineCount: po.lines.length,
    orderedTotal,
    receivedTotal,
    closedTotal,
    openReceivableTotal: Math.max(0, orderedTotal - receivedTotal - closedTotal),
    totalAmountMinor,
    createdAt: po.createdAt.toISOString(),
    updatedAt: po.updatedAt.toISOString(),
  };
}

function projectReceiptRow(receipt: ReceiptRecord): PostedReceiptRow {
  let receivedTotal = 0;
  for (const line of receipt.lines) {
    receivedTotal += qtyNumber(line.received);
  }
  return {
    id: receipt._id.toHexString(),
    reference: receipt.reference,
    purchaseOrderId: receipt.purchaseOrderId.toHexString(),
    purchaseOrderReference: receipt.purchaseOrderReference,
    supplier: {
      partyId: receipt.supplier.partyId.toHexString(),
      businessName: receipt.supplier.businessName,
    },
    warehouse: {
      warehouseId: receipt.warehouse.warehouseId.toHexString(),
      code: receipt.warehouse.code,
      name: receipt.warehouse.name,
    },
    lineCount: receipt.lines.length,
    receivedTotal,
    postedAt: receipt.postedAt.toISOString(),
    postedBy: projectActor(receipt.createdBy),
  };
}

export function mountPurchasingReadRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const listPOs: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    const parsed = queryInput(req, POQuerySchema);
    const applied: POAppliedQuery = {
      page: parsed.page ? Number(parsed.page) : 1,
      pageSize: parsed.pageSize ? (Number(parsed.pageSize) as 25 | 50 | 100) : 25,
      q: parsed.q && parsed.q.length > 0 ? parsed.q : null,
      status: parsed.status ?? null,
      supplierId: parsed.supplierId ?? null,
      warehouseId: parsed.warehouseId ?? null,
      from: parsed.from ?? null,
      to: parsed.to ?? null,
      sort: parsed.sort ?? 'expected-date',
      order: parsed.order ?? 'asc',
    };

    const { rows, totalRows } = await workspaceSnapshot(
      deps,
      current,
      async (fresh, session, remaining) => {
        const filter: Record<string, unknown> = { workspaceId: fresh.workspace._id };
        if (applied.status) filter.status = applied.status;
        if (applied.supplierId)
          filter['supplier.partyId'] = ObjectId.createFromHexString(applied.supplierId);
        if (applied.warehouseId)
          filter['warehouse.warehouseId'] = ObjectId.createFromHexString(applied.warehouseId);
        if (applied.from || applied.to) {
          const range: Record<string, string> = {};
          if (applied.from) range.$gte = applied.from;
          if (applied.to) range.$lte = applied.to;
          filter.expectedDate = range;
        }
        if (applied.q) {
          const regex = new RegExp(applied.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
          filter.$or = [{ reference: regex }, { 'supplier.businessName': regex }];
        }
        const dir = applied.order === 'asc' ? 1 : -1;
        const sortField = applied.sort === 'reference' ? 'reference' : 'expectedDate';
        const collection = deps.db.collection<PurchaseOrderRecord>('purchase_orders');
        const [totalRows, docs] = await Promise.all([
          collection.countDocuments(filter, { session, timeoutMS: remaining() }),
          collection
            .find(filter, { session, timeoutMS: remaining() })
            .sort({ [sortField]: dir, _id: dir })
            .skip((applied.page - 1) * applied.pageSize)
            .limit(applied.pageSize)
            .toArray(),
        ]);
        return { rows: docs.map(projectPORow), totalRows };
      },
    );

    listSuccess(
      res,
      POListRowSchema,
      POAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };

  const listReceipts: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    const parsed = queryInput(req, ReceiptHistoryQuerySchema);
    const applied: ReceiptHistoryAppliedQuery = {
      view: 'history',
      page: parsed.page ? Number(parsed.page) : 1,
      pageSize: parsed.pageSize ? (Number(parsed.pageSize) as 25 | 50 | 100) : 25,
      q: parsed.q && parsed.q.length > 0 ? parsed.q : null,
      purchaseOrderId: parsed.purchaseOrderId ?? null,
      warehouseId: parsed.warehouseId ?? null,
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
        if (applied.purchaseOrderId)
          filter.purchaseOrderId = ObjectId.createFromHexString(applied.purchaseOrderId);
        if (applied.warehouseId)
          filter['warehouse.warehouseId'] = ObjectId.createFromHexString(applied.warehouseId);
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
            { purchaseOrderReference: regex },
            { 'supplier.businessName': regex },
          ];
        }
        const collection = deps.db.collection<ReceiptRecord>('receipts');
        const [totalRows, docs] = await Promise.all([
          collection.countDocuments(filter, { session, timeoutMS: remaining() }),
          collection
            .find(filter, { session, timeoutMS: remaining() })
            .sort({ postedAt: -1, _id: -1 })
            .skip((applied.page - 1) * applied.pageSize)
            .limit(applied.pageSize)
            .toArray(),
        ]);
        return { rows: docs.map(projectReceiptRow), totalRows };
      },
    );

    listSuccess(
      res,
      PostedReceiptRowSchema,
      ReceiptHistoryAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };

  methods(router, '/purchase-orders', { GET: listPOs }, { allowQuery: true });
  methods(router, '/receipts', { GET: listReceipts }, { allowQuery: true });
}

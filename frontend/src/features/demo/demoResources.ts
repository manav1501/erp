import { z } from 'zod';
import * as C from '@stockroom/contracts';
export type DemoResource = {
  title: string;
  api: string;
  query: z.ZodType;
  applied: z.ZodType;
  row: z.ZodType;
  detail?: z.ZodType;
  summary?: z.ZodType;
  filters: readonly string[];
  statuses?: readonly string[];
  sorts: readonly string[];
  fixedOrder?: 'asc' | 'desc';
};
const stock = ['warehouseId', 'binId', 'productId', 'state'] as const;
export const demoResources: Record<string, DemoResource> = {
  products: {
    title: 'Products',
    api: 'products',
    query: C.ProductQuerySchema,
    applied: C.ProductAppliedQuerySchema,
    row: C.DemoSchemas.product,
    detail: C.DemoSchemas.product,
    filters: ['state'],
    sorts: ['sku', 'name'],
  },
  suppliers: {
    title: 'Suppliers',
    api: 'suppliers',
    query: C.ContactQuerySchema,
    applied: C.ContactAppliedQuerySchema,
    row: C.DemoSchemas.supplierRow,
    detail: C.DemoSchemas.supplier,
    filters: ['state'],
    sorts: ['name'],
  },
  customers: {
    title: 'Customers',
    api: 'customers',
    query: C.ContactQuerySchema,
    applied: C.ContactAppliedQuerySchema,
    row: C.DemoSchemas.customerRow,
    detail: C.DemoSchemas.customer,
    filters: ['state'],
    sorts: ['name'],
  },
  warehouses: {
    title: 'Warehouses',
    api: 'warehouses',
    query: C.WarehouseQuerySchema,
    applied: C.WarehouseAppliedQuerySchema,
    row: C.DemoSchemas.warehouse,
    detail: C.DemoSchemas.warehouse,
    summary: C.WarehouseUsageSummarySchema,
    filters: ['state'],
    sorts: ['code', 'name'],
  },
  bins: {
    title: 'Bins',
    api: '',
    query: C.BinQuerySchema,
    applied: C.BinAppliedQuerySchema,
    row: C.DemoSchemas.bin,
    detail: C.DemoSchemas.bin,
    filters: ['state'],
    sorts: ['code', 'name'],
  },
  inventory: {
    title: 'Inventory',
    api: 'inventory',
    query: C.InventoryQuerySchema,
    applied: C.InventoryAppliedQuerySchema,
    row: C.DemoSchemas.inventory,
    summary: C.demoSchema(C.InventorySummarySchema),
    filters: [...stock, 'lowStock'],
    sorts: C.INVENTORY_SORTS,
  },
  movements: {
    title: 'Movements',
    api: 'movements',
    query: C.MovementQuerySchema,
    applied: C.MovementAppliedQuerySchema,
    row: C.DemoSchemas.movement,
    detail: C.DemoSchemas.movement,
    summary: C.demoSchema(C.MovementSummarySchema),
    filters: ['warehouseId', 'binId', 'productId', 'movementType', 'from', 'to'],
    sorts: ['posted-at'],
  },
  'purchase-orders': {
    title: 'Purchase orders',
    api: 'purchase-orders',
    query: C.POQuerySchema,
    applied: C.POAppliedQuerySchema,
    row: C.DemoSchemas.purchaseRow,
    detail: C.DemoSchemas.purchase,
    filters: ['warehouseId', 'supplierId', 'status', 'from', 'to'],
    statuses: C.PO_STATUSES,
    sorts: ['expected-date', 'reference'],
  },
  receipts: {
    title: 'Receiving queue',
    api: 'receipts',
    query: C.ReceiptQuerySchema,
    applied: C.ReceivableAppliedQuerySchema,
    row: C.DemoSchemas.purchaseRow,
    detail: C.DemoSchemas.receipt,
    filters: ['warehouseId', 'supplierId', 'from', 'to', 'view'],
    sorts: ['expected-date', 'reference'],
  },
  'receipt-history': {
    title: 'Receipt history',
    api: 'receipts',
    query: C.ReceiptQuerySchema,
    applied: C.ReceiptHistoryAppliedQuerySchema,
    fixedOrder: 'desc',
    row: C.DemoSchemas.receiptRow,
    detail: C.DemoSchemas.receipt,
    filters: ['warehouseId', 'purchaseOrderId', 'from', 'to', 'view'],
    sorts: ['posted-at'],
  },
  'sales-orders': {
    title: 'Sales orders',
    api: 'sales-orders',
    query: C.SOQuerySchema,
    applied: C.SOAppliedQuerySchema,
    row: C.DemoSchemas.salesRow,
    detail: C.DemoSchemas.sales,
    filters: ['warehouseId', 'customerId', 'status', 'from', 'to'],
    statuses: C.SO_STATUSES,
    sorts: ['ship-date', 'reference'],
  },
  shipments: {
    title: 'Fulfillment queue',
    api: 'shipments',
    query: C.FulfillmentQuerySchema,
    applied: C.FulfillmentAppliedQuerySchema,
    fixedOrder: 'asc',
    row: C.DemoSchemas.salesRow,
    detail: C.DemoSchemas.shipment,
    filters: ['warehouseId', 'customerId', 'from', 'to', 'view'],
    sorts: ['ship-date'],
  },
  'shipment-history': {
    title: 'Shipment history',
    api: 'shipments',
    query: C.ShipmentHistoryQuerySchema,
    applied: C.ShipmentHistoryAppliedQuerySchema,
    fixedOrder: 'desc',
    row: C.DemoSchemas.shipmentRow,
    detail: C.DemoSchemas.shipment,
    filters: ['warehouseId', 'customerId', 'salesOrderId', 'from', 'to', 'view'],
    sorts: ['posted-at'],
  },
  transfers: {
    title: 'Transfers',
    api: 'transfers',
    query: C.TransferQuerySchema,
    applied: C.TransferAppliedQuerySchema,
    fixedOrder: 'desc',
    row: C.DemoSchemas.transferRow,
    detail: C.DemoSchemas.transfer,
    filters: ['sourceWarehouseId', 'destinationWarehouseId', 'productId', 'status', 'from', 'to'],
    statuses: C.TRANSFER_STATUSES,
    sorts: ['created-at'],
  },
  counts: {
    title: 'Stock counts',
    api: 'stock-counts',
    query: C.CountQuerySchema,
    applied: C.CountAppliedQuerySchema,
    fixedOrder: 'desc',
    row: C.DemoSchemas.countRow,
    detail: C.DemoSchemas.count,
    filters: ['warehouseId', 'binId', 'productId', 'status', 'from', 'to'],
    statuses: ['draft', 'reviewed', 'posted', 'cancelled'],
    sorts: ['created-at'],
  },
};
for (const kind of C.REPORT_KINDS)
  demoResources[`reports/${kind}`] = {
    title: {
      'current-inventory': 'Current inventory',
      'low-stock': 'Low stock',
      'outstanding-purchases': 'Outstanding purchases',
      movements: 'Movement report',
    }[kind],
    api: `reports/${kind}`,
    query: C.ReportQuerySchemas[kind],
    applied: C.ReportAppliedSchemas[kind],
    row: C.demoSchema(C.ReportRowSchemas[kind]),
    summary: C.demoSchema(C.ReportSummarySchemas[kind]),
    filters:
      kind === 'current-inventory'
        ? [...stock, 'lowStock']
        : kind === 'low-stock'
          ? ['warehouseId', 'productId']
          : kind === 'outstanding-purchases'
            ? ['warehouseId', 'supplierId', 'productId', 'from', 'to']
            : ['warehouseId', 'binId', 'productId', 'movementType', 'from', 'to'],
    sorts:
      kind === 'current-inventory'
        ? C.INVENTORY_SORTS
        : kind === 'low-stock'
          ? C.LOW_SORTS
          : kind === 'outstanding-purchases'
            ? C.OUTSTANDING_SORTS
            : ['posted-at'],
  };

export function demoEnvelope(
  data: z.ZodType,
  applied: z.ZodType = z.strictObject({}),
  summary: z.ZodType = z.null(),
) {
  return z.strictObject({
    data,
    meta: C.createSuccessMetaSchema(applied, summary).refine(
      (m) => m.changed === null && m.replayed === null && m.assignments.length === 0,
    ),
  });
}
export type ReadRecord = Record<string, unknown>;
export function asRecord(value: unknown): ReadRecord {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Invalid sample record');
  return value as ReadRecord;
}
export function queryObject(params: URLSearchParams) {
  const result: Record<string, string | string[]> = {};
  for (const [k, v] of params) {
    const old = result[k];
    result[k] = old === undefined ? v : Array.isArray(old) ? [...old, v] : [old, v];
  }
  return result;
}

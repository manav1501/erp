import {
  ArchivePreviewSchema,
  BillingSchema,
  ObservationSchema,
  DashboardSchema,
  DashboardTrendsSchema,
  LowRowSchema,
  LowAppliedQuerySchema,
  LowSummarySchema,
  OutstandingRowSchema,
  OutstandingAppliedQuerySchema,
  OutstandingSummarySchema,
  StockCountSchema,
  CountRowSchema,
  CountAppliedQuerySchema,
  FloorBlockerSchema,
  FloorAppliedQuerySchema,
  TransferSchema,
  TransferRowSchema,
  TransferAppliedQuerySchema,
  BinAppliedQuerySchema,
  BinSchema,
  ContactAppliedQuerySchema,
  ContactRowSchema,
  ContactSchema,
  CustomerContactRowSchema,
  CustomerContactSchema,
  InventoryAppliedQuerySchema,
  InventoryRowSchema,
  InventorySummarySchema,
  MovementAppliedQuerySchema,
  MovementSchema,
  MovementSummarySchema,
  POAppliedQuerySchema,
  POListRowSchema,
  POSchema,
  SOSchema,
  PickListSchema,
  ShipmentSchema,
  FulfillmentAppliedQuerySchema,
  ConfirmationPreviewSchema,
  SalesEventSchema,
  SalesEventAppliedQuerySchema,
  ReceiptSchema,
  ReceivableAppliedQuerySchema,
  PostedReceiptRowSchema,
  PostedShipmentRowSchema,
  ProductAppliedQuerySchema,
  ProductSchema,
  ReceiptHistoryAppliedQuerySchema,
  SOAppliedQuerySchema,
  SOListRowSchema,
  ShipmentHistoryAppliedQuerySchema,
  WarehouseAppliedQuerySchema,
  WarehouseSchema,
  WarehouseUsageSummarySchema,
  accessSuccessSchema,
  createSuccessMetaSchema,
} from '@stockroom/contracts';
import { z, type ZodType } from 'zod';
import { requestJson, type RequestScope } from './transport';
export { DeliveryUnknown, RequestProblem } from './transport';

type PrivateAccess = RequestScope;

type Write = { method: 'POST' | 'PATCH'; body: unknown; token: string };

function readOptions(scope: PrivateAccess, signal?: AbortSignal) {
  return signal ? { scope, signal } : { scope };
}

async function fetchCatalog<T extends ZodType>(
  path: string,
  schema: T,
  options: {
    signal?: AbortSignal | undefined;
    write?: Write;
    scope: PrivateAccess;
    created?: boolean;
  },
) {
  const envelope = options.created
    ? z.strictObject({ data: schema, meta: createSuccessMetaSchema(z.strictObject({}), z.null()) })
    : accessSuccessSchema(schema).refine(
        (v) => !path.startsWith('/dashboard') || v.meta.observation !== null,
        'The dashboard observation is required.',
      );
  return requestJson(path, envelope, { ...options, expected: options.created ? 201 : 200 });
}

async function fetchList<T extends ZodType, Q extends ZodType, S extends ZodType>(
  path: string,
  rowSchema: T,
  appliedSchema: Q,
  summarySchema: S,
  scope: PrivateAccess,
  signal?: AbortSignal,
) {
  return requestJson(
    path,
    z
      .strictObject({
        data: z.array(rowSchema).max(100),
        meta: createSuccessMetaSchema(appliedSchema, summarySchema),
      })
      .refine(
        (v) =>
          !path.startsWith('/reports/') ||
          z
            .object({
              meta: z.object({
                observation: ObservationSchema,
                summary: z.unknown().refine((value) => value !== null && value !== undefined),
              }),
            })
            .safeParse(v).success,
        'Report observation and summary are required.',
      ),
    { scope, signal },
  );
}

function queryString(params: URLSearchParams) {
  const text = params.toString();
  return text ? `?${text}` : '';
}

export function catalogApi(scope: PrivateAccess) {
  const write = (method: 'POST' | 'PATCH', body: unknown, token: string) => ({
    scope,
    write: { method, body, token } as Write,
  });
  return {
    getBilling: (signal?: AbortSignal) =>
      fetchCatalog('/billing', BillingSchema, readOptions(scope, signal)),
    changePlan: (body: unknown, token: string) =>
      fetchCatalog('/billing/change-plan', BillingSchema, write('POST', body, token)),
    getDashboard: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchCatalog('/dashboard' + queryString(params), DashboardSchema, readOptions(scope, signal)),
    getDashboardTrends: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchCatalog(
        '/dashboard/trends' + queryString(params),
        DashboardTrendsSchema,
        readOptions(scope, signal),
      ),
    listLowStock: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/reports/low-stock' + queryString(params),
        LowRowSchema,
        LowAppliedQuerySchema,
        LowSummarySchema,
        scope,
        signal,
      ),
    listOutstanding: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/reports/outstanding-purchases' + queryString(params),
        OutstandingRowSchema,
        OutstandingAppliedQuerySchema,
        OutstandingSummarySchema,
        scope,
        signal,
      ),
    listInventoryReport: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/reports/current-inventory' + queryString(params),
        InventoryRowSchema,
        InventoryAppliedQuerySchema,
        InventorySummarySchema,
        scope,
        signal,
      ),
    listMovementReport: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/reports/movements' + queryString(params),
        MovementSchema,
        MovementAppliedQuerySchema,
        MovementSummarySchema,
        scope,
        signal,
      ),
    listProducts: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/products' + queryString(params),
        ProductSchema,
        ProductAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    getProduct: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/products/${id}`, ProductSchema, readOptions(scope, signal)),
    createProduct: (body: unknown, token: string) =>
      fetchCatalog('/products', ProductSchema, { ...write('POST', body, token), created: true }),
    patchProduct: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/products/${id}`, ProductSchema, write('PATCH', body, token)),
    productArchivePreview: (id: string, signal?: AbortSignal) =>
      fetchCatalog(
        `/products/${id}/archive-preview`,
        ArchivePreviewSchema,
        readOptions(scope, signal),
      ),
    archiveProduct: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/products/${id}/archive`, ProductSchema, write('POST', body, token)),

    listSuppliers: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/suppliers' + queryString(params),
        ContactRowSchema,
        ContactAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    getSupplier: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/suppliers/${id}`, ContactSchema, readOptions(scope, signal)),
    createSupplier: (body: unknown, token: string) =>
      fetchCatalog('/suppliers', ContactSchema, { ...write('POST', body, token), created: true }),
    patchSupplier: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/suppliers/${id}`, ContactSchema, write('PATCH', body, token)),
    supplierArchivePreview: (id: string, signal?: AbortSignal) =>
      fetchCatalog(
        `/suppliers/${id}/archive-preview`,
        ArchivePreviewSchema,
        readOptions(scope, signal),
      ),
    archiveSupplier: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/suppliers/${id}/archive`, ContactSchema, write('POST', body, token)),

    listCustomers: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/customers' + queryString(params),
        CustomerContactRowSchema,
        ContactAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    getCustomer: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/customers/${id}`, CustomerContactSchema, readOptions(scope, signal)),
    createCustomer: (body: unknown, token: string) =>
      fetchCatalog('/customers', CustomerContactSchema, {
        ...write('POST', body, token),
        created: true,
      }),
    patchCustomer: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/customers/${id}`, CustomerContactSchema, write('PATCH', body, token)),
    customerArchivePreview: (id: string, signal?: AbortSignal) =>
      fetchCatalog(
        `/customers/${id}/archive-preview`,
        ArchivePreviewSchema,
        readOptions(scope, signal),
      ),
    archiveCustomer: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/customers/${id}/archive`, CustomerContactSchema, write('POST', body, token)),

    listWarehouses: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/warehouses' + queryString(params),
        WarehouseSchema,
        WarehouseAppliedQuerySchema,
        WarehouseUsageSummarySchema,
        scope,
        signal,
      ),
    getWarehouse: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/warehouses/${id}`, WarehouseSchema, readOptions(scope, signal)),
    createWarehouse: (body: unknown, token: string) =>
      fetchCatalog('/warehouses', WarehouseSchema, {
        ...write('POST', body, token),
        created: true,
      }),
    patchWarehouse: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/warehouses/${id}`, WarehouseSchema, write('PATCH', body, token)),
    warehouseArchivePreview: (id: string, signal?: AbortSignal) =>
      fetchCatalog(
        `/warehouses/${id}/archive-preview`,
        ArchivePreviewSchema,
        readOptions(scope, signal),
      ),
    archiveWarehouse: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/warehouses/${id}/archive`, WarehouseSchema, write('POST', body, token)),

    listBins: (warehouseId: string, params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        `/warehouses/${warehouseId}/bins` + queryString(params),
        BinSchema,
        BinAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    getBin: (warehouseId: string, binId: string, signal?: AbortSignal) =>
      fetchCatalog(
        `/warehouses/${warehouseId}/bins/${binId}`,
        BinSchema,
        readOptions(scope, signal),
      ),
    createBin: (warehouseId: string, body: unknown, token: string) =>
      fetchCatalog(`/warehouses/${warehouseId}/bins`, BinSchema, {
        ...write('POST', body, token),
        created: true,
      }),
    patchBin: (warehouseId: string, binId: string, body: unknown, token: string) =>
      fetchCatalog(
        `/warehouses/${warehouseId}/bins/${binId}`,
        BinSchema,
        write('PATCH', body, token),
      ),
    binArchivePreview: (warehouseId: string, binId: string, signal?: AbortSignal) =>
      fetchCatalog(
        `/warehouses/${warehouseId}/bins/${binId}/archive-preview`,
        ArchivePreviewSchema,
        readOptions(scope, signal),
      ),
    archiveBin: (warehouseId: string, binId: string, body: unknown, token: string) =>
      fetchCatalog(
        `/warehouses/${warehouseId}/bins/${binId}/archive`,
        BinSchema,
        write('POST', body, token),
      ),

    listInventory: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/inventory' + queryString(params),
        InventoryRowSchema,
        InventoryAppliedQuerySchema,
        InventorySummarySchema,
        scope,
        signal,
      ),
    listMovements: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/movements' + queryString(params),
        MovementSchema,
        MovementAppliedQuerySchema,
        MovementSummarySchema,
        scope,
        signal,
      ),
    getMovement: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/movements/${id}`, MovementSchema, readOptions(scope, signal)),
    listPurchaseOrders: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/purchase-orders' + queryString(params),
        POListRowSchema,
        POAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    getPurchaseOrder: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/purchase-orders/${id}`, POSchema, readOptions(scope, signal)),
    createPurchaseOrder: (body: unknown, token: string) =>
      fetchCatalog('/purchase-orders', POSchema, { ...write('POST', body, token), created: true }),
    replacePurchaseOrder: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/purchase-orders/${id}`, POSchema, write('PATCH', body, token)),
    listReceivableOrders: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/receipts' + queryString(params),
        POListRowSchema,
        ReceivableAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    getReceipt: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/receipts/${id}`, ReceiptSchema, readOptions(scope, signal)),
    listReceipts: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/receipts' + queryString(params),
        PostedReceiptRowSchema,
        ReceiptHistoryAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    getPickList: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/sales-orders/${id}/pick-list`, PickListSchema, readOptions(scope, signal)),
    getShipment: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/shipments/${id}`, ShipmentSchema, readOptions(scope, signal)),
    listFulfillment: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/shipments' + queryString(params),
        SOListRowSchema,
        FulfillmentAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    getTransfer: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/transfers/${id}`, TransferSchema, readOptions(scope, signal)),
    getCount: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/stock-counts/${id}`, StockCountSchema, readOptions(scope, signal)),
    listCounts: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/stock-counts' + queryString(params),
        CountRowSchema,
        CountAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    createCount: (body: unknown, token: string) =>
      fetchCatalog('/stock-counts', StockCountSchema, {
        ...write('POST', body, token),
        created: true,
      }),
    saveCount: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/stock-counts/${id}`, StockCountSchema, write('PATCH', body, token)),
    countCommand: (
      id: string,
      action: 'review' | 'recount' | 'cancel',
      body: unknown,
      token: string,
    ) =>
      fetchCatalog(`/stock-counts/${id}/${action}`, StockCountSchema, write('POST', body, token)),
    listCountBlockers: (id: string, params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        `/stock-counts/${id}/blockers` + queryString(params),
        FloorBlockerSchema,
        FloorAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    listTransfers: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/transfers' + queryString(params),
        TransferRowSchema,
        TransferAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    createTransfer: (body: unknown, token: string) =>
      fetchCatalog('/transfers', TransferSchema, { ...write('POST', body, token), created: true }),
    replaceTransfer: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/transfers/${id}`, TransferSchema, write('PATCH', body, token)),
    getSalesOrder: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/sales-orders/${id}`, SOSchema, readOptions(scope, signal)),
    createSalesOrder: (body: unknown, token: string) =>
      fetchCatalog('/sales-orders', SOSchema, { ...write('POST', body, token), created: true }),
    replaceSalesOrder: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/sales-orders/${id}`, SOSchema, write('PATCH', body, token)),
    getConfirmationPreview: (id: string, signal?: AbortSignal) =>
      fetchCatalog(
        `/sales-orders/${id}/confirmation-preview`,
        ConfirmationPreviewSchema,
        readOptions(scope, signal),
      ),
    listSalesEvents: (id: string, params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        `/sales-orders/${id}/events` + queryString(params),
        SalesEventSchema,
        SalesEventAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    listSalesOrders: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/sales-orders' + queryString(params),
        SOListRowSchema,
        SOAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    listShipments: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/shipments' + queryString(params),
        PostedShipmentRowSchema,
        ShipmentHistoryAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
  };
}

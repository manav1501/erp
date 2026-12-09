import {
  AccessProblemSchema,
  ArchivePreviewSchema,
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
import { DeliveryUnknown, RequestProblem } from './accessApi';

export { DeliveryUnknown, RequestProblem };

type PrivateAccess = {
  current: () => boolean;
  unauthorized: () => void;
};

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
  if (!options.scope.current()) throw new Error('Workspace access changed.');
  if (options.write && navigator.onLine === false) throw new Error('Reconnect before submitting.');
  const timeout = AbortSignal.timeout(options.write ? 20_000 : 8_000);
  const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;
  try {
    const response = await fetch('/api/v1' + path, {
      method: options.write?.method ?? 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
      signal,
      headers: options.write
        ? { 'Content-Type': 'application/json', 'X-CSRF-Token': options.write.token }
        : {},
      ...(options.write ? { body: JSON.stringify(options.write.body) } : {}),
    });
    if (response.status === 401 && options.scope.current()) options.scope.unauthorized();
    const media = response.headers.get('content-type')?.split(';')[0]?.toLowerCase();
    const requestId = response.headers.get('x-request-id');
    if (!response.ok && media === 'application/problem+json') {
      const problem = AccessProblemSchema.parse(await response.json());
      if (problem.status !== response.status || requestId !== problem.requestId)
        throw new DeliveryUnknown();
      throw new RequestProblem(problem);
    }
    const expected = options.created ? 201 : 200;
    if (response.status !== expected || media !== 'application/json') throw new DeliveryUnknown();
    const body = await response.json();
    const result = options.created
      ? z
          .strictObject({
            data: schema,
            meta: createSuccessMetaSchema(z.strictObject({}), z.null()),
          })
          .parse(body)
      : accessSuccessSchema(schema).parse(body);
    if (requestId !== result.meta.requestId || !options.scope.current()) throw new DeliveryUnknown();
    return result;
  } catch (error) {
    if (
      error instanceof RequestProblem ||
      (signal.aborted && !options.write && options.signal?.aborted)
    )
      throw error;
    throw new DeliveryUnknown();
  }
}

async function fetchList<T extends ZodType, Q extends ZodType, S extends ZodType>(
  path: string,
  rowSchema: T,
  appliedSchema: Q,
  summarySchema: S,
  scope: PrivateAccess,
  signal?: AbortSignal,
) {
  if (!scope.current()) throw new Error('Workspace access changed.');
  const timeout = AbortSignal.timeout(8_000);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  const response = await fetch('/api/v1' + path, {
    method: 'GET',
    credentials: 'same-origin',
    cache: 'no-store',
    signal: combined,
  });
  if (response.status === 401 && scope.current()) scope.unauthorized();
  const media = response.headers.get('content-type')?.split(';')[0]?.toLowerCase();
  const requestId = response.headers.get('x-request-id');
  if (!response.ok && media === 'application/problem+json') {
    throw new RequestProblem(AccessProblemSchema.parse(await response.json()));
  }
  if (response.status !== 200 || media !== 'application/json') throw new DeliveryUnknown();
  const result = z
    .strictObject({
      data: z.array(rowSchema).max(100),
      meta: createSuccessMetaSchema(appliedSchema, summarySchema),
    })
    .parse(await response.json());
  if (requestId !== result.meta.requestId || !scope.current()) throw new DeliveryUnknown();
  return result;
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
      fetchCatalog(`/products/${id}/archive-preview`, ArchivePreviewSchema, readOptions(scope, signal)),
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
      fetchCatalog(`/suppliers/${id}/archive-preview`, ArchivePreviewSchema, readOptions(scope, signal)),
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
      fetchCatalog(`/customers/${id}/archive-preview`, ArchivePreviewSchema, readOptions(scope, signal)),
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
      fetchCatalog('/warehouses', WarehouseSchema, { ...write('POST', body, token), created: true }),
    patchWarehouse: (id: string, body: unknown, token: string) =>
      fetchCatalog(`/warehouses/${id}`, WarehouseSchema, write('PATCH', body, token)),
    warehouseArchivePreview: (id: string, signal?: AbortSignal) =>
      fetchCatalog(`/warehouses/${id}/archive-preview`, ArchivePreviewSchema, readOptions(scope, signal)),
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
      fetchCatalog(`/warehouses/${warehouseId}/bins/${binId}`, BinSchema, readOptions(scope, signal)),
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
    listPurchaseOrders: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/purchase-orders' + queryString(params),
        POListRowSchema,
        POAppliedQuerySchema,
        z.null(),
        scope,
        signal,
      ),
    listReceipts: (params: URLSearchParams, signal?: AbortSignal) =>
      fetchList(
        '/receipts' + queryString(params),
        PostedReceiptRowSchema,
        ReceiptHistoryAppliedQuerySchema,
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

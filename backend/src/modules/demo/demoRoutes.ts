import { z } from 'zod';
import * as C from '@stockroom/contracts';
import type { Router, Request, RequestHandler } from 'express';
import { ObjectId } from 'mongodb';
import type { AppConfig } from '../../config/env.js';
import {
  ApiProblem,
  methods,
  success,
  listSuccess,
  queryInput,
  pageMeta,
} from '../../http/apiResponse.js';
import type { ReadDependencies, SampleSnapshot } from '../workspaces/domainSnapshot.js';
import { demoObservation } from './demoObservation.js';
import { listProductPage, readProduct } from '../products/productService.js';
import { projectProduct } from '../products/productMapper.js';
import { appliedProductQuery } from '../products/productRepository.js';
import { listContactPage, readContact } from '../contacts/contactService.js';
import {
  appliedContactQuery,
  type CustomerRecord,
  type SupplierRecord,
} from '../contacts/contactRepository.js';
import {
  projectSupplier,
  projectCustomer,
  projectSupplierRow,
  projectCustomerRow,
} from '../contacts/contactMapper.js';
import {
  listWarehousePage,
  listBinPage,
  readWarehouse,
  readBin,
} from '../warehouses/warehouseService.js';
import { appliedLocationQuery } from '../warehouses/warehouseRepository.js';
import { projectWarehouse } from '../warehouses/warehouseMapper.js';
import { projectBin } from '../warehouses/binMapper.js';
import {
  appliedInventoryQuery,
  appliedMovementQuery,
  listInventoryPage,
  listMovementsPage,
  readMovement,
} from '../inventory/inventoryReadService.js';
import {
  appliedPOQuery,
  appliedReceivableQuery,
  appliedReceiptHistory,
  listPurchasePage,
  listReceiptHistory,
  readPurchase,
  readReceipt,
} from '../purchasing/purchaseReadService.js';
import {
  appliedSOQuery,
  listSalesPage,
  readSales,
  listSalesEvents,
} from '../sales/salesReadService.js';
import {
  appliedFulfillment,
  listShipmentHistory,
  readShipment,
  readPickListInSnapshot,
} from '../sales/fulfillmentReads.js';
import { appliedTransfer, listTransfers, readTransfer } from '../transfers/transferReadService.js';
import { appliedCount, listCounts, readCount } from '../counts/countReadService.js';
import {
  normalizedReport,
  reportObservation,
  reportPage,
  readDashboard,
  readDashboardTrends,
} from '../reports/reportReadService.js';

type Reply = {
  schema: z.ZodType;
  data: unknown;
  applied?: { schema: z.ZodType; value: unknown; page: ReturnType<typeof pageMeta> };
  summary?: { schema: z.ZodType; value: unknown };
};
const detail = (schema: z.ZodType, value: unknown): Reply => ({
  schema: C.demoSchema(schema),
  data: C.projectDemo(schema, value),
});
function page(
  schema: z.ZodType,
  appliedSchema: z.ZodType,
  rows: unknown[],
  applied: { page: number; pageSize: number },
  total: number,
  summary?: { schema: z.ZodType; value: unknown },
): Reply {
  return {
    schema: C.demoSchema(schema),
    data: rows.map((r) => C.projectDemo(schema, r)),
    applied: {
      schema: appliedSchema,
      value: applied,
      page: pageMeta(applied.page, applied.pageSize, total),
    },
    ...(summary
      ? {
          summary: {
            schema: C.demoSchema(summary.schema),
            value: C.projectDemo(summary.schema, summary.value),
          },
        }
      : {}),
  };
}
const id = (raw: unknown) => {
  const parsed = C.IdSchema.safeParse(raw);
  if (!parsed.success) throw new ApiProblem(404, 'NOT_FOUND', 'The sample record was not found.');
  return new ObjectId(parsed.data);
};
const workspace = (scope: SampleSnapshot) => ({
  id: scope.workspace._id.toHexString(),
  name: scope.workspace.name,
  timezone: scope.workspace.timezone,
  currency: scope.workspace.currency,
  plan: 'pro' as const,
  subscriptionMode: 'simulated' as const,
  readOnly: true as const,
});
/** An explicit GET/HEAD register, never a forwarding mount of private routers. */
export function mountDemoRoutes(router: Router, deps: ReadDependencies, config: AppConfig) {
  function get(
    path: string,
    work: (req: Request, scope: SampleSnapshot) => Promise<Reply>,
    allowQuery = false,
  ) {
    const handler: RequestHandler = async (req, res) => {
      const result = await demoObservation(deps, config, async (scope) => ({
        reply: await work(req, scope),
        observation: {
          observedAt: new Date(deps.now()).toISOString(),
          timezone: scope.workspace.timezone,
          scope: 'response' as const,
        },
      }));
      const r = result.reply,
        options = { observation: result.observation, ...(r.summary ? { summary: r.summary } : {}) };
      if (r.applied)
        listSuccess(
          res,
          r.schema,
          r.applied.schema,
          r.data as unknown[],
          r.applied.value,
          r.applied.page,
          options,
        );
      else success(res, r.schema, r.data, options);
    };
    methods(router, `/demo${path}`, { GET: handler, HEAD: handler }, { allowQuery });
  }
  get('/context', async (_req, s) => {
    const { readOnly: _, ...w } = workspace(s);
    return {
      schema: C.DemoContextSchema,
      data: { mode: 'demo', readOnly: true, workspace: w, csvAvailable: false },
    };
  });
  get('/workspace', async (_req, s) => ({ schema: C.DemoWorkspaceSchema, data: workspace(s) }));
  get('/billing', async (_req, s) => ({
    schema: C.DemoBillingSchema,
    data: {
      plan: 'pro',
      subscriptionMode: 'simulated',
      readOnly: true,
      ownerSeats: 1,
      activeWarehouses: await deps.db
        .collection('warehouses')
        .countDocuments(
          { workspaceId: s.workspace._id, status: 'active' },
          { session: s.session, timeoutMS: s.remaining() },
        ),
      warehouseLimit: 3,
      catalog: C.PLAN_CATALOG,
      csvAvailable: false,
    },
  }));
  get(
    '/products',
    async (req, s) => {
      const p = appliedProductQuery(queryInput(req, C.ProductQuerySchema)),
        r = await listProductPage(deps, s, p);
      return page(
        C.ProductSchema,
        C.ProductAppliedQuerySchema,
        r.rows.map(projectProduct),
        p,
        r.totalRows,
      );
    },
    true,
  );
  get('/products/:id', async (req, s) =>
    detail(C.ProductSchema, projectProduct(await readProduct(deps, s, id(req.params.id)))),
  );
  for (const family of ['supplier', 'customer'] as const) {
    const path = family === 'supplier' ? 'suppliers' : 'customers';
    get(
      `/${path}`,
      async (req, s) => {
        const p = appliedContactQuery(queryInput(req, C.ContactQuerySchema)),
          r = await listContactPage(deps, s, family, p);
        return page(
          family === 'supplier' ? C.ContactRowSchema : C.CustomerContactRowSchema,
          C.ContactAppliedQuerySchema,
          r.rows.map((row) =>
            family === 'supplier'
              ? projectSupplierRow(row as SupplierRecord)
              : projectCustomerRow(row as CustomerRecord),
          ),
          p,
          r.totalRows,
        );
      },
      true,
    );
    get(`/${path}/:id`, async (req, s) => {
      const row = await readContact(deps, s, family, id(req.params.id));
      return detail(
        family === 'supplier' ? C.ContactSchema : C.CustomerContactSchema,
        family === 'supplier'
          ? projectSupplier(row as SupplierRecord)
          : projectCustomer(row as CustomerRecord),
      );
    });
  }
  get(
    '/warehouses',
    async (req, s) => {
      const p = appliedLocationQuery(queryInput(req, C.WarehouseQuerySchema)),
        r = await listWarehousePage(deps, s, p);
      return page(
        C.WarehouseSchema,
        C.WarehouseAppliedQuerySchema,
        r.rows.map(projectWarehouse),
        p,
        r.totalRows,
        { schema: C.WarehouseUsageSummarySchema, value: r.summary },
      );
    },
    true,
  );
  get('/warehouses/:id', async (req, s) =>
    detail(C.WarehouseSchema, projectWarehouse(await readWarehouse(deps, s, id(req.params.id)))),
  );
  get(
    '/warehouses/:warehouseId/bins',
    async (req, s) => {
      const p = appliedLocationQuery(queryInput(req, C.BinQuerySchema)),
        r = await listBinPage(deps, s, id(req.params.warehouseId), p);
      return page(C.BinSchema, C.BinAppliedQuerySchema, r.rows.map(projectBin), p, r.totalRows);
    },
    true,
  );
  get('/warehouses/:warehouseId/bins/:binId', async (req, s) =>
    detail(
      C.BinSchema,
      projectBin(await readBin(deps, s, id(req.params.warehouseId), id(req.params.binId))),
    ),
  );
  get(
    '/inventory',
    async (req, s) => {
      const p = appliedInventoryQuery(queryInput(req, C.InventoryQuerySchema)),
        r = await listInventoryPage(deps, s, p);
      return page(C.InventoryRowSchema, C.InventoryAppliedQuerySchema, r.rows, p, r.totalRows, {
        schema: C.InventorySummarySchema,
        value: r.summary,
      });
    },
    true,
  );
  get(
    '/movements',
    async (req, s) => {
      const p = appliedMovementQuery(queryInput(req, C.MovementQuerySchema)),
        r = await listMovementsPage(deps, s, p);
      return page(C.MovementSchema, C.MovementAppliedQuerySchema, r.rows, p, r.totalRows, {
        schema: C.MovementSummarySchema,
        value: r.summary,
      });
    },
    true,
  );
  get('/movements/:id', async (req, s) =>
    detail(C.MovementSchema, await readMovement(deps, s, id(req.params.id))),
  );
  get(
    '/dashboard',
    async (req, s) =>
      detail(
        C.DashboardSchema,
        (await readDashboard(deps, s, queryInput(req, C.DashboardQuerySchema))).data,
      ),
    true,
  );
  get(
    '/dashboard/trends',
    async (req, s) =>
      detail(
        C.DashboardTrendsSchema,
        (await readDashboardTrends(deps, s, queryInput(req, C.DashboardTrendsQuerySchema))).data,
      ),
    true,
  );
  get(
    '/purchase-orders',
    async (req, s) => {
      const p = appliedPOQuery(queryInput(req, C.POQuerySchema)),
        r = await listPurchasePage(deps, s, p);
      return page(C.POListRowSchema, C.POAppliedQuerySchema, r.rows, p, r.totalRows);
    },
    true,
  );
  get('/purchase-orders/:id', async (req, s) =>
    detail(C.POSchema, await readPurchase(deps, s, id(req.params.id))),
  );
  get(
    '/receipts',
    async (req, s) => {
      const parsed = queryInput(req, C.ReceiptQuerySchema);
      if (parsed.view === 'history') {
        const p = appliedReceiptHistory(parsed),
          r = await listReceiptHistory(deps, s, p);
        return page(
          C.PostedReceiptRowSchema,
          C.ReceiptHistoryAppliedQuerySchema,
          r.rows,
          p,
          r.totalRows,
        );
      }
      const p = appliedReceivableQuery(parsed),
        r = await listPurchasePage(deps, s, p);
      return page(C.POListRowSchema, C.ReceivableAppliedQuerySchema, r.rows, p, r.totalRows);
    },
    true,
  );
  get('/receipts/:id', async (req, s) =>
    detail(C.ReceiptSchema, await readReceipt(deps, s, id(req.params.id))),
  );
  get(
    '/sales-orders',
    async (req, s) => {
      const p = appliedSOQuery(queryInput(req, C.SOQuerySchema)),
        r = await listSalesPage(deps, s, p);
      return page(C.SOListRowSchema, C.SOAppliedQuerySchema, r.rows, p, r.totalRows);
    },
    true,
  );
  get('/sales-orders/:id', async (req, s) =>
    detail(C.SOSchema, await readSales(deps, s, id(req.params.id))),
  );
  get(
    '/sales-orders/:id/events',
    async (req, s) => {
      const q = queryInput(req, C.SalesEventQuerySchema),
        p = {
          page: Number(q.page ?? 1),
          pageSize: Number(q.pageSize ?? 25) as 25 | 50 | 100,
          sort: 'created-at' as const,
          order: q.order ?? ('asc' as const),
        },
        r = await listSalesEvents(deps, s, id(req.params.id), p);
      return page(C.SalesEventSchema, C.SalesEventAppliedQuerySchema, r.rows, p, r.totalRows);
    },
    true,
  );
  get('/sales-orders/:id/pick-list', async (req, s) =>
    detail(
      C.PickListSchema,
      await readPickListInSnapshot(
        {
          db: deps.db,
          client: deps.client,
          workspace: s.workspace,
          workspaceId: s.workspace._id,
          actor: { kind: 'seed', userId: null, displayName: 'Sample Owner' },
          session: s.session,
          remaining: s.remaining,
          now: new Date(deps.now()),
        },
        id(req.params.id),
      ),
    ),
  );
  get(
    '/shipments',
    async (req, s) => {
      const q = queryInput(req, z.union([C.FulfillmentQuerySchema, C.ShipmentHistoryQuerySchema]));
      if (q.view === 'history') {
        const r = await listShipmentHistory(deps, s, q);
        return page(
          C.PostedShipmentRowSchema,
          C.ShipmentHistoryAppliedQuerySchema,
          r.rows,
          r.applied,
          r.totalRows,
        );
      }
      const p = appliedFulfillment(q),
        r = await listSalesPage(deps, s, {
          ...p,
          warehouseScope: null,
          status: [p.view === 'to-pick' ? 'confirmed' : 'picked'],
        });
      return page(C.SOListRowSchema, C.FulfillmentAppliedQuerySchema, r.rows, p, r.totalRows);
    },
    true,
  );
  get('/shipments/:id', async (req, s) =>
    detail(C.ShipmentSchema, await readShipment(deps, s, id(req.params.id))),
  );
  get(
    '/transfers',
    async (req, s) => {
      const p = appliedTransfer(queryInput(req, C.TransferQuerySchema)),
        r = await listTransfers(deps, s, p);
      return page(C.TransferRowSchema, C.TransferAppliedQuerySchema, r.rows, p, r.totalRows);
    },
    true,
  );
  get('/transfers/:id', async (req, s) =>
    detail(C.TransferSchema, await readTransfer(deps, s, id(req.params.id))),
  );
  get(
    '/stock-counts',
    async (req, s) => {
      const p = appliedCount(queryInput(req, C.CountQuerySchema)),
        r = await listCounts(deps, s, p);
      return page(C.CountRowSchema, C.CountAppliedQuerySchema, r.rows, p, r.totalRows);
    },
    true,
  );
  get('/stock-counts/:id', async (req, s) =>
    detail(C.StockCountSchema, (await readCount(deps, s, id(req.params.id))).dto),
  );
  for (const kind of C.REPORT_KINDS)
    get(
      `/reports/${kind}`,
      async (req, s) => {
        const descriptor = normalizedReport(kind, queryInput(req, C.ReportQuerySchemas[kind])),
          r = await reportObservation(deps, s, (scope) => reportPage(scope, descriptor));
        return page(
          C.ReportRowSchemas[kind],
          C.ReportAppliedSchemas[kind],
          r.rows,
          descriptor.query,
          r.totalRows,
          { schema: C.ReportSummarySchemas[kind], value: r.summary },
        );
      },
      true,
    );
}

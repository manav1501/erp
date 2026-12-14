import {
  DashboardQuerySchema,
  DashboardSchema,
  DashboardTrendsQuerySchema,
  DashboardTrendsSchema,
  REPORT_KINDS,
  ReportQuerySchemas,
  ReportRowSchemas,
  ReportAppliedSchemas,
  ReportSummarySchemas,
  ExportInputSchemas,
} from '@stockroom/contracts';
import type { Router, RequestHandler } from 'express';
import type { z } from 'zod';
import {
  methods,
  queryInput,
  input,
  success,
  listSuccess,
  pageMeta,
} from '../../http/apiResponse.js';
import {
  requireCapability,
  requireModule,
  requireWarehouseScope,
} from '../../http/middleware/requireCapability.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import {
  readDashboard,
  readDashboardTrends,
  reportObservation,
  reportPage,
  normalizedReport,
} from './reportReadService.js';
import { exportReport } from './reportExport.js';
export function mountReportRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const dashboard: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'dashboard');
    access.limiter('expensive-read', current.security.workspaceId, 30, 60_000);
    const p = queryInput(req, DashboardQuerySchema);
    if (p.warehouseId) requireWarehouseScope(current.owner, p.warehouseId);
    const result = await readDashboard(deps, current, p);
    success(res, DashboardSchema, result.data, { observation: result.observation });
  };
  methods(router, '/dashboard', { GET: dashboard, HEAD: dashboard }, { allowQuery: true });
  const dashboardTrends: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'dashboard');
    access.limiter('expensive-read', current.security.workspaceId, 30, 60_000);
    const p = queryInput(req, DashboardTrendsQuerySchema);
    if (p.warehouseId) requireWarehouseScope(current.owner, p.warehouseId);
    const result = await readDashboardTrends(deps, current, p);
    success(res, DashboardTrendsSchema, result.data, { observation: result.observation });
  };
  methods(
    router,
    '/dashboard/trends',
    { GET: dashboardTrends, HEAD: dashboardTrends },
    { allowQuery: true },
  );
  for (const kind of REPORT_KINDS) {
    const list: RequestHandler = async (req, res) => {
      const current = await access.privateRequest(req, res);
      requireModule(current.owner, 'reports');
      access.limiter('expensive-read', current.security.workspaceId, 30, 60_000);
      const raw = queryInput(req, ReportQuerySchemas[kind]);
      if ('warehouseId' in raw && raw.warehouseId) {
        requireWarehouseScope(current.owner, raw.warehouseId);
      }
      const descriptor = normalizedReport(kind, raw);
      const result = await reportObservation(deps, current, (scope) =>
        reportPage(scope, descriptor),
      );
      const rowSchema: z.ZodType = ReportRowSchemas[kind],
        appliedSchema: z.ZodType = ReportAppliedSchemas[kind],
        summarySchema: z.ZodType = ReportSummarySchemas[kind];
      listSuccess(
        res,
        rowSchema,
        appliedSchema,
        result.rows,
        descriptor.query,
        pageMeta(descriptor.query.page, descriptor.query.pageSize, result.totalRows),
        {
          observation: result.observation,
          summary: { schema: summarySchema, value: result.summary },
        },
      );
    };
    methods(router, `/reports/${kind}`, { GET: list, HEAD: list }, { allowQuery: true });
    methods(router, `/reports/${kind}/export`, {
      POST: async (req, res) => {
        const current = await access.privateRequest(req, res, true);
        requireCapability(current.owner, 'reports', 'exportCsv');
        const body = input(req, ExportInputSchemas[kind]);
        if (body.filters && 'warehouseId' in body.filters && body.filters.warehouseId) {
          requireWarehouseScope(current.owner, body.filters.warehouseId);
        }
        const raw = { ...body.filters, sort: body.sort, order: body.order };
        const descriptor = normalizedReport(kind, raw);
        await exportReport(deps, access, req, res, kind, descriptor, current);
      },
    });
  }
}

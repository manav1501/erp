import { ipForRequest } from './accessSecurity.js';
import { Router } from 'express';
import type { AppConfig } from '../config/env.js';
import { ApiProblem, methods } from './apiResponse.js';
import { mountAccessRoutes, type AccessDependencies } from '../modules/auth/accessRoutes.js';
import { mountWorkspaceRoutes } from '../modules/workspaces/settingsRoutes.js';
import { mountContactRoutes } from '../modules/contacts/contactRoutes.js';
import { mountInventoryRoutes } from '../modules/inventory/inventoryRoutes.js';
import { mountOperationRoutes } from '../modules/inventory/operationRoutes.js';
import { mountProductRoutes } from '../modules/products/productRoutes.js';
import { mountPurchasingReadRoutes } from '../modules/purchasing/purchasingReadRoutes.js';
import { mountSalesReadRoutes } from '../modules/sales/salesReadRoutes.js';
import { mountWarehouseRoutes } from '../modules/warehouses/warehouseRoutes.js';

import { mountTransferRoutes } from '../modules/transfers/transferRoutes.js';
import { mountCountRoutes } from '../modules/counts/countRoutes.js';
import { mountDemoRoutes } from '../modules/demo/demoRoutes.js';
import { mountReportRoutes } from '../modules/reports/reportRoutes.js';

const demoWrites = [
  /^\/(?:products|suppliers|customers|warehouses)(?:\/[0-9a-f]{24}(?:\/archive)?)?$/,
  /^\/warehouses\/[0-9a-f]{24}\/bins(?:\/[0-9a-f]{24}(?:\/archive)?)?$/,
  /^\/purchase-orders(?:\/[0-9a-f]{24}(?:\/(?:issue|cancel|close-remainder|receipts))?)?$/,
  /^\/receipts$/,
  /^\/sales-orders(?:\/[0-9a-f]{24}(?:\/(?:confirm|pick|shipments|cancel))?)?$/,
  /^\/transfers(?:\/[0-9a-f]{24}(?:\/(?:dispatch|receive|cancel))?)?$/,
  /^\/stock-counts(?:\/[0-9a-f]{24}(?:\/(?:review|recount|cancel|post))?)?$/,
  /^\/(?:billing\/change-plan|workspace|me)$/,
];

export function createRouter(
  config: AppConfig,
  access?: Omit<AccessDependencies, 'config'>,
): Router {
  const router = Router({ caseSensitive: true, strict: true });
  let demoAdmission: ReturnType<typeof mountAccessRoutes>['limiter'] | undefined;

  methods(router, '/health', {
    GET: (_req, res) => {
      if (config.STOCKROOM_SERVE_MODE === 'maintenance') {
        res.status(200).json({
          status: 'maintenance',
          environment: config.STOCKROOM_ENVIRONMENT,
          database: 'not_probed',
        });
        return;
      }

      if (access) {
        res.status(200).json({ status: 'ready', mode: 'open' });
        return;
      }
      res.status(503).json({
        status: 'not_ready',
        reason: 'Open mode is unavailable',
      });
    },
  });

  router.use('/demo', (req, _res, next) => {
    if (demoAdmission) {
      const ip = ipForRequest(req);
      demoAdmission('public', ip, 120, 60_000);
      if (['GET', 'HEAD'].includes(req.method) && /^\/(?:dashboard|reports(?:\/|$))/.test(req.path))
        demoAdmission('expensive-read', ip, 30, 60_000);
    }
    if (
      ['GET', 'HEAD', 'POST'].includes(req.method) &&
      /^\/reports\/(?:current-inventory|low-stock|outstanding-purchases|movements)\/export$/.test(
        req.path,
      )
    ) {
      return next(
        new ApiProblem(403, 'DEMO_EXPORT_DISABLED', 'CSV export is unavailable in demo mode.'),
      );
    }
    if (
      ['POST', 'PATCH', 'PUT', 'DELETE'].includes(req.method) &&
      demoWrites.some((pattern) => pattern.test(req.path))
    ) {
      return next(new ApiProblem(403, 'DEMO_READ_ONLY', 'The demo workspace is read-only.'));
    }
    next();
  });
  if (config.STOCKROOM_SERVE_MODE === 'open' && access) {
    const deps = { ...access, config };
    const accessRoutes = mountAccessRoutes(router, deps);
    demoAdmission = accessRoutes.limiter;
    mountDemoRoutes(router, deps, config);
    mountWorkspaceRoutes(router, deps, accessRoutes);
    mountProductRoutes(router, deps, accessRoutes);
    mountContactRoutes(router, deps, accessRoutes);
    mountWarehouseRoutes(router, deps, accessRoutes);
    mountInventoryRoutes(router, deps, accessRoutes);
    mountOperationRoutes(router, deps, accessRoutes);
    mountPurchasingReadRoutes(router, deps, accessRoutes);
    mountSalesReadRoutes(router, deps, accessRoutes);
    mountTransferRoutes(router, deps, accessRoutes);
    mountCountRoutes(router, deps, accessRoutes);
    mountReportRoutes(router, deps, accessRoutes);
  }
  return router;
}

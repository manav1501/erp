import { Router } from 'express';
import type { AppConfig } from '../config/env.js';
import { methods } from './apiResponse.js';
import { mountAccessRoutes, type AccessDependencies } from '../modules/auth/accessRoutes.js';
import { mountTeamRoutes } from '../modules/auth/teamRoutes.js';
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
import { mountReportRoutes } from '../modules/reports/reportRoutes.js';

export function createRouter(
  config: AppConfig,
  access?: Omit<AccessDependencies, 'config'>,
): Router {
  const router = Router({ caseSensitive: true, strict: true });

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

  if (config.STOCKROOM_SERVE_MODE === 'open' && access) {
    const deps = { ...access, config };
    const accessRoutes = mountAccessRoutes(router, deps);
    mountWorkspaceRoutes(router, deps, accessRoutes);
    mountTeamRoutes(router, deps, accessRoutes);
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

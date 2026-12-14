import { z } from 'zod';
import {
  IdSchema,
  FulfillmentQuerySchema,
  FulfillmentAppliedQuerySchema,
  ShipmentHistoryQuerySchema,
  ShipmentHistoryAppliedQuerySchema,
  SOListRowSchema,
  PostedShipmentRowSchema,
  ShipmentSchema,
} from '@stockroom/contracts';
import { ObjectId } from 'mongodb';
import type { Router, RequestHandler } from 'express';
import {
  ApiProblem,
  listSuccess,
  pageMeta,
  queryInput,
  methods,
  success,
} from '../../http/apiResponse.js';
import { requireModule } from '../../http/middleware/requireCapability.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import { appliedFulfillment, listShipmentHistory, readShipment } from './fulfillmentReads.js';
import { listSalesPage } from './salesReadService.js';
export function mountShipmentHistoryRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const list: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'shipments');
    const parsed = queryInput(req, z.union([FulfillmentQuerySchema, ShipmentHistoryQuerySchema]));
    if (parsed.view === 'history') {
      const { rows, totalRows, applied } = await listShipmentHistory(deps, current, parsed);
      listSuccess(
        res,
        PostedShipmentRowSchema,
        ShipmentHistoryAppliedQuerySchema,
        rows,
        applied,
        pageMeta(applied.page, applied.pageSize, totalRows),
      );
    } else {
      const applied = appliedFulfillment(parsed);
      const { rows, totalRows } = await listSalesPage(deps, current, {
        ...applied,
        productId: null,
        warehouseScope: null,
        status: [applied.view === 'to-pick' ? 'confirmed' : 'picked'],
      });
      listSuccess(
        res,
        SOListRowSchema,
        FulfillmentAppliedQuerySchema,
        rows,
        applied,
        pageMeta(applied.page, applied.pageSize, totalRows),
      );
    }
  };
  methods(router, '/shipments', { GET: list, HEAD: list }, { allowQuery: true });
  const detail: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'shipments');
    const id = IdSchema.safeParse(req.params.id);
    if (!id.success) throw new ApiProblem(404, 'NOT_FOUND', 'The shipment was not found.');
    success(res, ShipmentSchema, await readShipment(deps, current, new ObjectId(id.data)));
  };
  methods(router, '/shipments/:id', { GET: detail, HEAD: detail });
}

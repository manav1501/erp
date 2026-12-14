import {
  InventoryAppliedQuerySchema,
  InventoryQuerySchema,
  InventoryRowSchema,
  InventorySummarySchema,
  MovementAppliedQuerySchema,
  MovementQuerySchema,
  MovementSchema,
  MovementSummarySchema,
} from '@stockroom/contracts';
import type { Request, RequestHandler, Router } from 'express';
import { ObjectId } from 'mongodb';
import {
  ApiProblem,
  listSuccess,
  methods,
  pageMeta,
  queryInput,
  success,
} from '../../http/apiResponse.js';
import {
  requireModule,
  requireWarehouseScope,
} from '../../http/middleware/requireCapability.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import {
  appliedInventoryQuery,
  appliedMovementQuery,
  listInventoryPage,
  listMovementsPage,
  readMovement,
} from './inventoryReadService.js';

function parseObjectId(raw: string | undefined): ObjectId | null {
  if (!raw || !/^[0-9a-f]{24}$/.test(raw)) return null;
  return ObjectId.createFromHexString(raw);
}

export function mountInventoryRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const listInventory: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'inventory');
    const applied = appliedInventoryQuery(queryInput(req, InventoryQuerySchema));
    if (applied.warehouseId) requireWarehouseScope(current.owner, applied.warehouseId);
    const { rows, totalRows, summary, observation } = await listInventoryPage(
      deps,
      current,
      applied,
    );
    listSuccess(
      res,
      InventoryRowSchema,
      InventoryAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
      { observation, summary: { schema: InventorySummarySchema, value: summary } },
    );
  };

  const listMovements: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'movements');
    const applied = appliedMovementQuery(queryInput(req, MovementQuerySchema));
    if (applied.warehouseId) requireWarehouseScope(current.owner, applied.warehouseId);
    const { rows, totalRows, summary, observation } = await listMovementsPage(
      deps,
      current,
      applied,
    );
    listSuccess(
      res,
      MovementSchema,
      MovementAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
      { observation, summary: { schema: MovementSummarySchema, value: summary } },
    );
  };

  const getMovement: RequestHandler = async (req: Request, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'movements');
    const id = parseObjectId(typeof req.params.id === 'string' ? req.params.id : undefined);
    if (!id) throw new ApiProblem(404, 'NOT_FOUND', 'The stock movement was not found.');
    const movement = await readMovement(deps, current, id);
    success(res, MovementSchema, movement);
  };

  methods(router, '/inventory', { GET: listInventory, HEAD: listInventory }, { allowQuery: true });
  methods(router, '/movements', { GET: listMovements, HEAD: listMovements }, { allowQuery: true });
  methods(router, '/movements/:id', { GET: getMovement, HEAD: getMovement });
}

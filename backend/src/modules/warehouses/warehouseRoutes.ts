import {
  ArchivePreviewSchema,
  BinAppliedQuerySchema,
  BinCreateSchema,
  BinPatchSchema,
  BinQuerySchema,
  BinSchema,
  ExpectedSchema,
  WarehouseAppliedQuerySchema,
  WarehouseCreateSchema,
  WarehousePatchSchema,
  WarehouseQuerySchema,
  WarehouseSchema,
  WarehouseUsageSummarySchema,
} from '@stockroom/contracts';
import type { Request, RequestHandler, Router } from 'express';
import {
  ApiProblem,
  created,
  input,
  listSuccess,
  methods,
  pageMeta,
  queryInput,
  success,
} from '../../http/apiResponse.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import { projectBin } from './binMapper.js';
import { projectWarehouse } from './warehouseMapper.js';
import { appliedLocationQuery, parseLocationId } from './warehouseRepository.js';
import {
  archiveBin,
  archiveWarehouse,
  createBin,
  createWarehouse,
  listBinPage,
  listWarehousePage,
  patchBin,
  patchWarehouse,
  previewBinArchive,
  previewWarehouseArchive,
  readBin,
  readWarehouse,
} from './warehouseService.js';

function warehouseId(req: Request) {
  const raw = req.params.warehouseId ?? req.params.id;
  const id = parseLocationId(typeof raw === 'string' ? raw : undefined);
  if (!id) throw new ApiProblem(404, 'NOT_FOUND', 'The warehouse was not found.');
  return id;
}

function binId(req: Request) {
  const id = parseLocationId(typeof req.params.binId === 'string' ? req.params.binId : undefined);
  if (!id) throw new ApiProblem(404, 'NOT_FOUND', 'The bin was not found.');
  return id;
}

export function mountWarehouseRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const write = async (req: Request, res: Parameters<RequestHandler>[1]) => {
    const current = await access.privateRequest(req, res, true);
    access.limiter('business', current.security.workspaceId, 60, 60_000);
    return current;
  };

  const listWarehouses: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    const applied = appliedLocationQuery(queryInput(req, WarehouseQuerySchema));
    const { rows, totalRows, summary } = await listWarehousePage(deps, current, applied);
    listSuccess(
      res,
      WarehouseSchema,
      WarehouseAppliedQuerySchema,
      rows.map(projectWarehouse),
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
      {
        summary: { schema: WarehouseUsageSummarySchema, value: summary },
      },
    );
  };

  methods(
    router,
    '/warehouses',
    {
      GET: listWarehouses,
      HEAD: listWarehouses,
      POST: async (req, res) => {
        await write(req, res);
        const command = input(req, WarehouseCreateSchema);
        const record = await createWarehouse(deps, req, command);
        const warehouse = projectWarehouse(record);
        created(res, WarehouseSchema, warehouse, `/api/v1/warehouses/${warehouse.id}`);
      },
    },
    { allowQuery: true },
  );

  const readOne: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    const warehouse = projectWarehouse(await readWarehouse(deps, current, warehouseId(req)));
    success(res, WarehouseSchema, warehouse);
  };

  methods(router, '/warehouses/:id', {
    GET: readOne,
    HEAD: readOne,
    PATCH: async (req, res) => {
      await write(req, res);
      const saved = await patchWarehouse(
        deps,
        req,
        warehouseId(req),
        input(req, WarehousePatchSchema),
      );
      success(res, WarehouseSchema, projectWarehouse(saved.record), { changed: saved.changed });
    },
  });

  methods(router, '/warehouses/:id/archive-preview', {
    GET: async (req, res) => {
      const current = await access.privateRequest(req, res);
      success(
        res,
        ArchivePreviewSchema,
        await previewWarehouseArchive(deps, current, warehouseId(req)),
      );
    },
  });

  methods(router, '/warehouses/:id/archive', {
    POST: async (req, res) => {
      await write(req, res);
      const saved = await archiveWarehouse(deps, req, warehouseId(req), input(req, ExpectedSchema));
      success(res, WarehouseSchema, projectWarehouse(saved.record), { changed: saved.changed });
    },
  });

  const listNestedBins: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    const parent = warehouseId(req);
    const applied = appliedLocationQuery(queryInput(req, BinQuerySchema));
    const { rows, totalRows } = await listBinPage(deps, current, parent, applied);
    listSuccess(
      res,
      BinSchema,
      BinAppliedQuerySchema,
      rows.map(projectBin),
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };

  methods(
    router,
    '/warehouses/:warehouseId/bins',
    {
      GET: listNestedBins,
      HEAD: listNestedBins,
      POST: async (req, res) => {
        await write(req, res);
        const parent = warehouseId(req);
        const record = await createBin(deps, req, parent, input(req, BinCreateSchema));
        const bin = projectBin(record);
        created(res, BinSchema, bin, `/api/v1/warehouses/${parent.toHexString()}/bins/${bin.id}`);
      },
    },
    { allowQuery: true },
  );

  const readNestedBin: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    const bin = projectBin(await readBin(deps, current, warehouseId(req), binId(req)));
    success(res, BinSchema, bin);
  };

  methods(router, '/warehouses/:warehouseId/bins/:binId', {
    GET: readNestedBin,
    HEAD: readNestedBin,
    PATCH: async (req, res) => {
      await write(req, res);
      const saved = await patchBin(
        deps,
        req,
        warehouseId(req),
        binId(req),
        input(req, BinPatchSchema),
      );
      success(res, BinSchema, projectBin(saved.record), { changed: saved.changed });
    },
  });

  methods(router, '/warehouses/:warehouseId/bins/:binId/archive-preview', {
    GET: async (req, res) => {
      const current = await access.privateRequest(req, res);
      success(
        res,
        ArchivePreviewSchema,
        await previewBinArchive(deps, current, warehouseId(req), binId(req)),
      );
    },
  });

  methods(router, '/warehouses/:warehouseId/bins/:binId/archive', {
    POST: async (req, res) => {
      await write(req, res);
      const saved = await archiveBin(
        deps,
        req,
        warehouseId(req),
        binId(req),
        input(req, ExpectedSchema),
      );
      success(res, BinSchema, projectBin(saved.record), { changed: saved.changed });
    },
  });
}

import {
  IdSchema,
  ExpectedSchema,
  StockCountSchema,
  CountCreateSchema,
  CountPatchSchema,
  CountQuerySchema,
  CountAppliedQuerySchema,
  CountRowSchema,
  FloorQuerySchema,
  FloorAppliedQuerySchema,
  FloorBlockerSchema,
  ActionInputSchemas,
} from '@stockroom/contracts';
import type { Request, Router, RequestHandler } from 'express';
import { ObjectId } from 'mongodb';
import {
  ApiProblem,
  methods,
  input,
  queryInput,
  success,
  created,
  listSuccess,
  pageMeta,
  operationKey,
  postingSuccess,
} from '../../http/apiResponse.js';
import {
  requireCapability,
  requireModule,
  requireWarehouseScope,
} from '../../http/middleware/requireCapability.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import { createCount, mutateCount } from './countService.js';
import { listCounts, appliedCount, readCount } from './countReadService.js';
import { postCount } from './countPostingService.js';
import { privatePostingAuthority } from '../inventory/postingAuthority.js';
import { freezePosting } from '../inventory/postingIntent.js';
const id = (v: unknown) => {
  const p = IdSchema.safeParse(v);
  if (!p.success) throw new ApiProblem(404, 'NOT_FOUND', 'The count was not found.');
  return new ObjectId(p.data);
};
export function mountCountRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const write = async (req: Request, res: Parameters<RequestHandler>[1]) => {
    const current = await access.privateRequest(req, res, true);
    requireCapability(current.owner, 'counts', 'countDraft');
    access.limiter('business', current.security.workspaceId, 60, 60_000);
    return current;
  };
  const list: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'counts');
    const applied = appliedCount(queryInput(req, CountQuerySchema));
    if (applied.warehouseId) requireWarehouseScope(current.owner, applied.warehouseId);
    const { rows, totalRows } = await listCounts(deps, current, applied);
    listSuccess(
      res,
      CountRowSchema,
      CountAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };
  methods(
    router,
    '/stock-counts',
    {
      GET: list,
      HEAD: list,
      POST: async (req, res, next) => {
        const current = await write(req, res);
        const command = input(req, CountCreateSchema);
        requireWarehouseScope(current.owner, command.warehouse.warehouseId);
        const dto = await createCount(deps, req, command);
        created(res, StockCountSchema, dto, `/api/v1/stock-counts/${dto.id}`);
      },
    },
    { allowQuery: true },
  );
  const detail: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'counts');
    success(res, StockCountSchema, (await readCount(deps, current, id(req.params.id))).dto);
  };
  methods(router, '/stock-counts/:id', {
    GET: detail,
    HEAD: detail,
    PATCH: async (req, res, next) => {
      await write(req, res);
      const saved = await mutateCount(
        deps,
        req,
        id(req.params.id),
        'save',
        input(req, CountPatchSchema),
      );
      success(res, StockCountSchema, saved.dto, { changed: saved.changed });
    },
  });
  for (const action of ['review', 'recount', 'cancel'] as const)
    methods(router, `/stock-counts/:id/${action}`, {
      POST: async (req, res, next) => {
        const current = await access.privateRequest(req, res, true);
        if (action === 'cancel') {
          requireCapability(current.owner, 'counts', 'countDraft');
        } else {
          requireCapability(current.owner, 'counts', 'countReview');
        }
        access.limiter('business', current.security.workspaceId, 60, 60_000);
        success(
          res,
          StockCountSchema,
          (await mutateCount(deps, req, id(req.params.id), action, input(req, ExpectedSchema))).dto,
        );
      },
    });
  methods(
    router,
    '/stock-counts/:id/post',
    {
      POST: async (req, res, next) => {
        const current = await access.privateRequest(req, res, true);
        requireCapability(current.owner, 'counts', 'countPost');
        access.limiter('business', current.security.workspaceId, 60, 60_000);
        const frozen = freezePosting({
          action: 'count.post',
          workspaceId: deps.binding.workspaceId.toHexString(),
          sourceId: id(req.params.id).toHexString(),
          operationKey: operationKey(req),
          input: input(req, ActionInputSchemas['count.post']),
        });
        const accepted = await postCount(privatePostingAuthority(deps, req), frozen);
        postingSuccess(res, accepted.operation, accepted.replayed);
      },
    },
    { keyed: true },
  );
  const floor: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'counts');
    const p = queryInput(req, FloorQuerySchema);
    const applied = FloorAppliedQuerySchema.parse({
      page: Number(p.page ?? 1),
      pageSize: Number(p.pageSize ?? 25),
      lineId: p.lineId ?? null,
      sort: 'reference',
      order: p.order ?? 'asc',
    });
    const { rows, totalRows } = await readCount(deps, current, id(req.params.id), applied);
    listSuccess(
      res,
      FloorBlockerSchema,
      FloorAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };
  methods(router, '/stock-counts/:id/blockers', { GET: floor, HEAD: floor }, { allowQuery: true });
}

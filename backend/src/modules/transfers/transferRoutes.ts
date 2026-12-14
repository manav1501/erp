import {
  IdSchema,
  TransferSchema,
  TransferCreateSchema,
  TransferDraftReplaceSchema,
  TransferQuerySchema,
  TransferAppliedQuerySchema,
  TransferRowSchema,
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
import { saveTransferDraft } from './transferDraftService.js';
import { projectTransfer } from './transferRepository.js';
import { appliedTransfer, listTransfers, readTransfer } from './transferReadService.js';
import { postTransferAction } from './transferPostingService.js';
import { privatePostingAuthority } from '../inventory/postingAuthority.js';
import { freezePosting } from '../inventory/postingIntent.js';
const id = (raw: unknown) => {
  const p = IdSchema.safeParse(raw);
  if (!p.success) throw new ApiProblem(404, 'NOT_FOUND', 'The transfer was not found.');
  return new ObjectId(p.data);
};
export function mountTransferRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const write = async (req: Request, res: Parameters<RequestHandler>[1]) => {
    const current = await access.privateRequest(req, res, true);
    requireCapability(current.owner, 'transfers', 'write');
    access.limiter('business', current.security.workspaceId, 60, 60_000);
    return current;
  };
  const list: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'transfers');
    const applied = appliedTransfer(queryInput(req, TransferQuerySchema));
    const { rows, totalRows } = await listTransfers(deps, current, applied);
    listSuccess(
      res,
      TransferRowSchema,
      TransferAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };
  methods(
    router,
    '/transfers',
    {
      GET: list,
      HEAD: list,
      POST: async (req, res, next) => {
        const current = await write(req, res);
        const command = input(req, TransferCreateSchema);
        requireWarehouseScope(current.owner, command.sourceWarehouse.warehouseId);
        requireWarehouseScope(current.owner, command.destinationWarehouse.warehouseId);
        const saved = await saveTransferDraft(deps, req, command);
        const dto = projectTransfer(saved.record);
        created(res, TransferSchema, dto, `/api/v1/transfers/${dto.id}`, {
          assignments: saved.assignments,
        });
      },
    },
    { allowQuery: true },
  );
  const detail: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'transfers');
    success(res, TransferSchema, await readTransfer(deps, current, id(req.params.id)));
  };
  methods(router, '/transfers/:id', {
    GET: detail,
    HEAD: detail,
    PATCH: async (req, res, next) => {
      await write(req, res);
      const saved = await saveTransferDraft(
        deps,
        req,
        input(req, TransferDraftReplaceSchema),
        id(req.params.id),
      );
      success(res, TransferSchema, projectTransfer(saved.record), {
        changed: saved.changed,
        assignments: saved.assignments,
      });
    },
  });
  for (const [suffix, action] of [
    ['dispatch', 'transfer.dispatch'],
    ['receive', 'transfer.receive'],
    ['cancel', 'transfer.cancel'],
  ] as const)
    methods(
      router,
      `/transfers/:id/${suffix}`,
      {
        POST: async (req, res, next) => {
          const current = await access.privateRequest(req, res, true);
          if (action === 'transfer.dispatch') {
            requireCapability(current.owner, 'transfers', 'dispatch');
          } else if (action === 'transfer.receive') {
            requireCapability(current.owner, 'transfers', 'transferReceive');
          } else {
            requireCapability(current.owner, 'transfers', 'write');
          }
          access.limiter('business', current.security.workspaceId, 60, 60_000);
          const frozen = freezePosting({
            action,
            workspaceId: deps.binding.workspaceId.toHexString(),
            sourceId: id(req.params.id).toHexString(),
            operationKey: operationKey(req),
            input: input(req, ActionInputSchemas[action]),
          });
          const accepted = await postTransferAction(privatePostingAuthority(deps, req), frozen);
          postingSuccess(res, accepted.operation, accepted.replayed);
        },
      },
      { keyed: true },
    );
}

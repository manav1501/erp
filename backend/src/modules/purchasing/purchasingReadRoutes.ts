import {
  ActionInputSchemas,
  IdSchema,
  POAppliedQuerySchema,
  POListRowSchema,
  POQuerySchema,
  POSchema,
  POCreateSchema,
  PODraftReplaceSchema,
  PostedReceiptRowSchema,
  ReceiptHistoryAppliedQuerySchema,
  ReceivableAppliedQuerySchema,
  ReceiptQuerySchema,
  ReceiptSchema,
  type PublicAction,
} from '@stockroom/contracts';
import type { Router, RequestHandler } from 'express';
import { ObjectId } from 'mongodb';
import {
  ApiProblem,
  created,
  input,
  listSuccess,
  methods,
  operationKey,
  pageMeta,
  postingSuccess,
  queryInput,
  success,
} from '../../http/apiResponse.js';
import {
  requireCapability,
  requireModule,
} from '../../http/middleware/requireCapability.js';
import type { AccessDependencies, mountAccessRoutes } from '../auth/accessRoutes.js';
import {
  appliedPOQuery,
  appliedReceivableQuery,
  appliedReceiptHistory,
  listPurchasePage,
  listReceiptHistory,
  readPurchase,
  readReceipt,
} from './purchaseReadService.js';
import { savePurchaseDraft } from './purchaseDraftService.js';
import { projectPO } from './purchaseRepository.js';
import { privatePostingAuthority } from '../inventory/postingAuthority.js';
import { freezePosting } from '../inventory/postingIntent.js';
import { postPurchaseAction } from './purchasePostingService.js';

export function purchaseId(raw: unknown): ObjectId {
  const parsed = IdSchema.safeParse(raw);
  if (!parsed.success) throw new ApiProblem(404, 'NOT_FOUND', 'The purchase record was not found.');
  return new ObjectId(parsed.data);
}
export function mountPurchasingReadRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const write: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res, true);
    requireCapability(current.owner, 'purchaseOrders', 'write');
    access.limiter('business', current.security.workspaceId, 60, 60_000);
  };
  const list: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'purchaseOrders');
    const applied = appliedPOQuery(queryInput(req, POQuerySchema));
    const { rows, totalRows } = await listPurchasePage(deps, current, applied);
    listSuccess(
      res,
      POListRowSchema,
      POAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };
  methods(
    router,
    '/purchase-orders',
    {
      GET: list,
      HEAD: list,
      POST: async (req, res, next) => {
        await write(req, res, next);
        const saved = await savePurchaseDraft(deps, req, input(req, POCreateSchema));
        const dto = projectPO(saved.record);
        created(res, POSchema, dto, `/api/v1/purchase-orders/${dto.id}`, {
          assignments: saved.assignments,
        });
      },
    },
    { allowQuery: true },
  );
  const detail: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'purchaseOrders');
    success(res, POSchema, await readPurchase(deps, current, purchaseId(req.params.id)));
  };
  methods(router, '/purchase-orders/:id', {
    GET: detail,
    HEAD: detail,
    PATCH: async (req, res, next) => {
      await write(req, res, next);
      const saved = await savePurchaseDraft(
        deps,
        req,
        input(req, PODraftReplaceSchema),
        purchaseId(req.params.id),
      );
      // Existing embedded-row assignment envelope also applies to complete Draft replacement.
      success(res, POSchema, projectPO(saved.record), {
        changed: saved.changed,
        assignments: saved.assignments,
      });
    },
  });
  const receiptList: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'receipts');
    const parsed = queryInput(req, ReceiptQuerySchema);
    if (parsed.view === 'history') {
      const applied = appliedReceiptHistory(parsed);
      const { rows, totalRows } = await listReceiptHistory(deps, current, applied);
      listSuccess(
        res,
        PostedReceiptRowSchema,
        ReceiptHistoryAppliedQuerySchema,
        rows,
        applied,
        pageMeta(applied.page, applied.pageSize, totalRows),
      );
    } else {
      const applied = appliedReceivableQuery(parsed);
      const { rows, totalRows } = await listPurchasePage(deps, current, applied);
      listSuccess(
        res,
        POListRowSchema,
        ReceivableAppliedQuerySchema,
        rows,
        applied,
        pageMeta(applied.page, applied.pageSize, totalRows),
      );
    }
  };
  methods(router, '/receipts', { GET: receiptList, HEAD: receiptList }, { allowQuery: true });
  const receiptDetail: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'receipts');
    success(res, ReceiptSchema, await readReceipt(deps, current, purchaseId(req.params.id)));
  };
  methods(router, '/receipts/:id', { GET: receiptDetail, HEAD: receiptDetail });
  const actions = [
    ['issue', 'purchase.issue'],
    ['cancel', 'purchase.cancel'],
    ['close-remainder', 'purchase.close'],
    ['receipts', 'purchase.receive'],
  ] as const satisfies readonly (readonly [string, PublicAction])[];
  for (const [suffix, action] of actions)
    methods(
      router,
      `/purchase-orders/:id/${suffix}`,
      {
        POST: async (req, res, next) => {
          const current = await access.privateRequest(req, res, true);
          if (suffix === 'receipts') {
            requireCapability(current.owner, 'receipts', 'receive');
          } else if (suffix === 'issue') {
            requireCapability(current.owner, 'purchaseOrders', 'issue');
          } else if (suffix === 'cancel') {
            requireCapability(current.owner, 'purchaseOrders', 'cancel');
          } else {
            requireCapability(current.owner, 'purchaseOrders', 'closeRemainder');
          }
          access.limiter('business', current.security.workspaceId, 60, 60_000);
          const sourceId = purchaseId(req.params.id).toHexString();
          const frozen = freezePosting({
            action,
            workspaceId: deps.binding.workspaceId.toHexString(),
            sourceId,
            operationKey: operationKey(req),
            input: input(req, ActionInputSchemas[action]),
          });
          const accepted = await postPurchaseAction(privatePostingAuthority(deps, req), frozen);
          postingSuccess(res, accepted.operation, accepted.replayed);
        },
      },
      { keyed: true },
    );
}

import {
  ActionInputSchemas,
  IdSchema,
  SOAppliedQuerySchema,
  SOListRowSchema,
  SOQuerySchema,
  SOSchema,
  SOCreateSchema,
  SODraftReplaceSchema,
  SalesEventSchema,
  SalesEventQuerySchema,
  SalesEventAppliedQuerySchema,
  ConfirmationPreviewSchema,
  PickListSchema,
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
import { appliedSOQuery, listSalesPage, readSales, listSalesEvents } from './salesReadService.js';
import { saveSalesDraft } from './salesDraftService.js';
import { salesOrders, projectSO } from './salesRepository.js';
import { privatePostingAuthority, observePosting } from '../inventory/postingAuthority.js';
import { freezePosting } from '../inventory/postingIntent.js';
import { salesAllocation } from './salesAllocation.js';
import { postSalesAction } from './salesPostingService.js';
import { readPickList } from './fulfillmentReads.js';
import { mountShipmentHistoryRoutes } from './shipmentHistoryRoutes.js';
const salesId = (raw: unknown) => {
  const p = IdSchema.safeParse(raw);
  if (!p.success) throw new ApiProblem(404, 'NOT_FOUND', 'The sales record was not found.');
  return new ObjectId(p.data);
};
export function mountSalesReadRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const write: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res, true);
    requireCapability(current.owner, 'salesOrders', 'write');
    access.limiter('business', current.security.workspaceId, 60, 60_000);
  };
  const list: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'salesOrders');
    const applied = appliedSOQuery(queryInput(req, SOQuerySchema));
    const { rows, totalRows } = await listSalesPage(deps, current, applied);
    listSuccess(
      res,
      SOListRowSchema,
      SOAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };
  methods(
    router,
    '/sales-orders',
    {
      GET: list,
      HEAD: list,
      POST: async (req, res, next) => {
        await write(req, res, next);
        const saved = await saveSalesDraft(deps, req, input(req, SOCreateSchema));
        const dto = projectSO(saved.record);
        created(res, SOSchema, dto, `/api/v1/sales-orders/${dto.id}`, {
          assignments: saved.assignments,
        });
      },
    },
    { allowQuery: true },
  );
  const detail: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'salesOrders');
    success(res, SOSchema, await readSales(deps, current, salesId(req.params.id)));
  };
  methods(router, '/sales-orders/:id', {
    GET: detail,
    HEAD: detail,
    PATCH: async (req, res, next) => {
      await write(req, res, next);
      const saved = await saveSalesDraft(
        deps,
        req,
        input(req, SODraftReplaceSchema),
        salesId(req.params.id),
      );
      success(res, SOSchema, projectSO(saved.record), {
        changed: saved.changed,
        assignments: saved.assignments,
      });
    },
  });
  const events: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'salesOrders');
    const parsed = queryInput(req, SalesEventQuerySchema);
    const applied = {
      page: Number(parsed.page ?? 1),
      pageSize: Number(parsed.pageSize ?? 25) as 25 | 50 | 100,
      sort: 'created-at' as const,
      order: parsed.order ?? ('asc' as const),
    };
    const { rows, totalRows } = await listSalesEvents(
      deps,
      current,
      salesId(req.params.id),
      applied,
    );
    listSuccess(
      res,
      SalesEventSchema,
      SalesEventAppliedQuerySchema,
      rows,
      applied,
      pageMeta(applied.page, applied.pageSize, totalRows),
    );
  };
  methods(router, '/sales-orders/:id/events', { GET: events, HEAD: events }, { allowQuery: true });
  const preview: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'salesOrders');
    access.limiter('expensive-read', current.security.workspaceId, 30, 60_000);
    const id = salesId(req.params.id);
    const result = await observePosting(privatePostingAuthority(deps, req), async (c) => {
      const row = await salesOrders(c.db).findOne(
        { _id: id, workspaceId: c.workspaceId },
        { session: c.session, timeoutMS: c.remaining() },
      );
      if (!row) throw new ApiProblem(404, 'NOT_FOUND', 'The sales order was not found.');
      return (await salesAllocation(c, row)).preview;
    });
    success(res, ConfirmationPreviewSchema, result);
  };
  methods(router, '/sales-orders/:id/confirmation-preview', { GET: preview, HEAD: preview });
  const pickList: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    requireModule(current.owner, 'shipments');
    success(
      res,
      PickListSchema,
      await readPickList(privatePostingAuthority(deps, req), salesId(req.params.id)),
    );
  };
  methods(router, '/sales-orders/:id/pick-list', { GET: pickList, HEAD: pickList });
  for (const [suffix, action] of [
    ['confirm', 'sales.confirm'],
    ['cancel', 'sales.cancel'],
    ['pick', 'sales.pick'],
    ['shipments', 'sales.ship'],
  ] as const)
    methods(
      router,
      `/sales-orders/:id/${suffix}`,
      {
        POST: async (req, res, next) => {
          const current = await access.privateRequest(req, res, true);
          if (action === 'sales.confirm') {
            requireCapability(current.owner, 'salesOrders', 'confirm');
          } else if (action === 'sales.cancel') {
            requireCapability(current.owner, 'salesOrders', 'cancel');
          } else if (action === 'sales.pick') {
            requireCapability(current.owner, 'shipments', 'pick');
          } else {
            requireCapability(current.owner, 'shipments', 'ship');
          }
          access.limiter('business', current.security.workspaceId, 60, 60_000);
          const frozen = freezePosting({
            action,
            workspaceId: deps.binding.workspaceId.toHexString(),
            sourceId: salesId(req.params.id).toHexString(),
            operationKey: operationKey(req),
            input: input(req, ActionInputSchemas[action]),
          });
          const accepted = await postSalesAction(privatePostingAuthority(deps, req), frozen);
          postingSuccess(res, accepted.operation, accepted.replayed);
        },
      },
      { keyed: true },
    );
  mountShipmentHistoryRoutes(router, deps, access);
}

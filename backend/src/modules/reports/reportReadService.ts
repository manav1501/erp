import {
  DashboardQuerySchema,
  DashboardSchema,
  DashboardTrendsQuerySchema,
  DashboardTrendsSchema,
  InventoryQuerySchema,
  MovementQuerySchema,
  LowQuerySchema,
  OutstandingQuerySchema,
  type ReportKind,
  type LowAppliedQuery,
  type OutstandingAppliedQuery,
} from '@stockroom/contracts';
import { ObjectId } from 'mongodb';
import {
  domainSnapshot as workspaceSnapshot,
  type ReadDependencies,
} from '../workspaces/domainSnapshot.js';
import {
  appliedInventoryQuery,
  appliedMovementQuery,
  readInventoryPage,
  readMovementPage,
  readLowPage,
  readLowSkuCount,
  readRecentMovements,
  readMovementTrend,
  collectInventory,
  collectMovements,
  collectLow,
  readObservation,
  type ReadScope,
} from '../inventory/inventory.public.js';
import {
  readOutstandingPage,
  collectOutstanding,
  readOpenReceiptCount,
} from '../purchasing/purchasing.public.js';
import { readAwaitingDispatchCount } from '../sales/sales.public.js';
import { ApiProblem } from '../../http/apiResponse.js';
import { readOperationTrend } from './trendReadService.js';
type Current = Parameters<typeof workspaceSnapshot>[1];
export function normalizedReport(kind: ReportKind, raw: unknown) {
  if (kind === 'current-inventory')
    return { kind, query: appliedInventoryQuery(InventoryQuerySchema.parse(raw)) } as const;
  if (kind === 'movements')
    return { kind, query: appliedMovementQuery(MovementQuerySchema.parse(raw)) } as const;
  if (kind === 'low-stock') {
    const p = LowQuerySchema.parse(raw);
    const query: LowAppliedQuery = {
      page: Number(p.page ?? 1),
      pageSize: Number(p.pageSize ?? 25) as 25 | 50 | 100,
      q: p.q || null,
      warehouseId: p.warehouseId ?? null,
      warehouseScope: p.warehouseScope ?? null,
      productId: p.productId ?? null,
      sort: p.sort ?? 'sku',
      order: p.order ?? 'asc',
    };
    return { kind, query } as const;
  }
  const p = OutstandingQuerySchema.parse(raw);
  const query: OutstandingAppliedQuery = {
    page: Number(p.page ?? 1),
    pageSize: Number(p.pageSize ?? 25) as 25 | 50 | 100,
    q: p.q || null,
    warehouseId: p.warehouseId ?? null,
    supplierId: p.supplierId ?? null,
    productId: p.productId ?? null,
    from: p.from ?? null,
    to: p.to ?? null,
    sort: p.sort ?? 'expected-date',
    order: p.order ?? 'asc',
  };
  return { kind: 'outstanding-purchases', query } as const;
}
export type ReportDescriptor = ReturnType<typeof normalizedReport>;
export function reportObservation<T>(
  deps: ReadDependencies,
  current: Current,
  work: (scope: ReadScope) => Promise<T>,
  options?: Parameters<typeof workspaceSnapshot>[3],
) {
  return workspaceSnapshot(
    deps,
    current,
    async (fresh, session, remaining) =>
      work({
        mode: fresh.workspace.kind === 'demo' ? 'demo' : 'private',
        deps,
        workspaceId: fresh.workspace._id,
        session,
        remaining,
        timezone: fresh.workspace.timezone,
        observedAt: new Date(deps.now()).toISOString(),
      }),
    options,
  );
}
export async function reportPage(scope: ReadScope, p: ReportDescriptor) {
  switch (p.kind) {
    case 'current-inventory':
      return readInventoryPage(scope, p.query);
    case 'movements':
      return readMovementPage(scope, p.query);
    case 'low-stock':
      return readLowPage(scope, p.query);
    case 'outstanding-purchases':
      return {
        ...(await readOutstandingPage(scope.deps.db, scope, p.query)),
        observation: readObservation(scope),
      };
  }
}
export async function collectReport(scope: ReadScope, p: ReportDescriptor) {
  switch (p.kind) {
    case 'current-inventory':
      return collectInventory(scope, p.query);
    case 'movements':
      return collectMovements(scope, p.query);
    case 'low-stock':
      return collectLow(scope, p.query);
    case 'outstanding-purchases':
      return collectOutstanding(scope.deps.db, scope, p.query);
  }
}
export function readDashboard(deps: ReadDependencies, current: Current, raw: unknown) {
  const p = DashboardQuerySchema.parse(raw);
  return reportObservation(deps, current, async (scope) => {
    const options = { session: scope.session, timeoutMS: scope.remaining() };
    const selected = p.warehouseId
      ? await deps.db
          .collection('warehouses')
          .findOne({ _id: new ObjectId(p.warehouseId), workspaceId: scope.workspaceId }, options)
      : null;
    if (p.warehouseId && !selected)
      throw new ApiProblem(404, 'NOT_FOUND', 'The dashboard warehouse was not found.');
    if (selected && selected.status !== 'active')
      throw new ApiProblem(
        409,
        'FILTER_CONTEXT_CHANGED',
        'The selected warehouse is no longer active.',
      );
    const warehouses = selected
      ? [selected]
      : await deps.db
          .collection('warehouses')
          .find(
            { workspaceId: scope.workspaceId, status: 'active' },
            { session: scope.session, timeoutMS: scope.remaining(), projection: { _id: 1 } },
          )
          .limit(4)
          .toArray();
    if (warehouses.length > 3)
      throw new ApiProblem(
        503,
        'DATA_INTEGRITY',
        'The active warehouse set exceeds the supported limit.',
      );
    const ids = warehouses.map((w) => w._id);
    let lowStockSkuCount = 0,
      openReceiptOrderCount = 0,
      awaitingDispatchOrderCount = 0;
    let recentMovements: Awaited<ReturnType<typeof readRecentMovements>> = [];
    if (ids.length) {
      const query = normalizedReport('low-stock', {
        ...(p.warehouseId ? { warehouseId: p.warehouseId } : { warehouseScope: 'active' }),
      });
      if (query.kind !== 'low-stock') throw new Error('Invalid dashboard collaborator.');
      lowStockSkuCount = await readLowSkuCount(scope, query.query);
      openReceiptOrderCount = await readOpenReceiptCount(deps.db, scope, ids);
      awaitingDispatchOrderCount = await readAwaitingDispatchCount(
        deps.db,
        scope.workspaceId,
        ids,
        scope.session,
        scope.remaining,
      );
      recentMovements = await readRecentMovements(scope, ids);
    }
    return {
      data: DashboardSchema.parse({
        warehouseScope: {
          kind: p.warehouseId ? 'single' : 'allActive',
          warehouseIds: ids.map((id) => id.toHexString()),
        },
        lowStockSkuCount,
        openReceiptOrderCount,
        awaitingDispatchOrderCount,
        recentMovements,
      }),
      observation: readObservation(scope),
    };
  });
}

export function readDashboardTrends(deps: ReadDependencies, current: Current, raw: unknown) {
  const p = DashboardTrendsQuerySchema.parse(raw);
  const rangeDays = Number(p.range ?? '14') as 7 | 14 | 30 | 90;
  return reportObservation(deps, current, async (scope) => {
    const options = { session: scope.session, timeoutMS: scope.remaining() };
    const selected = p.warehouseId
      ? await deps.db
          .collection('warehouses')
          .findOne({ _id: new ObjectId(p.warehouseId), workspaceId: scope.workspaceId }, options)
      : null;
    if (p.warehouseId && !selected)
      throw new ApiProblem(404, 'NOT_FOUND', 'The dashboard warehouse was not found.');
    if (selected && selected.status !== 'active')
      throw new ApiProblem(
        409,
        'FILTER_CONTEXT_CHANGED',
        'The selected warehouse is no longer active.',
      );
    const warehouses = selected
      ? [selected]
      : await deps.db
          .collection('warehouses')
          .find(
            { workspaceId: scope.workspaceId, status: 'active' },
            { session: scope.session, timeoutMS: scope.remaining(), projection: { _id: 1 } },
          )
          .limit(4)
          .toArray();
    if (warehouses.length > 3)
      throw new ApiProblem(
        503,
        'DATA_INTEGRITY',
        'The active warehouse set exceeds the supported limit.',
      );
    const ids = warehouses.map((w) => w._id);
    const movementSeries = await readMovementTrend(scope, ids, rangeDays);
    const operationSeries = await readOperationTrend(
      deps.db,
      scope.workspaceId,
      scope.timezone,
      scope.observedAt,
      rangeDays,
      scope.session,
      scope.remaining,
    );
    return {
      data: DashboardTrendsSchema.parse({
        warehouseScope: {
          kind: p.warehouseId ? 'single' : 'allActive',
          warehouseIds: ids.map((id) => id.toHexString()),
        },
        rangeDays,
        movementSeries,
        operationSeries,
      }),
      observation: readObservation(scope),
    };
  });
}

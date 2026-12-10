import { BillingSchema, PlanSchema } from '@stockroom/contracts';
import type { ClientSession, Db } from 'mongodb';
import type { Workspace } from '../auth/ownerRepository.js';
import { examples, group, type Blocker } from '../workspaces/scopeObservations.js';

import { ApiProblem } from '../../http/apiResponse.js';
import { countActiveWarehouses } from '../warehouses/warehouseRepository.js';

const catalog = [
  {
    plan: 'starter',
    monthlyMinor: 0,
    currency: 'USD',
    ownerSeats: 1,
    warehouseLimit: 1,
    transfers: false,
    csv: false,
  },
  {
    plan: 'pro',
    monthlyMinor: 2900,
    currency: 'USD',
    ownerSeats: 1,
    warehouseLimit: 3,
    transfers: true,
    csv: true,
  },
] as const;

export function planEntitlements(plan: Workspace['plan']) {
  return PlanSchema.parse(plan) === 'starter' ? catalog[0] : catalog[1];
}

/** Pure downgrade decision over already observed usage facts. */
export function evaluateDowngrade(input: {
  plan: Workspace['plan'];
  activeWarehouses: number;
  unfinishedTransfers: { draft: number; inTransit: number; total: number };
}) {
  if (input.plan === 'starter') {
    return { state: 'notApplicable' as const, reasons: [] as string[] };
  }
  const reasons: string[] = [];
  if (input.activeWarehouses !== 1) reasons.push('activeWarehouseCount');
  if (input.unfinishedTransfers.total !== 0) reasons.push('unfinishedTransfers');
  return {
    state: reasons.length ? ('blocked' as const) : ('eligible' as const),
    reasons,
  };
}

export function canAdmitWarehouse(plan: Workspace['plan'], activeWarehouses: number) {
  return activeWarehouses < planEntitlements(plan).warehouseLimit;
}

export function canAdmitTransfer(plan: Workspace['plan']) {
  return planEntitlements(plan).transfers;
}

export async function observeBilling(
  db: Db,
  workspace: Workspace,
  session: ClientSession,
  remaining: () => number,
) {
  const warehouseFilter = { workspaceId: workspace._id, status: 'active' };
  const transferFilter = { workspaceId: workspace._id, status: { $in: ['draft', 'inTransit'] } };
  const activeWarehouses = await db
    .collection('warehouses')
    .countDocuments(warehouseFilter, { session, timeoutMS: remaining() });
  const transfers = db.collection('transfers');
  const draft = await transfers.countDocuments(
    { workspaceId: workspace._id, status: 'draft' },
    { session, timeoutMS: remaining() },
  );
  const inTransit = await transfers.countDocuments(
    { workspaceId: workspace._id, status: 'inTransit' },
    { session, timeoutMS: remaining() },
  );
  const total = draft + inTransit;
  const blockers: Blocker[] = [];
  let capacity = 25;
  if (workspace.plan === 'pro' && activeWarehouses !== 1) {
    const rows = await examples(
      db,
      'warehouses',
      warehouseFilter,
      'warehouse',
      session,
      remaining,
      capacity,
    );
    blockers.push(group('activeWarehouseCount', activeWarehouses, rows));
    capacity -= rows.length;
  }
  if (workspace.plan === 'pro' && total !== 0) {
    blockers.push(
      group(
        'unfinishedTransfers',
        total,
        await examples(db, 'transfers', transferFilter, 'transfer', session, remaining, capacity),
      ),
    );
  }
  const change = workspace.lastPlanChange;
  return BillingSchema.parse({
    plan: workspace.plan,
    subscriptionMode: workspace.subscriptionMode,
    planRevision: workspace.planRevision.toString(),
    lastPlanChange: change
      ? {
          from: change.from,
          to: change.to,
          at: change.at.toISOString(),
          actor: { kind: change.actor.kind, displayName: change.actor.displayName },
          planRevision: change.planRevision.toString(),
        }
      : null,
    ownerSeats: 1,
    activeWarehouses,
    warehouseLimit: planEntitlements(workspace.plan).warehouseLimit,
    unfinishedTransfers: { draft, inTransit, total },
    catalog,
    downgrade: {
      state:
        workspace.plan === 'starter' ? 'notApplicable' : blockers.length ? 'blocked' : 'eligible',
      blockers,
    },
  });
}

/** New transfer admission shares the canonical plan policy; accepted replay precedes this gate. */
export async function requireTransferPlan(
  db: Db,
  workspace: Workspace,
  session: ClientSession,
  remaining: () => number,
) {
  if (canAdmitTransfer(workspace.plan)) return;
  const activeWarehouses = await countActiveWarehouses(db, workspace._id, {
    session,
    timeoutMS: remaining(),
  });
  throw new ApiProblem(
    403,
    'PLAN_REQUIRED',
    'Transfers require Pro. Review your plan before another new transfer action.',
    {
      kind: 'plan',
      plan: workspace.plan,
      activeWarehouses,
      warehouseLimit: planEntitlements(workspace.plan).warehouseLimit,
      requiredPlan: 'pro',
    },
  );
}

import { observeBilling } from '../billing/billingPolicy.js';
import {
  BillingSchema,
  CURRENCY_CATALOG,
  CountryCodeSchema,
  OwnerProfileSchema,
  PlanInputSchema,
  ProfilePatchSchema,
  WorkspaceOptionsSchema,
  WorkspacePatchSchema,
  WorkspaceSettingsSchema,
} from '@stockroom/contracts';
import type { RequestHandler, Router } from 'express';
import { Long, type Db, type ClientSession } from 'mongodb';
import type { z } from 'zod';
import { ApiProblem, input, methods, success } from '../../http/apiResponse.js';
import type { mountAccessRoutes } from '../auth/accessRoutes.js';
import { type AccessDependencies } from '../auth/accessRoutes.js';
import {
  isSupportedTimezone,
  ownerCollections,
  projectCurrentOwner,
  maxRevision,
  type Workspace,
} from '../auth/ownerRepository.js';
import { workspaceMutation, workspaceSnapshot } from './workspaceAccess.js';
import { examples, group, target, type Blocker, type Ref } from './scopeObservations.js';
import { requireCapability } from '../../http/middleware/requireCapability.js';

function nextRevision(revision: Long): Long {
  if (revision.greaterThanOrEqual(maxRevision))
    throw new ApiProblem(503, 'DATA_INTEGRITY', 'The revision limit was reached.');
  return revision.add(Long.ONE);
}

function reviewRevision(expectedRevision: string, current: Long, target: Ref) {
  if (current.toString() !== expectedRevision) {
    throw new ApiProblem(
      409,
      'REVISION_CONFLICT',
      'Reload and review the current values before saving.',
      {
        kind: 'revision',
        target,
        expectedRevision,
        currentRevision: current.toString(),
      },
    );
  }
}

function lockProjection(lock: Workspace['currencyLock']) {
  return lock
    ? {
        source: { ...lock.source, id: lock.source.id.toHexString() },
        at: lock.at.toISOString(),
        actor: { kind: lock.actor.kind, displayName: lock.actor.displayName },
      }
    : null;
}

async function currencyEligibility(
  db: Db,
  workspace: Workspace,
  session: ClientSession,
  remaining: () => number,
) {
  const lock = lockProjection(workspace.currencyLock);
  const blockers: Blocker[] = [];
  if (!lock) {
    let capacity = 25;
    const filter = { workspaceId: workspace._id, currency: { $exists: true } };
    const sources = [
      ['products', 'product'],
      ['purchase_orders', 'purchaseOrder'],
      ['sales_orders', 'salesOrder'],
    ] as const;
    let orderCount = 0;
    const orderExamples: Ref[] = [];
    for (const [collection, kind] of sources) {
      const count = await db
        .collection(collection)
        .countDocuments(filter, { session, timeoutMS: remaining() });
      if (count === 0) continue;
      const rows = await examples(db, collection, filter, kind, session, remaining, capacity);
      capacity -= rows.length;
      if (kind === 'product') blockers.push(group('monetaryProducts', count, rows));
      else {
        orderCount += count;
        orderExamples.push(...rows);
      }
    }
    if (orderCount) blockers.push(group('monetaryOrders', orderCount, orderExamples));
  }
  return { editable: !lock && blockers.length === 0, lock, blockers };
}

export function mountWorkspaceRoutes(
  router: Router,
  deps: AccessDependencies,
  access: ReturnType<typeof mountAccessRoutes>,
) {
  const { users, workspaces } = ownerCollections(deps.db);
  const observation = (timezone: string) => ({
    observedAt: new Date(deps.now()).toISOString(),
    timezone,
    scope: 'response' as const,
  });

  methods(router, '/me', {
    GET: access.me,
    HEAD: access.me,
    PATCH: async (req, res) => {
      const current = await access.privateRequest(req, res, true);
      requireCapability(current.owner, 'settings', 'write');
      access.limiter('business', current.security.workspaceId, 60, 60_000);
      const patch = input(req, ProfilePatchSchema);
      const saved = await workspaceMutation(deps, req, undefined, async (attempt) => {
        const { owner, actor, session, remaining } = attempt;
        requireCapability(owner, 'settings', 'write');
        reviewRevision(
          patch.expectedRevision,
          owner.revision,
          target('owner', owner._id, owner.name),
        );
        const changed = owner.name !== patch.name;
        const update = changed
          ? {
              name: patch.name,
              revision: nextRevision(owner.revision),
              updatedAt: new Date(deps.now()),
              updatedBy: actor,
            }
          : {};
        if (changed)
          await users.updateOne(
            { _id: owner._id, workspaceId: owner.workspaceId },
            { $set: update },
            { session, timeoutMS: remaining() },
          );
        return {
          data: projectCurrentOwner(
            { ...attempt, owner: { ...owner, ...update } },
            attempt.expiresAt,
          ).owner,
          changed,
        };
      });
      success(res, OwnerProfileSchema, saved.data, { changed: saved.changed });
    },
  });

  const readWorkspace: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    const data = await workspaceSnapshot(deps, current, async (fresh, session, remaining) => ({
      ...projectCurrentOwner(fresh, current.security.expiresAt).workspace,
      currencyEligibility: await currencyEligibility(deps.db, fresh.workspace, session, remaining),
    }));
    success(res, WorkspaceSettingsSchema, data, { observation: observation(data.timezone) });
  };
  methods(router, '/workspace', {
    GET: readWorkspace,
    HEAD: readWorkspace,
    PATCH: async (req, res) => {
      const current = await access.privateRequest(req, res, true);
      requireCapability(current.owner, 'settings', 'write');
      access.limiter('business', current.security.workspaceId, 60, 60_000);
      const patch = input(req, WorkspacePatchSchema);
      if (patch.timezone && !isSupportedTimezone(patch.timezone))
        throw new ApiProblem(422, 'INPUT_INVALID', 'Choose a supported timezone.');
      const saved = await workspaceMutation(
        deps,
        req,
        patch.currency ? 'currency' : undefined,
        async (attempt) => {
          const { workspace, actor, session, remaining } = attempt;
          reviewRevision(
            patch.expectedRevision,
            workspace.revision,
            target('workspace', workspace._id, workspace.name),
          );
          const effectiveCurrency =
            patch.currency !== undefined && patch.currency.code !== workspace.currency.code;
          const eligibility = await currencyEligibility(deps.db, workspace, session, remaining);
          if (effectiveCurrency && !eligibility.editable) {
            throw new ApiProblem(
              409,
              eligibility.lock ? 'CURRENCY_LOCKED' : 'CURRENCY_DATA_EXISTS',
              'The workspace currency cannot be changed.',
              {
                kind: 'currency',
                currency: workspace.currency,
                lock: eligibility.lock,
                blockers: eligibility.blockers,
              },
            );
          }
          const name = patch.name ?? workspace.name;
          const timezone = patch.timezone ?? workspace.timezone;
          const changed =
            effectiveCurrency || name !== workspace.name || timezone !== workspace.timezone;
          const update = changed
            ? {
                name,
                timezone,
                currency: patch.currency ?? workspace.currency,
                revision: nextRevision(workspace.revision),
                updatedAt: new Date(deps.now()),
                updatedBy: actor,
              }
            : {};
          if (changed)
            await workspaces.updateOne(
              { _id: workspace._id },
              { $set: update },
              { session, timeoutMS: remaining() },
            );
          return {
            data: {
              ...projectCurrentOwner(
                { ...attempt, workspace: { ...workspace, ...update } },
                attempt.expiresAt,
              ).workspace,
              currencyEligibility: eligibility,
            },
            changed,
          };
        },
      );
      success(res, WorkspaceSettingsSchema, saved.data, { changed: saved.changed });
    },
  });
  const options: RequestHandler = async (req, res) => {
    const { workspace } = await access.privateRequest(req, res);
    const timezones = [
      ...new Set([...Intl.supportedValuesOf('timeZone'), 'UTC', workspace.timezone]),
    ].sort();
    success(res, WorkspaceOptionsSchema, {
      currencies: Object.entries(CURRENCY_CATALOG).map(([code, minorUnit]) => ({
        code,
        minorUnit,
      })) as z.input<typeof WorkspaceOptionsSchema>['currencies'],
      countries: [...CountryCodeSchema.options],
      timezones,
    });
  };
  methods(router, '/workspace/options', { GET: options, HEAD: options });

  const billing: RequestHandler = async (req, res) => {
    const current = await access.privateRequest(req, res);
    const result = await workspaceSnapshot(
      deps,
      current,
      async ({ workspace }, session, remaining) => ({
        data: await observeBilling(deps.db, workspace, session, remaining),
        timezone: workspace.timezone,
      }),
    );
    success(res, BillingSchema, result.data, { observation: observation(result.timezone) });
  };
  methods(router, '/billing', { GET: billing, HEAD: billing });
  methods(router, '/billing/change-plan', {
    POST: async (req, res) => {
      const current = await access.privateRequest(req, res, true);
      requireCapability(current.owner, 'billing', 'write');
      access.limiter('business', current.security.workspaceId, 60, 60_000);
      const command = input(req, PlanInputSchema);
      const saved = await workspaceMutation(
        deps,
        req,
        'plan',
        async ({ workspace, actor, session, remaining, owner }) => {
          requireCapability(owner, 'billing', 'write');
          const ref = target('workspace', workspace._id, workspace.name);
          reviewRevision(command.expectedRevision, workspace.planRevision, ref);
          const data = await observeBilling(deps.db, workspace, session, remaining);
          if (command.plan === workspace.plan)
            return { data, changed: false, timezone: workspace.timezone };
          if (command.plan === 'starter' && data.downgrade.state !== 'eligible') {
            throw new ApiProblem(
              409,
              'DOWNGRADE_BLOCKED',
              'Resolve the downgrade blockers first.',
              { kind: 'blockers', target: ref, groups: data.downgrade.blockers },
            );
          }
          const planRevision = nextRevision(workspace.planRevision);
          const update = {
            plan: command.plan,
            planRevision,
            lastPlanChange: {
              from: workspace.plan,
              to: command.plan,
              at: new Date(deps.now()),
              actor,
              planRevision,
            },
          };
          const changed = await workspaces.updateOne(
            { _id: workspace._id, planRevision: workspace.planRevision, plan: workspace.plan },
            { $set: update },
            { session, timeoutMS: remaining() },
          );
          if (changed.modifiedCount !== 1)
            throw new ApiProblem(
              503,
              'DATA_INTEGRITY',
              'The reviewed plan change could not be recorded.',
            );
          return {
            data: await observeBilling(deps.db, { ...workspace, ...update }, session, remaining),
            changed: true,
            timezone: workspace.timezone,
          };
        },
      );
      success(res, BillingSchema, saved.data, {
        changed: saved.changed,
        observation: observation(saved.timezone),
      });
    },
  });
}

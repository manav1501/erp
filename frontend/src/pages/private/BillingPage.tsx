import { useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  PlanInputSchema,
  PLAN_CATALOG,
  type BillingSchema,
  type BlockerGroupSchema,
} from '@stockroom/contracts';
import type { z } from 'zod';
import { useAccess } from '../../app/providers/AccessContext';
import { useMasterMutation } from '../../app/providers/useMasterMutation';
import { useCatalogApi } from '../../lib/api/useCatalogApi';
import { RequestProblem } from '../../lib/api/transport';
import { useMasterDraft } from '../../components/forms/useMasterDraft';
import { MasterFormFeedback } from '../../components/forms/MasterFormFeedback';
import { ReviewDialog } from '../../components/ui/ReviewDialog';
import { SectionCard } from '../../components/ui/card';
type Billing = z.infer<typeof BillingSchema>;
type Draft = Billing & { id: string; revision: string };
const fieldsOf = (r: Draft) => ({ plan: r.plan });
function Blockers({ groups }: { groups: z.infer<typeof BlockerGroupSchema>[] }) {
  return (
    <div>
      <p>
        Starter requires exactly one active warehouse and no Draft or In Transit transfers. Resolve
        these through the owning workflows; this command never archives or receives stock for you.
      </p>
      <ul>
        {groups.map((g) => (
          <li key={g.category}>
            {g.category}: {g.count}
            <ul>
              {g.examples.map((t) => (
                <li key={t.id}>
                  {t.kind === 'warehouse' || t.kind === 'transfer' ? (
                    <Link
                      to={`/app/${t.kind === 'warehouse' ? 'warehouses' : 'transfers'}/${t.id}`}
                    >
                      {t.reference}
                    </Link>
                  ) : (
                    t.reference
                  )}
                </li>
              ))}
            </ul>
            {g.truncated && <p>Examples are bounded; the count covers all blockers.</p>}
          </li>
        ))}
      </ul>
      <Link to="/app/warehouses">Review warehouses</Link> ·{' '}
      <Link to="/app/transfers">Review transfers</Link>
    </div>
  );
}
export function BillingPage() {
  const access = useAccess(),
    api = useCatalogApi(),
    cache = useQueryClient();
  const query = useQuery({
    queryKey: ['billing', access.epoch, access.me?.workspace.id],
    enabled: access.phase === 'private',
    queryFn: ({ signal }) => api.getBilling(signal),
  });
  const incoming = query.data
    ? { ...query.data.data, id: access.me!.workspace.id, revision: query.data.data.planRevision }
    : undefined;
  const draft = useMasterDraft<Draft, { plan: 'starter' | 'pro' }>(
      incoming,
      { plan: 'starter' },
      fieldsOf,
    ),
    baseline = draft.baseline;
  const [review, setReview] = useState<{ record: Billing; plan: 'starter' | 'pro' } | null>(null),
    [message, setMessage] = useState<string | null>(null),
    [failure, setFailure] = useState<unknown>(null),
    focus = useRef<HTMLElement | null>(null);
  const apply = (r: Billing) =>
    access.updateMe(
      (me) => ({
        ...me,
        workspace:
          BigInt(r.planRevision) >= BigInt(me.workspace.planRevision)
            ? { ...me.workspace, plan: r.plan, planRevision: r.planRevision }
            : me.workspace,
      }),
      access.epoch,
    );
  const save = useMasterMutation({
    key: 'billing:plan',
    label: 'Simulated plan change',
    path: '/app/settings/billing',
    mutationFn: async () => {
      throw new Error('Review the target plan first.');
    },
    invalidateKeys: [
      'billing',
      'workspace-settings',
      'dashboard',
      'reports',
      'warehouses',
      'warehouse',
      'master-options',
      'transfers',
      'transfer',
    ],
    onAccepted: (result: Awaited<ReturnType<typeof api.changePlan>>) => {
      apply(result.data);
      cache.setQueryData(['billing', access.epoch, access.me?.workspace.id], result);
    },
    onSuccess: (result: Awaited<ReturnType<typeof api.changePlan>>) => {
      draft.reset({
        ...result.data,
        id: access.me!.workspace.id,
        revision: result.data.planRevision,
      });
      draft.accepted();
      setReview(null);
      setFailure(null);
      setMessage(
        result.meta.changed === false
          ? 'The current plan is unchanged.'
          : 'The simulated plan change was accepted. No payment was collected.',
      );
    },
    onError: (error) => {
      setReview(null);
      setFailure(error);
      setMessage(error instanceof Error ? error.message : 'The plan could not be confirmed.');
    },
  });
  const context = failure instanceof RequestProblem ? failure.problem.context : null;
  const blocked = save.isPending || save.blocked || !baseline;
  return (
    <SectionCard className="sr-enter stack">
      <h1>Subscription plans</h1>
      <p>
        Simulated plans. No payment is collected. USD catalog prices are independent of your
        workspace base currency.
      </p>
      <Link to="/app/settings">Workspace settings</Link>
      {query.isPending && <p role="status">Loading current billing…</p>}
      {query.isError && (
        <p role="alert">
          {baseline
            ? 'Refresh failed; your reviewed plan and draft are retained.'
            : 'Billing is unavailable.'}
        </p>
      )}
      <button
        type="button"
        onClick={() => {
          void query.refetch();
        }}
      >
        Refresh billing
      </button>
      <MasterFormFeedback
        newer={draft.newer}
        reload={() => {
          if (incoming) draft.reset(incoming);
        }}
        blocked={save.blocked}
        inspect={() =>
          save.inspect(async () => {
            const billing = await api.getBilling();
            const me = await access.privateApi().me();
            if (!access.current(access.epoch)) return;
            if (me) access.updateMe(() => me.data, access.epoch);
            cache.setQueryData(['billing', access.epoch, access.me?.workspace.id], billing);
          })
        }
        path="/app/settings/billing"
      />
      {save.blocked && (
        <p>
          Inspection reports the current plan only. A matching target does not prove that the
          original lost response committed; a different or newer revision requires deliberate reload
          and review.
        </p>
      )}
      {message && <p role="status">{message}</p>}
      {context?.kind === 'blockers' && <Blockers groups={context.groups} />}
      <div className="list-toolbar">
        {PLAN_CATALOG.map((p) => (
          <section key={p.plan}>
            <h2>{p.plan === 'pro' ? 'Pro' : 'Starter'}</h2>
            <p>
              ${p.monthlyMinor / 100} USD/month · {p.ownerSeats} owner · up to {p.warehouseLimit}{' '}
              active warehouse{p.warehouseLimit === 1 ? '' : 's'}
            </p>
            <p>
              Core inventory, purchasing, sales, counts and four reports included.{' '}
              {p.transfers
                ? 'Transfers and private CSV included.'
                : 'Transfers and CSV require Pro.'}
            </p>
          </section>
        ))}
      </div>
      {baseline && (
        <>
          <p>
            Reviewed current plan: {baseline.plan}, plan revision {baseline.planRevision}. Active
            warehouses: {baseline.activeWarehouses}/{baseline.warehouseLimit}. Unfinished transfers:
            Draft {baseline.unfinishedTransfers.draft}, In Transit{' '}
            {baseline.unfinishedTransfers.inTransit}.
          </p>
          {baseline.lastPlanChange && (
            <p>
              Last recorded change: {baseline.lastPlanChange.from} → {baseline.lastPlanChange.to},{' '}
              {baseline.lastPlanChange.at} by {baseline.lastPlanChange.actor.displayName}.
            </p>
          )}
          {baseline.downgrade.state === 'blocked' && (
            <Blockers groups={baseline.downgrade.blockers} />
          )}
          <label>
            Target plan
            <select
              value={draft.fields.plan}
              disabled={blocked}
              onChange={(e) => draft.edit({ plan: e.target.value as 'starter' | 'pro' })}
            >
              <option value="starter">Starter</option>
              <option value="pro">Pro</option>
            </select>
          </label>
          <button
            type="button"
            disabled={blocked}
            onClick={(e) => {
              focus.current = e.currentTarget;
              setReview({ record: structuredClone(baseline), plan: draft.fields.plan });
              setFailure(null);
            }}
          >
            Review plan change
          </button>
        </>
      )}
      <ReviewDialog
        open={review !== null}
        title="Review simulated plan"
        description="Change only the subscription plan; no charge, stock posting or automatic blocker resolution occurs."
        onOpenChange={(open) => {
          if (!open) setReview(null);
        }}
        returnFocus={() => focus.current}
      >
        {review && (
          <div>
            <p>
              {review.record.plan} → {review.plan}, original plan revision{' '}
              {review.record.planRevision}.{' '}
              {review.plan === 'pro'
                ? 'Gain transfers, CSV and up to three active warehouses.'
                : 'New transfers and CSV will be unavailable; historical transfers and all report views remain readable.'}
            </p>
            {review.plan === 'starter' && review.record.plan === 'pro' && (
              <Blockers groups={review.record.downgrade.blockers} />
            )}
            <button
              type="button"
              disabled={
                blocked ||
                (review.plan === 'starter' &&
                  review.record.plan === 'pro' &&
                  review.record.downgrade.state !== 'eligible')
              }
              onClick={() => {
                if (!review || blocked) return;
                const command = PlanInputSchema.parse({
                  plan: review.plan,
                  expectedRevision: review.record.planRevision,
                });
                void save.mutate((token) => api.changePlan(command, token), command);
              }}
            >
              {save.isPending ? 'Saving…' : 'Confirm simulated plan'}
            </button>
            <button type="button" onClick={() => setReview(null)}>
              Close review
            </button>
          </div>
        )}
      </ReviewDialog>
    </SectionCard>
  );
}

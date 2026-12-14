import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ProfilePatchSchema,
  WorkspacePatchSchema,
  type WorkspaceOptionsSchema,
} from '@stockroom/contracts';
import type { z } from 'zod';
import type { PrivateOutlet } from '../../app/layouts/PrivateLayout';
import { useAccess, type Me } from '../../app/providers/AccessContext';
import {
  settingsQueries,
  useSettingsOperations,
  type WorkspaceSettings,
} from '../../app/providers/settingsOperationsContext';
import { OperationOutcomePanel } from '../../components/feedback/OperationOutcomePanel';
import { FieldError, FormErrorSummary, type FormIssue } from '../../components/forms/FormErrors';
import { isDirty } from '../../components/forms/dirtyBaseline';
import { IdentitySelect } from '../../components/forms/IdentitySelect';
import { TextField } from '../../components/forms/TextField';
import { InlineNotice } from '../../components/feedback/InlineNotice';
import { ReviewDialog } from '../../components/ui/ReviewDialog';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { SectionCard } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { PageHeader } from '../../components/ui/page-header';
import { Select } from '../../components/ui/select';

type Settings = WorkspaceSettings;
type Options = z.infer<typeof WorkspaceOptionsSchema>;
const ownerName = 'owner-name';
const workspaceTargets = {
  name: 'workspace-name',
  timezone: 'workspace-timezone',
  currency: 'workspace-currency',
} as const;
const ownerFields = ({ name }: Me['owner']) => ({ name });
const workspaceFields = ({ name, timezone, currency }: Settings) => ({
  name,
  timezone,
  code: currency.code,
});

function useSettingsDraft<T extends { revision: string }, F extends Record<string, string>>(
  incoming: T,
  accepted: T | undefined,
  fieldsOf: (value: T) => F,
  onDirty: (dirty: boolean) => void,
) {
  const [state, setState] = useState(() => ({
    incoming,
    accepted,
    baseline: incoming,
    fields: fieldsOf(incoming),
  }));
  const dirty = isDirty(fieldsOf(state.baseline), state.fields);
  if (state.incoming !== incoming || state.accepted !== accepted) {
    const resetTo =
      (accepted !== state.accepted && accepted) ||
      (!dirty && BigInt(incoming.revision) >= BigInt(state.baseline.revision)
        ? incoming
        : undefined);
    setState({
      incoming,
      accepted,
      baseline: resetTo ?? state.baseline,
      fields: resetTo ? fieldsOf(resetTo) : state.fields,
    });
  }
  useEffect(() => {
    onDirty(dirty);
    return () => onDirty(false);
  }, [dirty, onDirty]);
  return {
    baseline: state.baseline,
    fields: state.fields,
    dirty,
    edit: (fields: F) => setState((value) => ({ ...value, fields })),
    reset: (baseline: T, keepEdits = false) =>
      setState((value) => {
        const fields = fieldsOf(baseline);
        if (keepEdits) {
          const previous = fieldsOf(value.baseline);
          for (const key of Object.keys(previous) as (keyof F)[]) {
            if (value.fields[key] !== previous[key]) fields[key] = value.fields[key];
          }
        }
        return { ...value, baseline, fields };
      }),
  };
}

function issuesFor(
  fields: readonly { path: string; message: string }[],
  targets: Record<string, string>,
): FormIssue[] {
  return fields.map(({ path, message }) => {
    const field = path.split('/')[1] ?? '';
    return { target: Object.hasOwn(targets, field) ? targets[field] : undefined, message };
  });
}

function messagesFor(issues: FormIssue[], target: string) {
  return issues.filter((issue) => issue.target === target).map(({ message }) => message);
}

export function SettingsPage() {
  const access = useAccess();
  if (!access.me) return null;
  return <SettingsData key={access.epoch} me={access.me} />;
}

function SettingsData({ me }: { me: Me }) {
  const access = useAccess();
  const { workspace: operation } = useSettingsOperations();
  const { setDirty } = useOutletContext<PrivateOutlet>();
  const queries = settingsQueries(access, me);
  const settings = useQuery(queries.workspace);
  const options = useQuery(queries.options);
  const setOwnerDirty = useCallback((dirty: boolean) => setDirty('owner', dirty), [setDirty]);
  const setWorkspaceDirty = useCallback(
    (dirty: boolean) => setDirty('workspace', dirty),
    [setDirty],
  );
  function retryReads() {
    void settings.refetch();
    void options.refetch();
  }

  return (
    <section className="settings-page">
      <PageHeader title="Settings" />
      <OwnerCard me={me} onDirty={setOwnerDirty} />
      {settings.data && options.data ? (
        <>
          {(options.isError || (settings.isError && operation.refresh !== 'failed')) && (
            <InlineNotice tone="warning" role="status">
              Showing the last loaded workspace settings. Refresh failed.{' '}
              <Button type="button" variant="outline" size="compact" onClick={retryReads}>
                Retry refresh
              </Button>
            </InlineNotice>
          )}
          <WorkspaceCard
            settings={settings.data.data}
            options={options.data.data}
            onDirty={setWorkspaceDirty}
          />
        </>
      ) : (
        <SectionCard title="Workspace" aria-labelledby="workspace-setup">
          <h2 id="workspace-setup" className="sr-only">
            Workspace
          </h2>
          {settings.isError || options.isError ? (
            <p role="alert">
              Workspace settings are unavailable.{' '}
              <Button type="button" variant="outline" size="compact" onClick={retryReads}>
                Retry
              </Button>
            </p>
          ) : (
            <p role="status">
              {settings.isPaused || options.isPaused
                ? 'Reconnect to load workspace settings.'
                : 'Loading workspace settings…'}
            </p>
          )}
          <OperationOutcomePanel
            outcome={operation.attempt?.kind === 'rejected' ? undefined : operation.attempt}
            refresh={operation.refresh}
            recovery={
              operation.refresh !== 'reading' && (
                <Button type="button" variant="outline" size="compact" onClick={() => void operation.reload()}>
                  Reload workspace
                </Button>
              )
            }
          />
        </SectionCard>
      )}
      <SectionCard
        title="Subscription"
        description="Simulated plan details for this workspace."
        actions={
          <Button asChild variant="outline" size="compact">
            <Link to="/app/settings/billing">Plan details</Link>
          </Button>
        }
        aria-labelledby="current-plan"
      >
        <h2 id="current-plan" className="sr-only">
          Subscription
        </h2>
        <Badge tone={me.workspace.plan === 'pro' ? 'info' : 'neutral'} icon={false}>
          {me.workspace.plan === 'pro' ? 'Pro' : 'Starter'} · Simulated
        </Badge>
      </SectionCard>
    </section>
  );
}

function OwnerCard({ me, onDirty }: { me: Me; onDirty: (dirty: boolean) => void }) {
  const { owner: operation } = useSettingsOperations();
  const { attempt, refresh } = operation;
  const { baseline, fields, dirty, edit, reset } = useSettingsDraft(
    me.owner,
    attempt?.kind === 'accepted' ? attempt.value : undefined,
    ownerFields,
    onDirty,
  );
  const [localIssues, setIssues] = useState<FormIssue[]>([]);
  const [correcting, setCorrecting] = useState<typeof attempt>();
  const rejected = attempt?.kind === 'rejected' ? attempt : undefined;
  const issues =
    rejected && rejected !== correcting
      ? [...localIssues, ...issuesFor(rejected.fields, { name: ownerName })]
      : localIssues;
  const nameErrors = messagesFor(issues, ownerName);
  const stale = Boolean(rejected?.stale || (dirty && baseline.revision !== me.owner.revision));
  const busy = attempt?.kind === 'submitting' || refresh === 'reading';
  const blocked = busy || stale || (attempt?.kind === 'unknown' && !attempt.reviewed);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (blocked || !dirty) return;
    const parsed = ProfilePatchSchema.safeParse({
      name: fields.name,
      expectedRevision: baseline.revision,
    });
    if (!parsed.success) {
      setIssues([{ target: ownerName, message: 'Enter a valid owner name (1–120 characters).' }]);
      return;
    }
    setIssues([]);
    void operation.save(parsed.data);
  }

  async function reload() {
    const result = await operation.reload();
    if (result) {
      reset(result);
      setIssues([]);
    }
  }
  const refreshOnly = attempt?.kind === 'accepted' && !stale;
  return (
    <form
      className="settings-form"
      onSubmit={save}
      noValidate
      aria-labelledby="owner-settings"
      aria-busy={busy}
    >
      <SectionCard as="div" title={<h2 id="owner-settings">Owner profile</h2>}>
      <div className="grid gap-4">
      <dl>
        <div>
          <dt>Email</dt>
          <dd>{me.owner.email}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>
            <Badge tone="info" icon={false}>
              Owner
            </Badge>
          </dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>
            <Badge tone="success" icon={false}>
              Active
            </Badge>
          </dd>
        </div>
      </dl>
      <TextField
        id={ownerName}
        label="Owner name"
        value={fields.name}
        errors={nameErrors}
        onChange={(event) => {
          edit({ name: event.target.value });
          setIssues([]);
          setCorrecting(rejected);
        }}
        required
        disabled={busy}
      />
      {dirty && (
        <InlineNotice tone="info" role="status">
          Unsaved profile changes are local to this page.
        </InlineNotice>
      )}
      {stale && (
        <InlineNotice tone="warning" role="status">
          The profile changed on the server. Reload to review current values before saving.
        </InlineNotice>
      )}
      <FormErrorSummary
        message={rejected !== correcting ? rejected?.message : undefined}
        issues={issues}
      />
      <OperationOutcomePanel
        outcome={attempt?.kind === 'rejected' ? undefined : attempt}
        refresh={refresh}
      />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={blocked || !dirty}>
          Save profile
        </Button>
        {(stale || (attempt?.kind === 'unknown' && !attempt.reviewed) || refresh === 'failed') && (
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => {
              if (refreshOnly) void operation.reload();
              else void reload();
            }}
          >
            {refreshOnly ? 'Retry profile refresh' : 'Reload profile'}
          </Button>
        )}
      </div>
      </div>
      </SectionCard>
    </form>
  );
}

function CurrencyDetails({
  lock,
  blockers,
}: Pick<Settings['currencyEligibility'], 'lock' | 'blockers'>) {
  return (
    <>
      {lock && (
        <p>
          Currency was locked by posting {lock.source.reference} on{' '}
          <time dateTime={lock.at}>{lock.at}</time> ({lock.actor.displayName}).
        </p>
      )}
      {blockers.length > 0 && (
        <ul>
          {blockers.map((blocker) => (
            <li key={blocker.category}>
              {blocker.count}{' '}
              {blocker.category === 'monetaryProducts'
                ? 'currency-bearing products'
                : blocker.category === 'monetaryOrders'
                  ? 'currency-bearing orders'
                  : 'blocking records'}{' '}
              prevent a currency change.
              {blocker.examples.length > 0 && (
                <> Examples: {blocker.examples.map(({ reference }) => reference).join(', ')}.</>
              )}
              {blocker.truncated && ' Not all records are shown.'}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function WorkspaceCard({
  settings,
  options,
  onDirty,
}: {
  settings: Settings;
  options: Options;
  onDirty: (dirty: boolean) => void;
}) {
  const { workspace: operation } = useSettingsOperations();
  const { attempt, refresh } = operation;
  const { baseline, fields, dirty, edit, reset } = useSettingsDraft(
    settings,
    attempt?.kind === 'accepted' ? attempt.value : undefined,
    workspaceFields,
    onDirty,
  );
  const { name, timezone, code } = fields;
  const [zoneSearch, setZoneSearch] = useState('');
  const [zoneLimit, setZoneLimit] = useState(25);
  const [localIssues, setIssues] = useState<FormIssue[]>([]);
  const [correcting, setCorrecting] = useState<typeof attempt>();
  const [draft, setDraft] = useState<z.output<typeof WorkspacePatchSchema> | null>(null);
  const reviewTrigger = useRef<HTMLButtonElement>(null);
  const rejected = attempt?.kind === 'rejected' ? attempt : undefined;
  const problem = rejected?.problem;
  const currencyConflict =
    problem?.status === 409 &&
    (problem.code === 'CURRENCY_LOCKED' || problem.code === 'CURRENCY_DATA_EXISTS')
      ? problem
      : undefined;
  const currencyContext = currencyConflict?.context;
  const issues =
    rejected && rejected !== correcting
      ? [...localIssues, ...issuesFor(rejected.fields, workspaceTargets)]
      : localIssues;
  const nameErrors = messagesFor(issues, workspaceTargets.name);
  const timezoneErrors = messagesFor(issues, workspaceTargets.timezone);
  const currencyErrors = messagesFor(issues, workspaceTargets.currency);
  const eligibility = settings.currencyEligibility;
  const changedCurrency = code !== baseline.currency.code;
  const currencyRestricted = Boolean(currencyConflict) || !eligibility.editable;
  const currencyBlocked = changedCurrency && currencyRestricted;
  const lock = currencyContext?.kind === 'currency' ? currencyContext.lock : eligibility.lock;
  const blockers =
    currencyContext?.kind === 'currency'
      ? currencyContext.blockers
      : currencyContext?.kind === 'blockers'
        ? currencyContext.groups
        : eligibility.blockers;
  const stale = Boolean(rejected?.stale || (dirty && baseline.revision !== settings.revision));
  const busy = attempt?.kind === 'submitting' || refresh === 'reading';
  const blocked =
    busy || stale || currencyBlocked || (attempt?.kind === 'unknown' && !attempt.reviewed);

  function change(fields: ReturnType<typeof workspaceFields>) {
    edit(fields);
    setIssues([]);
    setCorrecting(rejected);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (blocked || !dirty || draft) return;
    const currency = changedCurrency
      ? options.currencies.find((option) => option.code === code)
      : undefined;
    const parsed = WorkspacePatchSchema.safeParse({
      expectedRevision: baseline.revision,
      name,
      timezone,
      currency,
    });
    const validation = !parsed.success
      ? issuesFor(
          parsed.error.issues.map((issue) => ({
            path: `/${String(issue.path[0] ?? '')}`,
            message:
              issue.path[0] === 'name'
                ? 'Enter a valid workspace name (1–120 characters).'
                : 'Check the submitted value.',
          })),
          workspaceTargets,
        )
      : [];
    if (!options.timezones.includes(timezone)) {
      validation.push({
        target: workspaceTargets.timezone,
        message: 'Select a supported timezone.',
      });
    }
    if (changedCurrency && !currency) {
      validation.push({
        target: workspaceTargets.currency,
        message: 'Select a supported base currency.',
      });
    }
    setIssues(validation);
    if (!parsed.success || validation.length) {
      return;
    }
    if (currency) {
      setDraft(parsed.data);
    } else void operation.save(parsed.data);
  }

  async function readCurrent() {
    const value = await operation.reload();
    if (value) {
      reset(value, Boolean(currencyConflict) || currencyBlocked);
      setIssues([]);
      setZoneSearch('');
    }
  }
  const refreshOnly = attempt?.kind === 'accepted' && !stale;
  const filteredZones = options.timezones.filter((zone) =>
    zone.toLowerCase().includes(zoneSearch.toLowerCase()),
  );
  return (
    <form
      className="settings-form"
      onSubmit={submit}
      noValidate
      aria-labelledby="workspace-settings"
      aria-busy={busy}
    >
      <SectionCard as="div" title={<h2 id="workspace-settings">Workspace</h2>}>
      <div className="grid gap-4">
      <TextField
        id={workspaceTargets.name}
        label="Workspace name"
        value={name}
        errors={nameErrors}
        onChange={(event) => change({ ...fields, name: event.target.value })}
        required
        disabled={busy}
      />
      <IdentitySelect
        label="Timezone"
        inputId={workspaceTargets.timezone}
        {...(timezoneErrors.length ? { errorId: `${workspaceTargets.timezone}-error` } : {})}
        state={busy ? 'gated' : 'ready'}
        selection={{ id: timezone, label: timezone }}
        search={zoneSearch}
        options={filteredZones.slice(0, zoneLimit).map((zone) => ({ id: zone, label: zone }))}
        onSearch={(value) => {
          setZoneSearch(value);
          setZoneLimit(25);
        }}
        onPick={(option) => change({ ...fields, timezone: option.id })}
        {...(filteredZones.length > zoneLimit
          ? { loadMore: () => setZoneLimit((limit) => limit + 25) }
          : {})}
      />
      <FieldError id={`${workspaceTargets.timezone}-error`} messages={timezoneErrors} />
      <div className="grid gap-[var(--sr-field-stack-gap)]">
        <Label htmlFor={workspaceTargets.currency}>Base currency</Label>
        <Select
          id={workspaceTargets.currency}
          aria-invalid={currencyErrors.length > 0 || currencyBlocked}
          aria-describedby={
            currencyErrors.length ? 'currency-help workspace-currency-error' : 'currency-help'
          }
          value={code}
          onChange={(event) => {
            const value = options.currencies.find(({ code }) => code === event.target.value);
            if (value) change({ ...fields, code: value.code });
          }}
          disabled={busy || currencyRestricted}
        >
          {options.currencies.map((entry) => (
            <option key={entry.code}>{entry.code}</option>
          ))}
        </Select>
      </div>
      <FieldError id={`${workspaceTargets.currency}-error`} messages={currencyErrors} />
      <div id="currency-help">
        {currencyContext?.kind === 'currency' && (
          <p>Current base currency: {currencyContext.currency.code}.</p>
        )}
        {currencyConflict && rejected === correcting && !lock && !blockers.length && (
          <p>{currencyConflict.detail}</p>
        )}
        <CurrencyDetails lock={lock} blockers={blockers} />
        {!currencyRestricted && !lock && !blockers.length && (
          <p>Choose the base currency before entering monetary data.</p>
        )}
      </div>
      {dirty && (
        <InlineNotice tone="info" role="status">
          Unsaved workspace changes are local to this page.
        </InlineNotice>
      )}
      {stale && (
        <InlineNotice tone="warning" role="status">
          Workspace settings or currency eligibility changed. Reload to review current values before
          saving.
        </InlineNotice>
      )}
      <FormErrorSummary
        message={rejected !== correcting ? rejected?.message : undefined}
        issues={issues}
      />
      <OperationOutcomePanel
        outcome={attempt?.kind === 'rejected' ? undefined : attempt}
        refresh={refresh}
      />
      <div className="flex flex-wrap gap-2">
        <Button ref={reviewTrigger} type="submit" disabled={blocked || !dirty}>
          Save workspace
        </Button>
        {currencyBlocked && (
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => change({ ...fields, code: baseline.currency.code })}
          >
            Revert currency change
          </Button>
        )}
        {(stale ||
          currencyBlocked ||
          currencyConflict ||
          (attempt?.kind === 'unknown' && !attempt.reviewed) ||
          refresh === 'failed') && (
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => {
              if (refreshOnly) void operation.reload();
              else void readCurrent();
            }}
          >
            {refreshOnly ? 'Retry workspace refresh' : 'Reload workspace'}
          </Button>
        )}
      </div>
      <ReviewDialog
        open={draft !== null}
        onOpenChange={(open) => {
          if (!open) setDraft(null);
        }}
        title="Review base currency change"
        description={
          `${baseline.currency.code} to ${draft?.currency?.code ?? code}. ` +
          'This changes the base currency only. It does not convert prices or amounts, reprice records, or rewrite history.'
        }
        returnFocus={() => reviewTrigger.current}
      >
        <Button type="button" variant="outline" onClick={() => setDraft(null)}>
          Back to editing
        </Button>
        <Button
          type="button"
          disabled={blocked}
          onClick={() => {
            if (draft && !blocked) {
              setDraft(null);
              void operation.save(draft);
            }
          }}
        >
          Confirm change
        </Button>
      </ReviewDialog>
      </div>
      </SectionCard>
    </form>
  );
}

import { useRef, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { DeliveryUnknown, RequestProblem } from '../../lib/api/accessApi';
import { useAccess, type Access, type Me } from './AccessContext';
import {
  SettingsContext,
  settingsQueries,
  type Attempt,
  type OwnerPatch,
  type Refresh,
  type SettingsOperation,
  type WorkspacePatch,
  type WorkspaceResponse,
  type WorkspaceSettings,
} from './settingsOperationsContext';

type Accepted<T> = Omit<WorkspaceResponse, 'data'> & { data: T };

function useSave<T, Body>(
  access: Access,
  label: string,
  send: (body: Body, token: string) => Promise<Accepted<T> | null>,
  apply: (response: Accepted<T>) => void,
  read: () => Promise<T>,
): SettingsOperation<T, Body> {
  const [attempt, setAttempt] = useState<Attempt<T>>();
  const latest = useRef<Attempt<T> | undefined>(undefined);
  const [refresh, setRefresh] = useState<Refresh>('idle');
  const busy = useRef(false);
  const epoch = access.epoch;
  const current = () => access.current(epoch);
  function record(next: Attempt<T> | undefined) {
    latest.current = next;
    setAttempt(next);
  }

  async function inspect(explicit = true) {
    setRefresh('reading');
    try {
      const value = await read();
      if (!current()) return;
      const previous = latest.current;
      if (explicit && previous?.kind === 'unknown') record({ ...previous, reviewed: true });
      if (explicit && previous?.kind === 'rejected') record(undefined);
      setRefresh('idle');
      return value;
    } catch {
      if (current()) setRefresh('failed');
    }
  }

  async function save(body: Body) {
    if (
      !current() ||
      busy.current ||
      (latest.current?.kind === 'unknown' && !latest.current.reviewed)
    )
      return;
    // A reviewed unknown save stays authoritative until a later deliberate accept lands.
    const priorUnknown =
      latest.current?.kind === 'unknown' && latest.current.reviewed ? latest.current : undefined;
    busy.current = true;
    record({ kind: 'submitting', message: `Saving ${label.toLowerCase()}…` });
    setRefresh('idle');
    let dispatched = false;
    try {
      const token = await access.token();
      if (!current()) return;
      dispatched = true;
      const result = await send(body, token);
      if (!current()) return;
      if (!result) throw new DeliveryUnknown();
      if (priorUnknown && result.meta.changed !== true) {
        record(priorUnknown);
        return;
      }
      // Record acceptance before attempting any cache work or dependent reads.
      record({
        kind: 'accepted',
        value: result.data,
        message: result.meta.changed
          ? `${label} saved.`
          : `${label} ${label === 'Owner profile' ? 'is' : 'are'} unchanged.`,
      });
      try {
        apply(result);
        await inspect(false);
      } catch {
        if (current()) setRefresh('failed');
      }
    } catch (error) {
      if (!current()) return;
      const problem = error instanceof RequestProblem ? error.problem : undefined;
      if (problem?.code === 'CSRF_REJECTED') access.clearToken(epoch);
      if (
        dispatched &&
        (error instanceof DeliveryUnknown || problem?.attemptOutcome === 'unknown')
      ) {
        record({
          kind: 'unknown',
          reviewed: false,
          message: `The ${label.toLowerCase()} save could not be confirmed. Review current settings before saving again.`,
        });
      } else if (priorUnknown) {
        record(priorUnknown);
      } else {
        record({
          kind: 'rejected',
          message:
            problem?.detail ??
            (dispatched && error instanceof Error
              ? error.message
              : 'Could not prepare the save. Try again.'),
          fields: problem?.errors ?? [],
          stale: problem?.code === 'REVISION_CONFLICT',
          problem,
        });
      }
    } finally {
      busy.current = false;
    }
  }

  async function reload() {
    if (busy.current || !current()) return;
    busy.current = true;
    try {
      return await inspect();
    } finally {
      busy.current = false;
    }
  }

  return { attempt, refresh, save, reload };
}

export function SettingsOperationsProvider({ me, children }: { me: Me; children: ReactNode }) {
  const access = useAccess();
  const cache = useQueryClient();
  const { workspace: query } = settingsQueries(access, me);
  const updateOwner = (owner: Me['owner']) =>
    access.updateMe(
      (value) =>
        BigInt(owner.revision) >= BigInt(value.owner.revision) ? { ...value, owner } : value,
      access.epoch,
    );
  const updateWorkspace = (settings: WorkspaceSettings) => {
    const { currencyEligibility: _eligibility, ...workspace } = settings;
    void _eligibility;
    access.updateMe((value) => {
      const current = value.workspace;
      const settings = BigInt(workspace.revision) >= BigInt(current.revision) ? workspace : current;
      const plan =
        BigInt(workspace.planRevision) >= BigInt(current.planRevision) ? workspace : current;
      return {
        ...value,
        workspace: { ...settings, plan: plan.plan, planRevision: plan.planRevision },
      };
    }, access.epoch);
  };
  const cacheWorkspace = (result: WorkspaceResponse) => {
    cache.setQueryData(query.queryKey, (old) =>
      !old || BigInt(result.data.revision) >= BigInt(old.data.revision) ? result : old,
    );
    updateWorkspace(result.data);
  };

  const owner = useSave<Me['owner'], OwnerPatch>(
    access,
    'Owner profile',
    (body, token) => access.privateApi().saveOwner(body, token),
    ({ data }) => updateOwner(data),
    async () => {
      const result = await access.privateApi().me();
      if (!result) throw new DeliveryUnknown();
      updateOwner(result.data.owner);
      return result.data.owner;
    },
  );
  const workspace = useSave<WorkspaceSettings, WorkspacePatch>(
    access,
    'Workspace settings',
    (body, token) => access.privateApi().saveWorkspace(body, token),
    (result) => {
      // Cancel an older read before writing the accepted response to this epoch's cache.
      void cache.cancelQueries({ queryKey: query.queryKey, exact: true });
      cacheWorkspace(result);
      void cache.invalidateQueries({
        predicate: (q) =>
          ['dashboard', 'reports', 'inventory', 'movements'].includes(String(q.queryKey[0])),
      });
    },
    async () => {
      await cache.cancelQueries({ queryKey: query.queryKey, exact: true });
      if (!access.current(access.epoch)) throw new DeliveryUnknown();
      // This read belongs to the save coordinator; leaving Settings must not abort it.
      const result = await access.privateApi().workspace();
      if (!result || !access.current(access.epoch)) throw new DeliveryUnknown();
      cacheWorkspace(result);
      return result.data;
    },
  );
  return (
    <SettingsContext.Provider value={{ owner, workspace }}>{children}</SettingsContext.Provider>
  );
}

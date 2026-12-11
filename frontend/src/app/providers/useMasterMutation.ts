import { useContext, useLayoutEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAccess } from './AccessContext';
import { MasterOperationsContext, type Attempt } from './masterOperationsContext';
import { DeliveryUnknown, RequestProblem } from '../../lib/api/transport';

type Result = { data: unknown; meta: { changed: boolean | null } };
export function useMasterMutation<T extends Result>(options: {
  key: string;
  label: string;
  path: string;
  mutationFn: (token: string) => Promise<T>;
  onAccepted?: (result: T) => void | Promise<void>;
  onSuccess?: (result: T) => void;
  onError?: (error: unknown) => void;
  invalidateKeys?: readonly string[];
}) {
  const operations = useContext(MasterOperationsContext);
  if (!operations) throw new Error('Master operations provider is required');
  const access = useAccess();
  const cache = useQueryClient();
  const mounted = useRef(true);
  const activeKey = useRef(options.key);
  useLayoutEffect(() => {
    activeKey.current = options.key;
  }, [options.key]);
  useLayoutEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const current = () => access.current(access.epoch);
  const attempt = operations.attempts.get(options.key);
  const blocked = attempt?.kind === 'unknown' && !attempt.reviewed;
  async function mutate(
    command?: (token: string) => Promise<T>,
    planIntent?: Attempt['planIntent'],
  ) {
    const previous = operations!.current.get(options.key);
    if (
      !current() ||
      previous?.kind === 'submitting' ||
      (previous?.kind === 'unknown' && !previous.reviewed)
    )
      return;
    const record = (next: Omit<Attempt, 'label' | 'path'>) =>
      operations!.record(options.key, {
        label: options.label,
        path: options.path,
        ...(planIntent ? { planIntent: structuredClone(planIntent) } : {}),
        ...next,
      });
    record({ kind: 'submitting', message: 'Saving…', reviewed: false });
    let dispatched = false;
    try {
      // The original render's command closure captures reviewed values before any await.
      const token = await access.token();
      if (!current()) return;
      dispatched = true;
      const result = await (command ?? options.mutationFn)(token);
      if (!current()) return;
      record({
        kind: 'accepted',
        message: result.meta.changed === false ? 'Unchanged.' : 'Saved.',
        reviewed: false,
      });
      const acceptedAttempt = operations!.current.get(options.key);
      // Acceptance is recorded before cache/refresh/navigation work can fail.
      try {
        if (current()) await options.onAccepted?.(result);
        if (current() && mounted.current && activeKey.current === options.key)
          options.onSuccess?.(result);
        const family = options.key.split(':')[0]!;
        const singular = family.endsWith('s') ? family.slice(0, -1) : family;
        const related = new Set([
          ...(options.invalidateKeys ?? []),
          family,
          singular,
          singular + 's',
          singular + '-archive-preview',
          ...(singular === 'bin' ? ['warehouse', 'warehouses'] : []),
          ...(singular === 'product' ? ['inventory-context'] : []),
          ...(['product', 'warehouse', 'bin', 'supplier'].includes(singular)
            ? ['dashboard', 'reports', 'inventory', 'movements', 'stock-filter-options']
            : []),
        ]);
        await cache.invalidateQueries(
          { predicate: (query) => related.has(String(query.queryKey[0])) },
          { throwOnError: true },
        );
      } catch {
        if (
          current() &&
          acceptedAttempt &&
          operations!.current.get(options.key) === acceptedAttempt
        ) {
          operations!.record(options.key, {
            ...acceptedAttempt,
            refreshFailed: true,
            message: 'Saved, but current records could not be refreshed.',
          });
        }
      }
    } catch (error) {
      if (!current()) return;
      const unknown =
        dispatched &&
        (error instanceof DeliveryUnknown ||
          (error instanceof RequestProblem && error.problem.attemptOutcome === 'unknown'));
      const failure = dispatched
        ? error
        : new Error('Could not prepare the save. Reconnect and try again.');
      record({
        kind: unknown ? 'unknown' : 'rejected',
        message: unknown
          ? 'The save could not be confirmed. Inspect current records before another save.'
          : failure instanceof Error
            ? failure.message
            : 'Save failed.',
        reviewed: false,
      });
      if (mounted.current && activeKey.current === options.key) options.onError?.(failure);
    }
  }
  async function inspect(read: () => Promise<unknown>): Promise<boolean> {
    const inspectedAttempt = operations!.current.get(options.key);
    try {
      await read();
      if (!current()) return false;
      const latest = operations!.current.get(options.key);
      if (latest?.kind === 'unknown' && latest === inspectedAttempt)
        operations!.record(options.key, { ...latest, reviewed: true });
      return true;
    } catch {
      return false;
    }
  }
  return { mutate, inspect, blocked, isPending: attempt?.kind === 'submitting', attempt };
}

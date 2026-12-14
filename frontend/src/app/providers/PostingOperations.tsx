import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ActionInputSchemas,
  IdSchema,
  type OperationMarker,
  type PublicAction,
} from '@stockroom/contracts';
import { useAccess } from './AccessContext';
import { PostingContext, type PostingView } from './postingContext';
import { operationsApi } from '../../lib/api/operationsApi';
import {
  markerIdentity,
  readOperationMarkers,
  removeOperationMarker,
  retainOperationMarker,
} from '../../lib/api/operationMarkers';
import { DeliveryUnknown, RequestProblem } from '../../lib/api/transport';
import { randomClientId } from '../../lib/utils';

type InMemory = {
  epoch: number;
  view: PostingView;
  payload?: unknown;
  refresh?: () => Promise<unknown>;
  unresolvedBefore: boolean;
  dispatching?: boolean;
};
function frozen<T>(input: T): T {
  if (input && typeof input === 'object') {
    for (const child of Object.values(input)) frozen(child);
    Object.freeze(input);
  }
  return input;
}
const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(new Error('Inspection stopped'));
      return;
    }
    const deadline = Date.now() + ms;
    let timer: ReturnType<typeof setTimeout>;
    const abort = () => {
      clearTimeout(timer);
      reject(new Error('Inspection stopped'));
    };
    const step = () => {
      const remaining = deadline - Date.now();
      if (remaining <= 0) {
        signal.removeEventListener('abort', abort);
        resolve();
      } else timer = setTimeout(step, Math.min(remaining, 2_147_000_000));
    };
    signal.addEventListener('abort', abort, { once: true });
    step();
  });

/** Mounted above all private routes. Payloads live only in this access epoch's memory. */
export function PostingOperationsProvider({ children }: { children: ReactNode }) {
  const access = useAccess();
  const records = useRef(new Map<string, InMemory>());
  const inspections = useRef(new Map<string, AbortController>());
  const automaticallyInspected = useRef(new Set<string>());
  const [storage, setStorage] = useState(readOperationMarkers);
  const [, redraw] = useState(0);
  const current = () =>
    access.phase === 'private' && access.me !== null && access.current(access.epoch);
  const matching = (marker: OperationMarker) =>
    current() &&
    marker.principalId === access.me?.owner.id &&
    marker.workspaceId === access.me.workspace.id;
  const api = operationsApi({
    current,
    unauthorized: () => {
      void access.retry();
    },
    csrfRejected: () => access.clearToken(access.epoch),
  });
  const update = () => {
    setStorage(readOperationMarkers());
    redraw((value) => value + 1);
  };
  const settleMinimal = (marker: OperationMarker) => {
    try {
      removeOperationMarker(marker);
    } catch {
      /* acceptance remains recorded in memory; storage still blocks unsafe dispatch */
    }
    update();
  };

  const ownerScope = current()
    ? `${access.epoch}:${access.me?.owner.id}:${access.me?.workspace.id}`
    : null;
  useEffect(() => {
    const running = inspections.current;
    const stored = records.current;
    return () => {
      for (const controller of running.values()) controller.abort();
      running.clear();
      stored.clear();
    };
  }, [ownerScope]);

  async function accepted(record: InMemory, operation: NonNullable<PostingView['accepted']>) {
    // Record definitive acceptance before any cache/source refresh.
    record.view = {
      ...record.view,
      state: 'accepted',
      accepted: operation,
      message: 'Posted. The recorded acceptance is retained below.',
      refresh: 'reading',
      canReplay: false,
    };
    record.payload = undefined;
    settleMinimal(record.view.marker);
    if (!current()) return;
    try {
      await record.refresh?.();
      if (!current()) return;
      record.view.refresh = 'idle';
    } catch {
      if (!current()) return;
      record.view.refresh = 'failed';
    }
    update();
  }

  async function dispatch(record: InMemory, replay: boolean) {
    if (
      !matching(record.view.marker) ||
      record.epoch !== access.epoch ||
      record.payload === undefined
    )
      return;
    if (record.dispatching) return;
    record.dispatching = true;
    const marker = record.view.marker;
    let dispatched = false;
    try {
      const token = await access.token();
      if (!current()) return;
      if (navigator.onLine === false) throw new Error('Reconnect before posting.');
      retainOperationMarker(marker); // verified durable write precedes the only fetch dispatch
      record.view = {
        ...record.view,
        state: 'submitting',
        message: replay ? 'Replaying the exact original command…' : 'Posting…',
        canReplay: false,
      };
      update();
      dispatched = true;
      const response = await api.submit(
        marker.action,
        marker.sourceId,
        marker.operationKey,
        record.payload,
        token,
        () => settleMinimal(marker),
      );
      if (current() && record.epoch === access.epoch) await accepted(record, response.data);
    } catch (error) {
      if (!current() || record.epoch !== access.epoch) return;
      const definite =
        !dispatched ||
        (error instanceof RequestProblem &&
          ['notAdmitted', 'rolledBack'].includes(error.problem.attemptOutcome));
      if (definite && !record.unresolvedBefore) {
        try {
          removeOperationMarker(marker);
        } catch {
          /* do not erase other markers or dispatch around a storage failure */
        }
        record.view = {
          ...record.view,
          state: dispatched ? 'rejected' : 'notSent',
          message: error instanceof Error ? error.message : 'The new command was not sent.',
          ...(error instanceof RequestProblem ? { problem: error } : {}),
          canReplay: false,
        };
        record.payload = undefined;
      } else {
        record.unresolvedBefore = true;
        record.view = {
          ...record.view,
          state: 'unresolved',
          message:
            'The original outcome is unresolved. Inspect acceptance before another deliberate submission.',
          ...(error instanceof RequestProblem ? { problem: error } : {}),
          canReplay: record.payload !== undefined,
        };
        update();
        if (
          error instanceof DeliveryUnknown ||
          (error instanceof RequestProblem && error.problem.attemptOutcome === 'unknown')
        )
          void inspect(marker);
      }
      update();
    } finally {
      record.dispatching = false;
    }
  }

  async function inspect(marker: OperationMarker) {
    if (!matching(marker) || inspections.current.has(markerIdentity(marker))) return;
    const identity = markerIdentity(marker);
    const controller = new AbortController();
    inspections.current.set(identity, controller);
    let retryAfter = 0;
    try {
      for (const delay of [1_000, 2_000, 4_000, 8_000]) {
        await wait(Math.max(delay, retryAfter), controller.signal);
        if (!matching(marker)) return;
        const token = await access.token();
        if (!current()) return;
        try {
          const response = await api.lookup(marker, token, controller.signal);
          if (!current()) return;
          const record = records.current.get(identity) ?? {
            epoch: access.epoch,
            view: {
              marker,
              state: 'unresolved' as const,
              message: '',
              refresh: 'idle' as const,
              canReplay: false,
            },
            unresolvedBefore: true,
          };
          records.current.set(identity, record);
          if (response.data.state === 'accepted') {
            await accepted(record, response.data.operation);
            return;
          }
          record.view = {
            ...record.view,
            state: 'unresolved',
            message:
              'No accepted result was observed. This does not prove that the operation had no effect.',
            canReplay: record.payload !== undefined,
          };
          update();
          retryAfter = 0;
        } catch (error) {
          if (!current() || controller.signal.aborted) return;
          if (
            error instanceof RequestProblem &&
            error.problem.status === 429 &&
            error.retryAfterMs !== null
          ) {
            retryAfter = error.retryAfterMs;
            continue;
          }
          const record = records.current.get(identity);
          if (record)
            record.view = {
              ...record.view,
              message:
                'Authoritative inspection is unavailable. The original outcome remains unresolved.',
            };
          update();
          return;
        }
      }
    } catch {
      /* retirement or unavailable token never resolves a command */
    } finally {
      if (inspections.current.get(identity) === controller) inspections.current.delete(identity);
    }
  }

  const entries = new Map<string, PostingView>();
  for (const marker of storage.markers.filter(matching))
    entries.set(markerIdentity(marker), {
      marker,
      state: 'unresolved',
      message: 'A previous posting needs authoritative inspection. Its payload was not stored.',
      refresh: 'idle',
      canReplay: false,
    });
  for (const [key, record] of records.current)
    if (record.epoch === access.epoch && matching(record.view.marker))
      entries.set(key, record.view);
  useEffect(() => {
    for (const marker of storage.markers) {
      const identity = markerIdentity(marker);
      const key = `${access.epoch}:${identity}`;
      if (
        matching(marker) &&
        !records.current.get(identity)?.dispatching &&
        !automaticallyInspected.current.has(key)
      ) {
        automaticallyInspected.current.add(key);
        void inspect(marker);
      }
    }
  });
  return (
    <PostingContext.Provider
      value={{
        entries: [...entries.values()],
        storageFailure: current() ? storage.failure : null,
        recheckStorage: update,
        submit: async (
          action: PublicAction,
          sourceId: string,
          input: unknown,
          refresh: () => Promise<unknown>,
        ) => {
          if (!current() || !access.me) throw new Error('Resolve workspace access before posting.');
          IdSchema.parse(sourceId);
          const markers = readOperationMarkers();
          if (markers.failure) throw new Error(markers.failure);
          if (
            markers.markers.some((marker) => matching(marker) && marker.sourceId === sourceId) ||
            [...records.current.values()].some(
              (record) =>
                matching(record.view.marker) &&
                record.view.marker.sourceId === sourceId &&
                ['submitting', 'unresolved'].includes(record.view.state),
            )
          )
            throw new Error('Inspect the existing posting for this source first.');
          const marker: OperationMarker = {
            version: 1,
            principalId: access.me.owner.id,
            workspaceId: access.me.workspace.id,
            action,
            sourceId,
            operationKey: randomClientId(),
            submittedAt: new Date().toISOString(),
            operationId: null,
          };
          const payload: unknown = frozen(structuredClone(ActionInputSchemas[action].parse(input)));
          const record: InMemory = {
            epoch: access.epoch,
            payload,
            refresh,
            unresolvedBefore: false,
            view: { marker, state: 'notSent', message: '', refresh: 'idle', canReplay: false },
          };
          records.current.set(markerIdentity(marker), record);
          // Reserve synchronously before token acquisition so two clicks cannot allocate two keys.
          record.view.state = 'unresolved';
          await dispatch(record, false);
          return current() && record.epoch === access.epoch ? { ...record.view } : undefined;
        },
        inspect,
        replay: async (marker) => {
          const record = records.current.get(markerIdentity(marker));
          if (record && record.view.state === 'unresolved' && record.payload !== undefined) {
            record.unresolvedBefore = true;
            await dispatch(record, true);
          }
        },
      }}
    >
      {children}
    </PostingContext.Provider>
  );
}

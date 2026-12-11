import type { ClientSession } from 'mongodb';
import type { AccessDependencies } from '../auth/accessRoutes.js';
import type { CurrentOwner, Workspace, StoredActor } from '../auth/ownerRepository.js';
import { workspaceSnapshot } from './workspaceAccess.js';
export type ReadDependencies = Pick<AccessDependencies, 'db' | 'client' | 'now'>;
type SnapshotContext = { workspace: Workspace; actor: StoredActor };
const sample = Symbol('caller-owned sample snapshot');
export type SampleSnapshot = {
  readonly [sample]: true;
  readonly deps: ReadDependencies;
  readonly workspace: Workspace;
  readonly session: ClientSession;
  readonly remaining: () => number;
};
/** Server-only capability: the public boundary supplies its one verified fixed-root snapshot. */
export function sampleSnapshot(
  deps: ReadDependencies,
  workspace: Workspace,
  session: ClientSession,
  remaining: () => number,
): SampleSnapshot {
  if (
    workspace.kind !== 'demo' ||
    workspace.status !== 'active' ||
    workspace.plan !== 'pro' ||
    !session.inTransaction()
  )
    throw new Error('An active sample snapshot is required');
  return Object.freeze({ [sample]: true as const, deps, workspace, session, remaining });
}
export function isSampleSnapshot(value: CurrentOwner | SampleSnapshot): value is SampleSnapshot {
  return sample in value;
}
export function domainSnapshot<T>(
  deps: ReadDependencies,
  current: CurrentOwner | SampleSnapshot,
  work: (context: SnapshotContext, session: ClientSession, remaining: () => number) => Promise<T>,
  options?: Parameters<typeof workspaceSnapshot>[3],
): Promise<T> {
  if (isSampleSnapshot(current)) {
    if (
      deps.db !== current.deps.db ||
      deps.client !== current.deps.client ||
      !current.session.inTransaction()
    )
      throw new Error('Sample snapshot ownership mismatch');
    current.remaining();
    return work(
      {
        workspace: current.workspace,
        actor: { kind: 'seed', userId: null, displayName: 'Sample Owner' },
      },
      current.session,
      current.remaining,
    );
  }
  if (!('binding' in deps && 'store' in deps && 'config' in deps && 'dummyHash' in deps))
    throw new Error('Private read dependencies unavailable');
  return workspaceSnapshot(
    deps as AccessDependencies,
    current,
    (fresh, session, remaining) =>
      work(
        {
          workspace: fresh.workspace,
          actor: { kind: 'owner', userId: fresh.owner._id, displayName: fresh.owner.name },
        },
        session,
        remaining,
      ),
    options,
  );
}

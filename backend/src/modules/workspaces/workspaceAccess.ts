import { Long, ObjectId } from 'mongodb';
import { performance } from 'node:perf_hooks';
import type { ClientSession } from 'mongodb';
import type { Request } from 'express';
import { ApiProblem } from '../../http/apiResponse.js';
import { readSecurity, requireCsrf } from '../../http/accessSecurity.js';
import {
  runCoreTransaction,
  TransactionDeadline,
} from '../../infrastructure/database/transactionRunner.js';
import type { AccessDependencies } from '../auth/accessRoutes.js';
import {
  MEMBERSHIP_ROLES,
  memberActor,
  ownerCollections,
  readCurrentMember,
  revisions,
  type CurrentOwner,
  type StoredActor,
} from '../auth/ownerRepository.js';

export type WorkspaceControl = 'currency' | 'plan';
export type WorkspaceAttempt = CurrentOwner & {
  session: ClientSession;
  remaining: () => number;
  actor: StoredActor;
  expiresAt: string;
};

export function readStoredSession(deps: AccessDependencies, id: string) {
  return new Promise<unknown>((resolve, reject) => {
    deps.store.get(id, (error, data) => (error ? reject(error) : resolve(data)));
  });
}

export async function workspaceMutation<T>(
  deps: AccessDependencies,
  req: Request,
  control: WorkspaceControl | undefined,
  work: (attempt: WorkspaceAttempt) => Promise<T>,
) {
  const admittedAt = performance.now();
  const { users, workspaces } = ownerCollections(deps.db);
  const sessionId = req.sessionID;
  const result = await runCoreTransaction(
    deps.client,
    async (session, remaining) => {
      const security = readSecurity(await readStoredSession(deps, sessionId), deps.now());
      if (
        !security ||
        security.kind !== 'authenticated' ||
        security.workspaceId !== deps.binding.workspaceId.toHexString() ||
        !/^[0-9a-f]{24}$/.test(security.userId)
      ) {
        throw new ApiProblem(401, 'AUTH_REQUIRED', 'Sign in to access the workspace.');
      }
      requireCsrf(req, security);
      const expectedVersion = Long.fromString(security.userAuthVersion);
      const owner = await users.findOneAndUpdate(
        {
          _id: new ObjectId(security.userId),
          workspaceId: deps.binding.workspaceId,
          status: 'active',
          'membership.role': { $in: [...MEMBERSHIP_ROLES] },
          'membership.status': 'active',
          authVersion: expectedVersion,
          eligibilityRevision: revisions,
        },
        { $inc: { eligibilityRevision: Long.ONE } },
        {
          returnDocument: 'after',
          session,
          timeoutMS: remaining(),
        },
      );
      if (!owner) throw new ApiProblem(401, 'AUTH_REQUIRED', 'Sign in to access the workspace.');
      const patch =
        control === 'plan'
          ? { planControlRevision: revisions }
          : control === 'currency'
            ? { currencyControlRevision: revisions }
            : {};
      const increments =
        control === 'plan'
          ? { planControlRevision: Long.ONE }
          : control === 'currency'
            ? { currencyControlRevision: Long.ONE }
            : {};
      const workspace = await workspaces.findOneAndUpdate(
        {
          _id: deps.binding.workspaceId,
          kind: 'private',
          status: 'active',
          eligibilityRevision: revisions,
          ...patch,
        },
        { $inc: { eligibilityRevision: Long.ONE, ...increments } },
        {
          returnDocument: 'after',
          session,
          timeoutMS: remaining(),
        },
      );
      if (!workspace)
        throw new ApiProblem(503, 'DATA_INTEGRITY', 'Workspace changes are unavailable.');
      return work({
        owner,
        workspace,
        session,
        remaining,
        expiresAt: security.expiresAt,
        actor: memberActor(owner),
      });
    },
    { admittedAt },
  );
  if (result.status === 'committed') return result.value;
  if (result.status === 'aborted' && result.error instanceof ApiProblem) {
    const { status, code, message, context, fieldErrors } = result.error;
    throw new ApiProblem(status, code, message, context, 'rolledBack', fieldErrors);
  }
  throw new ApiProblem(
    503,
    'SERVICE_UNAVAILABLE',
    'The save could not be confirmed.',
    null,
    result.status === 'unknown' ? 'unknown' : 'rolledBack',
  );
}

export async function workspaceSnapshot<T>(
  deps: AccessDependencies,
  expected: CurrentOwner,
  work: (current: CurrentOwner, session: ClientSession, remaining: () => number) => Promise<T>,
  options?: { deadlineAt?: number; onSettled?: () => void },
) {
  const result = await runCoreTransaction(
    deps.client,
    async (session, remaining) => {
      const current = await readCurrentMember(
        deps.db,
        deps.binding.workspaceId,
        expected.owner._id,
        {
          session,
          timeoutMS: remaining(),
        },
      );
      if (!current || !current.owner.authVersion.equals(expected.owner.authVersion)) {
        throw new ApiProblem(401, 'AUTH_REQUIRED', 'Sign in to access the workspace.');
      }
      return work(current, session, remaining);
    },
    { kind: 'read', ...options },
  );
  if (result.status === 'committed') return result.value;
  if (result.error instanceof ApiProblem) throw result.error;
  if (result.error instanceof TransactionDeadline) {
    throw new ApiProblem(503, 'READ_TIMEOUT', 'Workspace information took too long to load.');
  }
  throw new ApiProblem(
    503,
    'SERVICE_UNAVAILABLE',
    'Workspace information is temporarily unavailable.',
  );
}

import { Long, type ClientSession } from 'mongodb';
import { performance } from 'node:perf_hooks';
import type { Request } from 'express';
import { ApiProblem } from '../../http/apiResponse.js';
import { readSecurity, requireCsrf } from '../../http/accessSecurity.js';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import type { AccessDependencies } from '../auth/accessRoutes.js';
import {
  ownerCollections,
  revisions,
  type CurrentOwner,
  type StoredActor,
} from '../auth/ownerRepository.js';
import { readStoredSession } from '../workspaces/workspaceAccess.js';

export type MasterControl = 'currency' | 'plan' | undefined;

export type MasterAttempt = CurrentOwner & {
  session: ClientSession;
  remaining: () => number;
  actor: StoredActor;
  expiresAt: string;
};

/**
 * Private master CRUD writes: revalidate session/CSRF, bump user/workspace
 * eligibility, and optionally acquire currency or plan control before work.
 */
export async function masterMutation<T>(
  deps: AccessDependencies,
  req: Request,
  control: MasterControl,
  work: (attempt: MasterAttempt) => Promise<T>,
): Promise<T> {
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
        security.userId !== deps.binding.userId.toHexString() ||
        security.workspaceId !== deps.binding.workspaceId.toHexString()
      ) {
        throw new ApiProblem(401, 'AUTH_REQUIRED', 'Sign in to access the workspace.');
      }
      requireCsrf(req, security);
      const expectedVersion = Long.fromString(security.userAuthVersion);
      const owner = await users.findOneAndUpdate(
        {
          _id: deps.binding.userId,
          workspaceId: deps.binding.workspaceId,
          status: 'active',
          'membership.role': 'owner',
          'membership.status': 'active',
          authVersion: expectedVersion,
          eligibilityRevision: revisions,
        },
        { $inc: { eligibilityRevision: Long.ONE } },
        { returnDocument: 'after', session, timeoutMS: remaining() },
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
        { returnDocument: 'after', session, timeoutMS: remaining() },
      );
      if (!workspace)
        throw new ApiProblem(503, 'DATA_INTEGRITY', 'Workspace changes are unavailable.');
      return work({
        owner,
        workspace,
        session,
        remaining,
        expiresAt: security.expiresAt,
        actor: { kind: 'owner', userId: owner._id, displayName: owner.name },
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

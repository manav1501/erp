import type { Request } from 'express';
import type { AccessDependencies } from '../auth/accessRoutes.js';
import {
  workspaceMutation,
  type WorkspaceAttempt,
  type WorkspaceControl,
} from './workspaceAccess.js';
import {
  postingAttempt,
  acquirePostingControls,
  type PostingAuthority,
} from '../inventory/postingAuthority.js';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import { ApiProblem } from '../../http/apiResponse.js';
const trusted = Symbol('trusted domain mutation');
export type TrustedDomainMutation = {
  readonly [trusted]: true;
  readonly authority: PostingAuthority;
};
export function trustedDomainMutation(authority: PostingAuthority): TrustedDomainMutation {
  if (authority.actorKind !== 'seed') throw new Error('Seed authority required');
  return Object.freeze({ [trusted]: true as const, authority });
}
export type DomainRequest = Request | TrustedDomainMutation;
export type DomainDependencies = Pick<AccessDependencies, 'db' | 'client' | 'now'>;
export type DomainAttempt = Omit<WorkspaceAttempt, 'owner' | 'expiresAt'>;
function privateDependencies(deps: DomainDependencies): deps is AccessDependencies {
  return 'binding' in deps && 'store' in deps && 'config' in deps && 'dummyHash' in deps;
}
/** Same canonical transaction/control boundary; seed never fabricates an owner or Express session. */
export async function domainMutation<T>(
  deps: DomainDependencies,
  request: DomainRequest,
  control: WorkspaceControl | undefined,
  work: (c: DomainAttempt) => Promise<T>,
): Promise<T> {
  if (!(trusted in request)) {
    if (!privateDependencies(deps))
      throw new ApiProblem(
        503,
        'SERVICE_UNAVAILABLE',
        'Private mutation dependencies are unavailable.',
      );
    return workspaceMutation(deps, request, control, work);
  }
  const a = request.authority;
  if (a.db !== deps.db || a.client !== deps.client)
    throw new Error('Domain authority target mismatch');
  const result = await runCoreTransaction(deps.client, async (session, remaining) => {
    const c = await postingAttempt(a, session, remaining, true);
    if (
      (c.workspace.kind !== 'private' && c.workspace.kind !== 'demo') ||
      c.actor.kind !== 'seed' ||
      c.actor.userId !== null
    )
      throw new Error('Ownerless seed authority required');
    await acquirePostingControls(c, control ? { [control]: true } : {});
    return work({
      workspace: c.workspace,
      actor: c.actor,
      session,
      remaining,
    });
  });
  if (result.status === 'committed') return result.value;
  if (result.status === 'aborted' && result.error instanceof ApiProblem) {
    const { status, code, message, context, fieldErrors } = result.error;
    throw new ApiProblem(status, code, message, context, 'rolledBack', fieldErrors);
  }
  throw new ApiProblem(
    503,
    'SERVICE_UNAVAILABLE',
    'The seed command outcome could not be confirmed.',
    null,
    result.status === 'unknown' ? 'unknown' : 'rolledBack',
  );
}

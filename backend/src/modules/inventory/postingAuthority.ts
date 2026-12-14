import type { Request } from 'express';
import { Long, ObjectId, type ClientSession, type Db, type MongoClient } from 'mongodb';
import { normalizedText } from '@stockroom/contracts';
import { ApiProblem } from '../../http/apiResponse.js';
import { readSecurity, requireCsrf } from '../../http/accessSecurity.js';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import {
  parseOperatorTarget,
  verifyOperatorConfiguration,
  verifyOperatorPrimary,
  type OperatorTarget,
} from '../../infrastructure/database/target.js';
import { setupVerifiedSchema } from '../../scripts/database/setupDatabase.js';
import type { AccessDependencies } from '../auth/accessRoutes.js';
import {
  MEMBERSHIP_ROLES,
  memberActor,
  ownerCollections,
  readCurrentMember,
  revisions,
  type StoredActor,
  type Workspace,
} from '../auth/ownerRepository.js';

const trusted = Symbol('trusted posting authority');
export type PostingAttempt = {
  db: Db;
  client: MongoClient;
  workspaceId: ObjectId;
  workspace: Workspace;
  actor: StoredActor;
  now: Date;
  session: ClientSession;
  remaining: () => number;
};
export type PostingAuthority = {
  readonly actorKind: 'owner' | 'operator' | 'seed';
  readonly [trusted]: true;
  client: MongoClient;
  db: Db;
  workspaceId: ObjectId;
  authorize: (
    session: ClientSession,
    remaining: () => number,
    mutation: boolean,
  ) => Promise<{ workspace: Workspace; actor: StoredActor }>;
  now: () => number;
};
function denied(): never {
  throw new ApiProblem(401, 'AUTH_REQUIRED', 'Sign in to access this workspace.');
}

/** The HTTP handler's existing session is re-read inside the business snapshot. */
export function privatePostingAuthority(
  deps: AccessDependencies,
  req: Request,
  protectedRead = false,
): PostingAuthority {
  return {
    [trusted]: true,
    actorKind: 'owner',
    client: deps.client,
    db: deps.db,
    workspaceId: deps.binding.workspaceId,
    now: deps.now,
    authorize: async (session, remaining, mutation) => {
      const stored = await deps.db
        .collection<{ _id: string; session: string }>('sessions')
        .findOne({ _id: req.sessionID }, { session, timeoutMS: remaining() });
      let payload: unknown;
      try {
        payload = stored ? (JSON.parse(stored.session) as unknown) : null;
      } catch {
        denied();
      }
      const security = readSecurity(payload, deps.now());
      if (
        !security ||
        security.kind !== 'authenticated' ||
        security.workspaceId !== deps.binding.workspaceId.toHexString() ||
        !/^[0-9a-f]{24}$/.test(security.userId)
      )
        denied();
      if (mutation || protectedRead) requireCsrf(req, security);
      const collections = ownerCollections(deps.db);
      const userId = new ObjectId(security.userId);
      if (mutation) {
        const owner = await collections.users.findOneAndUpdate(
          {
            _id: userId,
            workspaceId: deps.binding.workspaceId,
            status: 'active',
            'membership.role': { $in: [...MEMBERSHIP_ROLES] },
            'membership.status': 'active',
            authVersion: Long.fromString(security.userAuthVersion),
            eligibilityRevision: revisions,
          },
          { $inc: { eligibilityRevision: Long.ONE } },
          { session, timeoutMS: remaining(), returnDocument: 'after' },
        );
        if (!owner) denied();
        const workspace = await collections.workspaces.findOneAndUpdate(
          {
            _id: deps.binding.workspaceId,
            kind: 'private',
            status: 'active',
            eligibilityRevision: revisions,
          },
          { $inc: { eligibilityRevision: Long.ONE } },
          { session, timeoutMS: remaining(), returnDocument: 'after' },
        );
        if (!workspace) denied();
        return { workspace, actor: memberActor(owner) };
      }
      const current = await readCurrentMember(deps.db, deps.binding.workspaceId, userId, {
        session,
        timeoutMS: remaining(),
      });
      if (!current || current.owner.authVersion.toString() !== security.userAuthVersion) denied();
      return {
        workspace: current.workspace,
        actor: memberActor(current.owner),
      };
    },
  };
}

/** Local POC seed authority bound to the runtime private workspace (no operator descriptor). */
export async function createLocalSeedAuthority(input: {
  client: MongoClient;
  db: Db;
  workspaceId: ObjectId;
  displayName: string;
}): Promise<PostingAuthority> {
  await setupVerifiedSchema(input.db, 'verify');
  const actor: StoredActor = {
    kind: 'seed',
    userId: null,
    displayName: normalizedText(120).parse(input.displayName),
  };
  const workspaceId = input.workspaceId;
  return {
    [trusted]: true,
    actorKind: 'seed',
    client: input.client,
    db: input.db,
    workspaceId,
    now: Date.now,
    authorize: async (session, remaining, mutation) => {
      const filter = {
        _id: workspaceId,
        kind: 'private' as const,
        status: 'active' as const,
      };
      const collection = ownerCollections(input.db).workspaces;
      const workspace = mutation
        ? await collection.findOneAndUpdate(
            { ...filter, eligibilityRevision: revisions },
            { $inc: { eligibilityRevision: Long.ONE } },
            { session, timeoutMS: remaining(), returnDocument: 'after' },
          )
        : await collection.findOne(filter, { session, timeoutMS: remaining() });
      if (!workspace)
        throw new ApiProblem(
          503,
          'SERVICE_UNAVAILABLE',
          'The designated workspace is unavailable.',
        );
      return { workspace, actor };
    },
  };
}

/** Operator/seed construction validates the independently reviewed target, never an HTTP flag. */
export async function createTrustedOpeningAuthority(input: {
  client: MongoClient;
  target: OperatorTarget;
  expectedFingerprint: string;
  environment: NodeJS.ProcessEnv;
  capability?: string;
  kind: 'operator' | 'seed';
  displayName: string;
  sample?: boolean;
}): Promise<PostingAuthority> {
  const target = parseOperatorTarget(input.target);
  verifyOperatorConfiguration(target, input.expectedFingerprint, input.environment);
  if (
    (target.environment === 'staging' || target.environment === 'production') &&
    (input.client.options.srvHost !== target.host ||
      input.client.options.tls !== true ||
      input.client.options.tlsAllowInvalidCertificates === true ||
      input.client.options.tlsAllowInvalidHostnames === true)
  )
    throw new Error('The connected client does not match the reviewed SRV/TLS target');
  const db = input.client.db(target.database);
  await verifyOperatorPrimary(db, target, input.capability ?? '');
  await setupVerifiedSchema(db, 'verify');
  const workspaceId = new ObjectId(
    input.sample ? (target.demoWorkspaceId ?? '') : target.privateWorkspaceId,
  );
  const kind: Workspace['kind'] = input.sample ? 'demo' : 'private';
  const actor: StoredActor = {
    kind: input.kind,
    userId: null,
    displayName: normalizedText(120).parse(input.displayName),
  };
  return {
    [trusted]: true,
    actorKind: input.kind,
    client: input.client,
    db,
    workspaceId,
    now: Date.now,
    authorize: async (session, remaining, mutation) => {
      const filter = {
        _id: workspaceId,
        kind,
        status: 'active' as const,
        ...(input.sample ? { plan: 'pro' as const } : {}),
      };
      const collection = ownerCollections(db).workspaces;
      const workspace = mutation
        ? await collection.findOneAndUpdate(
            { ...filter, eligibilityRevision: revisions },
            { $inc: { eligibilityRevision: Long.ONE } },
            { session, timeoutMS: remaining(), returnDocument: 'after' },
          )
        : await collection.findOne(filter, { session, timeoutMS: remaining() });
      if (!workspace)
        throw new ApiProblem(
          503,
          'SERVICE_UNAVAILABLE',
          'The designated workspace is unavailable.',
        );
      return { workspace, actor };
    },
  };
}

export async function postingAttempt(
  authority: PostingAuthority,
  session: ClientSession,
  remaining: () => number,
  mutation: boolean,
): Promise<PostingAttempt> {
  if (authority[trusted] !== true)
    throw new ApiProblem(503, 'SERVICE_UNAVAILABLE', 'Trusted posting authority is required.');
  const { workspace, actor } = await authority.authorize(session, remaining, mutation);
  return {
    db: authority.db,
    client: authority.client,
    workspaceId: authority.workspaceId,
    workspace,
    actor,
    now: new Date(authority.now()),
    session,
    remaining,
  };
}

export async function observePosting<T>(
  authority: PostingAuthority,
  work: (context: PostingAttempt) => Promise<T>,
  budget: 2_000 | 5_000 = 5_000,
  deadlineAt?: number,
  onSettled?: () => void,
): Promise<T> {
  const result = await runCoreTransaction(
    authority.client,
    async (session, remaining) => work(await postingAttempt(authority, session, remaining, false)),
    {
      kind: 'read',
      readBudgetMs: budget,
      ...(deadlineAt === undefined ? {} : { deadlineAt }),
      ...(onSettled ? { onSettled } : {}),
    },
  );
  if (result.status === 'committed') return result.value;
  if (result.error instanceof ApiProblem) throw result.error;
  throw new ApiProblem(
    503,
    'READ_TIMEOUT',
    'The authoritative observation could not be completed.',
    null,
    'notApplicable',
  );
}

/** New-action controls are acquired only after accepted replay has been ruled out. */
export async function acquirePostingControls(
  context: PostingAttempt,
  controls: { currency?: boolean; plan?: boolean },
): Promise<void> {
  const filter = {
    _id: context.workspaceId,
    ...(controls.currency ? { currencyControlRevision: revisions } : {}),
    ...(controls.plan ? { planControlRevision: revisions } : {}),
  };
  const increments = {
    ...(controls.currency ? { currencyControlRevision: Long.ONE } : {}),
    ...(controls.plan ? { planControlRevision: Long.ONE } : {}),
  };
  if (!Object.keys(increments).length) return;
  const workspace = await ownerCollections(context.db).workspaces.findOneAndUpdate(
    filter,
    { $inc: increments },
    { session: context.session, timeoutMS: context.remaining(), returnDocument: 'after' },
  );
  if (!workspace)
    throw new ApiProblem(503, 'DATA_INTEGRITY', 'Workspace control revisions are exhausted.');
  context.workspace = workspace;
}

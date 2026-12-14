import { randomBytes } from 'node:crypto';
import {
  BootstrapSchema,
  LoginInputSchema,
  LoginResultSchema,
  MeSchema,
  RoleDirectorySchema,
} from '@stockroom/contracts';
import type { Request, RequestHandler, Response, Router } from 'express';
import type { Store } from 'express-session';
import type { Db, MongoClient } from 'mongodb';
import { z } from 'zod';
import type { AppConfig } from '../../config/env.js';
import { ApiProblem, input, methods, success } from '../../http/apiResponse.js';
import {
  ANONYMOUS_MS,
  AUTHENTICATED_MS,
  accessLimiter,
  ipForRequest,
  loginPairKey,
  readSecurity,
  requireCsrf,
  requireOrigin,
  sessionMiddleware,
  sessionProfile,
  type Security,
} from '../../http/accessSecurity.js';
import { verifyPassword } from './credentials.js';
import { ObjectId } from 'mongodb';
import {
  projectCurrentOwner,
  readCurrentMember,
  readMemberByEmail,
  type CurrentOwner,
  type OwnerBinding,
} from './ownerRepository.js';

export type AccessDependencies = {
  config: AppConfig;
  client: MongoClient;
  db: Db;
  store: Store;
  binding: OwnerBinding;
  dummyHash: string;
  now: () => number;
};

type AuthenticatedSecurity = Extract<Security, { kind: 'authenticated' }>;

function sessionCallback(call: (callback: (error?: unknown) => void) => void): Promise<void> {
  return new Promise((resolve, reject) => call((error) => (error ? reject(error) : resolve())));
}

function tokenFields(now: number, lifetime: number) {
  return {
    issuedAt: new Date(now).toISOString(),
    expiresAt: new Date(now + lifetime).toISOString(),
    csrfToken: randomBytes(32).toString('base64url'),
  };
}

async function persistSecurity(req: Request, security: Security) {
  Object.assign(req.session, security);
  req.session.cookie.expires = new Date(security.expiresAt);
  Object.defineProperty(req.session, 'touch', { value: () => req.session, configurable: true });
  try {
    await sessionCallback((done) => req.session.save(done));
  } catch (error) {
    // Prevent response-end auto-save of a failed session.
    await sessionCallback((done) => req.session.destroy(done)).catch(() => undefined);
    throw error;
  }
}

function requiredAccess() {
  return new ApiProblem(401, 'AUTH_REQUIRED', 'Sign in to access the workspace.');
}

async function clearSessionCookie(deps: AccessDependencies, res: Response) {
  const profile = sessionProfile(deps.config);
  res.clearCookie(profile.name, profile.cookie);
}

async function retireRequestSession(deps: AccessDependencies, req: Request, res: Response) {
  try {
    await sessionCallback((done) => req.session.destroy(done));
  } catch {
    // Cookie clear still removes the browser credential when destroy fails.
  }
  await clearSessionCookie(deps, res);
}

export async function resolveAccess(
  deps: AccessDependencies,
  security: Security | null,
): Promise<CurrentOwner & { security: AuthenticatedSecurity }> {
  if (
    security?.kind !== 'authenticated' ||
    security.workspaceId !== deps.binding.workspaceId.toHexString() ||
    !/^[0-9a-f]{24}$/.test(security.userId)
  )
    throw requiredAccess();
  let current: CurrentOwner | null;
  try {
    current = await readCurrentMember(
      deps.db,
      deps.binding.workspaceId,
      new ObjectId(security.userId),
    );
  } catch {
    throw new ApiProblem(503, 'SERVICE_UNAVAILABLE', 'Current access could not be verified.');
  }
  if (!current || current.owner.authVersion.toString() !== security.userAuthVersion)
    throw requiredAccess();
  return { ...current, security };
}

type AccessRoutes = {
  privateRequest: (
    req: Request,
    res: Response,
    write?: boolean,
  ) => ReturnType<typeof resolveAccess>;
  me: RequestHandler;
  limiter: ReturnType<typeof accessLimiter>;
};

export function mountAccessRoutes(router: Router, deps: AccessDependencies): AccessRoutes {
  const limiter = accessLimiter(deps.now);
  const origin = deps.config.STOCKROOM_ORIGIN;
  const relaxOrigin = deps.config.STOCKROOM_ENVIRONMENT === 'local';
  const session = sessionMiddleware(deps.config, deps.store);
  const openSession = (req: Request, res: Parameters<RequestHandler>[1]) =>
    sessionCallback((done) => {
      void session(req, res, done);
    });
  const securityFor = (req: Request) => readSecurity(req.session, deps.now());

  methods(router, '/auth/csrf', {
    GET: async (req, res) => {
      requireOrigin(req, origin, true, relaxOrigin);
      const ip = ipForRequest(req);
      limiter('public', ip, 120, 60_000);
      limiter('csrf', ip, 60, 60_000);
      await openSession(req, res);
      let current = securityFor(req);
      if (current?.kind === 'authenticated') {
        try {
          await resolveAccess(deps, current);
        } catch (error) {
          if (!(error instanceof ApiProblem) || error.status !== 401) throw error;
          await retireRequestSession(deps, req, res);
          await openSession(req, res);
          current = null;
        }
      }
      if (current) {
        success(res, BootstrapSchema, {
          csrfToken: current.csrfToken,
          sessionKind: current.kind,
          expiresAt: current.expiresAt,
        });
        return;
      }
      await sessionCallback((done) => req.session.regenerate(done));
      const next = { kind: 'anonymous' as const, ...tokenFields(deps.now(), ANONYMOUS_MS) };
      await persistSecurity(req, next);
      success(res, BootstrapSchema, {
        csrfToken: next.csrfToken,
        sessionKind: next.kind,
        expiresAt: next.expiresAt,
      });
    },
  });

  methods(router, '/auth/login', {
    POST: async (req, res) => {
      requireOrigin(req, origin, false, relaxOrigin);
      const ip = ipForRequest(req);
      limiter('public', ip, 120, 60_000);
      await openSession(req, res);
      const security = securityFor(req);
      if (security?.kind === 'authenticated') {
        try {
          await resolveAccess(deps, security);
          throw new ApiProblem(409, 'STATE_CONFLICT', 'Sign out before signing in again.');
        } catch (error) {
          if (!(error instanceof ApiProblem) || error.status !== 401) throw error;
          await retireRequestSession(deps, req, res);
          await openSession(req, res);
        }
      }
      const anonymous = securityFor(req);
      if (anonymous?.kind !== 'anonymous') {
        throw new ApiProblem(403, 'CSRF_REJECTED', 'Refresh the page and try the request again.');
      }
      requireCsrf(req, anonymous);
      const credentials = input(req, LoginInputSchema);
      limiter('login-ip', ip, 30, 900_000);
      limiter('login-pair', loginPairKey(credentials.email, ip), 5, 900_000);
      let current: CurrentOwner | null;
      try {
        current = await readMemberByEmail(
          deps.db,
          deps.binding.workspaceId,
          credentials.email,
        );
      } catch {
        throw new ApiProblem(503, 'SERVICE_UNAVAILABLE', 'Sign-in is temporarily unavailable.');
      }
      const eligible = current;
      const valid = await verifyPassword(
        eligible ? eligible.owner.passwordHash : deps.dummyHash,
        credentials.password,
      );
      if (!valid || !eligible) {
        throw new ApiProblem(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.');
      }
      let fresh: CurrentOwner | null;
      try {
        fresh = await readCurrentMember(
          deps.db,
          deps.binding.workspaceId,
          eligible.owner._id,
        );
      } catch {
        throw new ApiProblem(503, 'SERVICE_UNAVAILABLE', 'Sign-in is temporarily unavailable.');
      }
      if (!fresh || !fresh.owner.authVersion.equals(eligible.owner.authVersion)) {
        throw new ApiProblem(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.');
      }
      await sessionCallback((done) => req.session.regenerate(done));
      const next: AuthenticatedSecurity = {
        kind: 'authenticated',
        ...tokenFields(deps.now(), AUTHENTICATED_MS),
        userId: fresh.owner._id.toHexString(),
        workspaceId: deps.binding.workspaceId.toHexString(),
        userAuthVersion: fresh.owner.authVersion.toString(),
      };
      const context = projectCurrentOwner(fresh, next.expiresAt);
      await persistSecurity(req, next);
      success(res, LoginResultSchema, {
        context,
        csrfToken: next.csrfToken,
        expiresAt: next.expiresAt,
      });
    },
  });

  const privateRequest = async (
    req: Request,
    res: Parameters<RequestHandler>[1],
    write = false,
  ) => {
    if (write) requireOrigin(req, origin, false, relaxOrigin);
    await openSession(req, res);
    const current = securityFor(req);
    if (current?.kind !== 'authenticated') {
      limiter('public', ipForRequest(req), 120, 60_000);
      throw requiredAccess();
    }
    try {
      const access = await resolveAccess(deps, current);
      limiter('private', access.security.workspaceId, 300, 60_000);
      if (write) requireCsrf(req, current);
      return access;
    } catch (error) {
      if (error instanceof ApiProblem && error.status === 401) {
        await retireRequestSession(deps, req, res);
      }
      throw error;
    }
  };

  methods(router, '/auth/logout', {
    POST: async (req, res) => {
      await privateRequest(req, res, true);
      input(req, z.strictObject({}));
      await sessionCallback((done) => req.session.destroy(done));
      await clearSessionCookie(deps, res);
      res.status(204).end();
    },
  });
  const me: RequestHandler = async (req, res) => {
    const access = await privateRequest(req, res);
    success(res, MeSchema, projectCurrentOwner(access, access.security.expiresAt));
  };

  methods(router, '/auth/role-directory', {
    GET: async (req, res) => {
      requireOrigin(req, origin, true, relaxOrigin);
      limiter('public', ipForRequest(req), 120, 60_000);
      const raw = deps.config.STOCKROOM_ROLE_DIRECTORY_JSON;
      if (!raw) {
        success(res, RoleDirectorySchema, []);
        return;
      }
      let parsed: unknown;
      try {
        parsed = JSON.parse(raw) as unknown;
      } catch {
        throw new ApiProblem(
          503,
          'SERVICE_UNAVAILABLE',
          'The published role directory is misconfigured.',
        );
      }
      const directory = RoleDirectorySchema.safeParse(parsed);
      if (!directory.success) {
        throw new ApiProblem(
          503,
          'SERVICE_UNAVAILABLE',
          'The published role directory is misconfigured.',
        );
      }
      success(res, RoleDirectorySchema, directory.data);
    },
  });

  return { privateRequest, me, limiter };
}

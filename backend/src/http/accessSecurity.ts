import { createHash, timingSafeEqual } from 'node:crypto';
import { CsrfTokenSchema, IdSchema, InstantSchema, RevSchema } from '@stockroom/contracts';
import { ipKeyGenerator } from 'express-rate-limit';
import type { Request, RequestHandler } from 'express';
import session from 'express-session';
import { z } from 'zod';
import type { AppConfig } from '../config/env.js';
import { ApiProblem } from './apiResponse.js';

declare module 'express-session' {
  interface SessionData {
    kind: 'anonymous' | 'authenticated';
    issuedAt: string;
    expiresAt: string;
    csrfToken: string;
    userId?: string;
    workspaceId?: string;
    userAuthVersion?: string;
  }
}

const fields = { issuedAt: InstantSchema, expiresAt: InstantSchema, csrfToken: CsrfTokenSchema };
const securitySchema = z.discriminatedUnion('kind', [
  z.object({ ...fields, kind: z.literal('anonymous') }),
  z.object({
    ...fields,
    kind: z.literal('authenticated'),
    userId: IdSchema,
    workspaceId: IdSchema,
    userAuthVersion: RevSchema,
  }),
]);
export type Security = z.infer<typeof securitySchema>;
export const ANONYMOUS_MS = 10 * 60_000;
export const AUTHENTICATED_MS = 8 * 60 * 60_000;

export function readSecurity(data: unknown, now: number): Security | null {
  const parsed = securitySchema.safeParse(data);
  if (!parsed.success) return null;
  const lifetime = parsed.data.kind === 'anonymous' ? ANONYMOUS_MS : AUTHENTICATED_MS;
  const issuedAt = Date.parse(parsed.data.issuedAt);
  const expiry = Date.parse(parsed.data.expiresAt);
  return expiry - issuedAt === lifetime && issuedAt <= now && expiry > now ? parsed.data : null;
}

export function sessionProfile(config: AppConfig) {
  // Local/test POC: allow any browser host (127.0.0.1, localhost, LAN IP) over HTTP.
  const localHttp =
    config.STOCKROOM_ENVIRONMENT === 'local' || config.STOCKROOM_ENVIRONMENT === 'test';
  if (!localHttp && !config.STOCKROOM_ORIGIN.startsWith('https://')) {
    throw new Error('A canonical HTTPS origin is required');
  }
  return {
    name: localHttp ? 'stockroom.sid' : '__Host-stockroom.sid',
    cookie: { httpOnly: true, secure: !localHttp, sameSite: 'lax' as const, path: '/' },
  };
}

const signingKey = z
  .string()
  .min(43)
  .max(86)
  .regex(/^[A-Za-z0-9_-]+$/)
  .refine((value) => {
    const data = Buffer.from(value, 'base64url');
    return data.length >= 32 && data.length <= 64 && data.toString('base64url') === value;
  });

export function sessionMiddleware(config: AppConfig, store: session.Store): RequestHandler {
  const keys = z
    .array(signingKey)
    .min(1)
    .max(3)
    .refine((values) => new Set(values).size === values.length)
    .parse(JSON.parse(config.STOCKROOM_SESSION_SECRETS ?? 'null'));
  return session({
    ...sessionProfile(config),
    secret: keys,
    store,
    saveUninitialized: false,
    resave: false,
    rolling: false,
  });
}

export function getSingleHeader(req: Request, header: string): string | undefined {
  const values = req.headersDistinct[header];
  if (values && values.length !== 1) {
    throw new ApiProblem(422, 'INPUT_INVALID', 'A request header was supplied more than once.');
  }
  return values?.[0];
}

export function requireOrigin(
  req: Request,
  origin: string,
  bootstrap = false,
  /** POC local sharing: skip fixed-origin / Sec-Fetch gates. */
  relax = false,
) {
  if (relax) return;
  const supplied = getSingleHeader(req, 'origin');
  const site = getSingleHeader(req, 'sec-fetch-site');
  const mode = getSingleHeader(req, 'sec-fetch-mode');
  const dest = getSingleHeader(req, 'sec-fetch-dest');
  const reject = () =>
    new ApiProblem(403, 'ORIGIN_REJECTED', 'This request is not from the application origin.');
  if (supplied !== undefined && supplied !== origin) throw reject();
  if (site !== undefined && site !== 'same-origin') throw reject();
  if (bootstrap && (site !== undefined || mode !== undefined || dest !== undefined)) {
    if (site !== 'same-origin' || (mode !== 'cors' && mode !== 'same-origin') || dest !== 'empty')
      throw reject();
    return;
  }
  if (supplied !== undefined) return;
  const referer = getSingleHeader(req, 'referer');
  try {
    const url = new URL(referer ?? '');
    if (url.origin === origin && !url.username && !url.password) return;
  } catch {
    // A malformed Referer cannot establish origin.
  }
  throw reject();
}

export function requireCsrf(req: Request, security: Security | null): asserts security is Security {
  const submitted = CsrfTokenSchema.safeParse(getSingleHeader(req, 'x-csrf-token'));
  if (
    !security ||
    !submitted.success ||
    !timingSafeEqual(Buffer.from(security.csrfToken), Buffer.from(submitted.data))
  ) {
    throw new ApiProblem(403, 'CSRF_REJECTED', 'Refresh the form security state and try again.');
  }
}

type Counter = { count: number; expires: number };

export function accessLimiter(now: () => number) {
  const counters = new Map<string, Counter>();
  return function admit(namespace: string, key: string, limit: number, windowMs: number) {
    const current = now();
    for (const [id, counter] of counters) {
      if (counter.expires <= current) counters.delete(id);
    }
    const id = namespace + ':' + key;
    let counter = counters.get(id);
    if (!counter) {
      if (counters.size >= 8192)
        throw new ApiProblem(503, 'ADMISSION_CAPACITY', 'Try again shortly.');
      counter = { count: 0, expires: current + windowMs };
      counters.set(id, counter);
    }
    if (++counter.count > limit) {
      throw new ApiProblem(429, 'RATE_LIMITED', 'Wait before trying again.', {
        kind: 'retry',
        retryAfterSeconds: Math.max(1, Math.ceil((counter.expires - current) / 1000)),
      });
    }
  };
}

export function ipForRequest(req: Request): string {
  const ip = req.ip ?? req.socket.remoteAddress;
  if (!ip) throw new ApiProblem(503, 'SERVICE_UNAVAILABLE', 'Request admission is unavailable.');
  return ipKeyGenerator(ip);
}

export function loginPairKey(email: string, ip: string): string {
  return createHash('sha256')
    .update(JSON.stringify([email, ip]))
    .digest('hex');
}

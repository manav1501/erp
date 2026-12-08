import {
  accessSuccessSchema,
  BootstrapSchema,
  LoginResultSchema,
  MeSchema,
  OwnerProfileSchema,
  AccessProblemSchema,
  WorkspaceOptionsSchema,
  WorkspaceSettingsSchema,
} from '@stockroom/contracts';
import type { z } from 'zod';

export type AccessProblem = z.output<typeof AccessProblemSchema>;

export class RequestProblem extends Error {
  constructor(readonly problem: AccessProblem) {
    super(problem.detail);
  }
}

export class DeliveryUnknown extends Error {
  constructor() {
    super('The server response could not be confirmed.');
  }
}

type Write = { method: 'POST' | 'PATCH'; body: unknown; token: string };
type PrivateAccess = {
  current: () => boolean;
  unauthorized: () => void;
};

async function fetchAccess<T extends z.ZodType>(
  path: string,
  schema: T,
  options: { signal?: AbortSignal; write?: Write; logout?: boolean; scope?: PrivateAccess } = {},
) {
  if (options.scope && !options.scope.current()) throw new Error('Workspace access changed.');
  if (options.write && navigator.onLine === false) throw new Error('Reconnect before submitting.');
  const timeout = AbortSignal.timeout(options.write ? 20_000 : 8_000);
  const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;
  let response: Response;
  try {
    response = await fetch('/api/v1' + path, {
      method: options.write?.method ?? 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
      signal,
      headers: options.write
        ? { 'Content-Type': 'application/json', 'X-CSRF-Token': options.write.token }
        : {},
      ...(options.write ? { body: JSON.stringify(options.write.body) } : {}),
    });
    if (response.status === 401 && options.scope?.current()) options.scope.unauthorized();
    if (options.logout && response.status === 204) return null;
    const media = response.headers.get('content-type')?.split(';')[0]?.toLowerCase();
    const requestId = response.headers.get('x-request-id');
    if (!response.ok && media === 'application/problem+json') {
      const problem = AccessProblemSchema.parse(await response.json());
      if (problem.status !== response.status || requestId !== problem.requestId)
        throw new DeliveryUnknown();
      throw new RequestProblem(problem);
    }
    if (response.status !== 200 || media !== 'application/json') throw new DeliveryUnknown();
    const result = accessSuccessSchema(schema).parse(await response.json());
    if (
      requestId !== result.meta.requestId ||
      (options.write?.method === 'PATCH' && result.meta.changed === null) ||
      (options.scope && !options.scope.current())
    )
      throw new DeliveryUnknown();
    return result;
  } catch (error) {
    if (
      error instanceof RequestProblem ||
      (signal.aborted && !options.write && options.signal?.aborted)
    )
      throw error;
    throw new DeliveryUnknown();
  }
}

export const accessApi = {
  bootstrap: (signal?: AbortSignal) =>
    fetchAccess('/auth/csrf', BootstrapSchema, signal ? { signal } : {}),
  me: (signal?: AbortSignal) => fetchAccess('/me', MeSchema, signal ? { signal } : {}),
  login: (body: { email: string; password: string }, token: string) =>
    fetchAccess('/auth/login', LoginResultSchema, { write: { method: 'POST', body, token } }),
  logout: (token: string) =>
    fetchAccess('/auth/logout', MeSchema, {
      logout: true,
      write: { method: 'POST', body: {}, token },
    }),
};

export function privateAccessApi(scope: PrivateAccess) {
  const read = (signal?: AbortSignal) => (signal ? { scope, signal } : { scope });
  return {
    bootstrap: () => fetchAccess('/auth/csrf', BootstrapSchema, { scope }),
    me: (signal?: AbortSignal) => fetchAccess('/me', MeSchema, read(signal)),
    workspace: (signal?: AbortSignal) =>
      fetchAccess('/workspace', WorkspaceSettingsSchema, read(signal)),
    options: (signal?: AbortSignal) =>
      fetchAccess('/workspace/options', WorkspaceOptionsSchema, read(signal)),
    saveOwner: (body: unknown, token: string) =>
      fetchAccess('/me', OwnerProfileSchema, { scope, write: { method: 'PATCH', body, token } }),
    saveWorkspace: (body: unknown, token: string) =>
      fetchAccess('/workspace', WorkspaceSettingsSchema, {
        scope,
        write: { method: 'PATCH', body, token },
      }),
  };
}

import { AccessProblemSchema } from '@stockroom/contracts';
import { z } from 'zod';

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
export type RequestScope = {
  current: () => boolean;
  unauthorized: () => void;
  csrfRejected?: () => void;
};
export type RequestOptions = {
  signal?: AbortSignal | undefined;
  scope?: RequestScope | undefined;
  write?: { method: 'POST' | 'PATCH'; body: unknown; token: string };
  expected?: 200 | 201;
  noContent?: boolean;
};

/** Shared finite policy: mutations are dispatched once and never automatically retried. */
export async function requestJson<T extends z.ZodType>(
  path: string,
  schema: T,
  options: RequestOptions & { noContent: true },
): Promise<z.output<T> | null>;
export async function requestJson<T extends z.ZodType>(
  path: string,
  schema: T,
  options: RequestOptions & { noContent: boolean },
): Promise<z.output<T> | null>;
export async function requestJson<T extends z.ZodType>(
  path: string,
  schema: T,
  options?: RequestOptions,
): Promise<z.output<T>>;
export async function requestJson<T extends z.ZodType>(
  path: string,
  schema: T,
  options: RequestOptions = {},
): Promise<z.output<T> | null> {
  if (options.scope && !options.scope.current()) throw new Error('Workspace access changed.');
  if (options.write && navigator.onLine === false) throw new Error('Reconnect before submitting.');
  const timeout = AbortSignal.timeout(options.write ? 20_000 : 8_000);
  const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;
  try {
    const response = await fetch('/api/v1' + path, {
      method: options.write?.method ?? 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
      signal,
      headers: options.write
        ? { 'Content-Type': 'application/json', 'X-CSRF-Token': options.write.token }
        : {},
      ...(options.write ? { body: JSON.stringify(options.write.body) } : {}),
    });
    if (options.scope && !options.scope.current()) throw new DeliveryUnknown();
    const media = response.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase();
    const requestId = response.headers.get('x-request-id');
    if (!response.ok && media === 'application/problem+json') {
      const problem = AccessProblemSchema.parse(await response.json());
      if (problem.status !== response.status || requestId !== problem.requestId)
        throw new DeliveryUnknown();
      if (options.scope && !options.scope.current()) throw new DeliveryUnknown();
      if (problem.code === 'CSRF_REJECTED') options.scope?.csrfRejected?.();
      if (response.status === 401) options.scope?.unauthorized();
      throw new RequestProblem(problem);
    }
    if (options.noContent && response.status === 204) {
      if (!requestId) throw new DeliveryUnknown();
      return null;
    }
    if (response.status !== (options.expected ?? 200) || media !== 'application/json')
      throw new DeliveryUnknown();
    const body: unknown = await response.json();
    const envelope = z
      .object({ meta: z.object({ requestId: z.string(), changed: z.boolean().nullable() }) })
      .parse(body);
    const result = schema.parse(body);
    if (options.expected === 201) {
      const created = z
        .object({ data: z.object({ id: z.string().regex(/^[0-9a-f]{24}$/) }) })
        .parse(body);
      if (response.headers.get('location') !== `/api/v1${path}/${created.data.id}`)
        throw new DeliveryUnknown();
    }
    if (
      requestId !== envelope.meta.requestId ||
      (options.write?.method === 'PATCH' && envelope.meta.changed === null) ||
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

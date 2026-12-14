import { randomUUID } from 'node:crypto';
import { STATUS_CODES } from 'node:http';
import type { Assignment, FieldError, ObservationSchema, Page } from '@stockroom/contracts';
import {
  AcceptedOperationSchema,
  KeySchema,
  accessSuccessSchema,
  createSuccessMetaSchema,
  type AttemptOutcome,
  type ProblemCode,
} from '@stockroom/contracts';
import type { ErrorRequestHandler, Request, Response, RequestHandler, Router } from 'express';
import { z } from 'zod';

export class ApiProblem extends Error {
  constructor(
    readonly status: number,
    readonly code: ProblemCode,
    detail: string,
    readonly context: unknown = null,
    readonly outcome: AttemptOutcome = 'notAdmitted',
    readonly fieldErrors: FieldError[] = [],
  ) {
    super(detail);
  }
}

export const apiResponseHeaders: RequestHandler = (req, res, next) => {
  res.locals.requestId = randomUUID();
  res.set({ 'Cache-Control': 'no-store', 'X-Request-ID': res.locals.requestId as string });
  if (Buffer.byteLength(req.originalUrl) > 4096) {
    return next(new ApiProblem(414, 'URI_TOO_LONG', 'The request target is too long.'));
  }
  next();
};

export function writeProblem(res: Response, problem: ApiProblem, method?: string) {
  const requestId = res.locals.requestId as string;
  const retry = problem.context as { kind?: string; retryAfterSeconds?: number } | null;
  if (problem.status === 429 && retry?.kind === 'retry' && retry.retryAfterSeconds) {
    res.set('Retry-After', String(retry.retryAfterSeconds));
  }
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return sendProblem(res, problem, 'notApplicable', requestId);
  }
  return sendProblem(res, problem, problem.outcome, requestId);
}

function sendProblem(
  res: Response,
  problem: ApiProblem,
  attemptOutcome: AttemptOutcome,
  requestId: string,
) {
  return res
    .status(problem.status)
    .type('application/problem+json')
    .json({
      type: 'about:blank',
      title: STATUS_CODES[problem.status],
      status: problem.status,
      detail: problem.message,
      instance: 'urn:uuid:' + requestId,
      code: problem.code,
      requestId,
      attemptOutcome,
      errors: problem.fieldErrors.slice(0, 100),
      errorsTruncated: problem.fieldErrors.length > 100,
      context: problem.context,
    });
}

export const handleApiError: ErrorRequestHandler = (error: unknown, req, res, next) => {
  if (res.headersSent) return next(error);
  const method =
    req.method === 'POST' &&
    (req.originalUrl.split('?')[0] === '/api/v1/operations/lookup' ||
      /^\/api\/v1\/(?:demo\/)?reports\/(?:current-inventory|low-stock|outstanding-purchases|movements)\/export$/.test(
        req.originalUrl.split('?')[0] ?? '',
      ))
      ? 'GET'
      : req.method;
  if (error instanceof ApiProblem) return writeProblem(res, error, method);
  const parserError = error as { type?: string };
  if (parserError.type === 'entity.too.large') {
    return writeProblem(
      res,
      new ApiProblem(413, 'REQUEST_TOO_LARGE', 'The request body is too large.'),
      method,
    );
  }
  if (parserError.type === 'entity.parse.failed') {
    return writeProblem(
      res,
      new ApiProblem(400, 'MALFORMED_JSON', 'The request body is malformed.'),
      method,
    );
  }
  return writeProblem(
    res,
    new ApiProblem(503, 'SERVICE_UNAVAILABLE', 'The service is temporarily unavailable.'),
    method,
  );
};

type SuccessOptions = {
  assignments?: Assignment[];
  replayed?: boolean;
  changed?: boolean;
  observation?: z.infer<typeof ObservationSchema>;
};

function sendEnvelope(res: Response, status: number, envelope: unknown) {
  const json = JSON.stringify(envelope);
  if (Buffer.byteLength(json) > 2_097_152) {
    throw new ApiProblem(503, 'RESPONSE_LIMIT', 'The response exceeded the allowed size.');
  }
  res.status(status).type('application/json').send(json);
}

function detailEnvelope<T extends z.ZodType>(
  res: Response,
  schema: T,
  data: z.input<T>,
  options?: SuccessOptions,
) {
  const envelope =
    options?.replayed === undefined
      ? accessSuccessSchema(schema)
      : z.strictObject({
          data: schema,
          meta: createSuccessMetaSchema(z.strictObject({}), z.null()).extend({
            page: z.null(),
            observation: z.null(),
            replayed: z.boolean(),
            changed: z.null(),
            assignments: z.tuple([]),
          }),
        });
  return envelope.parse({
    data,
    meta: {
      requestId: res.locals.requestId,
      applied: {},
      page: null,
      observation: options?.observation ?? null,
      replayed: options?.replayed ?? null,
      changed: options?.changed ?? null,
      assignments: options?.assignments ?? [],
      summary: null,
    },
  });
}

export function success<T extends z.ZodType>(
  res: Response,
  schema: T,
  data: z.input<T>,
  options?: SuccessOptions,
) {
  if (options?.replayed !== undefined) res.set('Idempotency-Replayed', String(options.replayed));
  sendEnvelope(res, 200, detailEnvelope(res, schema, data, options));
}

/** Finite K response adapter for the later domain-owned action handlers. */
export function postingSuccess(
  res: Response,
  value: z.input<typeof AcceptedOperationSchema>,
  replayed: boolean,
): void {
  const data = AcceptedOperationSchema.parse(value);
  const createdId = data.result.receiptId ?? data.result.shipmentId;
  if (createdId)
    res.set('Location', `/api/v1/${data.result.receiptId ? 'receipts' : 'shipments'}/${createdId}`);
  res.set('Idempotency-Replayed', String(replayed));
  sendEnvelope(
    res,
    createdId && !replayed ? 201 : 200,
    detailEnvelope(res, AcceptedOperationSchema, data, { replayed }),
  );
}

export function operationKey(req: Request): string {
  const parsed = KeySchema.safeParse(req.headers['idempotency-key']);
  if (!parsed.success)
    throw new ApiProblem(422, 'INPUT_INVALID', 'Provide one canonical operation key.');
  return parsed.data;
}

export function created<T extends z.ZodType>(
  res: Response,
  schema: T,
  data: z.input<T>,
  location: string,
  options?: { assignments?: Assignment[] },
) {
  const assignments = options?.assignments ?? [];
  const envelope =
    assignments.length === 0
      ? detailEnvelope(res, schema, data, { changed: true })
      : z
          .strictObject({
            data: schema,
            meta: createSuccessMetaSchema(z.strictObject({}), z.null()),
          })
          .parse({
            data,
            meta: {
              requestId: res.locals.requestId,
              applied: {},
              page: null,
              observation: null,
              replayed: null,
              changed: true,
              assignments,
              summary: null,
            },
          });
  res.set('Location', location);
  sendEnvelope(res, 201, envelope);
}

export function pageMeta(number: number, size: number, totalRows: number): Page {
  const totalPages = Math.ceil(totalRows / size);
  return {
    number,
    size,
    totalRows,
    totalPages,
    hasNext: number < totalPages,
    hasPrevious: number > 1,
  };
}

type ListOptions<S extends z.ZodType> = SuccessOptions & {
  summary?: { schema: S; value: z.input<S> };
};

export function listSuccess<
  T extends z.ZodType,
  Q extends z.ZodType,
  S extends z.ZodType = z.ZodNull,
>(
  res: Response,
  rowSchema: T,
  appliedSchema: Q,
  rows: z.input<T>[],
  applied: z.input<Q>,
  page: Page,
  options?: ListOptions<S>,
) {
  const summarySchema: z.ZodType = options?.summary?.schema ?? z.null();
  const envelope = z
    .strictObject({
      data: z.array(rowSchema).max(100),
      meta: createSuccessMetaSchema(appliedSchema, summarySchema),
    })
    .parse({
      data: rows,
      meta: {
        requestId: res.locals.requestId,
        applied,
        page,
        observation: options?.observation ?? null,
        replayed: null,
        changed: options?.changed ?? null,
        assignments: [],
        summary: options?.summary?.value ?? null,
      },
    });
  sendEnvelope(res, 200, envelope);
}

function parseInput<T extends z.ZodType>(value: unknown, schema: T): z.output<T> {
  const parsed = schema.safeParse(value);
  if (!parsed.success) {
    const fields: FieldError[] = parsed.error.issues.map((issue) => {
      const path = issue.path.map((segment) =>
        String(segment).replaceAll('~', '~0').replaceAll('/', '~1'),
      );
      const outsideRange = issue.code === 'too_big' || issue.code === 'too_small';
      return {
        path: ('/' + path.join('/')).slice(0, 200),
        code: outsideRange ? 'OUT_OF_RANGE' : 'INVALID',
        message: outsideRange
          ? 'Enter a value within the supported bounds.'
          : 'Check the value or remove an unsupported field.',
        lineId: null,
      };
    });
    throw new ApiProblem(
      422,
      'INPUT_INVALID',
      'Check the submitted fields and try again.',
      null,
      'notAdmitted',
      fields,
    );
  }
  return parsed.data;
}

export function input<T extends z.ZodType>(req: Request, schema: T): z.output<T> {
  return parseInput(req.body, schema);
}

/** Parses the raw query string; repeated keys become arrays so singleton schemas reject them. */
export function queryInput<T extends z.ZodType>(req: Request, schema: T): z.output<T> {
  const start = req.originalUrl.indexOf('?');
  const params = new URLSearchParams(start === -1 ? '' : req.originalUrl.slice(start + 1));
  const values = new Map<string, string | string[]>();
  let entries = 0;
  for (const [key, value] of params) {
    entries += 1;
    const previous = values.get(key);
    values.set(
      key,
      previous === undefined
        ? value
        : Array.isArray(previous)
          ? [...previous, value]
          : [previous, value],
    );
  }
  if (entries > 32)
    throw new ApiProblem(422, 'INPUT_INVALID', 'The request has too many query parameters.');
  return parseInput(Object.fromEntries(values), schema);
}

export function methods(
  router: Router,
  path: string,
  handlers: Partial<Record<'GET' | 'HEAD' | 'POST' | 'PATCH', RequestHandler>>,
  options: { allowQuery?: boolean; keyed?: boolean } = {},
) {
  const allows = [...Object.keys(handlers), 'OPTIONS'].join(', ');
  router.all(path, async (req, res, next) => {
    if (req.method === 'OPTIONS') return res.set('Allow', allows).status(204).end();
    const handler = handlers[req.method as keyof typeof handlers];
    if (!handler) {
      res.set('Allow', allows);
      throw new ApiProblem(
        405,
        'METHOD_NOT_ALLOWED',
        'The request method is unavailable for this route.',
      );
    }
    const queryAllowed = options.allowQuery && (req.method === 'GET' || req.method === 'HEAD');
    if (req.originalUrl.includes('?') && !queryAllowed)
      throw new ApiProblem(422, 'INPUT_INVALID', 'This route does not accept query parameters.');
    if (!options.keyed && req.headers['idempotency-key'] !== undefined) {
      throw new ApiProblem(
        422,
        'UNEXPECTED_IDEMPOTENCY_KEY',
        'This route does not accept an idempotency key.',
      );
    }
    return handler(req, res, next);
  });
}

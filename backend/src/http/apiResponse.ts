import { randomUUID } from 'node:crypto';
import { STATUS_CODES } from 'node:http';
import type { FieldError, ObservationSchema } from '@stockroom/contracts';
import { accessSuccessSchema, type AttemptOutcome, type ProblemCode } from '@stockroom/contracts';
import type { ErrorRequestHandler, Request, Response, RequestHandler, Router } from 'express';
import type { z } from 'zod';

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
  if (error instanceof ApiProblem) return writeProblem(res, error, req.method);
  const parserError = error as { type?: string };
  if (parserError.type === 'entity.too.large') {
    return writeProblem(
      res,
      new ApiProblem(413, 'REQUEST_TOO_LARGE', 'The request body is too large.'),
      req.method,
    );
  }
  if (parserError.type === 'entity.parse.failed') {
    return writeProblem(
      res,
      new ApiProblem(400, 'MALFORMED_JSON', 'The request body is malformed.'),
      req.method,
    );
  }
  return writeProblem(
    res,
    new ApiProblem(503, 'SERVICE_UNAVAILABLE', 'The service is temporarily unavailable.'),
    req.method,
  );
};

export function success<T extends z.ZodType>(
  res: Response,
  schema: T,
  data: z.input<T>,
  options?: {
    changed?: boolean;
    observation?: z.infer<typeof ObservationSchema>;
  },
) {
  const envelope = accessSuccessSchema(schema).parse({
    data,
    meta: {
      requestId: res.locals.requestId,
      applied: {},
      page: null,
      observation: options?.observation ?? null,
      replayed: null,
      changed: options?.changed ?? null,
      assignments: [],
      summary: null,
    },
  });
  const json = JSON.stringify(envelope);
  if (Buffer.byteLength(json) > 2_097_152) {
    throw new ApiProblem(503, 'RESPONSE_LIMIT', 'The response exceeded the allowed size.');
  }
  res.status(200).type('application/json').send(json);
}

export function input<T extends z.ZodType>(req: Request, schema: T): z.output<T> {
  const parsed = schema.safeParse(req.body);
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

export function methods(
  router: Router,
  path: string,
  handlers: Partial<Record<'GET' | 'HEAD' | 'POST' | 'PATCH', RequestHandler>>,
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
    if (req.originalUrl.includes('?'))
      throw new ApiProblem(422, 'INPUT_INVALID', 'This route does not accept query parameters.');
    if (req.headers['idempotency-key'] !== undefined) {
      throw new ApiProblem(
        422,
        'UNEXPECTED_IDEMPOTENCY_KEY',
        'This route does not accept an idempotency key.',
      );
    }
    return handler(req, res, next);
  });
}

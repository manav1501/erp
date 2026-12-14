import { z } from 'zod';
import { KeySchema } from './scalars.js';

export const AttemptOutcomeSchema = z.enum([
  'notAdmitted',
  'rolledBack',
  'unknown',
  'notApplicable',
]);

export const FieldErrorCodeSchema = z.enum([
  'REQUIRED',
  'INVALID',
  'OUT_OF_RANGE',
  'DUPLICATE',
  'RELATIONSHIP',
]);

export const FieldErrorSchema = z
  .object({
    path: z.string().min(1).max(200),
    code: FieldErrorCodeSchema,
    message: z.string().min(1).max(240),
    lineId: z
      .string()
      .regex(/^[0-9a-f]{24}$/)
      .nullable(),
  })
  .strict();

export const ProblemCodeSchema = z.enum([
  'MALFORMED_JSON',
  'AUTH_REQUIRED',
  'INVALID_CREDENTIALS',
  'ORIGIN_REJECTED',
  'CSRF_REJECTED',
  'ROLE_FORBIDDEN',
  'DEMO_READ_ONLY',
  'DEMO_EXPORT_DISABLED',
  'PLAN_REQUIRED',
  'PLAN_LIMIT',
  'NOT_FOUND',
  'RESULT_NOT_FOUND',
  'METHOD_NOT_ALLOWED',
  'REVISION_CONFLICT',
  'DUPLICATE_IDENTITY',
  'STATE_CONFLICT',
  'ALREADY_POSTED',
  'MASTER_CHANGED',
  'UNIT_LOCKED',
  'CURRENCY_LOCKED',
  'CURRENCY_DATA_EXISTS',
  'ARCHIVE_BLOCKED',
  'DOWNGRADE_BLOCKED',
  'STOCK_SHORTAGE',
  'ALLOCATION_STALE',
  'ALLOCATION_LIMIT',
  'RECEIPT_REMAINING_CHANGED',
  'SHIPPING_REQUIRED',
  'FILTER_CONTEXT_CHANGED',
  'COUNT_STALE',
  'RESERVATION_FLOOR',
  'KEY_REUSE',
  'REQUEST_TOO_LARGE',
  'URI_TOO_LONG',
  'UNSUPPORTED_MEDIA_TYPE',
  'INPUT_INVALID',
  'RELATIONSHIP_INVALID',
  'UNEXPECTED_IDEMPOTENCY_KEY',
  'REPORT_ROW_LIMIT',
  'REPORT_BYTE_LIMIT',
  'RATE_LIMITED',
  'EXPORT_BUSY',
  'INTERNAL_ERROR',
  'SERVICE_UNAVAILABLE',
  'READ_TIMEOUT',
  'EXPORT_TIMEOUT',
  'RESPONSE_LIMIT',
  'ADMISSION_CAPACITY',
  'DATA_INTEGRITY',
]);

export const ProblemDetailsSchema = z
  .object({
    type: z.literal('about:blank'),
    title: z.string().min(1).max(120),
    status: z.number().int().min(400).max(599),
    detail: z.string().min(1).max(500),
    instance: z.string().regex(/^urn:uuid:[0-9a-f-]{36}$/),
    code: ProblemCodeSchema,
    requestId: KeySchema,
    attemptOutcome: AttemptOutcomeSchema,
    errors: z.array(FieldErrorSchema).max(100),
    errorsTruncated: z.boolean(),
    context: z.unknown().nullable(),
  })
  .strict();

export type AttemptOutcome = z.infer<typeof AttemptOutcomeSchema>;
export type FieldError = z.infer<typeof FieldErrorSchema>;
export type ProblemCode = z.infer<typeof ProblemCodeSchema>;
export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>;

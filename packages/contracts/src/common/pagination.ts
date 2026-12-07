import { z } from 'zod';
import { CountSchema, IdSchema, InstantSchema, KeySchema, RowKeySchema } from './scalars.js';

export const PageSchema = z
  .object({
    number: CountSchema.min(1),
    size: CountSchema.min(1).max(100),
    totalRows: CountSchema,
    totalPages: CountSchema,
    hasNext: z.boolean(),
    hasPrevious: z.boolean(),
  })
  .strict();

export const ObservationSchema = z
  .object({
    observedAt: InstantSchema,
    timezone: z.string().min(1).max(100),
    scope: z.literal('response'),
  })
  .strict();

export const AssignmentSchema = z
  .object({
    clientKey: RowKeySchema,
    id: IdSchema,
  })
  .strict();

export function createSuccessMetaSchema<Q extends z.ZodType, S extends z.ZodType>(
  appliedSchema: Q,
  summarySchema: S,
) {
  return z
    .object({
      requestId: KeySchema,
      applied: appliedSchema,
      page: PageSchema.nullable(),
      observation: ObservationSchema.nullable(),
      replayed: z.boolean().nullable(),
      changed: z.boolean().nullable(),
      assignments: z.array(AssignmentSchema).max(300),
      summary: summarySchema.nullable(),
    })
    .strict();
}

export type Page = z.infer<typeof PageSchema>;
export type Observation = z.infer<typeof ObservationSchema>;
export type Assignment = z.infer<typeof AssignmentSchema>;

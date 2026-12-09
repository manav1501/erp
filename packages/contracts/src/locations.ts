import { z } from 'zod';
import {
  ArchivedSchema,
  CoreSchema,
  ExpectedSchema,
  MasterStateFilterSchema,
  listQueryBase,
} from './common/master.js';
import { CountSchema, IdSchema } from './common/scalars.js';
import { CodeSchema, normalizedText, nullableNormalizedText, textSchema } from './common/text.js';

export const WarehouseSchema = CoreSchema.extend({
  code: CodeSchema,
  name: textSchema(160),
  description: textSchema(500).nullable(),
  status: z.enum(['active', 'archived']),
  archived: ArchivedSchema,
});

export const BinSchema = CoreSchema.extend({
  warehouseId: IdSchema,
  code: CodeSchema,
  name: textSchema(120).nullable(),
  description: textSchema(500).nullable(),
  status: z.enum(['active', 'archived']),
  archived: ArchivedSchema,
});

export const WarehouseCreateSchema = z.strictObject({
  code: CodeSchema,
  name: normalizedText(160),
  description: nullableNormalizedText(500),
});

export const WarehousePatchSchema = ExpectedSchema.extend({
  name: normalizedText(160).optional(),
  description: nullableNormalizedText(500).optional(),
})
  .strict()
  .refine((value) => value.name !== undefined || value.description !== undefined);

export const BinCreateSchema = z.strictObject({
  code: CodeSchema,
  name: nullableNormalizedText(120),
  description: nullableNormalizedText(500),
});

export const BinPatchSchema = ExpectedSchema.extend({
  name: nullableNormalizedText(120).optional(),
  description: nullableNormalizedText(500).optional(),
})
  .strict()
  .refine((value) => value.name !== undefined || value.description !== undefined);

export const WarehouseQuerySchema = listQueryBase(['code', 'name'])
  .extend({
    state: MasterStateFilterSchema.optional(),
  })
  .strict();

export const BinQuerySchema = listQueryBase(['code', 'name'])
  .extend({
    state: MasterStateFilterSchema.optional(),
  })
  .strict();

export const WarehouseAppliedQuerySchema = z.strictObject({
  page: z.number().int().min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).optional(),
  sort: z.enum(['code', 'name']),
  order: z.enum(['asc', 'desc']),
  state: MasterStateFilterSchema,
});

export const BinAppliedQuerySchema = WarehouseAppliedQuerySchema;

export const WarehouseUsageSummarySchema = z.strictObject({
  activeWarehouses: CountSchema,
  warehouseLimit: z.union([z.literal(1), z.literal(3)]),
});

export type Warehouse = z.infer<typeof WarehouseSchema>;
export type Bin = z.infer<typeof BinSchema>;
export type WarehouseCreate = z.infer<typeof WarehouseCreateSchema>;
export type WarehousePatch = z.infer<typeof WarehousePatchSchema>;
export type BinCreate = z.infer<typeof BinCreateSchema>;
export type BinPatch = z.infer<typeof BinPatchSchema>;
export type WarehouseQuery = z.infer<typeof WarehouseQuerySchema>;
export type BinQuery = z.infer<typeof BinQuerySchema>;
export type WarehouseAppliedQuery = z.infer<typeof WarehouseAppliedQuerySchema>;
export type WarehouseUsageSummary = z.infer<typeof WarehouseUsageSummarySchema>;

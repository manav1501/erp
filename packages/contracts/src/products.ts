import { z } from 'zod';
import { CurrencySchema } from './common/currency.js';
import {
  ArchivedSchema,
  CoreSchema,
  ExpectedSchema,
  MasterStateFilterSchema,
  listQueryBase,
} from './common/master.js';
import {
  InMinorSchema,
  InQtySchema,
  MinorSchema,
  QtySchema,
} from './common/scalars.js';
import { CodeSchema, normalizedText, nullableNormalizedText, textSchema } from './common/text.js';

export const ProductSchema = CoreSchema.extend({
  sku: CodeSchema,
  name: textSchema(160),
  category: textSchema(80).nullable(),
  unit: textSchema(24),
  lowStockThreshold: QtySchema,
  defaultPurchaseCostMinor: MinorSchema,
  defaultSalesPriceMinor: MinorSchema,
  currency: CurrencySchema,
  unitLocked: z.boolean(),
  status: z.enum(['active', 'archived']),
  archived: ArchivedSchema,
});

export const ProductCreateSchema = z.strictObject({
  sku: CodeSchema,
  name: normalizedText(160),
  category: nullableNormalizedText(80),
  unit: normalizedText(24),
  lowStockThreshold: InQtySchema,
  defaultPurchaseCostMinor: InMinorSchema,
  defaultSalesPriceMinor: InMinorSchema,
  currency: CurrencySchema,
});

export const ProductPatchSchema = ExpectedSchema.extend({
  name: normalizedText(160).optional(),
  category: nullableNormalizedText(80).optional(),
  unit: normalizedText(24).optional(),
  lowStockThreshold: InQtySchema.optional(),
  defaultPurchaseCostMinor: InMinorSchema.optional(),
  defaultSalesPriceMinor: InMinorSchema.optional(),
  currency: CurrencySchema.optional(),
})
  .strict()
  .superRefine((value, ctx) => {
    const hasMoney =
      value.defaultPurchaseCostMinor !== undefined || value.defaultSalesPriceMinor !== undefined;
    if (hasMoney && value.currency === undefined) {
      ctx.addIssue({
        code: 'custom',
        message: 'Currency is required when changing a default price',
        path: ['currency'],
      });
    }
    if (!hasMoney && value.currency !== undefined) {
      ctx.addIssue({
        code: 'custom',
        message: 'Currency is only allowed when changing a default price',
        path: ['currency'],
      });
    }
    const editable =
      value.name !== undefined ||
      value.category !== undefined ||
      value.unit !== undefined ||
      value.lowStockThreshold !== undefined ||
      hasMoney;
    if (!editable) {
      ctx.addIssue({
        code: 'custom',
        message: 'Provide at least one editable field',
      });
    }
  });

export const ProductQuerySchema = listQueryBase(['sku', 'name'])
  .extend({
    state: MasterStateFilterSchema.optional(),
  })
  .strict();

export const ProductAppliedQuerySchema = z.strictObject({
  page: z.number().int().min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).optional(),
  sort: z.enum(['sku', 'name']),
  order: z.enum(['asc', 'desc']),
  state: MasterStateFilterSchema,
});

export type Product = z.infer<typeof ProductSchema>;
export type ProductCreate = z.infer<typeof ProductCreateSchema>;
export type ProductPatch = z.infer<typeof ProductPatchSchema>;
export type ProductQuery = z.infer<typeof ProductQuerySchema>;
export type ProductAppliedQuery = z.infer<typeof ProductAppliedQuerySchema>;

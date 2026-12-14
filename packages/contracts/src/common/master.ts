import { z } from 'zod';
import { CurrencySchema } from './currency.js';
import {
  CountSchema,
  IdSchema,
  InstantSchema,
  KeySchema,
  MinorSchema,
  QtySchema,
  RevSchema,
  RowKeySchema,
} from './scalars.js';
import { CodeSchema, normalizedText, textSchema } from './text.js';

export const ExpectedSchema = z.strictObject({
  expectedRevision: RevSchema,
});

export const ActorSchema = z.strictObject({
  kind: z.enum([
    'owner',
    'warehouseManager',
    'warehouseOperator',
    'purchasingCoordinator',
    'salesCoordinator',
    'auditor',
    'operator',
    'seed',
  ]),
  displayName: textSchema(120),
});

export const ArchivedSchema = z
  .strictObject({
    at: InstantSchema,
    actor: ActorSchema,
  })
  .nullable();

export const LifecycleStatusSchema = z.enum(['active', 'archived']);

export const CoreSchema = z.strictObject({
  id: IdSchema,
  createdAt: InstantSchema,
  updatedAt: InstantSchema,
  revision: RevSchema,
});

export const ProductLabelSchema = z.strictObject({
  productId: IdSchema,
  sku: CodeSchema,
  name: textSchema(160),
  unit: textSchema(24),
});

export const WarehouseLabelSchema = z.strictObject({
  warehouseId: IdSchema,
  code: CodeSchema,
  name: textSchema(160),
});

export const BinLabelSchema = z.strictObject({
  binId: IdSchema,
  warehouseId: IdSchema,
  code: CodeSchema,
  name: textSchema(120).nullable(),
});

export const ProductSelectSchema = z.strictObject({
  mode: z.literal('select'),
  productId: IdSchema,
  expectedRevision: RevSchema,
});

export const ProductRetainSchema = z.strictObject({
  mode: z.literal('retain'),
  productId: IdSchema,
});

export const WarehouseSelectSchema = z.strictObject({
  mode: z.literal('select'),
  warehouseId: IdSchema,
  expectedRevision: RevSchema,
});

export const WarehouseRetainSchema = z.strictObject({
  mode: z.literal('retain'),
  warehouseId: IdSchema,
});

export const BinSelectSchema = z.strictObject({
  mode: z.literal('select'),
  binId: IdSchema,
  expectedRevision: RevSchema,
});

export const BinRetainSchema = z.strictObject({
  mode: z.literal('retain'),
  binId: IdSchema,
});

export const PartySelectSchema = z.strictObject({
  mode: z.literal('select'),
  partyId: IdSchema,
  expectedRevision: RevSchema,
  addressId: IdSchema.nullable(),
});

export const PartyRetainSchema = z.strictObject({
  mode: z.literal('retain'),
  partyId: IdSchema,
});

export const MasterStateFilterSchema = z.enum(['active', 'archived', 'all']);

const pageString = z
  .string()
  .regex(/^[1-9][0-9]*$/)
  .refine((value) => {
    const n = Number(value);
    return Number.isSafeInteger(n);
  });

const pageSizeString = z.enum(['25', '50', '100']);

export function listQueryBase<Sort extends string>(sorts: readonly [Sort, ...Sort[]]) {
  return z.object({
    page: pageString.optional(),
    pageSize: pageSizeString.optional(),
    q: z
      .string()
      .transform((value) => value.trim().normalize('NFC'))
      .pipe(z.union([z.literal(''), textSchema(100)]))
      .optional(),
    sort: z.enum(sorts).optional(),
    order: z.enum(['asc', 'desc']).optional(),
  });
}

export type Expected = z.infer<typeof ExpectedSchema>;
export type Actor = z.infer<typeof ActorSchema>;
export type Archived = z.infer<typeof ArchivedSchema>;
export type Core = z.infer<typeof CoreSchema>;
export type MasterStateFilter = z.infer<typeof MasterStateFilterSchema>;

export {
  CurrencySchema,
  CodeSchema,
  CountSchema,
  IdSchema,
  InstantSchema,
  KeySchema,
  MinorSchema,
  QtySchema,
  RevSchema,
  RowKeySchema,
  normalizedText,
};

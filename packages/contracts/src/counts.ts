import { z } from 'zod';
import {
  CoreSchema,
  ExpectedSchema,
  ProductLabelSchema,
  ProductSelectSchema,
  WarehouseLabelSchema,
  WarehouseSelectSchema,
  BinLabelSchema,
  BinSelectSchema,
  ActorSchema,
  listQueryBase,
} from './common/master.js';
import {
  IdSchema,
  RevSchema,
  QtySchema,
  InQtySchema,
  DeltaSchema,
  InstantSchema,
  CountSchema,
  DaySchema,
} from './common/scalars.js';
import { textSchema, normalizedText } from './common/text.js';
import { ActionStampSchema } from './purchasing.js';

export const COUNT_STATUSES = ['draft', 'reviewed', 'posted', 'cancelled'] as const;
export const CountCreateSchema = z
  .strictObject({
    warehouse: WarehouseSelectSchema,
    bin: BinSelectSchema,
    products: z.array(ProductSelectSchema).min(1).max(100),
  })
  .refine((v) => new Set(v.products.map((p) => p.productId)).size === v.products.length, {
    path: ['products'],
    message: 'Select distinct products.',
  });
export const CountPatchSchema = ExpectedSchema.extend({
  entries: z
    .array(z.strictObject({ lineId: IdSchema, counted: InQtySchema.nullable() }))
    .min(1)
    .max(100)
    .optional(),
  reason: normalizedText(500).nullable().optional(),
})
  .strict()
  .refine((v) => v.entries !== undefined || v.reason !== undefined, 'Supply entries or a reason.')
  .refine(
    (v) => !v.entries || new Set(v.entries.map((l) => l.lineId)).size === v.entries.length,
    'Use each fixed line exactly once.',
  );
export const BalanceSnapshotSchema = z
  .strictObject({
    balanceId: IdSchema,
    revision: RevSchema,
    onHand: QtySchema,
    reserved: QtySchema,
  })
  .refine((v) => v.reserved <= v.onHand, 'Reserved stock exceeds on hand.');
export const CountEligibilitySchema = z.strictObject({
  fresh: z.boolean(),
  complete: z.boolean(),
  postable: z.boolean(),
  staleLineIds: z.array(IdSchema).max(100),
  floorLineIds: z.array(IdSchema).max(100),
});
export const StockCountSchema = CoreSchema.extend({
  reference: textSchema(27),
  status: z.enum(COUNT_STATUSES),
  warehouse: WarehouseLabelSchema,
  bin: BinLabelSchema,
  initialCapturedAt: InstantSchema,
  capturedAt: InstantSchema,
  snapshotGeneration: RevSchema,
  lines: z
    .array(
      z.strictObject({
        lineId: IdSchema,
        product: ProductLabelSchema,
        initialSnapshot: BalanceSnapshotSchema,
        snapshot: BalanceSnapshotSchema,
        counted: QtySchema.nullable(),
        variance: DeltaSchema.nullable(),
      }),
    )
    .min(1)
    .max(100),
  reason: textSchema(500).nullable(),
  review: z
    .strictObject({
      at: InstantSchema,
      actor: ActorSchema,
      reviewedRevision: RevSchema,
      generation: RevSchema,
    })
    .nullable(),
  posted: ActionStampSchema.nullable(),
  cancelled: z.strictObject({ at: InstantSchema, actor: ActorSchema }).nullable(),
  eligibility: CountEligibilitySchema.nullable(),
})
  .strict()
  .superRefine((v, ctx) => {
    const valid =
      v.bin.warehouseId === v.warehouse.warehouseId &&
      new Set(v.lines.map((l) => l.lineId)).size === v.lines.length &&
      new Set(v.lines.map((l) => l.product.productId)).size === v.lines.length &&
      v.lines.every(
        (l) =>
          l.variance === (l.counted === null ? null : l.counted - l.snapshot.onHand) &&
          l.initialSnapshot.balanceId === l.snapshot.balanceId,
      );
    const reviewed =
      v.review &&
      v.review.generation === v.snapshotGeneration &&
      v.lines.every((l) => l.counted !== null);
    const state =
      v.status === 'draft'
        ? !v.review && !v.posted && !v.cancelled
        : v.status === 'reviewed'
          ? reviewed && v.review?.reviewedRevision === v.revision && !v.posted && !v.cancelled
          : v.status === 'posted'
            ? reviewed &&
              BigInt(v.revision) === BigInt(v.review!.reviewedRevision) + 1n &&
              v.posted &&
              !v.cancelled &&
              v.lines.every((l) => l.counted! >= l.snapshot.reserved) &&
              (v.lines.every((l) => l.variance === 0) || v.reason !== null)
            : !v.posted && v.cancelled !== null;
    if (
      !valid ||
      !state ||
      (v.status === 'posted' || v.status === 'cancelled') !== (v.eligibility === null)
    )
      ctx.addIssue({
        code: 'custom',
        message: 'Count facts must match its fixed scope, arithmetic and lifecycle.',
      });
  });
export const CountRowSchema = CoreSchema.extend({
  reference: textSchema(27),
  status: z.enum(COUNT_STATUSES),
  warehouse: WarehouseLabelSchema,
  bin: BinLabelSchema,
  lineCount: CountSchema,
}).strict();
export const CountQuerySchema = listQueryBase(['created-at'] as const)
  .extend({
    status: z
      .union([
        z.enum(COUNT_STATUSES),
        z
          .array(z.enum(COUNT_STATUSES))
          .min(1)
          .max(4)
          .refine((v) => new Set(v).size === v.length),
      ])
      .transform((v) => COUNT_STATUSES.filter((s) => (Array.isArray(v) ? v : [v]).includes(s)))
      .optional(),
    warehouseId: IdSchema.optional(),
    binId: IdSchema.optional(),
    productId: IdSchema.optional(),
    from: DaySchema.optional(),
    to: DaySchema.optional(),
  })
  .strict()
  .refine(
    (v) =>
      (!v.binId || Boolean(v.warehouseId)) &&
      (!v.order || v.order === 'desc') &&
      (!v.from || !v.to || v.from <= v.to),
    'Use a matching warehouse for bin filters; check the date range and descending order.',
  );
export const CountAppliedQuerySchema = z.strictObject({
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).nullable(),
  status: z.array(z.enum(COUNT_STATUSES)).max(4),
  warehouseId: IdSchema.nullable(),
  binId: IdSchema.nullable(),
  productId: IdSchema.nullable(),
  from: DaySchema.nullable(),
  to: DaySchema.nullable(),
  sort: z.literal('created-at'),
  order: z.literal('desc'),
});
export const FloorQuerySchema = listQueryBase(['reference'] as const)
  .omit({ q: true })
  .extend({ lineId: IdSchema.optional() })
  .strict();
export const FloorAppliedQuerySchema = z.strictObject({
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  lineId: IdSchema.nullable(),
  sort: z.literal('reference'),
  order: z.enum(['asc', 'desc']),
});
export const FloorBlockerSchema = z.strictObject({
  lineId: IdSchema,
  product: ProductLabelSchema,
  salesOrderId: IdSchema,
  reference: textSchema(27),
  allocationId: IdSchema,
  reservationId: IdSchema,
  quantity: QtySchema,
});
export type StockCount = z.infer<typeof StockCountSchema>;
export type CountCreate = z.infer<typeof CountCreateSchema>;
export type CountPatch = z.infer<typeof CountPatchSchema>;
export type CountQuery = z.infer<typeof CountQuerySchema>;
export type CountAppliedQuery = z.infer<typeof CountAppliedQuerySchema>;
export type CountRow = z.infer<typeof CountRowSchema>;
export type FloorBlocker = z.infer<typeof FloorBlockerSchema>;
export type FloorAppliedQuery = z.infer<typeof FloorAppliedQuerySchema>;

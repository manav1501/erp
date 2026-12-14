import { z } from 'zod';
import {
  CoreSchema,
  ExpectedSchema,
  ProductLabelSchema,
  ProductSelectSchema,
  ProductRetainSchema,
  WarehouseLabelSchema,
  WarehouseSelectSchema,
  WarehouseRetainSchema,
  BinLabelSchema,
  BinSelectSchema,
  BinRetainSchema,
  listQueryBase,
} from './common/master.js';
import {
  IdSchema,
  RowKeySchema,
  InPositiveQtySchema,
  QtySchema,
  CountSchema,
  DaySchema,
} from './common/scalars.js';
import { textSchema } from './common/text.js';
import { ActionStampSchema } from './purchasing.js';
import { ActionInputSchemas } from './operations.js';
export const TRANSFER_STATUSES = ['draft', 'inTransit', 'received', 'cancelled'] as const;
const newAllocation = z.strictObject({
  allocationId: z.null(),
  clientKey: RowKeySchema,
  bin: BinSelectSchema,
  quantity: InPositiveQtySchema,
});
const allocation = z.union([
  newAllocation,
  z.strictObject({
    allocationId: IdSchema,
    clientKey: z.null(),
    bin: z.union([BinSelectSchema, BinRetainSchema]),
    quantity: InPositiveQtySchema,
  }),
]);
const newLine = z.strictObject({
  lineId: z.null(),
  clientKey: RowKeySchema,
  product: ProductSelectSchema,
  quantity: InPositiveQtySchema,
  sourceAllocations: z.array(newAllocation).min(1).max(200),
});
export const TransferLineInputSchema = z.union([
  newLine,
  z.strictObject({
    lineId: IdSchema,
    clientKey: z.null(),
    product: z.union([ProductSelectSchema, ProductRetainSchema]),
    quantity: InPositiveQtySchema,
    sourceAllocations: z.array(allocation).min(1).max(200),
  }),
]);
type Draft = {
  sourceWarehouse: { warehouseId: string };
  destinationWarehouse: { warehouseId: string };
  lines: {
    lineId: string | null;
    clientKey: string | null;
    product: { productId: string };
    quantity: string;
    sourceAllocations: {
      allocationId: string | null;
      clientKey: string | null;
      bin: { binId: string };
      quantity: string;
    }[];
  }[];
};
function draftRules(v: Draft, ctx: z.RefinementCtx) {
  if (v.sourceWarehouse.warehouseId === v.destinationWarehouse.warehouseId)
    ctx.addIssue({
      code: 'custom',
      path: ['destinationWarehouse'],
      message: 'Select a different destination warehouse.',
    });
  const allocations = v.lines.flatMap((l) => l.sourceAllocations);
  const keys = [...v.lines, ...allocations].flatMap((v) => (v.clientKey ? [v.clientKey] : []));
  if (
    allocations.length > 200 ||
    new Set(keys).size !== keys.length ||
    new Set(v.lines.map((l) => l.lineId ?? l.clientKey)).size !== v.lines.length ||
    new Set(v.lines.map((l) => l.product.productId)).size !== v.lines.length ||
    new Set(allocations.filter((a) => a.allocationId).map((a) => a.allocationId)).size !==
      allocations.filter((a) => a.allocationId).length
  )
    ctx.addIssue({
      code: 'custom',
      path: ['lines'],
      message:
        'Use distinct products, row identities and client keys within 200 source allocations.',
    });
  for (const [index, l] of v.lines.entries()) {
    if (new Set(l.sourceAllocations.map((a) => a.bin.binId)).size !== l.sourceAllocations.length)
      ctx.addIssue({
        code: 'custom',
        path: ['lines', index, 'sourceAllocations'],
        message: 'A source bin may appear only once per line.',
      });
    if (
      InPositiveQtySchema.safeParse(l.quantity).success &&
      l.sourceAllocations.every((a) => InPositiveQtySchema.safeParse(a.quantity).success) &&
      l.sourceAllocations.reduce((n, a) => n + BigInt(a.quantity), 0n) !== BigInt(l.quantity)
    )
      ctx.addIssue({
        code: 'custom',
        path: ['lines', index, 'sourceAllocations'],
        message: 'Allocate the entire line quantity explicitly.',
      });
  }
}
export const TransferCreateSchema = z
  .strictObject({
    sourceWarehouse: WarehouseSelectSchema,
    destinationWarehouse: WarehouseSelectSchema,
    lines: z.array(newLine).min(1).max(100),
  })
  .superRefine(draftRules);
export const TransferDraftReplaceSchema = ExpectedSchema.extend({
  sourceWarehouse: z.union([WarehouseSelectSchema, WarehouseRetainSchema]),
  destinationWarehouse: z.union([WarehouseSelectSchema, WarehouseRetainSchema]),
  lines: z.array(TransferLineInputSchema).min(1).max(100),
})
  .strict()
  .superRefine(draftRules);
export const TransferSchema = CoreSchema.extend({
  reference: textSchema(27),
  status: z.enum(TRANSFER_STATUSES),
  sourceWarehouse: WarehouseLabelSchema,
  destinationWarehouse: WarehouseLabelSchema,
  lines: z
    .array(
      z.strictObject({
        lineId: IdSchema,
        product: ProductLabelSchema,
        quantity: QtySchema.min(1),
        sourceAllocations: z
          .array(
            z.strictObject({
              allocationId: IdSchema,
              bin: BinLabelSchema,
              quantity: QtySchema.min(1),
              balanceId: IdSchema.nullable(),
            }),
          )
          .min(1)
          .max(200),
        destinationPlacements: z
          .array(
            z.strictObject({
              placementId: IdSchema,
              bin: BinLabelSchema,
              balanceId: IdSchema,
              quantity: QtySchema.min(1),
            }),
          )
          .max(200),
        transit: QtySchema,
      }),
    )
    .min(1)
    .max(100),
  dispatch: ActionStampSchema.nullable(),
  receipt: ActionStampSchema.nullable(),
  cancellation: ActionStampSchema.nullable(),
})
  .strict()
  .superRefine((v, ctx) => {
    const sources = v.lines.flatMap((l) => l.sourceAllocations),
      destinations = v.lines.flatMap((l) => l.destinationPlacements);
    const valid =
      v.sourceWarehouse.warehouseId !== v.destinationWarehouse.warehouseId &&
      sources.length <= 200 &&
      destinations.length <= 200 &&
      new Set(v.lines.map((l) => l.lineId)).size === v.lines.length &&
      new Set(v.lines.map((l) => l.product.productId)).size === v.lines.length &&
      new Set(sources.map((a) => a.allocationId)).size === sources.length &&
      new Set(destinations.map((a) => a.placementId)).size === destinations.length &&
      v.lines.every(
        (l) =>
          l.sourceAllocations.reduce((n, a) => n + a.quantity, 0) === l.quantity &&
          new Set(l.sourceAllocations.map((a) => a.bin.binId)).size ===
            l.sourceAllocations.length &&
          l.sourceAllocations.every((a) => a.bin.warehouseId === v.sourceWarehouse.warehouseId) &&
          l.destinationPlacements.every(
            (a) => a.bin.warehouseId === v.destinationWarehouse.warehouseId,
          ) &&
          new Set(l.destinationPlacements.map((a) => a.bin.binId)).size ===
            l.destinationPlacements.length &&
          l.transit === (v.status === 'inTransit' ? l.quantity : 0) &&
          (v.status === 'received'
            ? l.destinationPlacements.reduce((n, a) => n + a.quantity, 0) === l.quantity
            : l.destinationPlacements.length === 0) &&
          (!v.dispatch || l.sourceAllocations.every((a) => a.balanceId !== null)),
      );
    const stamps =
      v.status === 'draft'
        ? !v.dispatch && !v.receipt && !v.cancellation
        : v.status === 'cancelled'
          ? !v.dispatch && !v.receipt && v.cancellation !== null
          : v.status === 'inTransit'
            ? v.dispatch !== null && !v.receipt && !v.cancellation
            : v.dispatch !== null && v.receipt !== null && !v.cancellation;
    if (!valid || !stamps)
      ctx.addIssue({
        code: 'custom',
        message: 'Transfer facts must match its complete plan and lifecycle.',
      });
  });
export const TransferRowSchema = CoreSchema.extend({
  reference: textSchema(27),
  status: z.enum(TRANSFER_STATUSES),
  sourceWarehouse: WarehouseLabelSchema,
  destinationWarehouse: WarehouseLabelSchema,
  lineCount: CountSchema,
}).strict();
export const TransferQuerySchema = listQueryBase(['created-at'] as const)
  .extend({
    status: z
      .union([
        z.enum(TRANSFER_STATUSES),
        z
          .array(z.enum(TRANSFER_STATUSES))
          .min(1)
          .max(4)
          .refine((v) => new Set(v).size === v.length),
      ])
      .transform((v) => TRANSFER_STATUSES.filter((s) => (Array.isArray(v) ? v : [v]).includes(s)))
      .optional(),
    productId: IdSchema.optional(),
    warehouseId: IdSchema.optional(),
    sourceWarehouseId: IdSchema.optional(),
    destinationWarehouseId: IdSchema.optional(),
    from: DaySchema.optional(),
    to: DaySchema.optional(),
  })
  .strict()
  .refine(
    (v) =>
      (!v.from || !v.to || v.from <= v.to) &&
      (!v.order || v.order === 'desc') &&
      !(v.warehouseId && (v.sourceWarehouseId || v.destinationWarehouseId)),
    'Check the created-date range, descending order, and warehouse filters',
  );
export const TransferAppliedQuerySchema = z.strictObject({
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).nullable(),
  status: z.array(z.enum(TRANSFER_STATUSES)).max(4),
  productId: IdSchema.nullable(),
  warehouseId: IdSchema.nullable(),
  sourceWarehouseId: IdSchema.nullable(),
  destinationWarehouseId: IdSchema.nullable(),
  from: DaySchema.nullable(),
  to: DaySchema.nullable(),
  sort: z.literal('created-at'),
  order: z.literal('desc'),
});
export const TransferReceiveInputSchema = ActionInputSchemas['transfer.receive'];
export type Transfer = z.infer<typeof TransferSchema>;
export type TransferCreate = z.infer<typeof TransferCreateSchema>;
export type TransferDraftReplace = z.infer<typeof TransferDraftReplaceSchema>;
export type TransferRow = z.infer<typeof TransferRowSchema>;
export type TransferQuery = z.infer<typeof TransferQuerySchema>;
export type TransferAppliedQuery = z.infer<typeof TransferAppliedQuerySchema>;

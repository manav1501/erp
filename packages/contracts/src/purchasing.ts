import { z } from 'zod';
import { AddressSchema, ContactEmailSchema, ContactPhoneSchema } from './contacts.js';
import {
  ActorSchema,
  BinLabelSchema,
  CoreSchema,
  CurrencySchema,
  ExpectedSchema,
  PartyRetainSchema,
  PartySelectSchema,
  ProductLabelSchema,
  ProductRetainSchema,
  ProductSelectSchema,
  WarehouseLabelSchema,
  WarehouseRetainSchema,
  WarehouseSelectSchema,
  listQueryBase,
} from './common/master.js';
import {
  DaySchema,
  IdSchema,
  InMinorSchema,
  InPositiveQtySchema,
  InstantSchema,
  MinorSchema,
  QtySchema,
  RowKeySchema,
} from './common/scalars.js';
import { textSchema } from './common/text.js';
import { PO_STATUSES, POAppliedQuerySchema, ReceiptHistoryQuerySchema } from './orders.js';
import { ActionInputSchemas } from './operations.js';

export const PartySnapshotSchema = z.strictObject({
  partyId: IdSchema,
  businessName: textSchema(160),
  contactName: textSchema(120).nullable(),
  email: ContactEmailSchema.nullable(),
  phone: ContactPhoneSchema.nullable(),
});
export const AddressSnapshotSchema = AddressSchema.extend({ partyId: IdSchema }).strict();
export const ActionStampSchema = z.strictObject({
  operationId: IdSchema,
  at: InstantSchema,
  actor: ActorSchema,
});
const newLine = { lineId: z.null(), clientKey: RowKeySchema };
const existingLine = { lineId: IdSchema, clientKey: z.null() };
const lineValues = { ordered: InPositiveQtySchema, unitCostMinor: InMinorSchema };
const newInputLine = z.strictObject({ ...newLine, ...lineValues, product: ProductSelectSchema });
export const POLineInputSchema = z.union([
  newInputLine,
  z.strictObject({
    ...existingLine,
    ...lineValues,
    product: z.union([ProductSelectSchema, ProductRetainSchema]),
  }),
]);
const header = {
  supplier: PartySelectSchema,
  warehouse: WarehouseSelectSchema,
  expectedDate: DaySchema,
  currency: CurrencySchema,
};
type DraftValues = {
  lines: {
    lineId: string | null;
    clientKey: string | null;
    product: { productId: string };
    ordered: string;
    unitCostMinor: string;
  }[];
};
function draftConstraints(value: DraftValues, ctx: z.RefinementCtx) {
  const lines = value.lines;
  if (
    new Set(lines.map((line) => line.product.productId)).size !== lines.length ||
    new Set(lines.map((line) => line.lineId ?? line.clientKey)).size !== lines.length
  )
    ctx.addIssue({
      code: 'custom',
      path: ['lines'],
      message: 'Products and line identities must be distinct.',
    });
  let total = 0n;
  for (const [index, line] of lines.entries()) {
    if (
      !InPositiveQtySchema.safeParse(line.ordered).success ||
      !InMinorSchema.safeParse(line.unitCostMinor).success
    )
      continue;
    const amount = BigInt(line.ordered) * BigInt(line.unitCostMinor);
    total += amount;
    if (amount > 9_000_000_000_000n)
      ctx.addIssue({
        code: 'custom',
        path: ['lines', index, 'unitCostMinor'],
        message: 'The line amount exceeds the supported money range.',
      });
  }
  if (total > 9_000_000_000_000n)
    ctx.addIssue({
      code: 'custom',
      path: ['lines'],
      message: 'The order amount exceeds the supported money range.',
    });
}
export const POCreateSchema = z
  .strictObject({ ...header, lines: z.array(newInputLine).min(1).max(100) })
  .superRefine(draftConstraints);
export const PODraftReplaceSchema = ExpectedSchema.extend({
  ...header,
  supplier: z.union([PartySelectSchema, PartyRetainSchema]),
  warehouse: z.union([WarehouseSelectSchema, WarehouseRetainSchema]),
  lines: z.array(POLineInputSchema).min(1).max(100),
})
  .strict()
  .superRefine(draftConstraints);
export const POSchema = CoreSchema.extend({
  reference: textSchema(27),
  status: z.enum(PO_STATUSES),
  supplier: PartySnapshotSchema,
  supplierAddress: AddressSnapshotSchema.nullable(),
  warehouse: WarehouseLabelSchema,
  expectedDate: DaySchema,
  currency: CurrencySchema,
  lines: z
    .array(
      z.strictObject({
        lineId: IdSchema,
        product: ProductLabelSchema,
        ordered: QtySchema.min(1),
        unitCostMinor: MinorSchema,
        lineAmountMinor: MinorSchema,
        received: QtySchema,
        closedRemainder: QtySchema,
        openReceivable: QtySchema,
      }),
    )
    .min(1)
    .max(100),
  issued: ActionStampSchema.nullable(),
  cancelled: ActionStampSchema.nullable(),
  closure: z.strictObject({ action: ActionStampSchema, reason: textSchema(500) }).nullable(),
  totalAmountMinor: MinorSchema,
}).strict();
export const ReceiptSchema = z
  .strictObject({
    id: IdSchema,
    createdAt: InstantSchema,
    createdBy: ActorSchema,
    reference: textSchema(27),
    operationId: IdSchema,
    purchaseOrderId: IdSchema,
    purchaseOrderReference: textSchema(27),
    supplier: PartySnapshotSchema,
    warehouse: WarehouseLabelSchema,
    currency: CurrencySchema,
    postedAt: InstantSchema,
    lines: z
      .array(
        z.strictObject({
          lineId: IdSchema,
          purchaseOrderLineId: IdSchema,
          product: ProductLabelSchema,
          unitCostMinor: MinorSchema,
          received: QtySchema.min(1),
          placements: z
            .array(
              z.strictObject({
                placementId: IdSchema,
                bin: BinLabelSchema,
                balanceId: IdSchema,
                quantity: QtySchema.min(1),
              }),
            )
            .min(1)
            .max(200),
        }),
      )
      .min(1)
      .max(100),
  })
  .refine(
    (value) => value.lines.reduce((sum, line) => sum + line.placements.length, 0) <= 200,
    'A receipt has at most 200 placements',
  );
export const ReceivableQuerySchema = listQueryBase(['expected-date', 'reference'] as const)
  .extend({
    view: z.literal('receivable').optional(),
    supplierId: IdSchema.optional(),
    productId: IdSchema.optional(),
    warehouseId: IdSchema.optional(),
    warehouseScope: z.literal('active').optional(),
    from: DaySchema.optional(),
    to: DaySchema.optional(),
  })
  .strict()
  .refine(
    (value) =>
      !(value.warehouseId && value.warehouseScope) &&
      (!value.from || !value.to || value.from <= value.to),
    'Check the warehouse scope and date range',
  );
export const ReceiptInputSchema = ActionInputSchemas['purchase.receive'];
export const ReceivableAppliedQuerySchema = POAppliedQuerySchema.omit({ status: true })
  .extend({ view: z.literal('receivable') })
  .strict();
export const ReceiptQuerySchema = z.union([ReceivableQuerySchema, ReceiptHistoryQuerySchema]);
export type ReceivableAppliedQuery = z.infer<typeof ReceivableAppliedQuerySchema>;
export type PO = z.infer<typeof POSchema>;
export type POCreate = z.infer<typeof POCreateSchema>;
export type PODraftReplace = z.infer<typeof PODraftReplaceSchema>;
export type Receipt = z.infer<typeof ReceiptSchema>;
export type ReceivableQuery = z.infer<typeof ReceivableQuerySchema>;

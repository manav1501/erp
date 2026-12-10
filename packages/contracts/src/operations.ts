import { z } from 'zod';
import {
  BinLabelSchema,
  BinSelectSchema,
  ExpectedSchema,
  ProductLabelSchema,
  WarehouseLabelSchema,
} from './common/master.js';
import {
  IdSchema,
  InPositiveQtySchema,
  InstantSchema,
  KeySchema,
  QtySchema,
  RevSchema,
} from './common/scalars.js';
import { normalizedText, textSchema } from './common/text.js';
import { SourceRefSchema } from './inventory.js';

export const PUBLIC_ACTIONS = [
  'purchase.issue',
  'purchase.cancel',
  'purchase.close',
  'purchase.receive',
  'sales.confirm',
  'sales.pick',
  'sales.cancel',
  'sales.ship',
  'transfer.dispatch',
  'transfer.receive',
  'transfer.cancel',
  'count.post',
] as const;
export const ACTIONS = ['opening.post', ...PUBLIC_ACTIONS] as const;
export const ActionSchema = z.enum(ACTIONS);
export const PublicActionSchema = z.enum(PUBLIC_ACTIONS);
export type Action = z.infer<typeof ActionSchema>;
export type PublicAction = z.infer<typeof PublicActionSchema>;
export const ACTION_SOURCE_TYPES = {
  'opening.post': 'opening',
  'purchase.issue': 'purchaseOrder',
  'purchase.cancel': 'purchaseOrder',
  'purchase.close': 'purchaseOrder',
  'purchase.receive': 'purchaseOrder',
  'sales.confirm': 'salesOrder',
  'sales.pick': 'salesOrder',
  'sales.cancel': 'salesOrder',
  'sales.ship': 'salesOrder',
  'transfer.dispatch': 'transfer',
  'transfer.receive': 'transfer',
  'transfer.cancel': 'transfer',
  'count.post': 'stockCount',
} as const satisfies Record<Action, z.infer<typeof SourceRefSchema>['type']>;
export const ACTION_ACCEPTED_STATUS: Record<Action, readonly string[]> = {
  'opening.post': [],
  'purchase.issue': ['issued'],
  'purchase.cancel': ['cancelled'],
  'purchase.close': ['closed'],
  'purchase.receive': ['partiallyReceived', 'received'],
  'sales.confirm': ['confirmed'],
  'sales.pick': ['picked'],
  'sales.cancel': ['cancelled'],
  'sales.ship': ['shipped'],
  'transfer.dispatch': ['inTransit'],
  'transfer.receive': ['received'],
  'transfer.cancel': ['cancelled'],
  'count.post': ['posted'],
};

const acknowledgement = z.strictObject({ allocationId: IdSchema, quantity: InPositiveQtySchema });
const placement = z.strictObject({ bin: BinSelectSchema, quantity: InPositiveQtySchema });
const receiptLines = z
  .array(
    z.strictObject({
      purchaseOrderLineId: IdSchema,
      received: InPositiveQtySchema,
      placements: z.array(placement).min(1).max(200),
    }),
  )
  .min(1)
  .max(100)
  .superRefine((lines, ctx) => {
    if (
      lines.some(
        (line) =>
          !InPositiveQtySchema.safeParse(line.received).success ||
          line.placements.some((value) => !InPositiveQtySchema.safeParse(value.quantity).success),
      )
    )
      return;
    if (
      new Set(lines.map((line) => line.purchaseOrderLineId)).size !== lines.length ||
      lines.reduce((sum, line) => sum + line.placements.length, 0) > 200 ||
      lines.some(
        (line) =>
          new Set(line.placements.map((value) => value.bin.binId)).size !==
            line.placements.length ||
          line.placements.reduce((sum, value) => sum + BigInt(value.quantity), 0n) !==
            BigInt(line.received),
      )
    )
      ctx.addIssue({
        code: 'custom',
        message: 'Receipt placements must be distinct, bounded, and equal the received quantity',
      });
  });
const transferLines = z
  .array(
    z.strictObject({ transferLineId: IdSchema, placements: z.array(placement).min(1).max(200) }),
  )
  .min(1)
  .max(100)
  .superRefine((lines, ctx) => {
    if (
      new Set(lines.map((line) => line.transferLineId)).size !== lines.length ||
      lines.reduce((sum, line) => sum + line.placements.length, 0) > 200 ||
      lines.some(
        (line) =>
          new Set(line.placements.map((value) => value.bin.binId)).size !== line.placements.length,
      )
    )
      ctx.addIssue({
        code: 'custom',
        message: 'Transfer lines and placements must be distinct and bounded',
      });
  });
const acknowledgements = z
  .array(acknowledgement)
  .max(200)
  .refine(
    (values) => new Set(values.map((value) => value.allocationId)).size === values.length,
    'Allocation acknowledgements must be distinct',
  );
const openingLine = z.strictObject({
  lineId: IdSchema,
  product: z.strictObject({ productId: IdSchema, expectedRevision: RevSchema }),
  warehouse: z.strictObject({ warehouseId: IdSchema, expectedRevision: RevSchema }),
  bin: z.strictObject({ binId: IdSchema, expectedRevision: RevSchema }),
  quantity: InPositiveQtySchema,
});
export const OpeningInputSchema = z
  .strictObject({ reason: normalizedText(500), lines: z.array(openingLine).min(1).max(100) })
  .superRefine((value, ctx) => {
    if (
      new Set(value.lines.map((line) => line.lineId)).size !== value.lines.length ||
      new Set(value.lines.map((line) => `${line.product.productId}:${line.bin.binId}`)).size !==
        value.lines.length
    )
      ctx.addIssue({
        code: 'custom',
        message: 'Opening lines and product/bin tuples must be distinct',
        path: ['lines'],
      });
  });
export const ActionInputSchemas = {
  'opening.post': OpeningInputSchema,
  'purchase.issue': ExpectedSchema,
  'purchase.cancel': ExpectedSchema,
  'purchase.close': ExpectedSchema.extend({ reason: normalizedText(500) }).strict(),
  'purchase.receive': ExpectedSchema.extend({ lines: receiptLines }).strict(),
  'sales.confirm': ExpectedSchema.extend({
    allocations: z
      .array(
        z.strictObject({
          salesOrderLineId: IdSchema,
          productId: IdSchema,
          binId: IdSchema,
          binRevision: RevSchema,
          balanceId: IdSchema,
          balanceRevision: RevSchema,
          quantity: InPositiveQtySchema,
        }),
      )
      .min(1)
      .max(200)
      .refine(
        (values) =>
          new Set(values.map((value) => `${value.salesOrderLineId}:${value.binId}`)).size ===
            values.length && new Set(values.map((value) => value.balanceId)).size === values.length,
        'Allocations must have distinct line/bin and balance identities',
      ),
  }).strict(),
  'sales.pick': ExpectedSchema.extend({
    acknowledgements: acknowledgements.refine(
      (values) => values.length > 0,
      'Acknowledge the complete allocation set',
    ),
  }).strict(),
  'sales.cancel': ExpectedSchema.extend({ returnAcknowledgements: acknowledgements }).strict(),
  'sales.ship': ExpectedSchema.extend({
    trackingReference: z.union([normalizedText(120), z.null()]),
  }).strict(),
  'transfer.dispatch': ExpectedSchema,
  'transfer.cancel': ExpectedSchema,
  'transfer.receive': ExpectedSchema.extend({ lines: transferLines }).strict(),
  'count.post': ExpectedSchema.extend({ snapshotGeneration: RevSchema }).strict(),
} satisfies Record<Action, z.ZodType>;
export type ActionInput<A extends Action> = z.output<(typeof ActionInputSchemas)[A]>;
export type OpeningInput = z.infer<typeof OpeningInputSchema>;

export const OperationResultSchema = z
  .strictObject({
    sourceRevision: RevSchema.nullable(),
    sourceStatus: z
      .enum([
        'draft',
        'issued',
        'partiallyReceived',
        'received',
        'cancelled',
        'closed',
        'confirmed',
        'picked',
        'shipped',
        'inTransit',
        'reviewed',
        'posted',
      ])
      .nullable(),
    receiptId: IdSchema.nullable(),
    shipmentId: IdSchema.nullable(),
    movementIds: z.array(IdSchema).max(200),
    reservationIds: z.array(IdSchema).max(200),
    salesOrderEventId: IdSchema.nullable(),
  })
  .refine(
    (value) =>
      new Set(value.movementIds).size === value.movementIds.length &&
      new Set(value.reservationIds).size === value.reservationIds.length,
    'Result identities must be distinct',
  );
export const AcceptedOperationSchema = z
  .strictObject({
    operationId: IdSchema,
    action: ActionSchema,
    source: SourceRefSchema,
    acceptedAt: InstantSchema,
    result: OperationResultSchema,
  })
  .superRefine((value, ctx) => {
    const { action, result, source } = value;
    const invalid =
      source.type !== ACTION_SOURCE_TYPES[action] ||
      (action === 'opening.post'
        ? result.sourceRevision !== null ||
          result.sourceStatus !== null ||
          source.id !== value.operationId
        : result.sourceRevision === null ||
          !ACTION_ACCEPTED_STATUS[action].includes(result.sourceStatus ?? '')) ||
      (action === 'purchase.receive') !== (result.receiptId !== null) ||
      (action === 'sales.ship') !== (result.shipmentId !== null) ||
      action.startsWith('sales.') !== (result.salesOrderEventId !== null);
    if (invalid)
      ctx.addIssue({
        code: 'custom',
        message: 'Accepted result does not match its action and source',
      });
  });
export type AcceptedOperation = z.infer<typeof AcceptedOperationSchema>;
export type OperationResult = z.infer<typeof OperationResultSchema>;
export const OpeningHistorySchema = z.strictObject({
  reference: textSchema(27),
  reason: textSchema(500),
  lines: z
    .array(
      z.strictObject({
        lineId: IdSchema,
        product: ProductLabelSchema,
        warehouse: WarehouseLabelSchema,
        bin: BinLabelSchema,
        balanceId: IdSchema,
        quantity: QtySchema.min(1),
      }),
    )
    .min(1)
    .max(100),
});
export const OperationHistorySchema = z
  .strictObject({ accepted: AcceptedOperationSchema, opening: OpeningHistorySchema.nullable() })
  .refine(
    (value) =>
      (value.accepted.action === 'opening.post') === (value.opening !== null) &&
      (!value.opening ||
        (value.opening.reference === value.accepted.source.reference &&
          value.opening.lines.length === value.accepted.result.movementIds.length &&
          new Set(value.opening.lines.map((line) => line.lineId)).size ===
            value.opening.lines.length &&
          new Set(value.opening.lines.map((line) => `${line.product.productId}:${line.bin.binId}`))
            .size === value.opening.lines.length &&
          value.opening.lines.every(
            (line) => line.bin.warehouseId === line.warehouse.warehouseId,
          ))),
    'Opening history must match the action',
  );
export type OperationHistory = z.infer<typeof OperationHistorySchema>;
export const OperationLookupInputSchema = z.strictObject({
  action: PublicActionSchema,
  operationKey: KeySchema,
  sourceId: IdSchema,
});
export const OperationLookupResultSchema = z.discriminatedUnion('state', [
  z.strictObject({ state: z.literal('accepted'), operation: AcceptedOperationSchema }),
  z.strictObject({
    state: z.literal('unresolved'),
    action: PublicActionSchema,
    source: SourceRefSchema,
    checkedAt: InstantSchema,
    terminal: z.literal(false),
  }),
]);
export type OperationLookupResult = z.infer<typeof OperationLookupResultSchema>;
export const OperationMarkerSchema = z.strictObject({
  version: z.literal(1),
  principalId: IdSchema,
  workspaceId: IdSchema,
  action: PublicActionSchema,
  sourceId: IdSchema,
  operationKey: KeySchema,
  submittedAt: InstantSchema,
  operationId: IdSchema.nullable(),
});
export type OperationMarker = z.infer<typeof OperationMarkerSchema>;

export const PUBLIC_ACTION_ENDPOINTS: Record<
  PublicAction,
  { family: string; suffix: string; status: 200 | 201 }
> = {
  'purchase.issue': { family: 'purchase-orders', suffix: 'issue', status: 200 },
  'purchase.cancel': { family: 'purchase-orders', suffix: 'cancel', status: 200 },
  'purchase.close': { family: 'purchase-orders', suffix: 'close-remainder', status: 200 },
  'purchase.receive': { family: 'purchase-orders', suffix: 'receipts', status: 201 },
  'sales.confirm': { family: 'sales-orders', suffix: 'confirm', status: 200 },
  'sales.pick': { family: 'sales-orders', suffix: 'pick', status: 200 },
  'sales.cancel': { family: 'sales-orders', suffix: 'cancel', status: 200 },
  'sales.ship': { family: 'sales-orders', suffix: 'shipments', status: 201 },
  'transfer.dispatch': { family: 'transfers', suffix: 'dispatch', status: 200 },
  'transfer.receive': { family: 'transfers', suffix: 'receive', status: 200 },
  'transfer.cancel': { family: 'transfers', suffix: 'cancel', status: 200 },
  'count.post': { family: 'stock-counts', suffix: 'post', status: 200 },
};

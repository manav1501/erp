import { z } from 'zod';
import {
  BinLabelSchema,
  CoreSchema,
  ActorSchema,
  CountSchema,
  RevSchema,
  listQueryBase,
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
} from './common/master.js';
import {
  DaySchema,
  IdSchema,
  InMinorSchema,
  InPositiveQtySchema,
  MinorSchema,
  InstantSchema,
  QtySchema,
  RowKeySchema,
} from './common/scalars.js';
import { textSchema } from './common/text.js';
import { SO_STATUSES } from './orders.js';
import { ActionInputSchemas } from './operations.js';

import { PartySnapshotSchema, AddressSnapshotSchema, ActionStampSchema } from './purchasing.js';
const newLine = { lineId: z.null(), clientKey: RowKeySchema };
const existingLine = { lineId: IdSchema, clientKey: z.null() };
const lineValues = { quantity: InPositiveQtySchema, unitPriceMinor: InMinorSchema };
const newInputLine = z.strictObject({ ...newLine, ...lineValues, product: ProductSelectSchema });
export const SOLineInputSchema = z.union([
  newInputLine,
  z.strictObject({
    ...existingLine,
    ...lineValues,
    product: z.union([ProductSelectSchema, ProductRetainSchema]),
  }),
]);
const header = {
  customer: PartySelectSchema,
  warehouse: WarehouseSelectSchema,
  shipDate: DaySchema,
  currency: CurrencySchema,
};
type DraftValues = {
  lines: {
    lineId: string | null;
    clientKey: string | null;
    product: { productId: string };
    quantity: string;
    unitPriceMinor: string;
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
      !InPositiveQtySchema.safeParse(line.quantity).success ||
      !InMinorSchema.safeParse(line.unitPriceMinor).success
    )
      continue;
    const amount = BigInt(line.quantity) * BigInt(line.unitPriceMinor);
    total += amount;
    if (amount > 9_000_000_000_000n)
      ctx.addIssue({
        code: 'custom',
        path: ['lines', index, 'unitPriceMinor'],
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
export const SOCreateSchema = z
  .strictObject({ ...header, lines: z.array(newInputLine).min(1).max(100) })
  .superRefine(draftConstraints);
export const SODraftReplaceSchema = ExpectedSchema.extend({
  ...header,
  customer: z.union([PartySelectSchema, PartyRetainSchema]),
  warehouse: z.union([WarehouseSelectSchema, WarehouseRetainSchema]),
  lines: z.array(SOLineInputSchema).min(1).max(100),
})
  .strict()
  .superRefine(draftConstraints);
export const SOSchema = CoreSchema.extend({
  reference: textSchema(27),
  status: z.enum(SO_STATUSES),
  customer: PartySnapshotSchema,
  shippingAddress: AddressSnapshotSchema.nullable(),
  warehouse: WarehouseLabelSchema,
  shipDate: DaySchema,
  currency: CurrencySchema,
  lines: z
    .array(
      z.strictObject({
        lineId: IdSchema,
        product: ProductLabelSchema,
        quantity: QtySchema.min(1),
        unitPriceMinor: MinorSchema,
        lineAmountMinor: MinorSchema,
      }),
    )
    .min(1)
    .max(100),
  allocations: z
    .array(
      z.strictObject({
        allocationId: IdSchema,
        salesOrderLineId: IdSchema,
        productId: IdSchema,
        bin: BinLabelSchema,
        balanceId: IdSchema,
        reservationId: IdSchema,
        quantity: QtySchema.min(1),
      }),
    )
    .max(200),
  confirmed: ActionStampSchema.nullable(),
  picked: ActionStampSchema.nullable(),
  shipped: ActionStampSchema.nullable(),
  shipmentId: IdSchema.nullable(),
  cancellation: z
    .strictObject({
      action: ActionStampSchema,
      returns: z
        .array(z.strictObject({ allocationId: IdSchema, quantity: QtySchema.min(1) }))
        .max(200),
    })
    .nullable(),
  totalAmountMinor: MinorSchema,
}).strict();

export const ConfirmInputSchema = ActionInputSchemas['sales.confirm'];
export const CancelSalesInputSchema = ActionInputSchemas['sales.cancel'];
export type SO = z.infer<typeof SOSchema>;
export type SOCreate = z.infer<typeof SOCreateSchema>;
export type SODraftReplace = z.infer<typeof SODraftReplaceSchema>;

export const PreviewAllocationSchema = z.strictObject({
  salesOrderLineId: IdSchema,
  productId: IdSchema,
  bin: BinLabelSchema,
  binRevision: RevSchema,
  balanceId: IdSchema,
  balanceRevision: RevSchema,
  quantity: QtySchema.min(1),
});
export const ConfirmationPreviewSchema = z
  .strictObject({
    salesOrderId: IdSchema,
    expectedRevision: RevSchema,
    warehouse: WarehouseLabelSchema,
    shippingAddress: AddressSnapshotSchema,
    lines: z
      .array(
        z.strictObject({
          lineId: IdSchema,
          product: ProductLabelSchema,
          requested: QtySchema.min(1),
          available: CountSchema,
          shortage: QtySchema,
        }),
      )
      .min(1)
      .max(100),
    kind: z.enum(['ready', 'shortage']),
    allocations: z.array(PreviewAllocationSchema).max(200),
  })
  .superRefine((value, ctx) => {
    const ids = new Set(value.lines.map((line) => line.lineId));
    if (ids.size !== value.lines.length)
      ctx.addIssue({ code: 'custom', message: 'Preview lines must be distinct.' });
    for (const line of value.lines)
      if (line.shortage !== Math.max(0, line.requested - line.available))
        ctx.addIssue({ code: 'custom', message: 'Invalid shortage observation.' });
    if (value.kind === 'shortage') {
      if (value.allocations.length || !value.lines.some((line) => line.shortage > 0))
        ctx.addIssue({ code: 'custom', message: 'Shortage previews contain no partial plan.' });
      return;
    }
    const tuples = new Set<string>();
    for (const allocation of value.allocations) {
      const line = value.lines.find((line) => line.lineId === allocation.salesOrderLineId);
      const tuple = allocation.salesOrderLineId + ':' + allocation.bin.binId;
      if (
        !line ||
        line.product.productId !== allocation.productId ||
        allocation.bin.warehouseId !== value.warehouse.warehouseId ||
        tuples.has(tuple)
      )
        ctx.addIssue({ code: 'custom', message: 'Invalid preview allocation relationship.' });
      tuples.add(tuple);
    }
    for (const line of value.lines)
      if (
        line.shortage ||
        value.allocations
          .filter((a) => a.salesOrderLineId === line.lineId)
          .reduce((sum, a) => sum + a.quantity, 0) !== line.requested
      )
        ctx.addIssue({
          code: 'custom',
          message: 'Ready preview must allocate every line completely.',
        });
  });
export const SalesEventSchema = z
  .strictObject({
    id: IdSchema,
    createdAt: InstantSchema,
    createdBy: ActorSchema,
    salesOrderId: IdSchema,
    sourceRevision: RevSchema,
    eventType: z.enum([
      'draftCreated',
      'draftUpdated',
      'confirmed',
      'picked',
      'shipped',
      'cancelled',
    ]),
    operationId: IdSchema.nullable(),
    reservationEffect: z.enum(['none', 'reserve', 'consume', 'release']),
    allocations: z
      .array(
        z.strictObject({
          allocationId: IdSchema,
          reservationId: IdSchema,
          salesOrderLineId: IdSchema,
          productId: IdSchema,
          binId: IdSchema,
          quantity: QtySchema.min(1),
        }),
      )
      .max(200),
    acknowledgements: z
      .array(z.strictObject({ allocationId: IdSchema, quantity: QtySchema.min(1) }))
      .max(200),
    shipmentId: IdSchema.nullable(),
  })
  .superRefine((event, ctx) => {
    const draft = event.eventType === 'draftCreated' || event.eventType === 'draftUpdated';
    let valid = false;
    const empty = !event.allocations.length && !event.acknowledgements.length;
    if (draft)
      valid =
        event.operationId === null &&
        event.reservationEffect === 'none' &&
        empty &&
        event.shipmentId === null;
    else if (event.operationId !== null) {
      switch (event.eventType) {
        case 'confirmed':
          valid =
            event.reservationEffect === 'reserve' &&
            event.allocations.length > 0 &&
            !event.acknowledgements.length &&
            event.shipmentId === null;
          break;
        case 'picked':
          valid =
            event.reservationEffect === 'none' &&
            event.acknowledgements.length > 0 &&
            event.shipmentId === null;
          break;
        case 'shipped':
          valid =
            event.reservationEffect === 'consume' &&
            event.allocations.length > 0 &&
            event.shipmentId !== null &&
            !event.acknowledgements.length;
          break;
        case 'cancelled': {
          const returnsMatch =
            !event.acknowledgements.length ||
            (event.acknowledgements.length === event.allocations.length &&
              event.acknowledgements.every((ack) =>
                event.allocations.some(
                  (a) => a.allocationId === ack.allocationId && a.quantity === ack.quantity,
                ),
              ));
          valid =
            event.shipmentId === null &&
            ((event.reservationEffect === 'none' && empty) ||
              (event.reservationEffect === 'release' &&
                event.allocations.length > 0 &&
                returnsMatch));
          break;
        }
      }
    }
    if (
      !valid ||
      new Set(event.allocations.map((a) => a.allocationId)).size !== event.allocations.length ||
      new Set(event.allocations.map((a) => a.reservationId)).size !== event.allocations.length ||
      new Set(event.acknowledgements.map((a) => a.allocationId)).size !==
        event.acknowledgements.length
    )
      ctx.addIssue({ code: 'custom', message: 'Invalid sales event linkage.' });
  });
export const SalesEventQuerySchema = listQueryBase(['created-at'] as const)
  .omit({ q: true })
  .strict();
export const SalesEventAppliedQuerySchema = z.strictObject({
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  sort: z.literal('created-at'),
  order: z.enum(['asc', 'desc']),
});
export type ConfirmationPreview = z.infer<typeof ConfirmationPreviewSchema>;
export type SalesEvent = z.infer<typeof SalesEventSchema>;

export const PickListSchema = z.strictObject({
  salesOrderId: IdSchema,
  reference: textSchema(27),
  status: z.enum(['confirmed', 'picked', 'shipped', 'cancelled']),
  revision: RevSchema,
  warehouse: WarehouseLabelSchema,
  customer: PartySnapshotSchema,
  shippingAddress: AddressSnapshotSchema,
  shipDate: DaySchema,
  allocations: z
    .array(
      z.strictObject({
        allocationId: IdSchema,
        reservationId: IdSchema,
        salesOrderLineId: IdSchema,
        product: ProductLabelSchema,
        bin: BinLabelSchema,
        quantity: QtySchema.min(1),
      }),
    )
    .min(1)
    .max(200),
  picked: ActionStampSchema.nullable(),
});
export type PickList = z.infer<typeof PickListSchema>;
export const PickInputSchema = ActionInputSchemas['sales.pick'];

export const ShipmentSchema = z
  .strictObject({
    id: IdSchema,
    createdAt: InstantSchema,
    createdBy: ActorSchema,
    reference: textSchema(27),
    operationId: IdSchema,
    salesOrderId: IdSchema,
    salesOrderReference: textSchema(27),
    customer: PartySnapshotSchema,
    shippingAddress: AddressSnapshotSchema,
    warehouse: WarehouseLabelSchema,
    currency: CurrencySchema,
    trackingReference: textSchema(120).nullable(),
    postedAt: InstantSchema,
    lines: z
      .array(
        z.strictObject({
          lineId: IdSchema,
          salesOrderLineId: IdSchema,
          product: ProductLabelSchema,
          quantity: QtySchema.min(1),
          unitPriceMinor: MinorSchema,
          allocations: z
            .array(
              z.strictObject({
                allocationId: IdSchema,
                reservationId: IdSchema,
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
    (s) =>
      s.lines.reduce((n, l) => n + l.allocations.length, 0) <= 200 &&
      s.lines.every((l) => l.allocations.reduce((n, a) => n + a.quantity, 0) === l.quantity),
    'Shipment must contain the full bounded line allocations',
  );
export const ShipInputSchema = ActionInputSchemas['sales.ship'];
export const FulfillmentQuerySchema = listQueryBase(['ship-date'] as const)
  .extend({
    view: z.enum(['to-pick', 'ready-to-ship']).optional(),
    customerId: IdSchema.optional(),
    warehouseId: IdSchema.optional(),
    from: DaySchema.optional(),
    to: DaySchema.optional(),
  })
  .strict()
  .refine(
    (v) => (!v.from || !v.to || v.from <= v.to) && (!v.order || v.order === 'asc'),
    'Check the planned dates and queue ordering',
  );
export const FulfillmentAppliedQuerySchema = z.strictObject({
  view: z.enum(['to-pick', 'ready-to-ship']),
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).nullable(),
  customerId: IdSchema.nullable(),
  warehouseId: IdSchema.nullable(),
  from: DaySchema.nullable(),
  to: DaySchema.nullable(),
  sort: z.literal('ship-date'),
  order: z.literal('asc'),
});
export type Shipment = z.infer<typeof ShipmentSchema>;
export type FulfillmentQuery = z.infer<typeof FulfillmentQuerySchema>;

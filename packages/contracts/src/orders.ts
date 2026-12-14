import { z } from 'zod';
import {
  ActorSchema,
  CountSchema,
  CurrencySchema,
  IdSchema,
  InstantSchema,
  MinorSchema,
  RevSchema,
  WarehouseLabelSchema,
  listQueryBase,
} from './common/master.js';
import { DaySchema } from './common/scalars.js';
import { textSchema } from './common/text.js';

export const PO_STATUSES = [
  'draft',
  'issued',
  'partiallyReceived',
  'received',
  'cancelled',
  'closed',
] as const;

export const SO_STATUSES = ['draft', 'confirmed', 'picked', 'shipped', 'cancelled'] as const;

export const PartySnapshotLabelSchema = z.strictObject({
  partyId: IdSchema,
  businessName: textSchema(160),
});

export const POListRowSchema = z.strictObject({
  id: IdSchema,
  reference: textSchema(27),
  status: z.enum(PO_STATUSES),
  revision: RevSchema,
  supplier: PartySnapshotLabelSchema,
  warehouse: WarehouseLabelSchema,
  expectedDate: DaySchema,
  currency: CurrencySchema,
  lineCount: CountSchema,
  orderedTotal: CountSchema,
  receivedTotal: CountSchema,
  closedTotal: CountSchema,
  openReceivableTotal: CountSchema,
  totalAmountMinor: MinorSchema,
  createdAt: InstantSchema,
  updatedAt: InstantSchema,
});

export const POQuerySchema = listQueryBase(['expected-date', 'reference'] as const)
  .extend({
    status: z
      .union([
        z.enum(PO_STATUSES),
        z
          .array(z.enum(PO_STATUSES))
          .min(1)
          .max(6)
          .refine(
            (values) => new Set(values).size === values.length,
            'Status filters must be distinct',
          ),
      ])
      .transform((value) =>
        PO_STATUSES.filter((status) => (Array.isArray(value) ? value : [value]).includes(status)),
      )
      .optional(),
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

export const POAppliedQuerySchema = z.strictObject({
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).nullable(),
  status: z.array(z.enum(PO_STATUSES)).max(6),
  supplierId: IdSchema.nullable(),
  productId: IdSchema.nullable(),
  warehouseId: IdSchema.nullable(),
  warehouseScope: z.literal('active').nullable(),
  from: DaySchema.nullable(),
  to: DaySchema.nullable(),
  sort: z.enum(['expected-date', 'reference']),
  order: z.enum(['asc', 'desc']),
});

export const PostedReceiptRowSchema = z.strictObject({
  id: IdSchema,
  reference: textSchema(27),
  purchaseOrderId: IdSchema,
  purchaseOrderReference: textSchema(27),
  supplier: PartySnapshotLabelSchema,
  warehouse: WarehouseLabelSchema,
  lineCount: CountSchema,
  receivedTotal: CountSchema,
  postedAt: InstantSchema,
  postedBy: ActorSchema,
});

export const ReceiptHistoryQuerySchema = listQueryBase(['posted-at'] as const)
  .extend({
    view: z.literal('history'),
    purchaseOrderId: IdSchema.optional(),
    supplierId: IdSchema.optional(),
    warehouseId: IdSchema.optional(),
    from: DaySchema.optional(),
    to: DaySchema.optional(),
  })
  .strict()
  .refine(
    (value) =>
      (!value.from || !value.to || value.from <= value.to) &&
      (!value.sort || value.sort === 'posted-at') &&
      (!value.order || value.order === 'desc'),
    'Check the history dates and sorting',
  );

export const ReceiptHistoryAppliedQuerySchema = z.strictObject({
  view: z.literal('history'),
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).nullable(),
  purchaseOrderId: IdSchema.nullable(),
  supplierId: IdSchema.nullable(),
  warehouseId: IdSchema.nullable(),
  from: DaySchema.nullable(),
  to: DaySchema.nullable(),
  sort: z.literal('posted-at'),
  order: z.literal('desc'),
});

export const SOListRowSchema = z.strictObject({
  id: IdSchema,
  reference: textSchema(27),
  status: z.enum(SO_STATUSES),
  revision: RevSchema,
  customer: PartySnapshotLabelSchema,
  warehouse: WarehouseLabelSchema,
  shipDate: DaySchema,
  currency: CurrencySchema,
  lineCount: CountSchema,
  quantityTotal: CountSchema,
  totalAmountMinor: MinorSchema,
  shipmentId: IdSchema.nullable(),
  createdAt: InstantSchema,
  updatedAt: InstantSchema,
});

export const SOQuerySchema = listQueryBase(['ship-date', 'reference'] as const)
  .extend({
    status: z
      .union([
        z.enum(SO_STATUSES),
        z
          .array(z.enum(SO_STATUSES))
          .min(1)
          .max(5)
          .refine(
            (values) => new Set(values).size === values.length,
            'Status filters must be distinct',
          ),
      ])
      .transform((value) =>
        SO_STATUSES.filter((status) => (Array.isArray(value) ? value : [value]).includes(status)),
      )
      .optional(),
    customerId: IdSchema.optional(),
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

export const SOAppliedQuerySchema = z.strictObject({
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).nullable(),
  status: z.array(z.enum(SO_STATUSES)).max(5),
  customerId: IdSchema.nullable(),
  productId: IdSchema.nullable(),
  warehouseId: IdSchema.nullable(),
  warehouseScope: z.literal('active').nullable(),
  from: DaySchema.nullable(),
  to: DaySchema.nullable(),
  sort: z.enum(['ship-date', 'reference']),
  order: z.enum(['asc', 'desc']),
});

export const PostedShipmentRowSchema = z.strictObject({
  id: IdSchema,
  reference: textSchema(27),
  salesOrderId: IdSchema,
  salesOrderReference: textSchema(27),
  customer: PartySnapshotLabelSchema,
  warehouse: WarehouseLabelSchema,
  trackingReference: textSchema(120).nullable(),
  lineCount: CountSchema,
  shippedTotal: CountSchema,
  postedAt: InstantSchema,
  postedBy: ActorSchema,
});

export const ShipmentHistoryQuerySchema = listQueryBase(['posted-at'] as const)
  .extend({
    view: z.literal('history'),
    customerId: IdSchema.optional(),
    warehouseId: IdSchema.optional(),
    salesOrderId: IdSchema.optional(),
    from: DaySchema.optional(),
    to: DaySchema.optional(),
  })
  .strict()
  .refine(
    (v) => (!v.from || !v.to || v.from <= v.to) && (!v.order || v.order === 'desc'),
    'Check the posted dates and descending history order',
  );

export const ShipmentHistoryAppliedQuerySchema = z.strictObject({
  view: z.literal('history'),
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).nullable(),
  customerId: IdSchema.nullable(),
  warehouseId: IdSchema.nullable(),
  salesOrderId: IdSchema.nullable(),
  from: DaySchema.nullable(),
  to: DaySchema.nullable(),
  sort: z.literal('posted-at'),
  order: z.literal('desc'),
});

export type POListRow = z.infer<typeof POListRowSchema>;
export type POQuery = z.infer<typeof POQuerySchema>;
export type POAppliedQuery = z.infer<typeof POAppliedQuerySchema>;
export type PostedReceiptRow = z.infer<typeof PostedReceiptRowSchema>;
export type ReceiptHistoryQuery = z.infer<typeof ReceiptHistoryQuerySchema>;
export type ReceiptHistoryAppliedQuery = z.infer<typeof ReceiptHistoryAppliedQuerySchema>;
export type SOListRow = z.infer<typeof SOListRowSchema>;
export type SOQuery = z.infer<typeof SOQuerySchema>;
export type SOAppliedQuery = z.infer<typeof SOAppliedQuerySchema>;
export type PostedShipmentRow = z.infer<typeof PostedShipmentRowSchema>;
export type ShipmentHistoryQuery = z.infer<typeof ShipmentHistoryQuerySchema>;
export type ShipmentHistoryAppliedQuery = z.infer<typeof ShipmentHistoryAppliedQuerySchema>;

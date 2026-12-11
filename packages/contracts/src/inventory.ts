import { z } from 'zod';
import {
  ActorSchema,
  BinLabelSchema,
  CountSchema,
  IdSchema,
  InstantSchema,
  ProductLabelSchema,
  QtySchema,
  RevSchema,
  WarehouseLabelSchema,
  listQueryBase,
} from './common/master.js';
import { DaySchema, DeltaSchema } from './common/scalars.js';
import { textSchema } from './common/text.js';

export const INVENTORY_SORTS = [
  'sku',
  'name',
  'warehouse',
  'bin',
  'on-hand',
  'reserved',
  'available',
] as const;

export const MOVEMENT_TYPES = [
  'opening',
  'purchaseReceipt',
  'salesShipment',
  'transferDispatch',
  'transferReceipt',
  'countAdjustment',
] as const;

export const MovementTypeSchema = z.enum(MOVEMENT_TYPES);

export const SourceRefTypeSchema = z.enum([
  'opening',
  'purchaseOrder',
  'receipt',
  'salesOrder',
  'shipment',
  'transfer',
  'stockCount',
]);

export const SourceRefSchema = z
  .strictObject({
    type: SourceRefTypeSchema,
    id: IdSchema,
    reference: textSchema(27),
  })
  .refine((value) => {
    const prefixes = {
      opening: 'OP',
      purchaseOrder: 'PO',
      receipt: 'RC',
      salesOrder: 'SO',
      shipment: 'SH',
      transfer: 'TR',
      stockCount: 'CT',
    } as const;
    return value.reference === `${prefixes[value.type]}-${value.id.toUpperCase()}`;
  }, 'The recorded reference must match its source identity');

export const GroupKeySchema = z.strictObject({
  productId: IdSchema,
  unit: textSchema(24),
  warehouseId: IdSchema.nullable(),
});

export const InventoryRowSchema = z
  .strictObject({
    kind: z.enum(['balance', 'warehouseZero', 'binZero']),
    displayKey: textSchema(100),
    product: ProductLabelSchema,
    warehouse: WarehouseLabelSchema,
    bin: BinLabelSchema.nullable(),
    balanceId: IdSchema.nullable(),
    balanceRevision: RevSchema.nullable(),
    onHand: QtySchema,
    reserved: QtySchema,
    available: QtySchema,
  })
  .refine((v) => {
    if (v.reserved > v.onHand || v.available !== v.onHand - v.reserved) return false;
    if (v.bin && v.bin.warehouseId !== v.warehouse.warehouseId) return false;
    if (v.kind === 'balance')
      return (
        v.balanceId !== null &&
        v.balanceRevision !== null &&
        v.bin !== null &&
        v.displayKey === `balance:${v.balanceId}`
      );
    if (v.balanceId !== null || v.balanceRevision !== null || v.onHand !== 0 || v.reserved !== 0)
      return false;
    return v.kind === 'warehouseZero'
      ? v.bin === null && v.displayKey === `zero:${v.product.productId}:${v.warehouse.warehouseId}`
      : v.bin !== null &&
          v.displayKey === `zero:${v.product.productId}:${v.warehouse.warehouseId}:${v.bin.binId}`;
  }, 'Stock rows must preserve exact quantities and durable versus display-only identities.');

export const InventoryGroupSchema = z.strictObject({
  key: GroupKeySchema,
  onHand: CountSchema,
  reserved: CountSchema,
  available: CountSchema,
});

export const WarehouseContextSchema = z.strictObject({
  productId: IdSchema,
  warehouseId: IdSchema,
  incomingPurchases: CountSchema,
  inboundTransit: CountSchema,
  outboundTransit: CountSchema,
});

export const InventorySummarySchema = z.strictObject({
  matchingRows: CountSchema,
  distinctProducts: CountSchema,
  totalsScope: z.literal('visibleGroupsFullMatch'),
  groups: z.array(InventoryGroupSchema).max(100),
  warehouseContext: z.array(WarehouseContextSchema).max(100),
});

export const InventoryQuerySchema = listQueryBase(INVENTORY_SORTS)
  .extend({
    warehouseId: IdSchema.optional(),
    warehouseScope: z.literal('active').optional(),
    binId: IdSchema.optional(),
    productId: IdSchema.optional(),
    state: z.enum(['active', 'archived', 'all']).optional(),
    lowStock: z.enum(['true', 'false']).optional(),
  })
  .strict()
  .refine(
    (value) =>
      !(value.warehouseId && value.warehouseScope) && (!value.binId || Boolean(value.warehouseId)),
    'Select one warehouse scope and the matching parent for a bin',
  );

export const InventoryAppliedQuerySchema = z.strictObject({
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).nullable(),
  warehouseId: IdSchema.nullable(),
  binId: IdSchema.nullable(),
  productId: IdSchema.nullable(),
  lowStock: z.boolean().nullable(),
  state: z.enum(['active', 'archived', 'all']),
  warehouseScope: z.literal('active').nullable(),
  sort: z.enum(INVENTORY_SORTS),
  order: z.enum(['asc', 'desc']),
});

export const MovementSchema = z
  .strictObject({
    id: IdSchema,
    operationId: IdSchema,
    source: SourceRefSchema,
    sourceLineId: IdSchema,
    contributionId: IdSchema,
    leg: z.enum(['opening', 'receipt', 'shipment', 'dispatch', 'transferReceipt', 'adjustment']),
    type: MovementTypeSchema,
    product: ProductLabelSchema,
    warehouse: WarehouseLabelSchema,
    bin: BinLabelSchema,
    balanceId: IdSchema,
    quantityDelta: DeltaSchema,
    reason: textSchema(500).nullable(),
    counterpartWarehouse: WarehouseLabelSchema.nullable(),
    postedAt: InstantSchema,
    createdAt: InstantSchema,
    createdBy: ActorSchema,
  })
  .refine((v) => v.quantityDelta !== 0, 'A physical movement has a nonzero quantity delta.');

const SignedAggregateSchema = z
  .number()
  .int()
  .min(-9_007_199_254_740_991)
  .max(9_007_199_254_740_991);

export const MovementGroupSchema = z.strictObject({
  key: GroupKeySchema,
  netChange: SignedAggregateSchema,
});

export const MovementSummarySchema = z.strictObject({
  matchingMovements: CountSchema,
  totalsScope: z.literal('visibleGroupsFullMatch'),
  groups: z.array(MovementGroupSchema).max(100),
});

export const MovementQuerySchema = listQueryBase(['posted-at'] as const)
  .extend({
    warehouseId: IdSchema.optional(),
    warehouseScope: z.literal('active').optional(),
    binId: IdSchema.optional(),
    productId: IdSchema.optional(),
    movementType: z
      .union([
        MovementTypeSchema,
        z
          .array(MovementTypeSchema)
          .min(1)
          .max(6)
          .refine((v) => new Set(v).size === v.length),
      ])
      .transform((v) => MOVEMENT_TYPES.filter((t) => (Array.isArray(v) ? v : [v]).includes(t)))
      .optional(),
    from: DaySchema.optional(),
    to: DaySchema.optional(),
  })
  .strict()
  .refine(
    (value) =>
      !(value.warehouseId && value.warehouseScope) &&
      (!value.binId || Boolean(value.warehouseId)) &&
      (!value.from || !value.to || value.from <= value.to),
    'Check the warehouse/bin and date range',
  );

export const MovementAppliedQuerySchema = z.strictObject({
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).nullable(),
  warehouseId: IdSchema.nullable(),
  warehouseScope: z.literal('active').nullable(),
  binId: IdSchema.nullable(),
  productId: IdSchema.nullable(),
  movementType: z.array(MovementTypeSchema).max(6).nullable(),
  from: DaySchema.nullable(),
  to: DaySchema.nullable(),
  sort: z.literal('posted-at'),
  order: z.enum(['asc', 'desc']),
});

export type InventoryRow = z.infer<typeof InventoryRowSchema>;
export type InventorySummary = z.infer<typeof InventorySummarySchema>;
export type InventoryQuery = z.infer<typeof InventoryQuerySchema>;
export type InventoryAppliedQuery = z.infer<typeof InventoryAppliedQuerySchema>;
export type Movement = z.infer<typeof MovementSchema>;
export type MovementType = z.infer<typeof MovementTypeSchema>;
export type MovementSummary = z.infer<typeof MovementSummarySchema>;
export type MovementQuery = z.infer<typeof MovementQuerySchema>;
export type MovementAppliedQuery = z.infer<typeof MovementAppliedQuerySchema>;

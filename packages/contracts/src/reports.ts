import { z } from 'zod';
import { IdSchema, CountSchema, QtySchema, DaySchema, InstantSchema } from './common/scalars.js';
import { ProductLabelSchema, WarehouseLabelSchema, listQueryBase } from './common/master.js';
import { textSchema } from './common/text.js';
import {
  GroupKeySchema,
  InventoryGroupSchema,
  InventoryQuerySchema,
  InventoryRowSchema,
  InventoryAppliedQuerySchema,
  InventorySummarySchema,
  MovementQuerySchema,
  MovementAppliedQuerySchema,
  MovementSummarySchema,
  MovementSchema,
} from './inventory.js';
export const REPORT_KINDS = [
  'current-inventory',
  'low-stock',
  'outstanding-purchases',
  'movements',
] as const;
export const ReportKindSchema = z.enum(REPORT_KINDS);
const scopeFields = {
  warehouseId: IdSchema.optional(),
  warehouseScope: z.literal('active').optional(),
};
const scopeValid = (v: { warehouseId?: string | undefined; warehouseScope?: string | undefined }) =>
  !(v.warehouseId && v.warehouseScope);
export const DashboardQuerySchema = z
  .strictObject(scopeFields)
  .refine(scopeValid, 'Choose a single warehouse scope.');
export const DashboardSchema = z.strictObject({
  warehouseScope: z.strictObject({
    kind: z.enum(['allActive', 'single']),
    warehouseIds: z.array(IdSchema).max(3),
  }),
  lowStockSkuCount: CountSchema,
  openReceiptOrderCount: CountSchema,
  awaitingDispatchOrderCount: CountSchema,
  recentMovements: z.array(MovementSchema).max(10),
});
export const DashboardTrendsRangeSchema = z.enum(['7', '14', '30', '90']);
export const DashboardTrendsQuerySchema = z
  .strictObject({
    ...scopeFields,
    range: DashboardTrendsRangeSchema.optional(),
  })
  .refine(scopeValid, 'Choose a single warehouse scope.');
export const DashboardTrendsDaySchema = z.strictObject({
  date: DaySchema,
  receipt: CountSchema,
  shipment: CountSchema,
  transferDispatch: CountSchema,
  transferReceipt: CountSchema,
  countAdjustment: CountSchema,
});
export const DashboardOperationsDaySchema = z.strictObject({
  date: DaySchema,
  purchaseReceive: CountSchema,
  salesShip: CountSchema,
  transferDispatch: CountSchema,
  transferReceive: CountSchema,
  countPost: CountSchema,
});
export const DashboardTrendsSchema = z.strictObject({
  warehouseScope: z.strictObject({
    kind: z.enum(['allActive', 'single']),
    warehouseIds: z.array(IdSchema).max(3),
  }),
  rangeDays: z.union([z.literal(7), z.literal(14), z.literal(30), z.literal(90)]),
  movementSeries: z.array(DashboardTrendsDaySchema).max(90),
  operationSeries: z.array(DashboardOperationsDaySchema).max(90),
});
export const LOW_SORTS = ['sku', 'name', 'warehouse', 'available', 'threshold'] as const;
export const LowQuerySchema = listQueryBase(LOW_SORTS)
  .extend({ ...scopeFields, productId: IdSchema.optional() })
  .strict()
  .refine(scopeValid, 'Choose a single warehouse scope.');
export const LowAppliedQuerySchema = z.strictObject({
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).nullable(),
  warehouseId: IdSchema.nullable(),
  warehouseScope: z.literal('active').nullable(),
  productId: IdSchema.nullable(),
  sort: z.enum(LOW_SORTS),
  order: z.enum(['asc', 'desc']),
});
export const LowRowSchema = z.strictObject({
  product: ProductLabelSchema,
  warehouse: WarehouseLabelSchema,
  threshold: QtySchema,
  onHand: CountSchema,
  reserved: CountSchema,
  available: CountSchema,
  incomingPurchases: CountSchema,
  inboundTransit: CountSchema,
  outboundTransit: CountSchema,
});
export const LowGroupSchema = InventoryGroupSchema.extend({
  incomingPurchases: CountSchema,
  inboundTransit: CountSchema,
  outboundTransit: CountSchema,
}).strict();
export const LowSummarySchema = z.strictObject({
  matchingPairs: CountSchema,
  distinctProducts: CountSchema,
  totalsScope: z.literal('visibleGroupsFullMatch'),
  groups: z.array(LowGroupSchema).max(100),
});
export const OUTSTANDING_SORTS = ['expected-date', 'reference', 'sku', 'open-quantity'] as const;
export const OutstandingQuerySchema = listQueryBase(OUTSTANDING_SORTS)
  .extend({
    warehouseId: IdSchema.optional(),
    supplierId: IdSchema.optional(),
    productId: IdSchema.optional(),
    from: DaySchema.optional(),
    to: DaySchema.optional(),
  })
  .strict()
  .refine((v) => !v.from || !v.to || v.from <= v.to, 'Check the expected delivery date range.');
export const OutstandingAppliedQuerySchema = z.strictObject({
  page: CountSchema.min(1),
  pageSize: z.union([z.literal(25), z.literal(50), z.literal(100)]),
  q: textSchema(100).nullable(),
  warehouseId: IdSchema.nullable(),
  supplierId: IdSchema.nullable(),
  productId: IdSchema.nullable(),
  from: DaySchema.nullable(),
  to: DaySchema.nullable(),
  sort: z.enum(OUTSTANDING_SORTS),
  order: z.enum(['asc', 'desc']),
});
export const OutstandingRowSchema = z
  .strictObject({
    purchaseOrderId: IdSchema,
    reference: textSchema(27),
    purchaseOrderLineId: IdSchema,
    supplier: z.strictObject({ partyId: IdSchema, businessName: textSchema(160) }),
    warehouse: WarehouseLabelSchema,
    product: ProductLabelSchema,
    expectedDate: DaySchema,
    ordered: QtySchema,
    received: QtySchema,
    closedRemainder: QtySchema,
    openReceivable: QtySchema.min(1),
  })
  .refine(
    (v) => v.openReceivable === v.ordered - v.received - v.closedRemainder,
    'Invalid remaining purchase quantity.',
  );
export const OutstandingSummarySchema = z.strictObject({
  matchingLines: CountSchema,
  distinctPurchaseOrders: CountSchema,
  totalsScope: z.literal('visibleGroupsFullMatch'),
  groups: z
    .array(
      z.strictObject({
        key: GroupKeySchema,
        ordered: CountSchema,
        received: CountSchema,
        closedRemainder: CountSchema,
        openReceivable: CountSchema,
      }),
    )
    .max(100),
});
// Reuse the query's field validators while excluding pagination and envelope fields.
const stockFilters = z
  .object(InventoryQuerySchema.shape)
  .omit({ page: true, pageSize: true, sort: true, order: true })
  .strict();
const lowFilters = z
  .object(LowQuerySchema.shape)
  .omit({ page: true, pageSize: true, sort: true, order: true })
  .strict();
const outstandingFilters = z
  .object(OutstandingQuerySchema.shape)
  .omit({ page: true, pageSize: true, sort: true, order: true })
  .strict();
const movementFilters = z
  .object(MovementQuerySchema.shape)
  .omit({ page: true, pageSize: true, sort: true, order: true })
  .strict();
function exportRules(
  query: z.ZodType,
  value: { filters: Record<string, unknown>; sort: string; order: string },
  ctx: z.RefinementCtx,
) {
  const parsed = query.safeParse({ ...value.filters, sort: value.sort, order: value.order });
  if (!parsed.success)
    for (const issue of parsed.error.issues)
      ctx.addIssue({ ...issue, path: ['filters', ...issue.path] });
}
export const ExportInputSchemas = {
  'current-inventory': z
    .strictObject({
      filters: stockFilters,
      sort: InventoryQuerySchema.shape.sort.unwrap(),
      order: z.enum(['asc', 'desc']),
    })
    .superRefine((v, ctx) => exportRules(InventoryQuerySchema, v, ctx)),
  'low-stock': z
    .strictObject({ filters: lowFilters, sort: z.enum(LOW_SORTS), order: z.enum(['asc', 'desc']) })
    .superRefine((v, ctx) => exportRules(LowQuerySchema, v, ctx)),
  'outstanding-purchases': z
    .strictObject({
      filters: outstandingFilters,
      sort: z.enum(OUTSTANDING_SORTS),
      order: z.enum(['asc', 'desc']),
    })
    .superRefine((v, ctx) => exportRules(OutstandingQuerySchema, v, ctx)),
  movements: z
    .strictObject({
      filters: movementFilters,
      sort: z.literal('posted-at'),
      order: z.enum(['asc', 'desc']),
    })
    .superRefine((v, ctx) => exportRules(MovementQuerySchema, v, ctx)),
} as const;
export const ExportHeadersSchema = z.strictObject({
  requestId: z.string().uuid(),
  kind: ReportKindSchema,
  observedAt: InstantSchema,
  timezone: z.string().min(1).max(100),
  rowCount: CountSchema.max(10000),
  length: CountSchema.min(1).max(10485760),
  filename: z
    .string()
    .regex(
      /^stockroom-(current-inventory|low-stock|outstanding-purchases|movements)-[0-9]{8}T[0-9]{6}Z\.csv$/,
    ),
});
export type ReportKind = z.infer<typeof ReportKindSchema>;
export type Dashboard = z.infer<typeof DashboardSchema>;
export type DashboardQuery = z.infer<typeof DashboardQuerySchema>;
export type DashboardTrends = z.infer<typeof DashboardTrendsSchema>;
export type DashboardTrendsQuery = z.infer<typeof DashboardTrendsQuerySchema>;
export type LowRow = z.infer<typeof LowRowSchema>;
export type LowAppliedQuery = z.infer<typeof LowAppliedQuerySchema>;
export type OutstandingRow = z.infer<typeof OutstandingRowSchema>;
export type OutstandingAppliedQuery = z.infer<typeof OutstandingAppliedQuerySchema>;
export type LowSummary = z.infer<typeof LowSummarySchema>;
export type OutstandingSummary = z.infer<typeof OutstandingSummarySchema>;
export const ReportQuerySchemas = {
  'current-inventory': InventoryQuerySchema,
  'low-stock': LowQuerySchema,
  'outstanding-purchases': OutstandingQuerySchema,
  movements: MovementQuerySchema,
} as const;
export const ReportRowSchemas = {
  'current-inventory': InventoryRowSchema,
  'low-stock': LowRowSchema,
  'outstanding-purchases': OutstandingRowSchema,
  movements: MovementSchema,
} as const;
export const ReportAppliedSchemas = {
  'current-inventory': InventoryAppliedQuerySchema,
  'low-stock': LowAppliedQuerySchema,
  'outstanding-purchases': OutstandingAppliedQuerySchema,
  movements: MovementAppliedQuerySchema,
} as const;
export const ReportSummarySchemas = {
  'current-inventory': InventorySummarySchema,
  'low-stock': LowSummarySchema,
  'outstanding-purchases': OutstandingSummarySchema,
  movements: MovementSummarySchema,
} as const;

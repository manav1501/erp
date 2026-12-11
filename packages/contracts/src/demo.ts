import { z } from 'zod';
import { IdSchema, CountSchema } from './common/scalars.js';
import { textSchema } from './common/text.js';
import { CurrencySchema, CountryCodeSchema } from './common/currency.js';
import { BillingSchema } from './access.js';
import * as Orders from './orders.js';
import * as Products from './products.js';
import * as Contacts from './contacts.js';
import * as Locations from './locations.js';
import * as Inventory from './inventory.js';
import * as Purchasing from './purchasing.js';
import * as Sales from './sales.js';
import * as Transfers from './transfers.js';
import * as Counts from './counts.js';
import * as Reports from './reports.js';

const omitted = new Set([
  'revision',
  'planRevision',
  'balanceRevision',
  'productRevision',
  'partyRevision',
  'binRevision',
  'sourceRevision',
  'reviewedRevision',
  'snapshotGeneration',
  'generation',
  'eligibility',
  'operationId',
  'confirmationOperationId',
  'reservationId',
  'balanceId',
]);
export const DemoActorSchema = z.strictObject({
  kind: z.literal('seed'),
  displayName: z.literal('Sample Owner'),
});
export const DemoAddressSchema = z.strictObject({
  addressId: IdSchema,
  label: textSchema(60),
  recipient: textSchema(120).nullable(),
  city: textSchema(100).nullable(),
  region: textSchema(100).nullable(),
  country: CountryCodeSchema,
  detailsOmitted: z.literal(true),
});
export const DemoPartySchema = z.strictObject({
  partyId: IdSchema,
  businessName: textSchema(160),
  contactName: textSchema(120).nullable(),
  contactDetailsOmitted: z.literal(true),
});
function closed(value: unknown): z.ZodType {
  if (!(value instanceof z.ZodType)) throw new Error('Unsupported public schema node');
  return value;
}
/** Finite schema generation from D30's closed DTOs. Never accepts a raw database document. */
export function demoSchema(schema: z.ZodType): z.ZodType {
  if (schema instanceof z.ZodNullable) return demoSchema(closed(schema.unwrap())).nullable();
  if (schema instanceof z.ZodOptional) return demoSchema(closed(schema.unwrap())).optional();
  if (schema instanceof z.ZodArray)
    return new z.ZodArray({ ...schema.def, element: demoSchema(closed(schema.element)) });
  if (schema instanceof z.ZodUnion)
    return z.union(
      schema.options.map((s) => demoSchema(closed(s))) as [z.ZodType, z.ZodType, ...z.ZodType[]],
    );
  if (schema instanceof z.ZodObject) {
    const shape: Record<string, z.ZodType> = schema.shape;
    if (shape.kind && shape.displayName) return DemoActorSchema;
    if (shape.addressId && shape.line1)
      return shape.partyId ? DemoAddressSchema.extend({ partyId: IdSchema }) : DemoAddressSchema;
    if (shape.partyId && shape.businessName && shape.email) return DemoPartySchema;
    const output: Record<string, z.ZodType> = {};
    for (const [k, v] of Object.entries(shape))
      if (
        !omitted.has(k) &&
        ![
          'email',
          'phone',
          'line1',
          'line2',
          'postalCode',
          'primaryAddressId',
          'defaultShippingAddressId',
        ].includes(k)
      )
        output[k] = demoSchema(v);
    if (shape.businessName && shape.email) {
      output.contactDetailsOmitted = z.literal(true);
      if (shape.addresses) output.primaryAddressLabel = textSchema(60).nullable();
      if (shape.defaultShippingAddressId)
        output.defaultShippingAddressLabel = textSchema(60).nullable();
    }
    // Public display keys contain only safe tuple IDs, never the durable balance identity.
    if (shape.displayKey && shape.balanceId) output.displayKey = textSchema(100);
    return z.strictObject(output);
  }
  // All remaining leaves are the original finite scalar contracts (no unknown/record/catchall).
  if (
    schema instanceof z.ZodUnknown ||
    schema instanceof z.ZodAny ||
    schema instanceof z.ZodRecord ||
    schema instanceof z.ZodLazy
  )
    throw new Error('Unbounded public DTO schema');
  return schema;
}
type JsonRecord = Record<string, unknown>;
/** Traverse the declared schema, constructing only permitted output fields before serialization. */
export function projectDemo(schema: z.ZodType, input: unknown): unknown {
  const value = schema.parse(input);
  function map(s: z.ZodType, v: unknown): unknown {
    if (v === null || v === undefined) return v;
    if (s instanceof z.ZodNullable || s instanceof z.ZodOptional) return map(closed(s.unwrap()), v);
    if (s instanceof z.ZodArray) return (v as unknown[]).map((x) => map(closed(s.element), x));
    if (s instanceof z.ZodUnion) {
      const branch = s.options.find((candidate) => closed(candidate).safeParse(v).success);
      if (!branch) throw new Error('Invalid public union');
      return map(closed(branch), v);
    }
    if (s instanceof z.ZodObject) {
      const shape: Record<string, z.ZodType> = s.shape,
        obj = v as JsonRecord;
      if (shape.kind && shape.displayName) return { kind: 'seed', displayName: 'Sample Owner' };
      const out: JsonRecord = {};
      for (const [k, child] of Object.entries(shape))
        if (
          !omitted.has(k) &&
          ![
            'email',
            'phone',
            'line1',
            'line2',
            'postalCode',
            'primaryAddressId',
            'defaultShippingAddressId',
          ].includes(k)
        )
          out[k] = map(child, obj[k]);
      if (shape.addressId && shape.line1) out.detailsOmitted = true;
      if (shape.partyId && shape.businessName && shape.email) out.contactDetailsOmitted = true;
      if (shape.businessName && shape.email && !shape.partyId) {
        out.contactDetailsOmitted = true;
        const addresses = (obj.addresses ?? []) as JsonRecord[];
        const label = (id: unknown) => addresses.find((a) => a.addressId === id)?.label ?? null;
        if (shape.addresses) out.primaryAddressLabel = label(obj.primaryAddressId);
        if (shape.defaultShippingAddressId)
          out.defaultShippingAddressLabel = label(obj.defaultShippingAddressId);
      }
      if (shape.displayKey && shape.balanceId && obj.kind === 'balance') {
        const p = obj.product as JsonRecord,
          w = obj.warehouse as JsonRecord,
          b = obj.bin as JsonRecord;
        out.displayKey = `stock:${String(p.productId)}:${String(w.warehouseId)}:${String(b.binId)}`;
      }
      return out;
    }
    return v;
  }
  return demoSchema(schema).parse(map(schema, value));
}
export const DemoWorkspaceSchema = z.strictObject({
  id: IdSchema,
  name: textSchema(120),
  timezone: textSchema(100),
  currency: CurrencySchema,
  plan: z.literal('pro'),
  subscriptionMode: z.literal('simulated'),
  readOnly: z.literal(true),
});
export const DemoBillingSchema = z.strictObject({
  plan: z.literal('pro'),
  subscriptionMode: z.literal('simulated'),
  readOnly: z.literal(true),
  ownerSeats: z.literal(1),
  activeWarehouses: CountSchema,
  warehouseLimit: z.literal(3),
  catalog: BillingSchema.shape.catalog,
  csvAvailable: z.literal(false),
});
export const DemoContextSchema = z.strictObject({
  mode: z.literal('demo'),
  readOnly: z.literal(true),
  workspace: DemoWorkspaceSchema.omit({ readOnly: true }),
  csvAvailable: z.literal(false),
});
export const DemoSchemas = {
  product: demoSchema(Products.ProductSchema),
  supplier: demoSchema(Contacts.ContactSchema),
  customer: demoSchema(Contacts.CustomerContactSchema),
  supplierRow: demoSchema(Contacts.ContactRowSchema),
  customerRow: demoSchema(Contacts.CustomerContactRowSchema),
  warehouse: demoSchema(Locations.WarehouseSchema),
  bin: demoSchema(Locations.BinSchema),
  inventory: demoSchema(Inventory.InventoryRowSchema),
  movement: demoSchema(Inventory.MovementSchema),
  dashboard: demoSchema(Reports.DashboardSchema),
  purchase: demoSchema(Purchasing.POSchema),
  purchaseRow: demoSchema(Orders.POListRowSchema),
  receipt: demoSchema(Purchasing.ReceiptSchema),
  receiptRow: demoSchema(Orders.PostedReceiptRowSchema),
  sales: demoSchema(Sales.SOSchema),
  salesRow: demoSchema(Orders.SOListRowSchema),
  event: demoSchema(Sales.SalesEventSchema),
  pickList: demoSchema(Sales.PickListSchema),
  shipment: demoSchema(Sales.ShipmentSchema),
  shipmentRow: demoSchema(Orders.PostedShipmentRowSchema),
  transfer: demoSchema(Transfers.TransferSchema),
  transferRow: demoSchema(Transfers.TransferRowSchema),
  count: demoSchema(Counts.StockCountSchema),
  countRow: demoSchema(Counts.CountRowSchema),
} as const;

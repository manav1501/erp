import { createHash } from 'node:crypto';
import { ObjectId } from 'mongodb';
import { z } from 'zod';
export const DEMO_DATASET = 'stockroom-office-demo';
export const DEMO_VERSION = 1;
const rootSchema = z.string().regex(/^[0-9a-f]{24}$/);
const keySchema = z
  .string()
  .max(160)
  .regex(/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/);
const kindSchema = z.enum([
  'products',
  'suppliers',
  'customers',
  'warehouses',
  'bins',
  'purchase_orders',
  'receipts',
  'sales_orders',
  'shipments',
  'transfers',
  'stock_counts',
  'stock_balances',
  'reservations',
  'sales_order_events',
  'posting_operations',
  'stock_movements',
  'embedded.line',
  'embedded.address',
  'embedded.allocation',
  'embedded.placement',
]);
export type SeedIdentityKind = z.infer<typeof kindSchema>;
/** Server-only D32 identity recipe. The root is explicit, never derived or inferred. */
export function demoIdentity(root: string, kind: SeedIdentityKind, entityKey: string): ObjectId {
  const payload = JSON.stringify([
    'stockroom-seed-id-v1',
    DEMO_DATASET,
    rootSchema.parse(root),
    kindSchema.parse(kind),
    keySchema.parse(entityKey),
  ]);
  return new ObjectId(createHash('sha256').update(payload, 'utf8').digest('hex').slice(0, 24));
}
export function demoCreation(entityKey: string) {
  return { datasetKey: DEMO_DATASET, entityKey: keySchema.parse(entityKey), version: DEMO_VERSION };
}

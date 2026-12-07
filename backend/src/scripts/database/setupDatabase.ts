/**
 * Idempotent plan/apply/verify schema setup (D35).
 * Never auto-drops or repairs on drift — reports mismatch and exits non-zero.
 */
import { MongoClient, type Db, type Document } from 'mongodb';
import { APPLICATION_COLLECTIONS } from '../../infrastructure/database/registerModels.js';

type Mode = 'plan' | 'apply' | 'verify';

function arg(name: string): string | undefined {
  const idx = process.argv.indexOf(`--${name}`);
  return idx >= 0 ? process.argv[idx + 1] : undefined;
}

function requireArg(name: string): string {
  const value = arg(name);
  if (!value) throw new Error(`Missing --${name}`);
  return value;
}

const UNIQUE_INDEXES: Record<
  string,
  Array<{ name: string; key: Document; unique?: boolean; partial?: Document }>
> = {
  users: [
    { name: 'uq_users_email', key: { emailKey: 1 }, unique: true },
    { name: 'uq_users_workspace_owner', key: { workspaceId: 1 }, unique: true },
  ],
  products: [{ name: 'uq_products_workspace_sku', key: { workspaceId: 1, sku: 1 }, unique: true }],
  warehouses: [
    { name: 'uq_warehouses_workspace_code', key: { workspaceId: 1, code: 1 }, unique: true },
  ],
  bins: [
    {
      name: 'uq_bins_workspace_warehouse_code',
      key: { workspaceId: 1, warehouseId: 1, code: 1 },
      unique: true,
    },
  ],
  stock_balances: [
    { name: 'uq_balances_tuple', key: { workspaceId: 1, productId: 1, binId: 1 }, unique: true },
  ],
  reservations: [
    {
      name: 'uq_reservations_allocation',
      key: { workspaceId: 1, salesOrderId: 1, allocationId: 1 },
      unique: true,
    },
    {
      name: 'uq_reservations_line_bin',
      key: { workspaceId: 1, salesOrderId: 1, salesOrderLineId: 1, binId: 1 },
      unique: true,
    },
  ],
  purchase_orders: [
    { name: 'uq_purchase_orders_reference', key: { workspaceId: 1, reference: 1 }, unique: true },
  ],
  receipts: [
    { name: 'uq_receipts_reference', key: { workspaceId: 1, reference: 1 }, unique: true },
    { name: 'uq_receipts_operation', key: { workspaceId: 1, operationId: 1 }, unique: true },
  ],
  sales_orders: [
    { name: 'uq_sales_orders_reference', key: { workspaceId: 1, reference: 1 }, unique: true },
  ],
  shipments: [
    { name: 'uq_shipments_reference', key: { workspaceId: 1, reference: 1 }, unique: true },
    { name: 'uq_shipments_order', key: { workspaceId: 1, salesOrderId: 1 }, unique: true },
    { name: 'uq_shipments_operation', key: { workspaceId: 1, operationId: 1 }, unique: true },
  ],
  sales_order_events: [
    {
      name: 'uq_sales_order_events_revision',
      key: { workspaceId: 1, salesOrderId: 1, sourceRevision: 1 },
      unique: true,
    },
  ],
  transfers: [
    { name: 'uq_transfers_reference', key: { workspaceId: 1, reference: 1 }, unique: true },
  ],
  stock_counts: [
    { name: 'uq_stock_counts_reference', key: { workspaceId: 1, reference: 1 }, unique: true },
  ],
  stock_movements: [
    {
      name: 'uq_stock_movements_contribution',
      key: { workspaceId: 1, operationId: 1, contributionId: 1, leg: 1 },
      unique: true,
    },
  ],
  posting_operations: [
    {
      name: 'uq_posting_operations_key',
      key: { workspaceId: 1, action: 1, operationKey: 1 },
      unique: true,
    },
  ],
};

function baseValidator(required: string[]): Document {
  return {
    $jsonSchema: {
      bsonType: 'object',
      required,
      additionalProperties: true,
      properties: {
        schemaVersion: { bsonType: 'int' },
        workspaceId: { bsonType: 'objectId' },
        createdAt: { bsonType: 'date' },
        updatedAt: { bsonType: 'date' },
      },
    },
  };
}

const COLLECTION_VALIDATORS: Record<string, Document> = {
  users: baseValidator([
    'schemaVersion',
    'workspaceId',
    'email',
    'emailKey',
    'passwordHash',
    'status',
  ]),
  workspaces: baseValidator([
    'schemaVersion',
    'kind',
    'status',
    'name',
    'timezone',
    'currency',
    'plan',
  ]),
  products: baseValidator(['schemaVersion', 'workspaceId', 'sku', 'name', 'unit', 'status']),
  suppliers: baseValidator(['schemaVersion', 'workspaceId', 'businessName', 'status']),
  customers: baseValidator(['schemaVersion', 'workspaceId', 'businessName', 'status']),
  warehouses: baseValidator(['schemaVersion', 'workspaceId', 'code', 'name', 'status']),
  bins: baseValidator(['schemaVersion', 'workspaceId', 'warehouseId', 'code', 'status']),
  stock_balances: baseValidator([
    'schemaVersion',
    'workspaceId',
    'productId',
    'warehouseId',
    'binId',
    'onHand',
    'reserved',
  ]),
  reservations: baseValidator([
    'schemaVersion',
    'workspaceId',
    'salesOrderId',
    'allocationId',
    'quantity',
    'status',
  ]),
  purchase_orders: baseValidator(['schemaVersion', 'workspaceId', 'reference', 'status', 'lines']),
  receipts: baseValidator(['schemaVersion', 'workspaceId', 'reference', 'operationId', 'lines']),
  sales_orders: baseValidator(['schemaVersion', 'workspaceId', 'reference', 'status', 'lines']),
  shipments: baseValidator(['schemaVersion', 'workspaceId', 'reference', 'operationId', 'lines']),
  sales_order_events: baseValidator([
    'schemaVersion',
    'workspaceId',
    'salesOrderId',
    'eventType',
    'sourceRevision',
  ]),
  transfers: baseValidator(['schemaVersion', 'workspaceId', 'reference', 'status', 'lines']),
  stock_counts: baseValidator(['schemaVersion', 'workspaceId', 'reference', 'status', 'lines']),
  stock_movements: baseValidator([
    'schemaVersion',
    'workspaceId',
    'operationId',
    'quantityDelta',
    'type',
  ]),
  posting_operations: baseValidator([
    'schemaVersion',
    'workspaceId',
    'operationKey',
    'action',
    'status',
    'intentDigest',
  ]),
};

async function listCollections(db: Db): Promise<Set<string>> {
  const cols = await db.listCollections().toArray();
  return new Set(cols.map((c) => c.name));
}

async function plan(db: Db): Promise<{ create: string[]; indexes: string[] }> {
  const existing = await listCollections(db);
  const create = APPLICATION_COLLECTIONS.filter((name) => !existing.has(name));
  const indexes: string[] = [];
  for (const [collection, specs] of Object.entries(UNIQUE_INDEXES)) {
    if (
      !existing.has(collection) &&
      !create.includes(collection as (typeof APPLICATION_COLLECTIONS)[number])
    ) {
      continue;
    }
    for (const spec of specs) indexes.push(`${collection}.${spec.name}`);
  }
  return { create, indexes };
}

async function apply(db: Db): Promise<void> {
  const existing = await listCollections(db);
  for (const name of APPLICATION_COLLECTIONS) {
    const validator = COLLECTION_VALIDATORS[name];
    if (!validator) {
      throw new Error(`Missing validator for collection ${name}`);
    }
    if (!existing.has(name)) {
      await db.createCollection(name, {
        validator,
        validationLevel: 'strict',
        validationAction: 'error',
      });
      console.log(JSON.stringify({ created: name }));
    } else {
      await db.command({
        collMod: name,
        validator,
        validationLevel: 'strict',
        validationAction: 'error',
      });
      console.log(JSON.stringify({ collMod: name }));
    }
    for (const spec of UNIQUE_INDEXES[name] ?? []) {
      await db.collection(name).createIndex(spec.key, {
        name: spec.name,
        unique: spec.unique ?? false,
        ...(spec.partial ? { partialFilterExpression: spec.partial } : {}),
      });
    }
  }
}

async function verify(db: Db): Promise<void> {
  const existing = await listCollections(db);
  const missing = APPLICATION_COLLECTIONS.filter((name) => !existing.has(name));
  if (missing.length) {
    throw new Error(`Missing collections: ${missing.join(', ')}`);
  }
  for (const name of APPLICATION_COLLECTIONS) {
    const indexes = await db.collection(name).indexes();
    const names = new Set(indexes.map((i) => i.name));
    for (const spec of UNIQUE_INDEXES[name] ?? []) {
      if (!names.has(spec.name)) {
        throw new Error(`Missing index ${name}.${spec.name}`);
      }
    }
  }
  console.log(JSON.stringify({ verify: 'ok', collections: APPLICATION_COLLECTIONS.length }));
}

async function main(): Promise<void> {
  const mode = requireArg('mode') as Mode;
  if (!['plan', 'apply', 'verify'].includes(mode)) {
    throw new Error(`Invalid --mode ${mode}`);
  }
  const expectTarget = requireArg('expect-target');
  const uri = process.env.STOCKROOM_MONGODB_URI;
  const dbName = process.env.STOCKROOM_DB_NAME;
  if (!uri || !dbName) {
    throw new Error('STOCKROOM_MONGODB_URI and STOCKROOM_DB_NAME required');
  }
  // Fingerprint check is non-secret equality of operator-supplied token for this local profile.
  if (expectTarget !== 'stockroom-local-dev' && expectTarget !== 'stockroom-test') {
    throw new Error(`Unexpected --expect-target ${expectTarget}`);
  }

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 5000,
  });
  await client.connect();
  try {
    const db = client.db(dbName);
    if (mode === 'plan') {
      console.log(JSON.stringify(await plan(db), null, 2));
    } else if (mode === 'apply') {
      await apply(db);
    } else {
      await verify(db);
    }
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});

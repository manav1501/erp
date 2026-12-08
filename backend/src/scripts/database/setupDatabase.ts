/**
 * Idempotent plan/apply/verify schema setup (D35).
 * Never auto-drops or repairs on drift — reports mismatch and exits non-zero.
 */
import { readFile } from 'node:fs/promises';
import { isAbsolute } from 'node:path';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { STOCKROOM_MONGO_CLIENT_OPTIONS } from '../../infrastructure/database/client.js';
import {
  InvalidDatabaseTarget,
  LOCAL_REPLICA_URI,
  parseLocalTarget,
  verifyLocalConfiguration,
  verifyLocalPrimary,
  verifyTestRun,
} from '../../infrastructure/database/target.js';
import { MongoClient, type Db, type Document } from 'mongodb';
import { APPLICATION_COLLECTIONS } from '../../infrastructure/database/registerModels.js';

type Mode = 'plan' | 'apply' | 'verify';

function arg(name: string): string | undefined {
  const idx = process.argv.indexOf(`--${name}`);
  return idx >= 0 ? process.argv[idx + 1] : undefined;
}

function requireArg(name: string): string {
  const value = arg(name);
  if (!value) throw new InvalidDatabaseTarget(`Missing --${name}`);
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
  workspaces: [
    {
      name: 'uq_workspaces_seed',
      key: { 'seed.datasetKey': 1, 'seed.entityKey': 1 },
      unique: true,
      partial: { 'seed.datasetKey': { $type: 'string' }, 'seed.entityKey': { $type: 'string' } },
    },
  ],
  products: [
    { name: 'uq_products_workspace_sku', key: { workspaceId: 1, sku: 1 }, unique: true },
    { name: 'ix_products_status_sku', key: { workspaceId: 1, status: 1, sku: 1, _id: 1 } },
  ],
  warehouses: [
    { name: 'uq_warehouses_workspace_code', key: { workspaceId: 1, code: 1 }, unique: true },
    { name: 'ix_warehouses_active', key: { workspaceId: 1, status: 1, code: 1, _id: 1 } },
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

const oid = { bsonType: 'objectId' };
const date = { bsonType: 'date' };
const revision = { bsonType: 'long', minimum: 1, maximum: Number.MAX_SAFE_INTEGER };
const name = { bsonType: 'string', minLength: 1, maxLength: 120 };
const status = { enum: ['active', 'disabled'] };
const planName = { enum: ['starter', 'pro'] };

function exactObject(properties: Document) {
  return {
    bsonType: 'object',
    required: Object.keys(properties),
    additionalProperties: false,
    properties,
  };
}

const actor = exactObject({
  kind: { enum: ['owner', 'operator', 'seed'] },
  userId: { bsonType: ['objectId', 'null'] },
  displayName: name,
});
const mutable = {
  _id: oid,
  schemaVersion: { bsonType: 'int', enum: [1] },
  createdAt: date,
  createdBy: actor,
  updatedAt: date,
  updatedBy: actor,
  revision,
};

const COLLECTION_VALIDATORS: Record<string, Document> = {
  users: {
    $and: [
      {
        $jsonSchema: exactObject({
          ...mutable,
          workspaceId: oid,
          seed: { bsonType: 'null' },
          name,
          email: { bsonType: 'string', minLength: 1, maxLength: 254 },
          emailKey: { bsonType: 'string', minLength: 1, maxLength: 254 },
          passwordHash: { bsonType: 'string', maxLength: 512, pattern: '^\\$argon2id\\$' },
          status,
          membership: exactObject({ role: { enum: ['owner'] }, status }),
          authVersion: revision,
          eligibilityRevision: revision,
        }),
      },
      { $expr: { $eq: ['$email', '$emailKey'] } },
    ],
  },
  workspaces: {
    $jsonSchema: exactObject({
      ...mutable,
      kind: { enum: ['private', 'demo'] },
      status,
      name,
      timezone: { bsonType: 'string', minLength: 1, maxLength: 100 },
      seed: {
        ...exactObject({
          datasetKey: { bsonType: 'string', maxLength: 80, pattern: '^[a-z0-9][a-z0-9._-]*$' },
          entityKey: { bsonType: 'string', maxLength: 160, pattern: '^[a-z0-9][a-z0-9._-]*$' },
          version: { bsonType: 'int', minimum: 1 },
        }),
        bsonType: ['object', 'null'],
      },
      currency: {
        oneOf: [
          exactObject({
            code: { enum: ['INR', 'USD', 'EUR', 'GBP', 'CAD', 'AUD', 'SGD', 'AED'] },
            minorUnit: { bsonType: 'int', enum: [2] },
          }),
          exactObject({ code: { enum: ['JPY'] }, minorUnit: { bsonType: 'int', enum: [0] } }),
        ],
      },
      plan: planName,
      subscriptionMode: { enum: ['simulated'] },
      planRevision: revision,
      lastPlanChange: {
        ...exactObject({ from: planName, to: planName, at: date, actor, planRevision: revision }),
        bsonType: ['object', 'null'],
      },
      currencyLock: {
        ...exactObject({
          source: exactObject({
            type: {
              enum: [
                'opening',
                'purchaseOrder',
                'receipt',
                'salesOrder',
                'shipment',
                'transfer',
                'stockCount',
              ],
            },
            id: oid,
            reference: { bsonType: 'string', minLength: 27, maxLength: 27 },
          }),
          operationId: oid,
          at: date,
          actor,
        }),
        bsonType: ['object', 'null'],
      },
      eligibilityRevision: revision,
      planControlRevision: revision,
      currencyControlRevision: revision,
    }),
  },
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

class SchemaDrift extends Error {}

async function inspect(db: Db) {
  const existing = new Map(
    (await db.listCollections({}, { nameOnly: false }).toArray()).map((entry) => [
      entry.name,
      entry,
    ]),
  );
  const create: string[] = [];
  const indexes: { collection: string; spec: (typeof UNIQUE_INDEXES)[string][number] }[] = [];
  for (const name of APPLICATION_COLLECTIONS) {
    const validator = COLLECTION_VALIDATORS[name];
    if (!validator) throw new Error('Missing validator: ' + name);
    const entry = existing.get(name);
    if (!entry) create.push(name);
    const options = entry?.options;
    if (
      entry &&
      (entry.type !== 'collection' ||
        !isDeepStrictEqual(options?.validator, validator) ||
        (options?.validationLevel ?? 'strict') !== 'strict' ||
        (options?.validationAction ?? 'error') !== 'error' ||
        (options?.collation && options.collation.locale !== 'simple'))
    )
      throw new SchemaDrift('Collection metadata differs: ' + name);

    const installedIndexes = entry ? await db.collection(name).indexes() : [];
    for (const spec of UNIQUE_INDEXES[name] ?? []) {
      const sameKey = (key: Document) =>
        isDeepStrictEqual(Object.entries(key), Object.entries(spec.key));
      const installed = installedIndexes.find((index) => index.name === spec.name);
      if (!installed) {
        if (installedIndexes.some((index) => sameKey(index.key))) {
          throw new SchemaDrift('Index key already uses another name: ' + name + '.' + spec.name);
        }
        indexes.push({ collection: name, spec });
      } else if (
        !sameKey(installed.key) ||
        Boolean(installed.unique) !== Boolean(spec.unique) ||
        !isDeepStrictEqual(installed.partialFilterExpression, spec.partial) ||
        installed.sparse ||
        installed.hidden ||
        installed.expireAfterSeconds !== undefined ||
        (installed.collation && installed.collation.locale !== 'simple')
      )
        throw new SchemaDrift('Index metadata differs: ' + name + '.' + spec.name);
    }
  }
  if (existing.has('sessions')) {
    const ttl = (await db.collection('sessions').indexes()).find(
      (index) => index.name === 'expires_1',
    );
    if (
      !ttl ||
      !isDeepStrictEqual(ttl.key, { expires: 1 }) ||
      ttl.expireAfterSeconds !== 0 ||
      ttl.unique ||
      ttl.sparse ||
      ttl.partialFilterExpression ||
      ttl.hidden
    ) {
      throw new SchemaDrift('Session TTL index differs');
    }
  }
  return { create, indexes };
}

export async function setupVerifiedSchema(db: Db, mode: Mode) {
  const changes = await inspect(db);
  const counts = { collections: changes.create.length, indexes: changes.indexes.length };
  if (mode === 'plan') return counts;
  if (mode === 'apply') {
    for (const name of changes.create) {
      await db.createCollection(name, {
        validator: COLLECTION_VALIDATORS[name]!,
        validationLevel: 'strict',
        validationAction: 'error',
      });
    }
    for (const { collection, spec } of changes.indexes) {
      await db.collection(collection).createIndex(spec.key, {
        name: spec.name,
        unique: spec.unique ?? false,
        ...(spec.partial ? { partialFilterExpression: spec.partial } : {}),
      });
    }
  }
  const remaining = mode === 'apply' ? await inspect(db) : changes;
  if (remaining.create.length || remaining.indexes.length) {
    throw new SchemaDrift('Required collections or indexes are missing');
  }
  return counts;
}

async function main(): Promise<void> {
  const mode = requireArg('mode');
  if (mode !== 'plan' && mode !== 'apply' && mode !== 'verify') {
    throw new InvalidDatabaseTarget('Invalid setup mode');
  }
  const expectTarget = requireArg('expect-target');
  const descriptorPath = process.env.STOCKROOM_TARGET_DESCRIPTOR_FILE;
  if (!descriptorPath || !isAbsolute(descriptorPath)) {
    throw new InvalidDatabaseTarget('An absolute target descriptor path is required');
  }
  const target = parseLocalTarget(JSON.parse(await readFile(descriptorPath, 'utf8')) as unknown);
  verifyLocalConfiguration(target, expectTarget, process.env);
  const client = new MongoClient(LOCAL_REPLICA_URI, STOCKROOM_MONGO_CLIENT_OPTIONS);
  try {
    await client.connect();
    const db = client.db(target.database);
    if (target.environment === 'test') {
      await verifyTestRun(db, target, process.env.STOCKROOM_TEST_RUN_CAPABILITY ?? '');
    } else {
      await verifyLocalPrimary(db, target);
    }
    const counts = await setupVerifiedSchema(db, mode);
    console.log(JSON.stringify({ mode, target: expectTarget, result: 'PASS', ...counts }));
  } finally {
    await client.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error: unknown) => {
    if (error instanceof InvalidDatabaseTarget || error instanceof SchemaDrift) {
      console.error(error.message);
      process.exitCode = error instanceof InvalidDatabaseTarget ? 2 : 3;
    } else {
      console.error('Schema setup could not complete');
      process.exitCode = 1;
    }
  });
}

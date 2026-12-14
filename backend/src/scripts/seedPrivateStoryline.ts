/**
 * Idempotent private-workspace storyline seed (P15-S11).
 * Attaches to the existing private workspace. Creates Surat/Ahmedabad warehouses,
 * bins, office-accessories products, and sample suppliers/customers when missing.
 *
 * Flags: --mode plan|apply|verify --expect-target <fingerprint>
 * Requires STOCKROOM_TARGET_DESCRIPTOR_FILE and operator Mongo URI.
 */
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { isAbsolute } from 'node:path';
import { Long, MongoClient, ObjectId } from 'mongodb';
import * as C from '@stockroom/contracts';
import { STOCKROOM_MONGO_CLIENT_OPTIONS } from '../infrastructure/database/client.js';
import {
  InvalidDatabaseTarget,
  parseOperatorTarget,
  verifyOperatorConfiguration,
} from '../infrastructure/database/target.js';
import { createTrustedOpeningAuthority } from '../modules/inventory/postingAuthority.js';
import { ownerCollections } from '../modules/auth/ownerRepository.js';
import {
  withDomainIdentities,
  type DomainIdentities,
} from '../modules/workspaces/domainIdentities.js';
import { trustedDomainMutation } from '../modules/workspaces/domainExecution.js';
import { createProduct } from '../modules/products/productService.js';
import { createSupplier, createCustomer } from '../modules/contacts/contactService.js';
import { createWarehouse, createBin } from '../modules/warehouses/warehouseService.js';
import { readSecret } from './ownerCommand.js';

const DATASET = 'stockroom-private-storyline';
const VERSION = 1;

function storyId(root: string, kind: string, entityKey: string): ObjectId {
  return new ObjectId(
    createHash('sha256')
      .update(JSON.stringify(['stockroom-seed-id-v1', DATASET, root, kind, entityKey, VERSION]))
      .digest()
      .subarray(0, 12),
  );
}

function rowKey(root: string, key: string): string {
  const h = createHash('sha256').update(`stockroom-seed-row:${root}:${key}`).digest('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

function identitiesFor(root: string, declared: Map<string, { id: ObjectId; entityKey: string }>): DomainIdentities {
  return {
    allocate: (kind, slot = 'source') => {
      const hit = declared.get(`${kind}:${slot}`);
      if (hit) return hit.id;
      return storyId(root, 'embedded.line', `alloc.${kind}.${slot}`);
    },
    provenance: (value) => {
      for (const row of declared.values()) {
        if (row.id.equals(value)) {
          return { datasetKey: DATASET, entityKey: row.entityKey, version: VERSION };
        }
      }
      return { datasetKey: DATASET, entityKey: `orphan.${value.toHexString()}`, version: VERSION };
    },
  };
}

async function main() {
  const flags = process.argv.slice(2);
  const mode = flags[flags.indexOf('--mode') + 1];
  const fingerprint = flags[flags.indexOf('--expect-target') + 1];
  if (!['plan', 'apply', 'verify'].includes(mode ?? '') || !fingerprint) {
    throw new InvalidDatabaseTarget('Explicit --mode and --expect-target are required.');
  }
  const file = process.env.STOCKROOM_TARGET_DESCRIPTOR_FILE;
  if (!file || !isAbsolute(file)) {
    throw new InvalidDatabaseTarget('An absolute reviewed target descriptor is required.');
  }
  const target = parseOperatorTarget(JSON.parse(await readFile(file, 'utf8')) as unknown);
  const environment = { ...process.env };
  if (environment.STOCKROOM_MONGODB_URI_FILE) {
    environment.STOCKROOM_MONGODB_URI = await readSecret('STOCKROOM_MONGODB_URI', environment);
    delete environment.STOCKROOM_MONGODB_URI_FILE;
  }
  const uri = verifyOperatorConfiguration(target, fingerprint, environment);
  const client = new MongoClient(uri, STOCKROOM_MONGO_CLIENT_OPTIONS);
  await client.connect();
  try {
    const authority = await createTrustedOpeningAuthority({
      client,
      target,
      expectedFingerprint: fingerprint,
      environment,
      capability: process.env.STOCKROOM_TEST_RUN_CAPABILITY ?? '',
      kind: 'seed',
      displayName: 'Storyline Seed',
      sample: false,
    });
    const root = target.privateWorkspaceId;
    const { workspaces, users } = ownerCollections(authority.db);
    const workspace = await workspaces.findOne({ _id: new ObjectId(root), kind: 'private' });
    if (!workspace) throw new InvalidDatabaseTarget('Private workspace binding is missing.');
    const owner = await users.findOne({
      _id: new ObjectId(target.ownerUserId),
      workspaceId: workspace._id,
      'membership.role': 'owner',
    });
    if (!owner) throw new InvalidDatabaseTarget('Configured owner seat is missing.');

    const productCount = await authority.db
      .collection('products')
      .countDocuments({ workspaceId: workspace._id, 'seed.datasetKey': DATASET });
    const summary = {
      mode,
      dataset: DATASET,
      version: VERSION,
      workspaceId: root,
      storylineProducts: productCount,
    };
    if (mode === 'plan' || mode === 'verify') {
      console.log(
        JSON.stringify({
          ...summary,
          status:
            mode === 'verify'
              ? productCount >= 5
                ? 'complete'
                : 'incomplete'
              : 'ready',
        }),
      );
      return;
    }

    if (workspace.plan !== 'pro') {
      const nextPlanRevision = Long.fromNumber(Number(workspace.planRevision.toString()) + 1);
      await workspaces.updateOne(
        { _id: workspace._id },
        {
          $set: {
            plan: 'pro',
            planRevision: nextPlanRevision,
            lastPlanChange: {
              from: workspace.plan,
              to: 'pro',
              at: new Date(),
              actor: { kind: 'seed', userId: null, displayName: 'Storyline Seed' },
              planRevision: nextPlanRevision,
            },
          },
          $inc: { planControlRevision: Long.ONE, eligibilityRevision: Long.ONE },
        },
      );
    }

    const deps = { db: authority.db, client: authority.client, now: authority.now };
    const request = trustedDomainMutation(authority);
    const declared = new Map<string, { id: ObjectId; entityKey: string }>();
    const factory = identitiesFor(root, declared);

    function declare(kind: string, entityKey: string, slot = 'source') {
      const id = storyId(root, kind, entityKey);
      declared.set(`${kind}:${slot}`, { id, entityKey });
      return id;
    }

    const currency = { code: 'INR', minorUnit: 2 } as const;

    async function ensureWarehouse(code: string, name: string, city: string) {
      const entityKey = `warehouse.${code.toLowerCase()}`;
      const id = declare('warehouses', entityKey);
      if (await authority.db.collection('warehouses').findOne({ _id: id })) return id;
      await withDomainIdentities(factory, async () => {
        await createWarehouse(
          deps,
          request,
          C.WarehouseCreateSchema.parse({
            code,
            name,
            description: `Sample ${city} distribution warehouse`,
          }),
        );
      });
      return id;
    }

    const srt = await ensureWarehouse('SRT', 'Surat Warehouse', 'Surat');
    const amd = await ensureWarehouse('AMD', 'Ahmedabad Warehouse', 'Ahmedabad');

    async function ensureBin(
      warehouseId: ObjectId,
      warehouseCode: string,
      code: string,
      name: string,
    ) {
      const entityKey = `bin.${warehouseCode.toLowerCase()}.${code.toLowerCase()}`;
      const id = declare('bins', entityKey);
      if (await authority.db.collection('bins').findOne({ _id: id })) return id;
      await withDomainIdentities(factory, async () => {
        await createBin(
          deps,
          request,
          warehouseId,
          C.BinCreateSchema.parse({
            code,
            name,
            description: 'Synthetic sample bin',
          }),
        );
      });
      return id;
    }

    await ensureBin(srt, 'SRT', 'A-01', 'Surat Aisle A');
    await ensureBin(srt, 'SRT', 'B-01', 'Surat Aisle B');
    await ensureBin(amd, 'AMD', 'A-01', 'Ahmedabad Aisle A');

    const catalog = [
      ['PEN-BLUE', 'Blue Ballpoint Pen Pack', 'Stationery', 'pack', 10, 1200, 1800],
      ['A4-PAPER', 'A4 Copy Paper', 'Paper', 'ream', 5, 22000, 28000],
      ['NOTE-A5', 'A5 Notebook', 'Stationery', 'piece', 8, 4500, 6500],
      ['STAPLER', 'Desktop Stapler', 'Desk Accessories', 'piece', 3, 9000, 13000],
      ['USB-32GB', 'Sample 32 GB USB Drive', 'Digital Accessories', 'piece', 2, 28000, 39000],
    ] as const;

    for (const [sku, name, category, unit, threshold, cost, price] of catalog) {
      const entityKey = `product.${sku.toLowerCase()}`;
      const id = declare('products', entityKey);
      if (await authority.db.collection('products').findOne({ _id: id })) continue;
      await withDomainIdentities(factory, async () => {
        await createProduct(
          deps,
          request,
          C.ProductCreateSchema.parse({
            sku,
            name,
            category,
            unit,
            lowStockThreshold: String(threshold),
            defaultPurchaseCostMinor: String(cost),
            defaultSalesPriceMinor: String(price),
            currency,
          }),
        );
      });
    }

    async function ensureSupplier(
      key: string,
      businessName: string,
      contactName: string,
      email: string,
      city: string,
    ) {
      const entityKey = `supplier.${key}`;
      const id = declare('suppliers', entityKey);
      if (await authority.db.collection('suppliers').findOne({ _id: id })) return id;
      const clientKey = rowKey(root, `supplier.${key}.main`);
      await withDomainIdentities(factory, async () => {
        await createSupplier(
          deps,
          request,
          C.SupplierCreateSchema.parse({
            businessName,
            contactName,
            email,
            phone: null,
            addresses: [
              {
                addressId: null,
                clientKey,
                label: 'Sample destination',
                recipient: contactName,
                line1: 'Sample address - not deliverable',
                line2: null,
                city,
                region: 'Gujarat',
                postalCode: null,
                country: 'IN',
              },
            ],
            primaryAddressRef: { kind: 'new', clientKey },
          }),
        );
      });
      return id;
    }

    async function ensureCustomer(
      key: string,
      businessName: string,
      contactName: string,
      email: string,
      city: string,
    ) {
      const entityKey = `customer.${key}`;
      const id = declare('customers', entityKey);
      if (await authority.db.collection('customers').findOne({ _id: id })) return id;
      const clientKey = rowKey(root, `customer.${key}.main`);
      const ref = { kind: 'new' as const, clientKey };
      await withDomainIdentities(factory, async () => {
        await createCustomer(
          deps,
          request,
          C.CustomerCreateSchema.parse({
            businessName,
            contactName,
            email,
            phone: null,
            addresses: [
              {
                addressId: null,
                clientKey,
                label: 'Sample destination',
                recipient: contactName,
                line1: 'Sample address - not deliverable',
                line2: null,
                city,
                region: 'Gujarat',
                postalCode: null,
                country: 'IN',
              },
            ],
            primaryAddressRef: ref,
            defaultShippingAddressRef: ref,
          }),
        );
      });
      return id;
    }

    await ensureSupplier(
      's01',
      'Sample Stationery Supply',
      'Sample Supplier One',
      'supplier-one@example.com',
      'Surat',
    );
    await ensureSupplier(
      's02',
      'Sample Desk Goods Supply',
      'Sample Supplier Two',
      'supplier-two@example.com',
      'Ahmedabad',
    );
    await ensureCustomer(
      'c01',
      'Sample River Office',
      'Sample Customer One',
      'customer-one@example.com',
      'Surat',
    );
    await ensureCustomer(
      'c02',
      'Sample Metro Office',
      'Sample Customer Two',
      'customer-two@example.com',
      'Ahmedabad',
    );

    const after = await authority.db
      .collection('products')
      .countDocuments({ workspaceId: workspace._id, 'seed.datasetKey': DATASET });
    console.log(
      JSON.stringify({
        ...summary,
        storylineProducts: after,
        warehouses: [srt.toHexString(), amd.toHexString()],
        note: 'Masters seeded. Post opening stock and open documents via Owner UI or extend this script with posting operations for full queues.',
      }),
    );
  } finally {
    await client.close();
  }
}

await main();

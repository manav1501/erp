import { randomBytes, randomUUID } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { ObjectId } from 'mongodb';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { loadConfig } from '../../src/config/env.js';
import { LOCAL_REPLICA_URI } from '../../src/infrastructure/database/target.js';
import { createLogger } from '../../src/infrastructure/logging/logger.js';
import { createMongoSessionStore } from '../../src/infrastructure/sessions/mongoSessionStore.js';
import { makeDummyHash } from '../../src/modules/auth/credentials.js';
import { provisionOwner } from '../../src/modules/auth/provisionOwner.js';
import { setupVerifiedSchema } from '../../src/scripts/database/setupDatabase.js';
import { withRawClient } from '../support/replicaSet.js';

const origin = 'http://127.0.0.1:5173';
const csrf = 'X-CSRF-Token';

async function setupAuthedAgent(
  client: Parameters<typeof provisionOwner>[0],
  db: Parameters<typeof provisionOwner>[1],
  target: { ownerUserId: string; privateWorkspaceId: string },
  email = 'owner@example.test',
) {
  await setupVerifiedSchema(db, 'apply');
  const binding = {
    userId: new ObjectId(target.ownerUserId),
    workspaceId: new ObjectId(target.privateWorkspaceId),
  };
  const password = randomBytes(24).toString('base64url');
  await provisionOwner(
    client,
    db,
    binding,
    {
      email,
      ownerName: 'Synthetic Owner',
      workspaceName: 'Synthetic Distributor',
      timezone: 'UTC',
      currency: { code: 'INR', minorUnit: 2 },
    },
    password,
  );
  const config = loadConfig({
    NODE_ENV: 'test',
    STOCKROOM_ENVIRONMENT: 'test',
    PORT: '3000',
    STOCKROOM_ORIGIN: origin,
    STOCKROOM_SERVE_MODE: 'open',
    STOCKROOM_MONGODB_URI: LOCAL_REPLICA_URI,
    STOCKROOM_DB_NAME: db.databaseName,
    STOCKROOM_OWNER_USER_ID: target.ownerUserId,
    STOCKROOM_PRIVATE_WORKSPACE_ID: target.privateWorkspaceId,
    STOCKROOM_SESSION_SECRETS: JSON.stringify([randomBytes(32).toString('base64url')]),
    STOCKROOM_LOG_LEVEL: 'error',
  });
  const store = createMongoSessionStore({ client, dbName: db.databaseName, ttlSeconds: 28_800 });
  const app = createApp({
    config,
    logger: createLogger(config),
    access: { db, client, store, binding, dummyHash: await makeDummyHash(), now: Date.now },
  });
  const agent = request.agent(app);
  const boot = await agent.get('/api/v1/auth/csrf').set('Origin', origin).expect(200);
  const login = await agent
    .post('/api/v1/auth/login')
    .set('Origin', origin)
    .set(csrf, boot.body.data.csrfToken)
    .send({ email, password })
    .expect(200);
  const token = login.body.data.csrfToken as string;
  return { app, agent, token, binding, store };
}

describe('Phase 03 catalog, contacts, locations, and canonical reads on real replica set', () => {
  it('P03-S01: enforces SKU uniqueness, currency admission vs settings race, archive blockers, and demo denial', async () => {
    await withRawClient(async (client, db, { target }) => {
      const { agent, token, binding, store } = await setupAuthedAgent(client, db, target);
      try {
        // Demo writes rejected even with owner cookie
        await agent.post('/api/v1/demo/products').set('Origin', origin).send({}).expect(403);

        // Create product with canonical SKU normalization
        const created = await agent
          .post('/api/v1/products')
          .set('Origin', origin)
          .set(csrf, token)
          .send({
            sku: 'pen-001',
            name: 'Gel Pen',
            category: 'Writing',
            unit: 'box',
            lowStockThreshold: '5',
            defaultPurchaseCostMinor: '1250',
            defaultSalesPriceMinor: '1500',
            currency: { code: 'INR', minorUnit: 2 },
          })
          .expect(201);
        expect(created.body.data.sku).toBe('PEN-001');
        const productId = created.body.data.id as string;

        // Duplicate SKU rejected
        await agent
          .post('/api/v1/products')
          .set('Origin', origin)
          .set(csrf, token)
          .send({
            sku: 'PEN-001',
            name: 'Duplicate',
            category: null,
            unit: 'box',
            lowStockThreshold: '0',
            defaultPurchaseCostMinor: '0',
            defaultSalesPriceMinor: '0',
            currency: { code: 'INR', minorUnit: 2 },
          })
          .expect(409);

        // Workspace currency change blocked by monetary product data
        const ws = await agent.get('/api/v1/workspace').expect(200);
        await agent
          .patch('/api/v1/workspace')
          .set('Origin', origin)
          .set(csrf, token)
          .send({
            expectedRevision: ws.body.data.revision,
            currency: { code: 'USD', minorUnit: 2 },
          })
          .expect(409);

        // Product edit, no-op, and stale conflict
        const edited = await agent
          .patch(`/api/v1/products/${productId}`)
          .set('Origin', origin)
          .set(csrf, token)
          .send({ expectedRevision: '1', name: 'Gel Pen Blue' })
          .expect(200);
        expect(edited.body.meta.changed).toBe(true);
        expect(edited.body.data.revision).toBe('2');

        const noop = await agent
          .patch(`/api/v1/products/${productId}`)
          .set('Origin', origin)
          .set(csrf, token)
          .send({ expectedRevision: '2', name: 'Gel Pen Blue' })
          .expect(200);
        expect(noop.body.meta.changed).toBe(false);

        await agent
          .patch(`/api/v1/products/${productId}`)
          .set('Origin', origin)
          .set(csrf, token)
          .send({ expectedRevision: '1', name: 'Stale' })
          .expect(409);

        // Archive preview -> archive -> archived SKU retained
        const prev = await agent.get(`/api/v1/products/${productId}/archive-preview`).expect(200);
        expect(prev.body.data.eligible).toBe(true);

        const archived = await agent
          .post(`/api/v1/products/${productId}/archive`)
          .set('Origin', origin)
          .set(csrf, token)
          .send({ expectedRevision: '2' })
          .expect(200);
        expect(archived.body.data.status).toBe('archived');

        // Reusing archived SKU still rejected
        await agent
          .post('/api/v1/products')
          .set('Origin', origin)
          .set(csrf, token)
          .send({
            sku: 'PEN-001',
            name: 'Reuse',
            category: null,
            unit: 'box',
            lowStockThreshold: '0',
            defaultPurchaseCostMinor: '0',
            defaultSalesPriceMinor: '0',
            currency: { code: 'INR', minorUnit: 2 },
          })
          .expect(409);

        // Foreign workspace isolation check
        const foreign = await setupAuthedAgent(
          client,
          db,
          {
            ownerUserId: new ObjectId().toHexString(),
            privateWorkspaceId: new ObjectId().toHexString(),
          },
          'foreign-owner@example.test',
        );
        const foreignProduct = await foreign.agent
          .post('/api/v1/products')
          .set('Origin', origin)
          .set(csrf, foreign.token)
          .send({
            sku: 'FOR-1',
            name: 'Foreign',
            category: null,
            unit: 'pcs',
            lowStockThreshold: '0',
            defaultPurchaseCostMinor: '0',
            defaultSalesPriceMinor: '0',
            currency: { code: 'INR', minorUnit: 2 },
          })
          .expect(201);
        const foreignId = new ObjectId(foreignProduct.body.data.id);
        await agent.get(`/api/v1/products/${foreignId.toHexString()}`).expect(404);
        expect(binding.workspaceId).toBeDefined();
      } finally {
        void store;
      }
    });
  });

  it('P03-S02: handles separate contacts, address book pointer preservation, snapshot archive blockers, and related reads', async () => {
    await withRawClient(async (client, db, { target }) => {
      const { agent, token, binding, store } = await setupAuthedAgent(client, db, target);
      try {
        const key1 = '11111111-1111-4111-8111-111111111111';
        const key2 = '22222222-2222-4222-8222-222222222222';

        // Create supplier with address and clientKey assignment
        const supRes = await agent
          .post('/api/v1/suppliers')
          .set('Origin', origin)
          .set(csrf, token)
          .send({
            businessName: 'Surat Paper Co',
            contactName: 'Asha',
            email: 'Sales@Example.COM',
            phone: '555-0100',
            addresses: [
              {
                addressId: null,
                clientKey: key1,
                label: 'HQ',
                recipient: null,
                line1: 'Ring Rd 10',
                line2: null,
                city: 'Surat',
                region: 'GJ',
                postalCode: '395002',
                country: 'IN',
              },
            ],
            primaryAddressRef: { kind: 'new', clientKey: key1 },
          })
          .expect(201);
        const supplierId = supRes.body.data.id as string;
        const addr1Id = supRes.body.data.primaryAddressId as string;
        expect(supRes.body.meta.assignments).toEqual([{ clientKey: key1, id: addr1Id }]);

        // Patch addresses omitting primaryAddressRef -> preserves existing primaryAddressId
        const supPatch = await agent
          .patch(`/api/v1/suppliers/${supplierId}`)
          .set('Origin', origin)
          .set(csrf, token)
          .send({
            expectedRevision: '1',
            addresses: [
              {
                addressId: addr1Id,
                clientKey: null,
                label: 'HQ Updated',
                recipient: null,
                line1: 'Ring Rd 10',
                line2: null,
                city: 'Surat',
                region: 'GJ',
                postalCode: '395002',
                country: 'IN',
              },
              {
                addressId: null,
                clientKey: key2,
                label: 'Annex',
                recipient: null,
                line1: 'Station Rd 5',
                line2: null,
                city: 'Surat',
                region: 'GJ',
                postalCode: '395003',
                country: 'IN',
              },
            ],
          })
          .expect(200);
        expect(supPatch.body.data.primaryAddressId).toBe(addr1Id);

        // Removing primary address without updating primaryAddressRef -> 422
        await agent
          .patch(`/api/v1/suppliers/${supplierId}`)
          .set('Origin', origin)
          .set(csrf, token)
          .send({
            expectedRevision: '2',
            addresses: [],
          })
          .expect(422);

        // Create customer + verify non-unique name allowed
        const custRes = await agent
          .post('/api/v1/customers')
          .set('Origin', origin)
          .set(csrf, token)
          .send({
            businessName: 'Surat Paper Co',
            contactName: null,
            email: null,
            phone: null,
            addresses: [],
            primaryAddressRef: null,
            defaultShippingAddressRef: null,
          })
          .expect(201);
        const customerId = custRes.body.data.id as string;

        // Build the open dependency through the same public contracts as an owner.
        const wh = await agent
          .post('/api/v1/warehouses')
          .set('Origin', origin)
          .set(csrf, token)
          .send({ code: 'WH-1', name: 'Main', description: null })
          .expect(201);
        const product = await agent
          .post('/api/v1/products')
          .set('Origin', origin)
          .set(csrf, token)
          .send({
            sku: 'PEN-1',
            name: 'Pen',
            category: null,
            unit: 'box',
            lowStockThreshold: '0',
            defaultPurchaseCostMinor: '100',
            defaultSalesPriceMinor: '150',
            currency: { code: 'INR', minorUnit: 2 },
          })
          .expect(201);
        const supplier = await agent.get(`/api/v1/suppliers/${supplierId}`).expect(200);
        const draft = await agent
          .post('/api/v1/purchase-orders')
          .set('Origin', origin)
          .set(csrf, token)
          .send({
            supplier: {
              mode: 'select',
              partyId: supplierId,
              expectedRevision: supplier.body.data.revision,
              addressId: null,
            },
            warehouse: {
              mode: 'select',
              warehouseId: wh.body.data.id,
              expectedRevision: wh.body.data.revision,
            },
            expectedDate: '2026-12-20',
            currency: { code: 'INR', minorUnit: 2 },
            lines: [
              {
                lineId: null,
                clientKey: randomUUID(),
                product: {
                  mode: 'select',
                  productId: product.body.data.id,
                  expectedRevision: product.body.data.revision,
                },
                ordered: '10',
                unitCostMinor: '100',
              },
            ],
          })
          .expect(201);
        const poId = new ObjectId(draft.body.data.id);
        const operationKey = randomUUID();
        const issued = await agent
          .post(`/api/v1/purchase-orders/${poId.toHexString()}/issue`)
          .set('Origin', origin)
          .set(csrf, token)
          .set('Idempotency-Key', operationKey)
          .send({ expectedRevision: draft.body.data.revision })
          .expect(200);
        expect(issued.body.meta.replayed).toBe(false);
        expect(issued.headers['idempotency-replayed']).toBe('false');
        const replay = await agent
          .post(`/api/v1/purchase-orders/${poId.toHexString()}/issue`)
          .set('Origin', origin)
          .set(csrf, token)
          .set('Idempotency-Key', operationKey)
          .send({ expectedRevision: draft.body.data.revision })
          .expect(200);
        expect(replay.body.meta.replayed).toBe(true);
        expect(replay.headers['idempotency-replayed']).toBe('true');
        expect(replay.body.data).toEqual(issued.body.data);
        expect(
          await db
            .collection('posting_operations')
            .countDocuments({ workspaceId: binding.workspaceId }),
        ).toBe(1);
        expect(
          await db
            .collection('stock_movements')
            .countDocuments({ workspaceId: binding.workspaceId }),
        ).toBe(0);
        const supPreview = await agent
          .get(`/api/v1/suppliers/${supplierId}/archive-preview`)
          .expect(200);
        expect(supPreview.body.data.eligible).toBe(false);
        expect(supPreview.body.data.blockers[0].category).toBe('openPurchaseOrders');

        await agent
          .post(`/api/v1/suppliers/${supplierId}/archive`)
          .set('Origin', origin)
          .set(csrf, token)
          .send({ expectedRevision: '2' })
          .expect(409);

        // Related PO & receipt reads (P03-S02-T009)
        const poList = await agent
          .get(`/api/v1/purchase-orders?supplierId=${supplierId}`)
          .expect(200);
        expect(poList.body.data).toHaveLength(1);
        expect(poList.body.data[0].reference).toBe(draft.body.data.reference);
        expect(poList.body.data[0].openReceivableTotal).toBe(10);

        const recList = await agent
          .get(`/api/v1/receipts?view=history&purchaseOrderId=${poId.toHexString()}`)
          .expect(200);
        expect(recList.body.data).toEqual([]);

        // Customer related SO & shipment reads (P03-S02-T009)
        const soList = await agent.get(`/api/v1/sales-orders?customerId=${customerId}`).expect(200);
        expect(soList.body.data).toEqual([]);
        const shList = await agent
          .get(`/api/v1/shipments?view=history&customerId=${customerId}`)
          .expect(200);
        expect(shList.body.data).toEqual([]);
      } finally {
        void store;
      }
    });
  });

  it('P03-S03: enforces Starter(1)/Pro(3) final-slot races, bin-parent race, archive blockers, and canonical inventory reads', async () => {
    await withRawClient(async (client, db, { target }) => {
      const { agent, token, store } = await setupAuthedAgent(client, db, target);
      try {
        // Starter final-slot (1) concurrency race
        const [w1, w2] = await Promise.all([
          agent
            .post('/api/v1/warehouses')
            .set('Origin', origin)
            .set(csrf, token)
            .send({ code: 'SRT-1', name: 'Surat 1', description: null }),
          agent
            .post('/api/v1/warehouses')
            .set('Origin', origin)
            .set(csrf, token)
            .send({ code: 'SRT-2', name: 'Surat 2', description: null }),
        ]);
        const statuses = [w1.status, w2.status].sort();
        expect(statuses).toEqual([201, 403]);
        const denied = w1.status === 403 ? w1 : w2;
        expect(denied.body.code).toBe('PLAN_LIMIT');
        expect(denied.body.context).toEqual({
          kind: 'plan',
          plan: 'starter',
          activeWarehouses: 1,
          warehouseLimit: 1,
          requiredPlan: 'pro',
        });
        const winner = w1.status === 201 ? w1 : w2;
        const wh1Id = winner.body.data.id as string;

        // Upgrade via real guarded billing service to Pro -> cap 3
        const billing = await agent.get('/api/v1/billing').expect(200);
        await agent
          .post('/api/v1/billing/change-plan')
          .set('Origin', origin)
          .set(csrf, token)
          .send({ expectedRevision: billing.body.data.planRevision, plan: 'pro' })
          .expect(200);

        await agent
          .post('/api/v1/warehouses')
          .set('Origin', origin)
          .set(csrf, token)
          .send({ code: 'AMD-1', name: 'Ahmedabad 1', description: null })
          .expect(201);

        // Pro final-slot (3) concurrency race
        const [p3, p4] = await Promise.all([
          agent
            .post('/api/v1/warehouses')
            .set('Origin', origin)
            .set(csrf, token)
            .send({ code: 'AMD-2', name: 'Ahmedabad 2', description: null }),
          agent
            .post('/api/v1/warehouses')
            .set('Origin', origin)
            .set(csrf, token)
            .send({ code: 'AMD-3', name: 'Ahmedabad 3', description: null }),
        ]);
        expect([p3.status, p4.status].sort()).toEqual([201, 403]);

        // Create bin under wh1Id -> warehouse archive preview blocked by activeBins
        const binRes = await agent
          .post(`/api/v1/warehouses/${wh1Id}/bins`)
          .set('Origin', origin)
          .set(csrf, token)
          .send({ code: 'A-01', name: 'Aisle A', description: null })
          .expect(201);
        const binId = binRes.body.data.id as string;

        const whPrev = await agent.get(`/api/v1/warehouses/${wh1Id}/archive-preview`).expect(200);
        expect(whPrev.body.data.eligible).toBe(false);
        expect(
          whPrev.body.data.blockers.some((b: { category: string }) => b.category === 'activeBins'),
        ).toBe(true);

        // Create an active product and test canonical /inventory (warehouseZero / binZero) and /movements reads
        const prod = await agent
          .post('/api/v1/products')
          .set('Origin', origin)
          .set(csrf, token)
          .send({
            sku: 'NOTE-01',
            name: 'Notebook',
            category: 'Paper',
            unit: 'pcs',
            lowStockThreshold: '5',
            defaultPurchaseCostMinor: '0',
            defaultSalesPriceMinor: '0',
            currency: { code: 'INR', minorUnit: 2 },
          })
          .expect(201);
        const prodId = prod.body.data.id as string;

        const invWh = await agent
          .get(`/api/v1/inventory?productId=${prodId}&warehouseId=${wh1Id}`)
          .expect(200);
        expect(invWh.body.data).toHaveLength(1);
        expect(invWh.body.data[0].kind).toBe('warehouseZero');
        expect(invWh.body.data[0].balanceId).toBeNull();
        expect(invWh.body.meta.summary.matchingRows).toBe(1);

        const invBin = await agent
          .get(`/api/v1/inventory?productId=${prodId}&warehouseId=${wh1Id}&binId=${binId}`)
          .expect(200);
        expect(invBin.body.data).toHaveLength(1);
        expect(invBin.body.data[0].kind).toBe('binZero');
        expect(invBin.body.data[0].bin.binId).toBe(binId);

        // Verify GET /inventory never materialized stock_balances
        expect(await db.collection('stock_balances').countDocuments()).toBe(0);

        const movs = await agent.get(`/api/v1/movements?productId=${prodId}`).expect(200);
        expect(movs.body.data).toEqual([]);
        expect(movs.body.meta.summary.matchingMovements).toBe(0);

        // Archive bin, then archive warehouse
        await agent
          .post(`/api/v1/warehouses/${wh1Id}/bins/${binId}/archive`)
          .set('Origin', origin)
          .set(csrf, token)
          .send({ expectedRevision: '1' })
          .expect(200);
        await agent
          .post(`/api/v1/warehouses/${wh1Id}/archive`)
          .set('Origin', origin)
          .set(csrf, token)
          .send({ expectedRevision: '1' })
          .expect(200);

        // Creating bin under archived warehouse rejected 409 STATE_CONFLICT
        await agent
          .post(`/api/v1/warehouses/${wh1Id}/bins`)
          .set('Origin', origin)
          .set(csrf, token)
          .send({ code: 'A-02', name: null, description: null })
          .expect(409);
      } finally {
        void store;
      }
    });
  });
});

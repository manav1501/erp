import { randomBytes } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { Long, ObjectId } from 'mongodb';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { loadConfig } from '../../src/config/env.js';
import { LOCAL_REPLICA_URI } from '../../src/infrastructure/database/target.js';
import { createLogger } from '../../src/infrastructure/logging/logger.js';
import { createMongoSessionStore } from '../../src/infrastructure/sessions/mongoSessionStore.js';
import { makeDummyHash } from '../../src/modules/auth/credentials.js';
import {
  changeOwnerEligibility,
  inspectOwnerEligibility,
} from '../../src/modules/auth/ownerEligibility.js';
import { provisionOwner } from '../../src/modules/auth/provisionOwner.js';
import { recoverOwner } from '../../src/modules/auth/recoverOwner.js';
import {
  canAdmitTransfer,
  canAdmitWarehouse,
  evaluateDowngrade,
} from '../../src/modules/billing/billingPolicy.js';
import { setupVerifiedSchema } from '../../src/scripts/database/setupDatabase.js';
import { withRawClient } from '../support/replicaSet.js';

const origin = 'http://127.0.0.1:5174';
const csrf = 'X-CSRF-Token';

describe('private owner, plan, and workspace routes', () => {
  it('provisions safely, saves reviewed changes, and retires the signed-out session', async () => {
    await withRawClient(async (client, db, { target }) => {
      await setupVerifiedSchema(db, 'apply');
      const binding = {
        userId: new ObjectId(target.ownerUserId),
        workspaceId: new ObjectId(target.privateWorkspaceId),
      };
      const email = 'owner@example.test';
      const password = randomBytes(24).toString('base64url');
      const initial = {
        email,
        ownerName: 'Synthetic Owner',
        workspaceName: 'Synthetic Warehouse',
        timezone: 'UTC',
        currency: { code: 'INR' as const, minorUnit: 2 as const },
      };
      const provisioned = await Promise.all([
        provisionOwner(client, db, binding, initial, password),
        provisionOwner(client, db, binding, initial, password),
      ]);
      expect(provisioned.sort()).toEqual(['created', 'unchanged']);
      expect(
        await provisionOwner(client, db, binding, { ...initial, workspaceName: 'Other' }, 'unused'),
      ).toBe('unchanged');
      expect(await db.collection('workspaces').countDocuments()).toBe(1);

      const config = loadConfig({
        NODE_ENV: 'test',
        STOCKROOM_ENVIRONMENT: 'test',
        PORT: '4000',
        STOCKROOM_ORIGIN: origin,
        STOCKROOM_SERVE_MODE: 'open',
        STOCKROOM_MONGODB_URI: LOCAL_REPLICA_URI,
        STOCKROOM_DB_NAME: db.databaseName,
        STOCKROOM_OWNER_USER_ID: target.ownerUserId,
        STOCKROOM_PRIVATE_WORKSPACE_ID: target.privateWorkspaceId,
        STOCKROOM_SESSION_SECRETS: JSON.stringify([randomBytes(32).toString('base64url')]),
        STOCKROOM_LOG_LEVEL: 'error',
      });
      const store = createMongoSessionStore({
        client,
        dbName: db.databaseName,
        ttlSeconds: 28_800,
      });
      const app = createApp({
        config,
        logger: createLogger(config),
        access: { db, client, store, binding, dummyHash: await makeDummyHash(), now: Date.now },
      });
      const agent = request.agent(app);
      await agent.get('/api/v1/demo/reports/current-inventory/export').expect(403);
      await agent
        .post('/api/v1/demo/purchase-orders/111111111111111111111111/post')
        .send({})
        .expect(404);
      await agent.get('/api/v1/me').expect(401);
      await agent.head('/api/v1/auth/csrf').set('Origin', origin).expect(405);
      await agent.options('/api/v1/auth/csrf').expect('Allow', 'GET, OPTIONS').expect(204);
      await agent.get('/api/v1/auth/csrf').expect(403);
      await agent
        .get('/api/v1/auth/csrf')
        .set('Origin', origin)
        .set('Sec-Fetch-Site', 'same-site')
        .expect(403);
      await agent.get('/api/v1/auth/csrf?' + 'q'.repeat(4096)).expect(414);
      await agent
        .post('/api/v1/auth/login')
        .set('Content-Type', 'application/json; charset=iso-8859-1')
        .send('{}')
        .expect(415);
      await agent
        .post('/api/v1/auth/login')
        .set('Content-Type', 'application/json')
        .send('{broken')
        .expect(400);
      const duplicate = await agent
        .post('/api/v1/auth/login')
        .set('Content-Type', 'application/json')
        .set('X-Request-ID', 'untrusted-request-id')
        .send('{"email":"one","\u0065mail":"two"}')
        .expect(422);
      expect(duplicate.headers['cache-control']).toBe('no-store');
      expect(duplicate.headers['content-type']).toContain('application/problem+json');
      expect(duplicate.body.requestId).toBe(duplicate.headers['x-request-id']);
      expect(duplicate.body.requestId).not.toBe('untrusted-request-id');
      expect(await db.collection('sessions').countDocuments()).toBe(0);
      const bootstrap = await agent.get('/api/v1/auth/csrf').set('Origin', origin).expect(200);
      const anonymous = bootstrap.body.data.csrfToken as string;
      const signedIn = await agent
        .post('/api/v1/auth/login')
        .set('Origin', origin)
        .set(csrf, anonymous)
        .send({ email, password })
        .expect(200);
      const authenticated = signedIn.body.data.csrfToken as string;
      expect(Object.keys(signedIn.body.data.context.owner).sort()).toEqual([
        'email',
        'id',
        'membershipStatus',
        'name',
        'revision',
        'role',
        'status',
      ]);
      expect(authenticated !== anonymous).toBe(true);
      const cookie = (signedIn.headers['set-cookie'] as unknown as string[])[0]!.split(';')[0]!;
      await agent.get('/api/v1/me').expect(200);
      const expiresAt = new Date(signedIn.body.data.expiresAt as string).getTime();
      const stored = await db.collection('sessions').findOne({});
      expect(Object.keys(stored ?? {}).sort()).toEqual(['_id', 'expires', 'session']);
      expect(stored?.expires instanceof Date && stored.expires.getTime() === expiresAt).toBe(true);
      await agent.get('/api/v1/auth/csrf').set('Origin', origin).expect(200);
      const touched = await db.collection('sessions').findOne({});
      expect(touched?.expires instanceof Date && touched.expires.getTime() === expiresAt).toBe(
        true,
      );
      const billing = await agent.get('/api/v1/billing').expect(200);
      expect(billing.body.data).toMatchObject({ activeWarehouses: 0, plan: 'starter' });
      await agent
        .post('/api/v1/billing/change-plan')
        .set('Origin', origin)
        .set(csrf, authenticated)
        .send({ plan: 'pro', expectedRevision: '1' })
        .expect(200);
      const downgrade = await agent
        .post('/api/v1/billing/change-plan')
        .set('Origin', origin)
        .set(csrf, authenticated)
        .send({ plan: 'starter', expectedRevision: '2' })
        .expect(409);
      expect(downgrade.body.code).toBe('DOWNGRADE_BLOCKED');
      const noOpPlan = await agent
        .post('/api/v1/billing/change-plan')
        .set('Origin', origin)
        .set(csrf, authenticated)
        .send({ plan: 'pro', expectedRevision: '2' })
        .expect(200);
      expect(noOpPlan.body.meta.changed).toBe(false);
      expect(noOpPlan.body.data.planRevision).toBe('2');
      const now = new Date();
      const operator = { kind: 'operator', userId: null, displayName: 'Fixture operator' };
      const metadata = {
        schemaVersion: 1,
        workspaceId: binding.workspaceId,
        seed: null,
        revision: Long.ONE,
        createdAt: now,
        updatedAt: now,
        createdBy: operator,
        updatedBy: operator,
        eligibilityRevision: Long.ONE,
        status: 'active',
        archived: null,
      };
      // This owned foundation fixture represents a legal zero-stock warehouse.
      await db.collection('warehouses').insertOne({
        ...metadata,
        code: 'TEST',
        name: 'Test storage',
        nameKey: 'test storage',
        description: null,
      });
      const downgraded = await agent
        .post('/api/v1/billing/change-plan')
        .set('Origin', origin)
        .set(csrf, authenticated)
        .send({ plan: 'starter', expectedRevision: '2' })
        .expect(200);
      expect(downgraded.body.data).toMatchObject({
        plan: 'starter',
        planRevision: '3',
        activeWarehouses: 1,
      });
      await agent
        .patch('/api/v1/workspace')
        .set('Origin', origin)
        .set(csrf, anonymous)
        .send({ expectedRevision: '1', name: 'Denied' })
        .expect(403);
      const forbidden = await agent
        .patch('/api/v1/workspace')
        .set('Origin', origin)
        .set(csrf, authenticated)
        .send({ name: 'Denied', expectedRevision: '1', plan: 'pro' })
        .expect(422);
      expect(forbidden.body.errors.length).toBeGreaterThan(0);
      const edited = await agent
        .patch('/api/v1/workspace')
        .set('Origin', origin)
        .set(csrf, authenticated)
        .send({
          expectedRevision: '1',
          name: 'Updated workspace',
          currency: { code: 'JPY', minorUnit: 0 },
        })
        .expect(200);
      expect(edited.body.data).toMatchObject({
        revision: '2',
        name: 'Updated workspace',
        currency: { code: 'JPY' },
      });
      await db.collection('products').insertOne({
        ...metadata,
        sku: 'ZERO',
        name: 'Zero cost product',
        nameKey: 'zero cost product',
        category: null,
        unit: 'each',
        lowStockThreshold: Long.ZERO,
        defaultPurchaseCostMinor: Long.ZERO,
        defaultSalesPriceMinor: Long.ZERO,
        currency: { code: 'JPY', minorUnit: 0 },
        unitLocked: false,
      });
      const blocked = await agent
        .patch('/api/v1/workspace')
        .set('Origin', origin)
        .set(csrf, authenticated)
        .send({
          expectedRevision: '2',
          name: 'Must roll back',
          currency: { code: 'INR', minorUnit: 2 },
        })
        .expect(409);
      expect(blocked.body.code).toBe('CURRENCY_DATA_EXISTS');
      const preserved = await agent.get('/api/v1/workspace').expect(200);
      expect(preserved.body.data).toMatchObject({
        name: 'Updated workspace',
        revision: '2',
        currency: { code: 'JPY' },
      });
      await agent
        .patch('/api/v1/workspace')
        .set('Origin', origin)
        .set(csrf, authenticated)
        .send({ expectedRevision: '1', name: 'Stale' })
        .expect(409);
      await agent
        .post('/api/v1/demo/billing/change-plan')
        .set('Origin', origin)
        .set(csrf, authenticated)
        .send({ plan: 'starter', expectedRevision: '2' })
        .expect(403);
      const touchStarted = Promise.withResolvers<void>();
      const releaseTouch = Promise.withResolvers<void>();
      const touch = store.touch.bind(store);
      const delayed = vi.spyOn(store, 'touch').mockImplementationOnce((id, state, callback) => {
        touchStarted.resolve();
        void releaseTouch.promise.then(() => touch(id, state, callback));
      });
      const admittedRead = request(app)
        .get('/api/v1/me')
        .set('Cookie', cookie)
        .then((response) => response);
      try {
        await touchStarted.promise;
        await agent
          .post('/api/v1/auth/logout')
          .set('Origin', origin)
          .set(csrf, authenticated)
          .send({})
          .expect(204);
      } finally {
        releaseTouch.resolve();
        delayed.mockRestore();
        expect((await admittedRead).status).toBe(200);
      }
      await request(app).get('/api/v1/me').set('Cookie', cookie).expect(401);
      expect(await db.collection('sessions').countDocuments()).toBe(0);

      const secondAgent = request.agent(app);
      const secondBootstrap = await secondAgent
        .get('/api/v1/auth/csrf')
        .set('Origin', origin)
        .expect(200);
      await secondAgent
        .post('/api/v1/auth/login')
        .set('Origin', origin)
        .set(csrf, secondBootstrap.body.data.csrfToken as string)
        .send({ email, password })
        .expect(200);
      const replacement = randomBytes(24).toString('base64url');
      expect(await recoverOwner(client, db, binding, replacement, '1')).toBe('2');
      await secondAgent.get('/api/v1/me').expect(401);
      const fresh = await secondAgent.get('/api/v1/auth/csrf').set('Origin', origin).expect(200);
      expect(fresh.body.data.sessionKind).toBe('anonymous');
      await secondAgent
        .post('/api/v1/auth/login')
        .set('Origin', origin)
        .set(csrf, fresh.body.data.csrfToken as string)
        .send({ email, password })
        .expect(401);
      await secondAgent
        .post('/api/v1/auth/login')
        .set('Origin', origin)
        .set(csrf, fresh.body.data.csrfToken as string)
        .send({ email, password: replacement })
        .expect(200);
    });
  });

  it('preserves peer sessions, retires ineligible access, and denies demo receipt writes', async () => {
    await withRawClient(async (client, db, { target }) => {
      await setupVerifiedSchema(db, 'apply');
      const binding = {
        userId: new ObjectId(target.ownerUserId),
        workspaceId: new ObjectId(target.privateWorkspaceId),
      };
      const email = 'peer-owner@example.test';
      const password = randomBytes(24).toString('base64url');
      const initial = {
        email,
        ownerName: 'Peer Owner',
        workspaceName: 'Peer Workspace',
        timezone: 'UTC',
        currency: { code: 'INR' as const, minorUnit: 2 as const },
      };
      expect(await provisionOwner(client, db, binding, initial, password)).toBe('created');
      const config = loadConfig({
        NODE_ENV: 'test',
        STOCKROOM_ENVIRONMENT: 'test',
        PORT: '4000',
        STOCKROOM_ORIGIN: origin,
        STOCKROOM_SERVE_MODE: 'open',
        STOCKROOM_MONGODB_URI: LOCAL_REPLICA_URI,
        STOCKROOM_DB_NAME: db.databaseName,
        STOCKROOM_OWNER_USER_ID: target.ownerUserId,
        STOCKROOM_PRIVATE_WORKSPACE_ID: target.privateWorkspaceId,
        STOCKROOM_SESSION_SECRETS: JSON.stringify([randomBytes(32).toString('base64url')]),
        STOCKROOM_LOG_LEVEL: 'error',
      });
      const store = createMongoSessionStore({
        client,
        dbName: db.databaseName,
        ttlSeconds: 28_800,
      });
      const app = createApp({
        config,
        logger: createLogger(config),
        access: { db, client, store, binding, dummyHash: await makeDummyHash(), now: Date.now },
      });
      const first = request.agent(app);
      const second = request.agent(app);
      const firstBootstrap = await first.get('/api/v1/auth/csrf').set('Origin', origin).expect(200);
      const secondBootstrap = await second
        .get('/api/v1/auth/csrf')
        .set('Origin', origin)
        .expect(200);
      const firstLogin = await first
        .post('/api/v1/auth/login')
        .set('Origin', origin)
        .set(csrf, firstBootstrap.body.data.csrfToken as string)
        .send({ email, password })
        .expect(200);
      const secondLogin = await second
        .post('/api/v1/auth/login')
        .set('Origin', origin)
        .set(csrf, secondBootstrap.body.data.csrfToken as string)
        .send({ email, password })
        .expect(200);
      expect(await db.collection('sessions').countDocuments()).toBe(2);
      await first
        .post('/api/v1/auth/logout')
        .set('Origin', origin)
        .set(csrf, firstLogin.body.data.csrfToken as string)
        .send({})
        .expect(204);
      expect(await db.collection('sessions').countDocuments()).toBe(1);
      await second.get('/api/v1/me').expect(200);
      await first
        .post('/api/v1/demo/receipts')
        .set('Origin', origin)
        .set(csrf, firstLogin.body.data.csrfToken as string)
        .send({})
        .expect(403);
      await second
        .post('/api/v1/demo/receipts')
        .set('Origin', origin)
        .set(csrf, secondLogin.body.data.csrfToken as string)
        .send({})
        .expect(403);

      expect(await inspectOwnerEligibility(db, binding)).toMatchObject({
        status: 'active',
        authVersion: '1',
      });
      expect(await changeOwnerEligibility(client, db, binding, 'disable', '1')).toBe('2');
      await second.get('/api/v1/me').expect(401);
      expect(await db.collection('sessions').countDocuments()).toBe(0);
      const deniedBootstrap = await second
        .get('/api/v1/auth/csrf')
        .set('Origin', origin)
        .expect(200);
      await second
        .post('/api/v1/auth/login')
        .set('Origin', origin)
        .set(csrf, deniedBootstrap.body.data.csrfToken as string)
        .send({ email, password })
        .expect(401);
      expect(await changeOwnerEligibility(client, db, binding, 'reactivate', '2')).toBe('3');
      const revivedBootstrap = await second
        .get('/api/v1/auth/csrf')
        .set('Origin', origin)
        .expect(200);
      await second
        .post('/api/v1/auth/login')
        .set('Origin', origin)
        .set(csrf, revivedBootstrap.body.data.csrfToken as string)
        .send({ email, password })
        .expect(200);
      expect(
        evaluateDowngrade({
          plan: 'pro',
          activeWarehouses: 0,
          unfinishedTransfers: { draft: 0, inTransit: 0, total: 0 },
        }).state,
      ).toBe('blocked');
      expect(
        evaluateDowngrade({
          plan: 'pro',
          activeWarehouses: 1,
          unfinishedTransfers: { draft: 1, inTransit: 0, total: 1 },
        }).reasons,
      ).toContain('unfinishedTransfers');
      expect(canAdmitWarehouse('starter', 0)).toBe(true);
      expect(canAdmitWarehouse('starter', 1)).toBe(false);
      expect(canAdmitTransfer('starter')).toBe(false);
      expect(canAdmitTransfer('pro')).toBe(true);

      const upgraded = await second
        .post('/api/v1/billing/change-plan')
        .set('Origin', origin)
        .set(
          csrf,
          (await second.get('/api/v1/auth/csrf').set('Origin', origin)).body.data
            .csrfToken as string,
        )
        .send({ plan: 'pro', expectedRevision: '1' })
        .expect(200);
      expect(upgraded.body.data.plan).toBe('pro');
      const zeroWarehouse = await second
        .post('/api/v1/billing/change-plan')
        .set('Origin', origin)
        .set(
          csrf,
          (await second.get('/api/v1/auth/csrf').set('Origin', origin)).body.data
            .csrfToken as string,
        )
        .send({ plan: 'starter', expectedRevision: '2' })
        .expect(409);
      expect(zeroWarehouse.body.code).toBe('DOWNGRADE_BLOCKED');
      expect(
        zeroWarehouse.body.context.groups.some(
          (group: { category: string }) => group.category === 'activeWarehouseCount',
        ),
      ).toBe(true);
      // Labeled pure-policy vector: unfinished transfer blockers without fabricated history.
      expect(
        evaluateDowngrade({
          plan: 'pro',
          activeWarehouses: 1,
          unfinishedTransfers: { draft: 1, inTransit: 1, total: 2 },
        }),
      ).toEqual({ state: 'blocked', reasons: ['unfinishedTransfers'] });
    });
  });
});

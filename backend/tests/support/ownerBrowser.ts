import { randomBytes } from 'node:crypto';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { ObjectId } from 'mongodb';
import { createApp } from '../../src/app.js';
import { loadConfig } from '../../src/config/env.js';
import { LOCAL_REPLICA_URI } from '../../src/infrastructure/database/target.js';
import { createLogger } from '../../src/infrastructure/logging/logger.js';
import { createMongoSessionStore } from '../../src/infrastructure/sessions/mongoSessionStore.js';
import { makeDummyHash } from '../../src/modules/auth/credentials.js';
import { provisionOwner } from '../../src/modules/auth/provisionOwner.js';
import { setupVerifiedSchema } from '../../src/scripts/database/setupDatabase.js';
import { withRawClient } from './replicaSet.js';

const web = fileURLToPath(new URL('../../../frontend/dist/', import.meta.url));

export async function withOwnerBrowser(
  work: (fixture: { origin: string; email: string; password: string }) => Promise<void>,
) {
  await withRawClient(async (client, db, { target }) => {
    await setupVerifiedSchema(db, 'apply');
    const binding = {
      userId: new ObjectId(target.ownerUserId),
      workspaceId: new ObjectId(target.privateWorkspaceId),
    };
    const email = 'browser-owner@example.test';
    const password = randomBytes(24).toString('base64url');
    await provisionOwner(
      client,
      db,
      binding,
      {
        email,
        ownerName: 'Synthetic Owner',
        workspaceName: 'Synthetic Workspace',
        timezone: 'UTC',
        currency: { code: 'INR', minorUnit: 2 },
      },
      password,
    );
    const store = createMongoSessionStore({ client, dbName: db.databaseName, ttlSeconds: 28_800 });
    const dummyHash = await makeDummyHash();
    const server = createServer();
    await new Promise<void>((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', () => resolve());
    });
    try {
      const address = server.address();
      if (!address || typeof address === 'string')
        throw new Error('The isolated browser address is unavailable');
      const origin = 'http://127.0.0.1:' + address.port;
      const config = loadConfig({
        NODE_ENV: 'test',
        STOCKROOM_ENVIRONMENT: 'test',
        STOCKROOM_ORIGIN: origin,
        PORT: String(address.port),
        STOCKROOM_SERVE_MODE: 'open',
        STOCKROOM_MONGODB_URI: LOCAL_REPLICA_URI,
        STOCKROOM_DB_NAME: db.databaseName,
        STOCKROOM_PRIVATE_WORKSPACE_ID: target.privateWorkspaceId,
        STOCKROOM_OWNER_USER_ID: target.ownerUserId,
        STOCKROOM_SESSION_SECRETS: JSON.stringify([randomBytes(32).toString('base64url')]),
        STOCKROOM_LOG_LEVEL: 'error',
      });
      const api = createApp({
        config,
        logger: createLogger(config),
        access: { client, db, binding, store, dummyHash, now: Date.now },
      });
      const app = express();
      app.use((req, res, next) => {
        if (req.path === '/api' || req.path.startsWith('/api/')) api(req, res);
        else next();
      });
      app.use(express.static(web));
      app.get(/^(?:\/login|\/app(?:\/.*)?|\/demo(?:\/.*)?)$/, (_req, res) =>
        res.sendFile('index.html', { root: web }),
      );
      server.on('request', app);
      await work({ origin, email, password });
    } finally {
      await new Promise<void>((resolve, reject) => {
        const deadline = setTimeout(() => {
          server.closeAllConnections();
          // Reject so the outer capability-owned harness retains the target and
          // drains database work; forced HTTP closure cannot establish rollback.
          reject(new Error('Browser fixture shutdown did not settle; retain the owned target'));
        }, 5_000);
        server.close((error) => {
          clearTimeout(deadline);
          if (error) reject(error);
          else resolve();
        });
        server.closeIdleConnections();
      });
    }
  });
}

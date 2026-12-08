import { spawn, type ChildProcess } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { ObjectId } from 'mongodb';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { LOCAL_REPLICA_URI } from '../../src/infrastructure/database/target.js';
import { provisionOwner } from '../../src/modules/auth/provisionOwner.js';
import { setupVerifiedSchema } from '../../src/scripts/database/setupDatabase.js';
import { withRawClient } from '../support/replicaSet.js';

const entrypoint = fileURLToPath(new URL('../../dist/server.js', import.meta.url));

async function findPort() {
  const listener = createServer();
  try {
    await new Promise<void>((resolve, reject) => {
      listener.once('error', reject);
      listener.listen(0, '127.0.0.1', resolve);
    });
    const address = listener.address();
    if (!address || typeof address === 'string') throw new Error('Could not allocate a test port');
    return address.port;
  } finally {
    listener.close();
  }
}

async function ready(child: ChildProcess, origin: string) {
  for (let attempt = 0; attempt < 80; ++attempt) {
    if (child.exitCode !== null || child.signalCode !== null)
      throw new Error('The isolated runtime exited');
    try {
      const response = await fetch(origin + '/api/v1/health', { signal: AbortSignal.timeout(500) });
      if (response.status === 200) return;
    } catch {
      // The test process is still opening its verified dependencies.
    }
    await delay(100);
  }
  throw new Error('The isolated runtime did not become ready');
}

async function stop(child: ChildProcess) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  const exit = once(child, 'exit');
  child.kill('SIGTERM');
  await exit;
}

describe('compiled owner runtime', () => {
  it('keeps an eligible persisted session across a stopped and restarted process', async () => {
    await withRawClient(async (client, db, { target }) => {
      await setupVerifiedSchema(db, 'apply');
      const email = 'runtime-owner@example.test';
      const password = randomBytes(24).toString('base64url');
      await provisionOwner(
        client,
        db,
        {
          userId: new ObjectId(target.ownerUserId),
          workspaceId: new ObjectId(target.privateWorkspaceId),
        },
        {
          email,
          ownerName: 'Runtime Owner',
          workspaceName: 'Runtime Workspace',
          timezone: 'UTC',
          currency: { code: 'INR', minorUnit: 2 },
        },
        password,
      );

      const port = await findPort();
      const origin = 'http://127.0.0.1:' + port;
      const env = Object.fromEntries(
        Object.entries(process.env).filter(([key]) => !/^STOCKROOM_/i.test(key)),
      );
      Object.assign(env, {
        NODE_ENV: 'test',
        STOCKROOM_ENVIRONMENT: 'test',
        STOCKROOM_ORIGIN: origin,
        PORT: String(port),
        STOCKROOM_SERVE_MODE: 'open',
        STOCKROOM_MONGODB_URI: LOCAL_REPLICA_URI,
        STOCKROOM_DB_NAME: db.databaseName,
        STOCKROOM_PRIVATE_WORKSPACE_ID: target.privateWorkspaceId,
        STOCKROOM_OWNER_USER_ID: target.ownerUserId,
        STOCKROOM_SESSION_SECRETS: JSON.stringify([randomBytes(32).toString('base64url')]),
        STOCKROOM_LOG_LEVEL: 'error',
      });
      function start() {
        return spawn(process.execPath, [entrypoint], { env, windowsHide: true, stdio: 'ignore' });
      }
      let processUnderTest = start();
      try {
        await ready(processUnderTest, origin);
        const agent = request.agent(origin);
        const bootstrap = await agent.get('/api/v1/auth/csrf').set('Origin', origin).expect(200);
        const login = await agent
          .post('/api/v1/auth/login')
          .set('Origin', origin)
          .set('X-CSRF-Token', bootstrap.body.data.csrfToken as string)
          .send({ email, password })
          .expect(200);
        const expiration = login.body.data.expiresAt as string;
        await stop(processUnderTest);
        processUnderTest = start();
        await ready(processUnderTest, origin);
        const me = await agent.get('/api/v1/me').expect(200);
        expect(me.body.data.sessionExpiresAt).toBe(expiration);
        await agent
          .post('/api/v1/auth/logout')
          .set('Origin', origin)
          .set('X-CSRF-Token', login.body.data.csrfToken as string)
          .send({})
          .expect(204);
        await agent.get('/api/v1/me').expect(401);
      } finally {
        await stop(processUnderTest);
      }
    });
  });
});

import { describe, expect, it } from 'vitest';
import { withRawClient } from '../support/replicaSet.js';
import { createMongoSessionStore } from '../../src/infrastructure/sessions/mongoSessionStore.js';
import { probeDatabaseReachable } from '../../src/infrastructure/database/health.js';

describe('session store and health boundary', () => {
  it('creates sessions collection with TTL metadata via connect-mongo', async () => {
    await withRawClient(async (client, db) => {
      const health = await probeDatabaseReachable(db);
      expect(health.reachable).toBe(true);

      const store = createMongoSessionStore({
        client,
        dbName: db.databaseName,
        ttlSeconds: 600,
      });

      await new Promise<void>((resolve, reject) => {
        store.set(
          'foundation-session-id',
          {
            cookie: { originalMaxAge: 600_000 },
            kind: 'anonymous',
          } as never,
          (err) => (err ? reject(err) : resolve()),
        );
      });

      const indexes = await db.collection('sessions').indexes();
      const ttl = indexes.find((idx) => idx.name === 'expires_1' || idx.key?.expires === 1);
      expect(ttl).toBeTruthy();
      expect(ttl?.expireAfterSeconds).toBe(0);

      await new Promise<void>((resolve, reject) => {
        store.destroy('foundation-session-id', (err) => (err ? reject(err) : resolve()));
      });
    });
  });
});

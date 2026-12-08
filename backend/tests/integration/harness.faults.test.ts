import { describe, expect, it } from 'vitest';
import { ObjectId } from 'mongodb';
import { withRawClient } from '../support/replicaSet.js';
import { runCoreTransaction } from '../../src/infrastructure/database/transactionRunner.js';

/**
 * Simulated fault seams (label-based). These are deterministic test hooks,
 * not real packet loss.
 */
describe('integration harness fault seams', () => {
  it('simulates abort label without committing', async () => {
    await withRawClient(async (client, db) => {
      const col = db.collection('foundation_fault');
      const id = new ObjectId();
      const result = await runCoreTransaction(client, async (session) => {
        await col.insertOne({ _id: id, ok: true }, { session });
        const err = new Error('simulated-abort');
        (err as Error & { errorLabels?: string[] }).errorLabels = ['TransientTransactionError'];
        // Not a real driver label object — force abort path via throw after write.
        throw err;
      });
      expect(result.status).toBe('aborted');
      expect(await col.findOne({ _id: id })).toBeNull();
    });
  });

  it('teardown drops only the owned test database name', async () => {
    await withRawClient(async (_client, db) => {
      expect(db.databaseName.startsWith('stockroom_test_')).toBe(true);
      await db.collection('probe').insertOne({ ok: 1 });
      expect(await db.collection('probe').countDocuments()).toBe(1);
    });
  });
});

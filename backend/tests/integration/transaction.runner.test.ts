import { describe, expect, it } from 'vitest';
import { ObjectId } from 'mongodb';
import { withRawClient } from '../support/replicaSet.js';
import { runCoreTransaction } from '../../src/infrastructure/database/transactionRunner.js';
import {
  assertQty,
  conditionalUpdateOne,
} from '../../src/infrastructure/database/checkedPrimitives.js';

describe('Core transaction runner', () => {
  it('commits a same-session write', async () => {
    await withRawClient(async (client, db) => {
      const col = db.collection('foundation_tx');
      const id = new ObjectId();
      const result = await runCoreTransaction(client, async (session) => {
        await col.insertOne({ _id: id, value: 1, revision: 1n }, { session });
        return id;
      });
      expect(result.status).toBe('committed');
      const doc = await col.findOne({ _id: id });
      expect(doc?.value).toBe(1);
    });
  });

  it('aborts and leaves no partial insert', async () => {
    await withRawClient(async (client, db) => {
      const col = db.collection('foundation_tx_abort');
      const id = new ObjectId();
      const result = await runCoreTransaction(client, async (session) => {
        await col.insertOne({ _id: id, value: 1 }, { session });
        throw new Error('forced-abort');
      });
      expect(result.status).toBe('aborted');
      const doc = await col.findOne({ _id: id });
      expect(doc).toBeNull();
    });
  });

  it('surfaces unique conflict without duplicate row', async () => {
    await withRawClient(async (client, db) => {
      const col = db.collection('foundation_tx_unique');
      await col.createIndex({ key: 1 }, { unique: true });
      await col.insertOne({ key: 'only', n: 1 });
      const result = await runCoreTransaction(client, async (session) => {
        await col.insertOne({ key: 'only', n: 2 }, { session });
        return true;
      });
      expect(result.status).toBe('aborted');
      expect(await col.countDocuments({ key: 'only' })).toBe(1);
    });
  });

  it('checked conditional update respects revision', async () => {
    await withRawClient(async (client, db) => {
      const col = db.collection('foundation_tx_rev');
      const id = new ObjectId();
      await col.insertOne({ _id: id, revision: 1n, onHand: 5n });
      const result = await runCoreTransaction(client, async (session) => {
        assertQty(5n);
        const first = await conditionalUpdateOne(
          col,
          { _id: id },
          1n,
          { $set: { revision: 2n, onHand: 4n } },
          session,
        );
        expect(first.matched).toBe(true);
        const stale = await conditionalUpdateOne(
          col,
          { _id: id },
          1n,
          { $set: { revision: 3n } },
          session,
        );
        expect(stale.matched).toBe(false);
        return true;
      });
      expect(result.status).toBe('committed');
      const doc = await col.findOne({ _id: id });
      expect(Number(doc?.revision)).toBe(2);
    });
  });
});

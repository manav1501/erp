import { describe, expect, it, vi } from 'vitest';
import { performance } from 'node:perf_hooks';
import { setTimeout as delay } from 'node:timers/promises';
import { MongoRuntimeError, ObjectId } from 'mongodb';
import { withRawClient } from '../support/replicaSet.js';
import { runCoreTransaction } from '../../src/infrastructure/database/transactionRunner.js';
import {
  assertQty,
  conditionalUpdateOne,
} from '../../src/infrastructure/database/checkedPrimitives.js';

describe('Core transaction runner', () => {
  it('cannot dispatch a commit after the shared body deadline', async () => {
    await withRawClient(async (client, db) => {
      const collection = db.collection('deadline_probe');
      const id = new ObjectId();
      const session = client.startSession();
      const commit = vi.spyOn(session, 'commitTransaction');
      const start = vi.spyOn(client, 'startSession').mockReturnValueOnce(session);
      try {
        const result = await runCoreTransaction(
          client,
          async (current) => {
            await collection.insertOne({ _id: id }, { session: current });
            await delay(300);
          },
          { admittedAt: performance.now() - 7800 },
        );
        expect(result).toMatchObject({ status: 'aborted', attempts: 1 });
        expect(commit).not.toHaveBeenCalled();
        expect(await collection.countDocuments({ _id: id })).toBe(0);
      } finally {
        start.mockRestore();
        commit.mockRestore();
      }
    });
  });

  it('preserves ambiguity when commit was applied and the next acknowledgment fails', async () => {
    await withRawClient(async (client, db) => {
      const collection = db.collection('unknown_probe');
      const id = new ObjectId();
      const session = client.startSession();
      const commit = session.commitTransaction.bind(session);
      const commitSpy = vi
        .spyOn(session, 'commitTransaction')
        .mockImplementationOnce(async () => {
          await commit();
          const lost = new MongoRuntimeError('test suppressed commit acknowledgment');
          lost.addErrorLabel('UnknownTransactionCommitResult');
          throw lost;
        })
        .mockRejectedValueOnce(new MongoRuntimeError('test no confirmable response'));
      const start = vi.spyOn(client, 'startSession').mockReturnValueOnce(session);
      const body = vi.fn(async (current: typeof session) => {
        await collection.insertOne({ _id: id }, { session: current });
      });
      try {
        expect(await runCoreTransaction(client, body)).toMatchObject({
          status: 'unknown',
          attempts: 1,
        });
        expect(body).toHaveBeenCalledTimes(1);
        expect(commitSpy).toHaveBeenCalledTimes(2);
        expect(await collection.countDocuments({ _id: id })).toBe(1);
      } finally {
        start.mockRestore();
        commitSpy.mockRestore();
      }
    });
  });

  it('retries a definitely aborted body with a fresh session', async () => {
    await withRawClient(async (client, db) => {
      const collection = db.collection('retry_probe');
      const id = new ObjectId();
      const sessions = new Set();
      const result = await runCoreTransaction(client, async (session, remainingMs) => {
        sessions.add(session);
        await collection.insertOne({ _id: id }, { session, timeoutMS: remainingMs() });
        if (sessions.size === 1) {
          const fault = new MongoRuntimeError('test transient body');
          fault.addErrorLabel('TransientTransactionError');
          throw fault;
        }
      });
      expect(result).toMatchObject({ status: 'committed', attempts: 2 });
      expect(sessions.size).toBe(2);
      expect(await collection.countDocuments({ _id: id })).toBe(1);
    });
  });

  it('retries an ambiguous commit on the same session without repeating the body', async () => {
    await withRawClient(async (client, db) => {
      const collection = db.collection('commit_probe');
      const id = new ObjectId();
      const session = client.startSession();
      const commit = session.commitTransaction.bind(session);
      const commitSpy = vi.spyOn(session, 'commitTransaction').mockImplementationOnce(async () => {
        await commit();
        const lost = new MongoRuntimeError('test suppressed commit acknowledgment');
        lost.addErrorLabel('UnknownTransactionCommitResult');
        throw lost;
      });
      const start = vi.spyOn(client, 'startSession').mockReturnValueOnce(session);
      const body = vi.fn(async (current: typeof session) => {
        await collection.insertOne({ _id: id }, { session: current });
      });
      try {
        expect(await runCoreTransaction(client, body)).toMatchObject({
          status: 'committed',
          attempts: 1,
        });
        expect(commitSpy).toHaveBeenCalledTimes(2);
        expect(body).toHaveBeenCalledExactlyOnceWith(session, expect.any(Function));
        expect(await collection.countDocuments({ _id: id })).toBe(1);
      } finally {
        start.mockRestore();
        commitSpy.mockRestore();
      }
    });
  });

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
      const result = await runCoreTransaction(client, async (session, remaining) => {
        assertQty(5n);
        const first = await conditionalUpdateOne(
          col,
          { _id: id },
          1n,
          { $set: { revision: 2n, onHand: 4n } },
          { session, remaining },
        );
        expect(first.matched).toBe(true);
        const stale = await conditionalUpdateOne(
          col,
          { _id: id },
          1n,
          { $set: { revision: 3n } },
          { session, remaining },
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

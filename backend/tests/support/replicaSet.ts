import { performance } from 'node:perf_hooks';
import { randomBytes } from 'node:crypto';
import { MongoClient, ObjectId, type Db } from 'mongodb';
import { STOCKROOM_MONGO_CLIENT_OPTIONS } from '../../src/infrastructure/database/client.js';
import {
  drainCoreTransactions,
  hasUncertainTransactions,
} from '../../src/infrastructure/database/transactionRunner.js';
import {
  LOCAL_REPLICA_URI,
  TEST_RUN_COLLECTION,
  parseLocalTarget,
  targetFingerprint,
  testRunDigest,
  verifyLocalPrimary,
  verifyTestRun,
  type LocalTarget,
} from '../../src/infrastructure/database/target.js';

async function withinStage<T>(work: Promise<T>, deadline: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      work,
      new Promise<never>((_resolve, reject) => {
        timer = setTimeout(
          () =>
            reject(new Error('Owned resource cleanup did not settle; retain the isolated target')),
          Math.max(0, deadline - performance.now()),
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

type TestRun = {
  target: LocalTarget;
  fingerprint: string;
  capability: string;
  own: (close: () => Promise<void>) => void;
  retain: () => void;
};

export async function withRawClient<T>(
  work: (client: MongoClient, db: Db, run: TestRun) => Promise<T>,
): Promise<T> {
  const target = parseLocalTarget({
    environment: 'test',
    host: '127.0.0.1:27017',
    replicaSet: 'stockroom-local',
    database: `stockroom_test_${randomBytes(16).toString('hex')}`,
    privateWorkspaceId: new ObjectId().toHexString(),
    ownerUserId: new ObjectId().toHexString(),
    demoWorkspaceId: new ObjectId().toHexString(),
  });
  const capability = randomBytes(32).toString('hex');
  const fingerprint = targetFingerprint(target);
  // Test listeners inspect command timing without recording command payloads.
  const client = new MongoClient(LOCAL_REPLICA_URI, {
    ...STOCKROOM_MONGO_CLIENT_OPTIONS,
    monitorCommands: true,
  });
  const db = client.db(target.database);
  const resources: Array<() => Promise<void>> = [];
  let retained = false;
  let succeeded = false;

  try {
    await client.connect();
    await verifyLocalPrimary(db, target);
    if (await db.listCollections().hasNext()) {
      throw new Error('Generated integration database is already occupied');
    }
    const marker = await db.createCollection(TEST_RUN_COLLECTION);
    await marker.insertOne({ fingerprint, capabilityDigest: testRunDigest(capability) });
    await verifyTestRun(db, target, capability);
    try {
      // The callback owns its application/processes and awaits shutdown before returning.
      const result = await work(client, db, {
        target,
        fingerprint,
        capability,
        own: (close) => {
          resources.push(close);
        },
        retain: () => {
          retained = true;
        },
      });
      succeeded = true;
      return result;
    } finally {
      const cleanupDeadline = performance.now() + 60_000;
      for (const close of resources.reverse()) {
        if (performance.now() >= cleanupDeadline) {
          retained = true;
          break;
        }
        try {
          await withinStage(close(), cleanupDeadline);
        } catch {
          retained = true;
        }
      }
      try {
        await withinStage(drainCoreTransactions(client), cleanupDeadline);
      } catch {
        retained = true;
      }
      await verifyTestRun(db, target, capability);
      if (succeeded && !retained && !hasUncertainTransactions(client)) await db.dropDatabase();
      else
        console.error(
          `Retained isolated database ${target.database}; cleanup requires outcome and ownership review.`,
        );
    }
  } finally {
    await withinStage(client.close(), performance.now() + 60_000);
  }
}

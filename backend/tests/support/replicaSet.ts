import { randomBytes } from 'node:crypto';
import { MongoClient, ObjectId, type Db } from 'mongodb';
import { STOCKROOM_MONGO_CLIENT_OPTIONS } from '../../src/infrastructure/database/client.js';
import { drainCoreTransactions } from '../../src/infrastructure/database/transactionRunner.js';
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

type TestRun = {
  target: LocalTarget;
  fingerprint: string;
  capability: string;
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
  const client = new MongoClient(LOCAL_REPLICA_URI, STOCKROOM_MONGO_CLIENT_OPTIONS);
  const db = client.db(target.database);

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
      return await work(client, db, { target, fingerprint, capability });
    } finally {
      await drainCoreTransactions(client);
      await verifyTestRun(db, target, capability);
      await db.dropDatabase();
    }
  } finally {
    await client.close();
  }
}

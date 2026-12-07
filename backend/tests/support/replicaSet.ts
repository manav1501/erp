import { randomBytes } from 'node:crypto';
import { MongoClient, type Db } from 'mongodb';
import {
  connectDatabase,
  disconnectDatabase,
  type DatabaseHandles,
} from '../../src/infrastructure/database/client.js';
import { registerAllModels } from '../../src/infrastructure/database/registerModels.js';

const DEFAULT_URI = 'mongodb://127.0.0.1:27017/?replicaSet=stockroom-local&directConnection=true';

export function createTestDbName(): string {
  return `stockroom_test_${randomBytes(16).toString('hex')}`;
}

export async function openTestDatabase(options?: {
  uri?: string;
  dbName?: string;
}): Promise<DatabaseHandles & { dbName: string }> {
  const uri = options?.uri ?? process.env.STOCKROOM_MONGODB_URI ?? DEFAULT_URI;
  const dbName = options?.dbName ?? createTestDbName();
  const handles = await connectDatabase({ uri, dbName });
  registerAllModels(handles.mongooseConnection);
  return { ...handles, dbName };
}

export async function dropAndClose(handles: DatabaseHandles & { dbName: string }): Promise<void> {
  try {
    await handles.db.dropDatabase();
  } finally {
    await disconnectDatabase(handles);
  }
}

export async function withRawClient<T>(
  work: (client: MongoClient, db: Db) => Promise<T>,
  options?: { uri?: string; dbName?: string },
): Promise<T> {
  const uri = options?.uri ?? process.env.STOCKROOM_MONGODB_URI ?? DEFAULT_URI;
  const dbName = options?.dbName ?? createTestDbName();
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 5000,
  });
  await client.connect();
  const db = client.db(dbName);
  try {
    return await work(client, db);
  } finally {
    await db.dropDatabase().catch(() => undefined);
    await client.close();
  }
}

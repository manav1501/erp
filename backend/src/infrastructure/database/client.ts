import mongoose, { type ConnectOptions, type Connection } from 'mongoose';
import type { MongoClient, MongoClientOptions, Db, ClientSession } from 'mongodb';

export const STOCKROOM_MONGO_CLIENT_OPTIONS = {
  maxPoolSize: 10,
  minPoolSize: 0,
  maxConnecting: 2,
  maxIdleTimeMS: 60_000,
  waitQueueTimeoutMS: 1_000,
  serverSelectionTimeoutMS: 2_000,
  connectTimeoutMS: 5_000,
  socketTimeoutMS: 10_000,
  retryWrites: true,
  retryReads: true,
} as const satisfies MongoClientOptions;

export type DatabaseHandles = {
  mongooseConnection: Connection;
  mongoClient: MongoClient;
  db: Db;
};

export type ConnectDatabaseInput = {
  uri: string;
  dbName: string;
};

/**
 * Connects one Mongoose connection and exposes its underlying MongoClient/Db.
 * Importing this module never opens sockets; call connectDatabase explicitly.
 */
export async function connectDatabase(input: ConnectDatabaseInput): Promise<DatabaseHandles> {
  const options: ConnectOptions = {
    ...STOCKROOM_MONGO_CLIENT_OPTIONS,
    dbName: input.dbName,
    autoIndex: false,
    bufferCommands: false,
  };

  const mongooseConnection = mongoose.createConnection(input.uri, options);
  await mongooseConnection.asPromise();

  const mongoClient = mongooseConnection.getClient() as unknown as MongoClient;
  const db = mongoClient.db(input.dbName);

  return { mongooseConnection, mongoClient, db };
}

export async function disconnectDatabase(handles: DatabaseHandles): Promise<void> {
  await handles.mongooseConnection.close(false);
}

export type SessionContext = {
  session: ClientSession;
};

/**
 * Provides an explicit ClientSession for sequential same-session reads/writes.
 * Does not start a transaction; the Core runner owns transaction lifecycle.
 */
export async function withClientSession<T>(
  client: MongoClient,
  work: (ctx: SessionContext) => Promise<T>,
): Promise<T> {
  const session = client.startSession();
  try {
    return await work({ session });
  } finally {
    await session.endSession();
  }
}

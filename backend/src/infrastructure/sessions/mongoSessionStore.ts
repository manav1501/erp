import MongoStore from 'connect-mongo';
import type { MongoClient } from 'mongodb';

export type CreateSessionStoreInput = {
  client: MongoClient;
  dbName: string;
  /** Absolute authenticated session lifetime in seconds (D29/D12). */
  ttlSeconds: number;
};

/**
 * connect-mongo 6 adapter against the shared MongoClient (D29 section 14).
 * stringify:true, timestamps:false, touchAfter:0, native TTL.
 */
export function createMongoSessionStore(input: CreateSessionStoreInput) {
  return MongoStore.create({
    client: input.client,
    dbName: input.dbName,
    collectionName: 'sessions',
    stringify: true,
    touchAfter: 0,
    ttl: input.ttlSeconds,
    autoRemove: 'native',
  });
}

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
  const store = MongoStore.create({
    client: input.client,
    dbName: input.dbName,
    collectionName: 'sessions',
    stringify: true,
    touchAfter: 0,
    ttl: input.ttlSeconds,
    autoRemove: 'native',
  });
  const touch = store.touch.bind(store);
  store.touch = (id, data, done) => {
    if (!data.expiresAt) return touch(id, data, done);
    // express-session resets its in-memory Cookie before calling touch.
    return touch(
      id,
      { ...data, cookie: { ...data.cookie, expires: new Date(data.expiresAt) } },
      done,
    );
  };
  return store;
}

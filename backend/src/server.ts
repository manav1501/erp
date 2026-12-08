import { loadConfig } from './config/env.js';
import { createApp } from './app.js';
import { createLogger } from './infrastructure/logging/logger.js';
import { ObjectId } from 'mongodb';
import { connectDatabase, disconnectDatabase } from './infrastructure/database/client.js';
import { drainCoreTransactions } from './infrastructure/database/transactionRunner.js';
import { createMongoSessionStore } from './infrastructure/sessions/mongoSessionStore.js';
import { makeDummyHash } from './modules/auth/credentials.js';
import { readCurrentOwner } from './modules/auth/ownerRepository.js';
import { setupVerifiedSchema } from './scripts/database/setupDatabase.js';
import { readSecret } from './scripts/ownerCommand.js';

/**
 * Process entry. Explicit startup only — no implicit schema/seed/reset.
 * Connected DB/session wiring is established in P01-S02 / P02.
 */
async function main(): Promise<void> {
  const environment = { ...process.env };
  for (const name of ['STOCKROOM_MONGODB_URI', 'STOCKROOM_SESSION_SECRETS']) {
    if (environment[name + '_FILE'] !== undefined) {
      environment[name] = await readSecret(name, environment);
      delete environment[name + '_FILE'];
    }
  }
  const config = loadConfig(environment);
  const logger = createLogger(config);
  const uri = config.STOCKROOM_MONGODB_URI;
  const dbName = config.STOCKROOM_DB_NAME;
  // Open mode always connects. Maintenance probes when a URI is configured, then releases it.
  const needsDatabase = config.STOCKROOM_SERVE_MODE === 'open' || Boolean(uri && dbName);
  type Connected = NonNullable<Awaited<ReturnType<typeof connectDatabase>>>;
  let liveDb: Connected | undefined;
  let access;
  if (needsDatabase) {
    const db = await connectDatabase({ uri: uri!, dbName: dbName! });
    try {
      await setupVerifiedSchema(db.db, 'verify');
      if (config.STOCKROOM_SERVE_MODE === 'open') {
        const binding = {
          workspaceId: new ObjectId(config.STOCKROOM_PRIVATE_WORKSPACE_ID!),
          userId: new ObjectId(config.STOCKROOM_OWNER_USER_ID!),
        };
        if (!(await readCurrentOwner(db.db, binding)))
          throw new Error('Configured owner access is unavailable');
        const store = createMongoSessionStore({
          client: db.mongoClient,
          dbName: db.db.databaseName,
          ttlSeconds: 8 * 60 * 60,
        });
        await new Promise<void>((resolve, reject) =>
          store.get('startup-readiness', (error) => (error ? reject(error) : resolve())),
        );
        access = {
          client: db.mongoClient,
          db: db.db,
          binding,
          store,
          dummyHash: await makeDummyHash(),
          now: Date.now,
        };
        liveDb = db;
      } else {
        await db.db.command({ ping: 1 });
        await disconnectDatabase(db);
      }
    } catch (error) {
      if (!liveDb) await disconnectDatabase(db).catch(() => undefined);
      throw error;
    }
  }
  const app = createApp(access ? { config, logger, access } : { config, logger });

  const host =
    config.STOCKROOM_ENVIRONMENT === 'local' || config.STOCKROOM_ENVIRONMENT === 'test'
      ? '127.0.0.1'
      : '0.0.0.0';
  const server = app.listen(config.PORT, host, () => {
    logger.info(
      {
        host,
        port: config.PORT,
        mode: config.STOCKROOM_SERVE_MODE,
        environment: config.STOCKROOM_ENVIRONMENT,
      },
      'API listening',
    );
  });

  const shutdown = (signal: string) => {
    logger.info({ signal }, 'Shutting down');
    server.close(() => {
      void (async () => {
        if (liveDb) {
          await drainCoreTransactions(liveDb.mongoClient);
          await disconnectDatabase(liveDb);
        }
      })().catch(() => {
        process.exitCode = 1;
      });
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

main().catch(() => {
  console.error(
    'Stockroom startup could not complete. Check the runtime configuration and database readiness.',
  );
  process.exitCode = 1;
});

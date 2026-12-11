import { requireReleaseAssets } from './http/releaseAssets.js';
import type { AccessDependencies } from './modules/auth/accessRoutes.js';
import { verifyDemoBinding } from './modules/demo/demoObservation.js';
import { loadConfig } from './config/env.js';
import { createApp } from './app.js';
import { createLogger } from './infrastructure/logging/logger.js';
import { ObjectId } from 'mongodb';
import { connectDatabase, disconnectDatabase } from './infrastructure/database/client.js';
import { drainCoreTransactions } from './infrastructure/database/transactionRunner.js';
import { drainReportExports } from './modules/reports/reportExport.js';
import { createMongoSessionStore } from './infrastructure/sessions/mongoSessionStore.js';
import { makeDummyHash } from './modules/auth/credentials.js';
import { readCurrentOwner } from './modules/auth/ownerRepository.js';
import { setupVerifiedSchema } from './scripts/database/setupDatabase.js';
import { readSecret } from './scripts/ownerCommand.js';
import { RuntimeReadiness } from './infrastructure/database/health.js';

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
  requireReleaseAssets(config);
  const logger = createLogger(config);
  const uri = config.STOCKROOM_MONGODB_URI;
  const dbName = config.STOCKROOM_DB_NAME;
  // Open mode always connects. Maintenance probes when a URI is configured, then releases it.
  const needsDatabase = config.STOCKROOM_SERVE_MODE === 'open' || Boolean(uri && dbName);
  type Connected = NonNullable<Awaited<ReturnType<typeof connectDatabase>>>;
  let liveDb: Connected | undefined;
  let access: Omit<AccessDependencies, 'config'> | undefined;
  if (needsDatabase) {
    const db = await connectDatabase({ uri: uri!, dbName: dbName! });
    try {
      if (config.STOCKROOM_SERVE_MODE === 'open') {
        await setupVerifiedSchema(db.db, 'verify');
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
        if (config.STOCKROOM_DEMO_ENABLED && !(await verifyDemoBinding(access, config)))
          logger.warn('Configured sample is unavailable; private access remains independent.');
        liveDb = db;
      } else {
        await db.db.command({ ping: 1 });
        liveDb = db;
      }
    } catch (error) {
      if (!liveDb) await disconnectDatabase(db).catch(() => undefined);
      throw error;
    }
  }
  const readiness = new RuntimeReadiness(liveDb?.db);
  let app: ReturnType<typeof createApp>;
  try {
    app = createApp(access ? { config, logger, access, readiness } : { config, logger, readiness });
  } catch (error) {
    if (liveDb) {
      await drainCoreTransactions(liveDb.mongoClient);
      await disconnectDatabase(liveDb);
    }
    throw error;
  }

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
    if (readiness.draining) return;
    readiness.draining = true;
    logger.info({ signal }, 'Shutting down');
    const deadline = setTimeout(() => {
      logger.error('Shutdown deadline reached; in-flight outcomes may be unknown');
      server.closeAllConnections();
      process.exit(1);
    }, 25_000);
    const closed = new Promise<void>((resolve) => {
      server.close(() => resolve());
    });
    server.closeIdleConnections();
    void (async () => {
      await readiness.drain();
      await closed;
      await drainReportExports();
      if (liveDb) {
        await drainCoreTransactions(liveDb.mongoClient);
        await disconnectDatabase(liveDb);
      }
      clearTimeout(deadline);
    })().catch(() => {
      logger.error('Shutdown could not settle all owned resources');
      process.exitCode = 1;
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  for (const event of ['uncaughtException', 'unhandledRejection'] as const) {
    process.on(event, () => {
      process.exitCode = 1;
      logger.error({ category: event }, 'Fatal runtime failure');
      shutdown(event);
    });
  }
}

main().catch(() => {
  console.error(
    'Stockroom startup could not complete. Check the runtime configuration and database readiness.',
  );
  process.exitCode = 1;
});

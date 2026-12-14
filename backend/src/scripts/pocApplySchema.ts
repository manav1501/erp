/**
 * Local POC schema apply/verify against the runtime Atlas database (no operator descriptor).
 */
import { loadConfig } from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../infrastructure/database/client.js';
import { setupVerifiedSchema } from './database/setupDatabase.js';

async function main(): Promise<void> {
  const modeArg = process.argv.includes('--mode')
    ? process.argv[process.argv.indexOf('--mode') + 1]
    : 'apply';
  if (modeArg !== 'apply' && modeArg !== 'verify' && modeArg !== 'plan') {
    throw new Error('Use --mode plan|apply|verify');
  }
  const config = loadConfig({ ...process.env });
  if (!config.STOCKROOM_MONGODB_URI || !config.STOCKROOM_DB_NAME) {
    throw new Error('Database configuration is required');
  }
  const handles = await connectDatabase({
    uri: config.STOCKROOM_MONGODB_URI,
    dbName: config.STOCKROOM_DB_NAME,
  });
  try {
    const counts = await setupVerifiedSchema(handles.db, modeArg);
    console.log(JSON.stringify({ database: config.STOCKROOM_DB_NAME, mode: modeArg, counts }));
  } finally {
    await disconnectDatabase(handles);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Schema setup failed');
  process.exitCode = 1;
});

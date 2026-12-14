/**
 * One-shot POC bootstrap against Atlas (schema apply + owner provision).
 * Runtime stays STOCKROOM_ENVIRONMENT=local so Vite HTTP origin works.
 * Official hosted operator descriptors are not used here.
 */
import { CURRENCY_CATALOG } from '@stockroom/contracts';
import { ObjectId } from 'mongodb';
import { loadConfig } from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../infrastructure/database/client.js';
import { setupVerifiedSchema } from './database/setupDatabase.js';
import { provisionOwner } from '../modules/auth/provisionOwner.js';

async function main(): Promise<void> {
  const config = loadConfig(process.env);
  if (!config.STOCKROOM_MONGODB_URI || !config.STOCKROOM_DB_NAME) {
    throw new Error('STOCKROOM_MONGODB_URI and STOCKROOM_DB_NAME are required');
  }
  if (!config.STOCKROOM_PRIVATE_WORKSPACE_ID || !config.STOCKROOM_OWNER_USER_ID) {
    throw new Error('Owner/workspace bindings are required');
  }

  const email = process.env.POC_OWNER_EMAIL;
  const password = process.env.POC_OWNER_PASSWORD;
  const ownerName = process.env.POC_OWNER_NAME ?? 'Manav';
  const workspaceName = process.env.POC_WORKSPACE_NAME ?? 'Manav Workspace';
  const timezone = process.env.POC_WORKSPACE_TIMEZONE ?? 'Asia/Kolkata';
  if (!email || !password) throw new Error('POC_OWNER_EMAIL and POC_OWNER_PASSWORD are required');

  const handles = await connectDatabase({
    uri: config.STOCKROOM_MONGODB_URI,
    dbName: config.STOCKROOM_DB_NAME,
  });

  try {
    const schema = await setupVerifiedSchema(handles.db, 'apply');
    const outcome = await provisionOwner(
      handles.mongoClient,
      handles.db,
      {
        workspaceId: new ObjectId(config.STOCKROOM_PRIVATE_WORKSPACE_ID),
        userId: new ObjectId(config.STOCKROOM_OWNER_USER_ID),
      },
      {
        email,
        ownerName,
        workspaceName,
        timezone,
        currency: { code: 'INR', minorUnit: CURRENCY_CATALOG.INR },
      },
      password,
    );
    console.log(
      JSON.stringify({
        database: config.STOCKROOM_DB_NAME,
        schema,
        owner: outcome,
        email,
      }),
    );
  } finally {
    await disconnectDatabase(handles);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Bootstrap failed');
  process.exitCode = 1;
});

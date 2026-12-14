/**
 * Local POC owner password replace so /login "Try every role" can publish a known owner password.
 */
import { ObjectId } from 'mongodb';
import { loadConfig } from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../infrastructure/database/client.js';
import { inspectRecovery, recoverOwner } from '../modules/auth/recoverOwner.js';

async function main(): Promise<void> {
  const password = process.env.POC_OWNER_PASSWORD;
  if (!password || password.length < 12) {
    throw new Error('POC_OWNER_PASSWORD (min 12 chars) is required');
  }
  const config = loadConfig({ ...process.env });
  if (!config.STOCKROOM_MONGODB_URI || !config.STOCKROOM_DB_NAME) {
    throw new Error('Database configuration is required');
  }
  if (!config.STOCKROOM_PRIVATE_WORKSPACE_ID || !config.STOCKROOM_OWNER_USER_ID) {
    throw new Error('Private workspace bindings are required');
  }
  const handles = await connectDatabase({
    uri: config.STOCKROOM_MONGODB_URI,
    dbName: config.STOCKROOM_DB_NAME,
  });
  try {
    const binding = {
      workspaceId: new ObjectId(config.STOCKROOM_PRIVATE_WORKSPACE_ID),
      userId: new ObjectId(config.STOCKROOM_OWNER_USER_ID),
    };
    const version = await inspectRecovery(handles.db, binding);
    const updated = await recoverOwner(
      handles.mongoClient,
      handles.db,
      binding,
      password,
      version,
    );
    console.log(
      JSON.stringify({
        workspaceId: binding.workspaceId.toHexString(),
        ownerUserId: binding.userId.toHexString(),
        authVersion: updated,
      }),
    );
  } finally {
    await disconnectDatabase(handles);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Owner password recovery failed');
  process.exitCode = 1;
});

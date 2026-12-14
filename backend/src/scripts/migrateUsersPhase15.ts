/**
 * One-shot Phase 15 users schema migration for an existing Atlas POC target.
 * - collMod users validator to multi-role membership
 * - backfill membership.assignedWarehouseIds
 * - create ix_users_workspace
 * - verify against DATABASE_DEFINITIONS
 */
import { ObjectId } from 'mongodb';
import { loadConfig } from '../config/env.js';
import { DATABASE_DEFINITIONS } from '../infrastructure/database/manifest.js';
import { connectDatabase, disconnectDatabase } from '../infrastructure/database/client.js';
import { setupVerifiedSchema } from './database/setupDatabase.js';

async function main(): Promise<void> {
  const config = loadConfig({ ...process.env });
  if (!config.STOCKROOM_MONGODB_URI || !config.STOCKROOM_DB_NAME) {
    throw new Error('STOCKROOM_MONGODB_URI and STOCKROOM_DB_NAME are required');
  }
  const definition = DATABASE_DEFINITIONS.find((entry) => entry.name === 'users');
  if (!definition?.validator) throw new Error('users definition missing');

  const handles = await connectDatabase({
    uri: config.STOCKROOM_MONGODB_URI,
    dbName: config.STOCKROOM_DB_NAME,
  });

  try {
    await handles.db.command({
      collMod: 'users',
      validator: definition.validator,
      validationLevel: 'strict',
      validationAction: 'error',
    });

    const backfill = await handles.db.collection('users').updateMany(
      {
        $or: [
          { 'membership.assignedWarehouseIds': { $exists: false } },
          { 'membership.assignedWarehouseIds': null },
        ],
      },
      { $set: { 'membership.assignedWarehouseIds': [] } },
    );

    const indexes = await handles.db.collection('users').indexes();
    const ownerUnique = indexes.find((index) => index.name === 'uq_users_workspace_owner');
    const ownerNeedsPartial =
      !ownerUnique ||
      !ownerUnique.partialFilterExpression ||
      JSON.stringify(ownerUnique.partialFilterExpression) !==
        JSON.stringify({ 'membership.role': 'owner' });
    if (ownerNeedsPartial) {
      if (ownerUnique) {
        await handles.db.collection('users').dropIndex('uq_users_workspace_owner');
      }
      await handles.db.collection('users').createIndex(
        { workspaceId: 1 },
        {
          name: 'uq_users_workspace_owner',
          unique: true,
          partialFilterExpression: { 'membership.role': 'owner' },
        },
      );
    }

    const refreshed = await handles.db.collection('users').indexes();
    if (!refreshed.some((index) => index.name === 'ix_users_workspace')) {
      await handles.db.collection('users').createIndex(
        { workspaceId: 1 },
        { name: 'ix_users_workspace', unique: false },
      );
    }

    const verify = await setupVerifiedSchema(handles.db, 'verify');
    const owner = config.STOCKROOM_OWNER_USER_ID
      ? await handles.db.collection('users').findOne({
          _id: new ObjectId(config.STOCKROOM_OWNER_USER_ID),
        })
      : null;

    console.log(
      JSON.stringify({
        result: 'PASS',
        backfillMatched: backfill.matchedCount,
        backfillModified: backfill.modifiedCount,
        ownerMembership: owner?.membership ?? null,
        verify,
      }),
    );
  } finally {
    await disconnectDatabase(handles);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.stack ?? error.message : 'Migration failed');
  process.exitCode = 1;
});

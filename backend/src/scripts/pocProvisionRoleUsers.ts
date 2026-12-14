/**
 * Local POC staff provision from STOCKROOM_ROLE_DIRECTORY_JSON (no hosted operator descriptor).
 */
import { ObjectId } from 'mongodb';
import { MembershipRoleSchema, RoleDirectorySchema } from '@stockroom/contracts';
import { loadConfig } from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../infrastructure/database/client.js';
import { setupVerifiedSchema } from './database/setupDatabase.js';
import { provisionRoleUser } from '../modules/auth/provisionRoleUsers.js';

async function main(): Promise<void> {
  const config = loadConfig({ ...process.env });
  const raw = config.STOCKROOM_ROLE_DIRECTORY_JSON;
  if (!raw) throw new Error('STOCKROOM_ROLE_DIRECTORY_JSON is required');
  if (!config.STOCKROOM_MONGODB_URI || !config.STOCKROOM_DB_NAME) {
    throw new Error('Database configuration is required');
  }
  if (!config.STOCKROOM_PRIVATE_WORKSPACE_ID || !config.STOCKROOM_OWNER_USER_ID) {
    throw new Error('Private workspace bindings are required');
  }

  const directory = RoleDirectorySchema.parse(JSON.parse(raw));
  const extrasRaw = process.env.STOCKROOM_ROLE_USERS_JSON;
  const extras = extrasRaw
    ? (JSON.parse(extrasRaw) as Array<{
        email: string;
        userId?: string;
        assignedWarehouseIds?: string[];
      }>).map((row) => ({
        email: row.email.trim().toLowerCase(),
        userId: row.userId,
        assignedWarehouseIds: row.assignedWarehouseIds,
      }))
    : [];
  const extrasByEmail = new Map(extras.map((row) => [row.email, row]));

  const handles = await connectDatabase({
    uri: config.STOCKROOM_MONGODB_URI,
    dbName: config.STOCKROOM_DB_NAME,
  });
  try {
    await setupVerifiedSchema(handles.db, 'verify');
    const binding = {
      workspaceId: new ObjectId(config.STOCKROOM_PRIVATE_WORKSPACE_ID),
      userId: new ObjectId(config.STOCKROOM_OWNER_USER_ID),
    };
    const outcomes: Array<{ email: string; role: string; outcome: string }> = [];
    for (const entry of directory) {
      if (entry.role === 'owner') continue;
      MembershipRoleSchema.parse(entry.role);
      const extra = extrasByEmail.get(entry.email.trim().toLowerCase());
      const outcome = await provisionRoleUser(handles.mongoClient, handles.db, binding, {
        name: entry.label,
        email: entry.email,
        password: entry.password,
        role: entry.role,
        ...(extra?.userId ? { userId: extra.userId } : {}),
        ...(extra?.assignedWarehouseIds
          ? { assignedWarehouseIds: extra.assignedWarehouseIds }
          : {}),
      });
      outcomes.push({ email: entry.email, role: entry.role, outcome });
    }
    console.log(
      JSON.stringify({
        workspaceId: binding.workspaceId.toHexString(),
        outcomes,
      }),
    );
  } finally {
    await disconnectDatabase(handles);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Provision failed');
  process.exitCode = 1;
});

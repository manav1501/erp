/**
 * Idempotent staff-role provision into the configured private workspace.
 * Reads STOCKROOM_ROLE_DIRECTORY_JSON plus optional STOCKROOM_ROLE_USERS_JSON
 * for stable user IDs / warehouse assignments.
 */
import { MembershipRoleSchema, RoleDirectorySchema } from '@stockroom/contracts';
import { ownerCommand } from './ownerCommand.js';
import { provisionRoleUser } from '../modules/auth/provisionRoleUsers.js';

type StaffExtra = {
  email: string;
  userId?: string;
  assignedWarehouseIds?: string[];
};

await ownerCommand(async ({ client, db, binding }) => {
  const directoryRaw = process.env.STOCKROOM_ROLE_DIRECTORY_JSON;
  if (!directoryRaw) throw new Error('STOCKROOM_ROLE_DIRECTORY_JSON is required');
  const directory = RoleDirectorySchema.parse(JSON.parse(directoryRaw));
  const extrasRaw = process.env.STOCKROOM_ROLE_USERS_JSON;
  const extras = extrasRaw
    ? (JSON.parse(extrasRaw) as StaffExtra[]).map((row) => ({
        email: row.email.trim().toLowerCase(),
        userId: row.userId,
        assignedWarehouseIds: row.assignedWarehouseIds,
      }))
    : [];
  const extrasByEmail = new Map(extras.map((row) => [row.email, row]));
  const outcomes: Array<{ email: string; role: string; outcome: string }> = [];
  for (const entry of directory) {
    if (entry.role === 'owner') continue;
    MembershipRoleSchema.parse(entry.role);
    const extra = extrasByEmail.get(entry.email.trim().toLowerCase());
    const input = {
      name: entry.label,
      email: entry.email,
      password: entry.password,
      role: entry.role,
      ...(extra?.userId ? { userId: extra.userId } : {}),
      ...(extra?.assignedWarehouseIds
        ? { assignedWarehouseIds: extra.assignedWarehouseIds }
        : {}),
    };
    const outcome = await provisionRoleUser(client, db, binding, input);
    outcomes.push({ email: entry.email, role: entry.role, outcome });
  }
  return JSON.stringify({
    workspaceId: binding.workspaceId.toHexString(),
    ownerUserId: binding.userId.toHexString(),
    outcomes,
  });
});

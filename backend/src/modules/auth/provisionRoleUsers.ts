import { Long, MongoServerError, ObjectId, type Db, type MongoClient } from 'mongodb';
import { MembershipRoleSchema, type MembershipRole } from '@stockroom/contracts';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import { hashOwnerPassword } from './credentials.js';
import {
  ownerCollections,
  revisions,
  type OwnerBinding,
  type StoredActor,
} from './ownerRepository.js';

export type RoleUserInput = {
  userId?: string;
  name: string;
  email: string;
  password: string;
  role: MembershipRole;
  assignedWarehouseIds?: string[];
};

export type RoleUserOutcome = 'created' | 'updated' | 'unchanged';

export class RoleUserConflict extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RoleUserConflict';
  }
}

function actor(): StoredActor {
  return { kind: 'operator', userId: null, displayName: 'Operator' };
}

export async function provisionRoleUser(
  client: MongoClient,
  db: Db,
  binding: OwnerBinding,
  input: RoleUserInput,
): Promise<RoleUserOutcome> {
  if (input.role === 'owner') {
    throw new RoleUserConflict('Use the owner provision command for the owner seat.');
  }
  MembershipRoleSchema.parse(input.role);
  const email = input.email.trim().toLowerCase();
  const name = input.name.trim();
  const userId = input.userId ? new ObjectId(input.userId) : new ObjectId();
  const assignedWarehouseIds = (input.assignedWarehouseIds ?? []).map((id) => new ObjectId(id));
  const passwordHash = await hashOwnerPassword(input.password);
  const { users } = ownerCollections(db);
  const existing = await users.findOne({
    workspaceId: binding.workspaceId,
    emailKey: email,
  });
  if (existing) {
    if (
      existing.membership.role === input.role &&
      existing.status === 'active' &&
      existing.membership.status === 'active'
    ) {
      const nextAssignments =
        input.assignedWarehouseIds !== undefined
          ? assignedWarehouseIds
          : existing.membership.assignedWarehouseIds;
      const result = await runCoreTransaction(client, async (session, remaining) => {
        await users.updateOne(
          {
            _id: existing._id,
            workspaceId: binding.workspaceId,
            status: 'active',
            'membership.role': input.role,
            'membership.status': 'active',
          },
          {
            $set: {
              name,
              passwordHash,
              'membership.assignedWarehouseIds': nextAssignments,
              updatedAt: new Date(),
              updatedBy: actor(),
            },
            $inc: {
              authVersion: Long.ONE,
              revision: Long.ONE,
              eligibilityRevision: Long.ONE,
            },
          },
          { session, timeoutMS: remaining() },
        );
        return 'updated' as const;
      });
      if (result.status === 'committed') return result.value;
      if (result.status === 'unknown')
        throw new Error('Role-user update outcome is uncertain. Verify the configured binding.');
      throw result.error;
    }
    throw new RoleUserConflict(`Email ${email} is already bound to a different membership.`);
  }
  const now = new Date();
  const fields = {
    schemaVersion: 1 as const,
    status: 'active' as const,
    createdAt: now,
    createdBy: actor(),
    updatedAt: now,
    updatedBy: actor(),
    revision: Long.ONE,
    eligibilityRevision: Long.ONE,
    seed: null,
  };
  const result = await runCoreTransaction(client, async (session, remaining) => {
    await users.insertOne(
      {
        ...fields,
        _id: userId,
        workspaceId: binding.workspaceId,
        name,
        email,
        emailKey: email,
        passwordHash,
        membership: {
          role: input.role,
          status: 'active',
          assignedWarehouseIds,
        },
        authVersion: Long.ONE,
      },
      { session, timeoutMS: remaining() },
    );
    return 'created' as const;
  });
  if (result.status === 'committed') return result.value;
  if (
    result.status === 'aborted' &&
    result.error instanceof MongoServerError &&
    result.error.code === 11000
  ) {
    const again = await users.findOne({ workspaceId: binding.workspaceId, emailKey: email });
    if (again && again.membership.role === input.role) return 'unchanged';
    throw new RoleUserConflict(`Email ${email} conflicts with an existing user.`);
  }
  if (result.status === 'unknown')
    throw new Error('Role-user provision outcome is uncertain. Verify the configured binding.');
  throw result.error;
}

export async function updateMemberWarehouseAssignments(
  db: Db,
  workspaceId: ObjectId,
  userId: ObjectId,
  assignedWarehouseIds: ObjectId[],
  actorStamp: StoredActor,
): Promise<void> {
  const { users } = ownerCollections(db);
  const result = await users.findOneAndUpdate(
    {
      _id: userId,
      workspaceId,
      status: 'active',
      'membership.role': { $in: ['warehouseManager', 'warehouseOperator'] },
      'membership.status': 'active',
      eligibilityRevision: revisions,
    },
    {
      $set: {
        'membership.assignedWarehouseIds': assignedWarehouseIds,
        updatedAt: new Date(),
        updatedBy: actorStamp,
      },
      $inc: { eligibilityRevision: Long.ONE, revision: Long.ONE },
    },
    { returnDocument: 'after' },
  );
  if (!result) throw new RoleUserConflict('Warehouse-scoped member was not found.');
}

import type { ObjectId } from 'mongodb';
import { Long, type Db, type ClientSession } from 'mongodb';
import { MeSchema, MembershipRoleSchema, type Currency, type MembershipRole } from '@stockroom/contracts';
import { permissionsFor } from '../../policies/rolePolicy.js';

export type OwnerBinding = { workspaceId: ObjectId; userId: ObjectId };
export type ActorKind =
  | MembershipRole
  | 'operator'
  | 'seed';
export type StoredActor = {
  kind: ActorKind;
  displayName: string;
  userId: ObjectId | null;
};
type Mutable = {
  _id: ObjectId;
  schemaVersion: 1;
  revision: Long;
  createdAt: Date;
  createdBy: StoredActor;
  updatedAt: Date;
  updatedBy: StoredActor;
  eligibilityRevision: Long;
};
export type Membership = {
  role: MembershipRole;
  status: 'active' | 'disabled';
  assignedWarehouseIds: ObjectId[];
};
export type Owner = Mutable & {
  workspaceId: ObjectId;
  status: 'active' | 'disabled';
  membership: Membership;
  authVersion: Long;
  seed: null;
  email: string;
  emailKey: string;
  name: string;
  passwordHash: string;
};
export type Workspace = Mutable & {
  kind: 'private' | 'demo';
  status: 'active' | 'disabled';
  name: string;
  timezone: string;
  currency: Currency;
  plan: 'starter' | 'pro';
  subscriptionMode: 'simulated';
  seed: { datasetKey: string; entityKey: string; version: number } | null;
  planRevision: Long;
  planControlRevision: Long;
  currencyControlRevision: Long;
  lastPlanChange: {
    from: 'starter' | 'pro';
    to: 'starter' | 'pro';
    actor: StoredActor;
    at: Date;
    planRevision: Long;
  } | null;
  currencyLock: {
    source: {
      id: ObjectId;
      type:
        | 'opening'
        | 'purchaseOrder'
        | 'receipt'
        | 'salesOrder'
        | 'shipment'
        | 'transfer'
        | 'stockCount';
      reference: string;
    };
    operationId: ObjectId;
    at: Date;
    actor: StoredActor;
  } | null;
};
export type CurrentOwner = { owner: Owner; workspace: Workspace };

export const maxRevision = Long.fromBigInt(9_007_199_254_740_991n);
export const revisions = { $gte: Long.ONE, $lt: maxRevision };
export const MEMBERSHIP_ROLES = MembershipRoleSchema.options;

export function ownerCollections(db: Db) {
  return {
    users: db.collection<Owner>('users', { promoteLongs: false }),
    workspaces: db.collection<Workspace>('workspaces', { promoteLongs: false }),
  };
}

async function readPrivateWorkspace(
  db: Db,
  workspaceId: ObjectId,
  options: { session?: ClientSession; timeoutMS?: number },
): Promise<Workspace | null> {
  const { workspaces } = ownerCollections(db);
  return workspaces.findOne(
    {
      _id: workspaceId,
      kind: 'private',
      status: 'active',
      subscriptionMode: 'simulated',
    },
    options,
  );
}

/** Configured owner seat only (role=owner). Used by provision/recovery/startup gates. */
export async function readCurrentOwner(
  db: Db,
  binding: OwnerBinding,
  options: { session?: ClientSession; timeoutMS?: number } = { timeoutMS: 5_000 },
): Promise<CurrentOwner | null> {
  const { users } = ownerCollections(db);
  const owner = await users.findOne(
    {
      _id: binding.userId,
      workspaceId: binding.workspaceId,
      status: 'active',
      'membership.role': 'owner',
      'membership.status': 'active',
    },
    options,
  );
  if (!owner) return null;
  const workspace = await readPrivateWorkspace(db, binding.workspaceId, options);
  return workspace ? { owner, workspace } : null;
}

/** Any active workspace member by stable user id. */
export async function readCurrentMember(
  db: Db,
  workspaceId: ObjectId,
  userId: ObjectId,
  options: { session?: ClientSession; timeoutMS?: number } = { timeoutMS: 5_000 },
): Promise<CurrentOwner | null> {
  const { users } = ownerCollections(db);
  const owner = await users.findOne(
    {
      _id: userId,
      workspaceId,
      status: 'active',
      'membership.role': { $in: [...MEMBERSHIP_ROLES] },
      'membership.status': 'active',
    },
    options,
  );
  if (!owner) return null;
  const workspace = await readPrivateWorkspace(db, workspaceId, options);
  return workspace ? { owner, workspace } : null;
}

/** Login lookup: active member by normalized email within the private workspace. */
export async function readMemberByEmail(
  db: Db,
  workspaceId: ObjectId,
  emailKey: string,
  options: { session?: ClientSession; timeoutMS?: number } = { timeoutMS: 5_000 },
): Promise<CurrentOwner | null> {
  const { users } = ownerCollections(db);
  const owner = await users.findOne(
    {
      workspaceId,
      emailKey,
      status: 'active',
      'membership.role': { $in: [...MEMBERSHIP_ROLES] },
      'membership.status': 'active',
    },
    options,
  );
  if (!owner) return null;
  const workspace = await readPrivateWorkspace(db, workspaceId, options);
  return workspace ? { owner, workspace } : null;
}

export function memberActor(owner: Owner): StoredActor {
  return {
    kind: owner.membership.role,
    userId: owner._id,
    displayName: owner.name,
  };
}

export function projectCurrentOwner({ owner, workspace }: CurrentOwner, expiresAt: string) {
  const assignedWarehouseIds = (owner.membership.assignedWarehouseIds ?? []).map((id) =>
    id.toHexString(),
  );
  return MeSchema.parse({
    mode: 'private',
    owner: {
      id: owner._id.toHexString(),
      name: owner.name,
      email: owner.email,
      role: owner.membership.role,
      status: 'active',
      membershipStatus: 'active',
      revision: owner.revision.toString(),
      permissions: permissionsFor(owner.membership.role, assignedWarehouseIds),
    },
    workspace: {
      id: workspace._id.toHexString(),
      name: workspace.name,
      timezone: workspace.timezone,
      currency: workspace.currency,
      plan: workspace.plan,
      subscriptionMode: workspace.subscriptionMode,
      status: 'active',
      revision: workspace.revision.toString(),
      planRevision: workspace.planRevision.toString(),
      currencyLocked: workspace.currencyLock !== null,
    },
    sessionExpiresAt: expiresAt,
  });
}

export function isSupportedTimezone(value: string): boolean {
  if (!/^[A-Za-z][A-Za-z0-9_+/-]{0,99}$/.test(value)) return false;
  try {
    new Intl.DateTimeFormat('en', { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

import type { ObjectId } from 'mongodb';
import { Long, type Db, type ClientSession } from 'mongodb';
import { MeSchema, type Currency } from '@stockroom/contracts';

export type OwnerBinding = { workspaceId: ObjectId; userId: ObjectId };
export type StoredActor = {
  kind: 'owner' | 'operator' | 'seed';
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
export type Owner = Mutable & {
  workspaceId: ObjectId;
  status: 'active' | 'disabled';
  membership: { role: 'owner'; status: 'active' | 'disabled' };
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

export function ownerCollections(db: Db) {
  return {
    users: db.collection<Owner>('users', { promoteLongs: false }),
    workspaces: db.collection<Workspace>('workspaces', { promoteLongs: false }),
  };
}

export async function readCurrentOwner(
  db: Db,
  binding: OwnerBinding,
  options: { session?: ClientSession; timeoutMS?: number } = { timeoutMS: 5_000 },
): Promise<CurrentOwner | null> {
  const { users, workspaces } = ownerCollections(db);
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
  const workspace = await workspaces.findOne(
    {
      _id: binding.workspaceId,
      kind: 'private',
      status: 'active',
      subscriptionMode: 'simulated',
    },
    options,
  );
  return workspace ? { owner, workspace } : null;
}

export function projectCurrentOwner({ owner, workspace }: CurrentOwner, expiresAt: string) {
  return MeSchema.parse({
    mode: 'private',
    owner: {
      id: owner._id.toHexString(),
      name: owner.name,
      email: owner.email,
      role: 'owner',
      status: 'active',
      membershipStatus: 'active',
      revision: owner.revision.toString(),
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

import { Long, type Db, type MongoClient } from 'mongodb';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import {
  ownerCollections,
  revisions,
  type Owner,
  type OwnerBinding,
  type StoredActor,
} from './ownerRepository.js';
import { OwnerBindingConflict } from './provisionOwner.js';

export type EligibilityAction = 'disable' | 'reactivate';

async function readBoundOwner(db: Db, binding: OwnerBinding) {
  const { users, workspaces } = ownerCollections(db);
  const owner = await users.findOne({
    _id: binding.userId,
    workspaceId: binding.workspaceId,
    'membership.role': 'owner',
  });
  if (!owner) throw new OwnerBindingConflict();
  const workspace = await workspaces.findOne({
    _id: binding.workspaceId,
    kind: 'private',
  });
  if (!workspace) throw new OwnerBindingConflict();
  return { owner, workspace };
}

export async function inspectOwnerEligibility(db: Db, binding: OwnerBinding) {
  const current = await readBoundOwner(db, binding);
  return {
    status: current.owner.status,
    membershipStatus: current.owner.membership.status,
    authVersion: current.owner.authVersion.toString(),
  };
}

export async function changeOwnerEligibility(
  client: MongoClient,
  db: Db,
  binding: OwnerBinding,
  action: EligibilityAction,
  expectedVersion: string,
) {
  const { users, workspaces } = ownerCollections(db);
  const actor: StoredActor = { kind: 'operator', userId: null, displayName: 'Stockroom operator' };
  const version = Long.fromString(expectedVersion);
  const fromStatus: Owner['status'] = action === 'disable' ? 'active' : 'disabled';
  const toStatus: Owner['status'] = action === 'disable' ? 'disabled' : 'active';
  const result = await runCoreTransaction(client, async (session, remaining) => {
    const user = await users.findOneAndUpdate(
      {
        _id: binding.userId,
        workspaceId: binding.workspaceId,
        status: fromStatus,
        'membership.role': 'owner',
        'membership.status': fromStatus,
        authVersion: { ...revisions, $eq: version },
        eligibilityRevision: revisions,
      },
      { $inc: { eligibilityRevision: Long.ONE } },
      {
        session,
        timeoutMS: remaining(),
        returnDocument: 'after',
      },
    );
    if (!user) throw new OwnerBindingConflict();
    const workspace = await workspaces.findOneAndUpdate(
      {
        _id: binding.workspaceId,
        kind: 'private',
        status: 'active',
        eligibilityRevision: revisions,
      },
      { $inc: { eligibilityRevision: Long.ONE } },
      { session, timeoutMS: remaining(), returnDocument: 'after' },
    );
    if (!workspace) throw new OwnerBindingConflict();
    await users.updateOne(
      {
        _id: binding.userId,
        workspaceId: binding.workspaceId,
        authVersion: version,
        status: fromStatus,
      },
      {
        $set: {
          status: toStatus,
          membership: { role: 'owner', status: toStatus, assignedWarehouseIds: [] },
          updatedAt: new Date(),
          updatedBy: actor,
        },
        $inc: { authVersion: Long.ONE },
      },
      { session, timeoutMS: remaining() },
    );
    return version.add(Long.ONE).toString();
  });
  if (result.status === 'committed') return result.value;
  if (result.status === 'unknown') {
    throw new Error(
      'Eligibility outcome is uncertain. Inspect the bound owner before another attempt.',
    );
  }
  throw result.error;
}

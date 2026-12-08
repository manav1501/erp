import { Long, type Db, type MongoClient } from 'mongodb';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import { hashOwnerPassword } from './credentials.js';
import {
  ownerCollections,
  readCurrentOwner,
  revisions,
  type OwnerBinding,
  type StoredActor,
} from './ownerRepository.js';
import { OwnerBindingConflict } from './provisionOwner.js';

export async function inspectRecovery(db: Db, binding: OwnerBinding) {
  const current = await readCurrentOwner(db, binding);
  if (!current) throw new OwnerBindingConflict();
  return current.owner.authVersion.toString();
}

export async function recoverOwner(
  client: MongoClient,
  db: Db,
  binding: OwnerBinding,
  password: string,
  expectedVersion: string,
) {
  const passwordHash = await hashOwnerPassword(password);
  const { users, workspaces } = ownerCollections(db);
  const actor: StoredActor = { kind: 'operator', userId: null, displayName: 'Stockroom operator' };
  const version = Long.fromString(expectedVersion);
  const result = await runCoreTransaction(client, async (session, remaining) => {
    const user = await users.findOneAndUpdate(
      {
        _id: binding.userId,
        workspaceId: binding.workspaceId,
        status: 'active',
        'membership.role': 'owner',
        'membership.status': 'active',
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
      },
      {
        $set: { passwordHash, updatedAt: new Date(), updatedBy: actor },
        $inc: { authVersion: Long.ONE },
      },
      { session, timeoutMS: remaining() },
    );
    return version.add(Long.ONE).toString();
  });
  if (result.status === 'committed') return result.value;
  if (result.status === 'unknown')
    throw new Error(
      'Recovery outcome is uncertain. Inspect the bound owner before another attempt.',
    );
  throw result.error;
}

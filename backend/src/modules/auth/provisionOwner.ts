import {
  CurrencySchema,
  LoginEmailSchema,
  NameInputSchema,
  type Currency,
} from '@stockroom/contracts';
import { Long, MongoServerError, type Db, type MongoClient, type ClientSession } from 'mongodb';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import { hashOwnerPassword } from './credentials.js';
import {
  isSupportedTimezone,
  ownerCollections,
  type OwnerBinding,
  type StoredActor,
} from './ownerRepository.js';

export class OwnerBindingConflict extends Error {
  constructor() {
    super('Configured owner and workspace could not be bound safely');
  }
}

type OwnerInputs = {
  email: string;
  ownerName: string;
  workspaceName: string;
  timezone: string;
  currency: Currency;
};

async function classify(db: Db, binding: OwnerBinding, email?: string, session?: ClientSession) {
  const { users, workspaces } = ownerCollections(db);
  const options = session ? { session, timeoutMS: 2_000 } : { timeoutMS: 5_000 };
  const existing = await users
    .find(
      {
        $or: [
          { _id: binding.userId },
          { workspaceId: binding.workspaceId },
          ...(email === undefined ? [] : [{ emailKey: email }]),
        ],
      },
      options,
    )
    .limit(2)
    .toArray();
  const workspace = await workspaces.findOne({ _id: binding.workspaceId }, options);
  const owner = existing[0];
  if (!owner && !workspace) return 'missing';
  if (
    !owner ||
    existing.length !== 1 ||
    !workspace ||
    !owner._id.equals(binding.userId) ||
    !owner.workspaceId.equals(binding.workspaceId) ||
    (email !== undefined && owner.emailKey !== email) ||
    workspace.kind !== 'private' ||
    owner.membership.role !== 'owner'
  )
    throw new OwnerBindingConflict();
  return 'unchanged';
}

export async function inspectOwnerProvision(db: Db, binding: OwnerBinding, email?: string) {
  return classify(db, binding, email === undefined ? undefined : LoginEmailSchema.parse(email));
}

export async function provisionOwner(
  client: MongoClient,
  db: Db,
  binding: OwnerBinding,
  input: OwnerInputs,
  password: string,
) {
  const email = LoginEmailSchema.parse(input.email);
  const ownerName = NameInputSchema.parse(input.ownerName);
  const workspaceName = NameInputSchema.parse(input.workspaceName);
  const currency = CurrencySchema.parse(input.currency);
  if (!isSupportedTimezone(input.timezone)) throw new Error('Unsupported provisioning timezone');
  if ((await classify(db, binding, email)) === 'unchanged') return 'unchanged';
  const passwordHash = await hashOwnerPassword(password);
  const actor: StoredActor = { kind: 'operator', userId: null, displayName: 'Stockroom operator' };
  const { users, workspaces } = ownerCollections(db);
  const result = await runCoreTransaction(client, async (session, remaining) => {
    if ((await classify(db, binding, email, session)) === 'unchanged') return 'unchanged';
    const time = new Date();
    const fields = {
      schemaVersion: 1 as const,
      createdAt: time,
      updatedAt: time,
      createdBy: actor,
      updatedBy: actor,
      revision: Long.ONE,
      eligibilityRevision: Long.ONE,
      seed: null,
      status: 'active' as const,
    };
    await workspaces.insertOne(
      {
        ...fields,
        _id: binding.workspaceId,
        kind: 'private',
        name: workspaceName,
        timezone: input.timezone,
        currency,
        plan: 'starter',
        subscriptionMode: 'simulated',
        planRevision: Long.ONE,
        planControlRevision: Long.ONE,
        currencyControlRevision: Long.ONE,
        lastPlanChange: null,
        currencyLock: null,
      },
      { session, timeoutMS: remaining() },
    );
    await users.insertOne(
      {
        ...fields,
        _id: binding.userId,
        workspaceId: binding.workspaceId,
        name: ownerName,
        email,
        emailKey: email,
        passwordHash,
        membership: { role: 'owner', status: 'active', assignedWarehouseIds: [] },
        authVersion: Long.ONE,
      },
      { session, timeoutMS: remaining() },
    );
    return 'created';
  });
  if (result.status === 'committed') return result.value;
  if (
    result.status === 'aborted' &&
    result.error instanceof MongoServerError &&
    result.error.code === 11000
  ) {
    if ((await classify(db, binding, email)) === 'unchanged') return 'unchanged';
    throw new OwnerBindingConflict();
  }
  if (result.status === 'unknown')
    throw new Error('Provision outcome is uncertain. Verify the configured binding.');
  throw result.error;
}

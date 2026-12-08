import { createHash } from 'node:crypto';
import type { Db } from 'mongodb';
import { z } from 'zod';

export const LOCAL_REPLICA_URI =
  'mongodb://127.0.0.1:27017/?replicaSet=stockroom-local&directConnection=true';

const objectId = z.string().regex(/^[0-9a-f]{24}$/);
const targetSchema = z.strictObject({
  environment: z.enum(['local', 'test']),
  host: z.literal('127.0.0.1:27017'),
  replicaSet: z.literal('stockroom-local'),
  database: z.string(),
  privateWorkspaceId: objectId,
  ownerUserId: objectId,
  demoWorkspaceId: objectId.nullable(),
});

export type LocalTarget = z.infer<typeof targetSchema>;
export const TEST_RUN_COLLECTION = '_stockroom_test_run';

export class InvalidDatabaseTarget extends Error {}

export function parseLocalTarget(input: unknown): LocalTarget {
  const parsed = targetSchema.safeParse(input);
  if (!parsed.success) throw new InvalidDatabaseTarget('Invalid database target descriptor');
  const target = parsed.data;
  const expectedName =
    target.environment === 'test'
      ? /^stockroom_test_[a-f0-9]{32}(?:_w[1-9][0-9]{0,3})?$/
      : /^stockroom_local$/;
  if (
    !expectedName.test(target.database) ||
    target.privateWorkspaceId === target.demoWorkspaceId ||
    target.privateWorkspaceId === target.ownerUserId
  ) {
    throw new InvalidDatabaseTarget('Invalid database target name or binding');
  }
  return target;
}

export function targetFingerprint(target: LocalTarget): string {
  return createHash('sha256')
    .update(
      JSON.stringify([
        1,
        target.environment,
        target.host,
        target.replicaSet,
        target.database,
        target.privateWorkspaceId,
        target.ownerUserId,
        target.demoWorkspaceId,
      ]),
    )
    .digest('hex');
}

export function verifyLocalConfiguration(
  target: LocalTarget,
  expectedFingerprint: string,
  env: NodeJS.ProcessEnv,
): void {
  if (
    expectedFingerprint !== targetFingerprint(target) ||
    env.STOCKROOM_ENVIRONMENT !== target.environment ||
    env.STOCKROOM_MONGODB_URI !== LOCAL_REPLICA_URI ||
    env.STOCKROOM_DB_NAME !== target.database ||
    env.STOCKROOM_PRIVATE_WORKSPACE_ID !== target.privateWorkspaceId ||
    env.STOCKROOM_OWNER_USER_ID !== target.ownerUserId ||
    (env.STOCKROOM_DEMO_WORKSPACE_ID ?? null) !== target.demoWorkspaceId
  ) {
    throw new InvalidDatabaseTarget('Configured database does not match the expected target');
  }
}

export async function verifyLocalPrimary(db: Db, target: LocalTarget): Promise<void> {
  if (db.databaseName !== target.database) {
    throw new InvalidDatabaseTarget('Selected database does not match the expected target');
  }
  const hello = await db.command({ hello: 1 });
  if (
    hello.setName !== target.replicaSet ||
    hello.isWritablePrimary !== true ||
    hello.me !== 'localhost:27017' ||
    !Array.isArray(hello.hosts) ||
    hello.hosts.length !== 1 ||
    hello.hosts[0] !== hello.me
  ) {
    throw new InvalidDatabaseTarget('Replica set does not match the expected local primary');
  }
}

export function testRunDigest(secret: string): string {
  if (!/^[a-f0-9]{64}$/.test(secret)) {
    throw new InvalidDatabaseTarget('Missing or invalid test run capability');
  }
  return createHash('sha256').update(secret).digest('hex');
}

export async function verifyTestRun(db: Db, target: LocalTarget, secret: string): Promise<void> {
  if (target.environment !== 'test') {
    throw new InvalidDatabaseTarget('Test run requires an isolated database');
  }
  await verifyLocalPrimary(db, target);
  const marker = await db.collection(TEST_RUN_COLLECTION).findOne({
    fingerprint: targetFingerprint(target),
    capabilityDigest: testRunDigest(secret),
  });
  if (!marker) throw new InvalidDatabaseTarget('Test database ownership could not be verified');
}

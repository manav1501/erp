import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve, isAbsolute } from 'node:path';
import { MongoClient } from 'mongodb';
import { STOCKROOM_MONGO_CLIENT_OPTIONS } from '../../../infrastructure/database/client.js';
import {
  parseOperatorTarget,
  parseLocalTarget,
  targetFingerprint,
  verifyOperatorConfiguration,
  verifyOperatorPrimary,
  verifyLocalPrimary,
  type OperatorTarget,
} from '../../../infrastructure/database/target.js';
import { drainCoreTransactions } from '../../../infrastructure/database/transactionRunner.js';
import {
  ProfileSchema,
  BarrierSchema,
  VolumeReviewSchema,
  ManifestSchema,
  RecoveryConfig,
  backupId,
  type Profile,
} from './schema.js';
import { privatePath, readJson, space, inside } from './files.js';
import { Job, tools } from './native.js';
export async function secretText(file: string) {
  const meta = await privatePath(file);
  if (meta.size > 16384) throw new RecoveryConfig('Secret file exceeds limit');
  const bytes = await readFile(file);
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf)
    throw new RecoveryConfig('Secret BOM is unsupported');
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}
export async function descriptor(
  file: string,
  profile: Profile,
  recovery = false,
): Promise<OperatorTarget> {
  const raw = await readJson(file, ManifestSchema.shape.sourceDescriptor);
  if (recovery && (raw.environment === 'local' || raw.environment === 'test')) {
    if (!profile.recovery || raw.database !== `stockroom_restore_${profile.recovery.runId}`)
      throw new RecoveryConfig('Recovery-run target differs');
    return {
      ...parseLocalTarget({ ...raw, environment: 'local', database: 'stockroom_local' }),
      environment: raw.environment,
      database: raw.database,
    };
  }
  const target = parseOperatorTarget(raw);
  if (
    recovery &&
    (!profile.recovery || target.database !== `stockroom_restore_${profile.recovery.runId}`)
  )
    throw new RecoveryConfig('An explicit isolated recovery database is required');
  return target;
}
export async function capability(profile: Profile) {
  if (!profile.recovery) throw new RecoveryConfig('Independent recovery capability required');
  const key = await secretText(profile.recovery.capabilityFile);
  if (createHash('sha256').update(key).digest('hex') !== profile.recovery.capabilityDigest)
    throw new RecoveryConfig('Recovery capability differs');
  return key;
}
export async function openTarget(
  profile: Profile,
  target: OperatorTarget,
  uriFile: string,
  fingerprint: string,
  recovery = false,
) {
  if (targetFingerprint(target) !== fingerprint || target.environment !== profile.environment)
    throw new RecoveryConfig('Independent target/environment fingerprint differs');
  const uri = await secretText(uriFile),
    environment: NodeJS.ProcessEnv = {
      STOCKROOM_ENVIRONMENT: target.environment,
      STOCKROOM_MONGODB_URI: uri,
      STOCKROOM_DB_NAME: target.database,
      STOCKROOM_PRIVATE_WORKSPACE_ID: target.privateWorkspaceId,
      STOCKROOM_OWNER_USER_ID: target.ownerUserId,
      ...(target.demoWorkspaceId ? { STOCKROOM_DEMO_WORKSPACE_ID: target.demoWorkspaceId } : {}),
    };
  verifyOperatorConfiguration(target, fingerprint, environment);
  if (recovery) await capability(profile);
  const hosted = ['staging', 'production'].includes(target.environment);
  const client = new MongoClient(uri, {
    ...STOCKROOM_MONGO_CLIENT_OPTIONS,
    ...(hosted
      ? { tls: true, tlsAllowInvalidCertificates: false, tlsAllowInvalidHostnames: false }
      : {}),
  });
  const close = async () => {
    await drainCoreTransactions(client);
    await client.close();
  };
  try {
    await client.connect();
    const db = client.db(target.database);
    if (recovery && (target.environment === 'test' || target.environment === 'local'))
      await verifyLocalPrimary(db, target);
    else
      await verifyOperatorPrimary(
        db,
        target,
        target.environment === 'test' ? await capability(profile) : '',
      );
    return { client, db, uri, target, close };
  } catch (error) {
    await close();
    throw error;
  }
}
export async function barrier(profile: Profile, fingerprints: string[]) {
  const value = await readJson(profile.barrierFile, BarrierSchema, 16384);
  if (
    Date.parse(value.expiresAt) <= Date.now() ||
    Date.parse(value.stateTime) > Date.now() ||
    fingerprints.some((fp) => !value.fingerprints.includes(fp))
  )
    throw new RecoveryConfig('Current independently reviewed quiescence context required');
  return value;
}
export async function loadJob(purpose: Profile['purpose']) {
  const args = process.argv.slice(2),
    allowed = new Set(['--mode', '--profile', '--expect-target', '--expect-source', '--backup-id']);
  if (args.length % 2 || args.length > 10)
    throw new RecoveryConfig('Explicit operator flags required');
  const values = new Map<string, string>();
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i]!,
      value = args[i + 1]!;
    if (!allowed.has(key) || values.has(key) || value.startsWith('--'))
      throw new RecoveryConfig('Invalid operator flags');
    values.set(key, value);
  }
  const mode = values.get('--mode'),
    profileFile = values.get('--profile'),
    fingerprint = values.get('--expect-target'),
    source = values.get('--expect-source'),
    id = values.get('--backup-id');
  if (
    !['plan', 'apply', 'verify'].includes(mode ?? '') ||
    !profileFile ||
    !fingerprint ||
    !/^[a-f0-9]{64}$/.test(fingerprint) ||
    !isAbsolute(profileFile) ||
    (purpose === 'reconcile' && mode !== 'verify') ||
    (purpose === 'restore' && !source) ||
    (purpose !== 'restore' && source) ||
    (purpose !== 'reconcile' && !id)
  )
    throw new RecoveryConfig('Explicit finite mode/profile/fingerprints/backup ID required');
  if (id) backupId.parse(id);
  if (source && !/^[a-f0-9]{64}$/.test(source))
    throw new RecoveryConfig('Invalid source fingerprint');
  const profile = await loadProfile(profileFile, purpose);
  if (mode !== 'verify') {
    for (const root of profile.encryptedRoots) await space(root, 1_090_519_040);
    await space(profile.scratchRoot, 2_164_260_864);
  }
  await tools(profile);
  return {
    profile,
    mode: mode as 'plan' | 'apply' | 'verify',
    fingerprint,
    source,
    id,
    job: new Job(),
  };
}

export async function loadProfile(profileFile: string, purpose: Profile['purpose']) {
  const profile = await readJson(profileFile, ProfileSchema, 65536);
  if (profile.purpose !== purpose) throw new RecoveryConfig('Operator purpose differs');
  const roots = [...profile.encryptedRoots, profile.scratchRoot];
  if (
    roots.some((root, i) =>
      roots.some((other, j) => i !== j && (inside(root, other) || inside(other, root))),
    ) ||
    roots.some((root) =>
      [
        profile.identityFile,
        profile.catalogFile,
        profileFile,
        profile.sourceDescriptor,
        profile.sourceUriFile,
        profile.targetDescriptor,
        profile.targetUriFile,
        profile.recovery?.capabilityFile,
        profile.securityReviewFile,
        profile.barrierFile,
        profile.encryptedVolumeReview,
        profile.recipientsFile,
      ].some((path) => path !== null && path !== undefined && inside(root, path)),
    )
  )
    throw new RecoveryConfig(
      'Artifact, scratch, identity and trusted catalog locations must be separate',
    );
  for (const root of [...profile.encryptedRoots, profile.scratchRoot])
    await privatePath(root, true);
  const volume = await readJson(profile.encryptedVolumeReview, VolumeReviewSchema, 16384);
  if (
    Date.parse(volume.expiresAt) <= Date.now() ||
    [...profile.encryptedRoots, profile.scratchRoot].some(
      (root) => !volume.roots.some((r) => resolve(r) === resolve(root)),
    )
  )
    throw new RecoveryConfig('Current encrypted-volume review required');
  await privatePath(profile.identityFile);
  await privatePath(profile.catalogFile);
  await privatePath(profile.recipientsFile);
  await reviewedRecipients(profile);
  return profile;
}

export async function reviewedRecipients(profile: Profile) {
  const recipients = (await secretText(profile.recipientsFile))
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith('#'))
    .sort();
  if (
    recipients.length !== 2 ||
    new Set(recipients).size !== 2 ||
    recipients.some((r) => !/^age1[0-9a-z]{58}$/.test(r)) ||
    createHash('sha256').update(JSON.stringify(recipients)).digest('hex') !==
      profile.recipientSetFingerprint
  )
    throw new RecoveryConfig('Two exact reviewed age recipients required');
  return recipients;
}

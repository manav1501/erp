import { ObjectId } from 'mongodb';
import { isDeepStrictEqual } from 'node:util';
import { RecoveryConfig, RecoveryConflict, backupId } from './schema.js';
import { privatePath } from './files.js';
import { descriptor, openTarget, barrier, loadProfile } from './context.js';
import { Job, tools } from './native.js';
import { trustedSet } from './artifacts.js';
import { reconcile } from './reconcile.js';
import { targetFingerprint } from '../../../infrastructure/database/target.js';
import { inspectRecovery, recoverOwner } from '../../../modules/auth/recoverOwner.js';
import { readSecret } from '../../protectedSecret.js';

/** Explicit existing recoverOwner entry, with separately bound restored-target authority. */
export async function recoverRestoredOwner() {
  const args = process.argv.slice(2),
    file = process.env.STOCKROOM_RECOVERY_PROFILE_FILE;
  if (
    args.length !== 4 ||
    new Set([args[0], args[2]]).size !== 2 ||
    !['--mode', '--expect-target'].every((k) => args.includes(k)) ||
    !file
  )
    throw new RecoveryConfig('Explicit restored-owner operator context required');
  const mode = args[args.indexOf('--mode') + 1],
    fingerprint = args[args.indexOf('--expect-target') + 1],
    id = backupId.parse(process.env.STOCKROOM_RECOVERY_BACKUP_ID);
  if (
    !fingerprint ||
    !['plan', 'apply', 'verify'].includes(mode ?? '') ||
    process.env.STOCKROOM_SERVE_MODE !== 'maintenance' ||
    process.env.STOCKROOM_DEMO_ENABLED !== 'false'
  )
    throw new RecoveryConfig('Unpublished maintenance recovery context required');
  const profile = await loadProfile(file, 'restore');
  if (profile.purpose !== 'restore' || !profile.targetDescriptor || !profile.targetUriFile)
    throw new RecoveryConfig('Explicit restore profile required');
  await privatePath(profile.identityFile);
  await privatePath(profile.catalogFile);
  await tools(profile);
  const source = await descriptor(profile.sourceDescriptor, profile),
    target = await descriptor(profile.targetDescriptor, profile, true),
    sourceFingerprint = targetFingerprint(source);
  if (
    fingerprint === sourceFingerprint ||
    (source.host === target.host && source.database === target.database)
  )
    throw new RecoveryConfig('Source cannot be the recovered owner target');
  const job = new Job();
  try {
    const set = await trustedSet(profile, id, sourceFingerprint, job);
    if (!isDeepStrictEqual(set.manifest.sourceDescriptor, source))
      throw new RecoveryConfig('Archived source binding differs');
    await barrier(profile, [sourceFingerprint, fingerprint]);
    const connection = await openTarget(profile, target, profile.targetUriFile, fingerprint, true);
    try {
      const binding = {
        workspaceId: new ObjectId(target.privateWorkspaceId),
        userId: new ObjectId(target.ownerUserId),
      };
      const observed = await reconcile(connection.db, target, job);
      const original = isDeepStrictEqual(observed, {
        baseline: set.manifest.baseline,
        securityBaseline: set.manifest.securityBaseline,
      });
      const currentVersion = await inspectRecovery(connection.db, binding);
      if (mode !== 'apply') {
        console.log(
          JSON.stringify({
            outcome: original
              ? 'ORIGINAL_CREDENTIALS_QUARANTINED'
              : 'CHANGED_CREDENTIALS_REQUIRE_RECONCILIATION',
            currentAuthVersion: currentVersion,
            targetFingerprint: fingerprint,
            promotion: 'NOT AUTHORIZED',
          }),
        );
        return;
      }
      if (
        !original ||
        (await connection.db
          .collection('sessions')
          .countDocuments({}, { timeoutMS: job.remaining() }))
      )
        throw new RecoveryConflict(
          'Full pre-security baseline and empty sessions required; never retry uncertain credential recovery automatically',
        );
      await barrier(profile, [sourceFingerprint, fingerprint]);
      const updated = await recoverOwner(
        connection.client,
        connection.db,
        binding,
        await readSecret('STOCKROOM_RECOVERY_PASSWORD'),
        currentVersion,
      );
      console.log(
        JSON.stringify({
          outcome: 'CREDENTIAL_ROTATED_QUARANTINED',
          authVersion: updated,
          promotion: 'NOT AUTHORIZED',
          next: 'Explicit fresh session secrets and restore verify with protected security review',
        }),
      );
    } finally {
      await connection.close();
    }
  } finally {
    job.close();
  }
}

import { createReadStream, createWriteStream } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { ObjectId } from 'mongodb';
import { z } from 'zod';
import { DATABASE_DEFINITION_FINGERPRINT } from '../../../infrastructure/database/manifest.js';
import {
  InvalidDatabaseTarget,
  targetFingerprint,
  parseOperatorTarget,
  TEST_RUN_COLLECTION,
} from '../../../infrastructure/database/target.js';
import { setupVerifiedSchema } from '../setupDatabase.js';
import { barrier, descriptor, loadJob, openTarget } from './context.js';
import {
  BUSINESS_COLLECTIONS,
  ManifestSchema,
  ReceiptSchema,
  RecoveryConfig,
  RecoveryConflict,
  SecurityReviewSchema,
  LIMITS,
} from './schema.js';
import { exclusive, promote, readJson } from './files.js';
import { child, settled, transfer } from './native.js';
import {
  appendCaptured,
  bytes,
  collision,
  decrypt,
  discard,
  encrypt,
  json,
  manifest,
  replicate,
  Scratch,
  trustedSet,
} from './artifacts.js';
import { reconcile } from './reconcile.js';

type Context = Awaited<ReturnType<typeof loadJob>>;
function releaseId() {
  const id = process.env.STOCKROOM_RELEASE_ID;
  if (!id || !/^[A-Za-z0-9._-]{1,80}$/.test(id))
    throw new RecoveryConfig('Explicit release identity required');
  return id;
}
function requireApplyContext() {
  if (
    process.env.STOCKROOM_SERVE_MODE !== 'maintenance' ||
    process.env.STOCKROOM_DEMO_ENABLED !== 'false'
  )
    throw new RecoveryConfig(
      'Apply requires unpublished maintenance and externally quiesced writers',
    );
}
function sameBaseline(a: unknown, b: unknown) {
  if (!isDeepStrictEqual(a, b))
    throw new RecoveryConflict(
      'Full protected source baseline differs; preserve quarantined material',
    );
}
function compatible(m: z.output<typeof ManifestSchema>) {
  if (
    m.schemaFingerprint !== DATABASE_DEFINITION_FINGERPRINT ||
    !isDeepStrictEqual(m.collections, BUSINESS_COLLECTIONS) ||
    m.sourceFingerprint !== targetFingerprint(parseOperatorTarget(m.sourceDescriptor))
  )
    throw new RecoveryConflict('Archived schema, namespace or source identity differs');
  if (
    m.quiescence.stateTime !== m.stateTime ||
    !m.quiescence.fingerprints.includes(m.sourceFingerprint) ||
    Date.parse(m.captureStartedAt) < Date.parse(m.stateTime) ||
    Date.parse(m.captureCompletedAt) < Date.parse(m.captureStartedAt) ||
    Date.parse(m.captureCompletedAt) > Date.parse(m.quiescence.expiresAt)
  )
    throw new RecoveryConflict('Archived capture chronology or quiescence context differs');
}
async function source(c: Context) {
  const target = await descriptor(c.profile.sourceDescriptor, c.profile);
  if (!c.profile.sourceUriFile) throw new RecoveryConfig('Explicit protected source URI required');
  return openTarget(c.profile, target, c.profile.sourceUriFile, c.fingerprint);
}
async function backup(c: Context) {
  if (!c.id) throw new RecoveryConfig('Backup identity required');
  if (c.mode === 'verify') {
    const set = await trustedSet(c.profile, c.id, c.fingerprint, c.job);
    compatible(set.manifest);
    if (
      set.entry.state !== 'VERIFIED' ||
      !set.entry.verification ||
      set.entry.verification.receiptSha256 !== set.entry.receiptSha256 ||
      set.entry.verification.targetFingerprint === c.fingerprint ||
      Date.parse(set.entry.verification.completedAt) < Date.parse(set.receipt.completedAt) ||
      Date.parse(set.entry.verification.completedAt) > Date.now()
    )
      throw new RecoveryConflict(
        'Captured set is readable; restore/security/custody qualification is NOT RUN',
      );
    return {
      outcome: 'VERIFIED_CATALOG_SET',
      baselineComparison: 'NOT RUN',
      currentSourceInspection: 'NOT RUN',
    };
  }
  await collision(c.profile, c.id);
  const frozen = await barrier(c.profile, [c.fingerprint]);
  const connection = await source(c);
  let scratch: Scratch | undefined;
  try {
    const before = await reconcile(connection.db, connection.target, c.job);
    sameBaseline(frozen, await barrier(c.profile, [c.fingerprint]));
    if (c.mode === 'plan')
      return {
        outcome: 'CAPTURE_PLAN',
        collections: BUSINESS_COLLECTIONS.length,
        dataWritten: false,
        quiescence: 'OPERATOR_ATTESTED',
        qualification: 'NOT RUN',
      };
    requireApplyContext();
    await barrier(c.profile, [c.fingerprint]);
    const release = releaseId(),
      started = new Date().toISOString();
    const server = await connection.db.command({ buildInfo: 1 }, { timeoutMS: c.job.remaining() });
    const parameter = await connection.db
      .admin()
      .command(
        { getParameter: 1, featureCompatibilityVersion: 1 },
        { timeoutMS: c.job.remaining() },
      );
    const serverVersion = z.string().parse(server.version),
      fcv = z
        .strictObject({ version: z.string() })
        .parse(parameter.featureCompatibilityVersion).version;
    scratch = await Scratch.create(c.profile);
    const configuration = await scratch.write(
      'mongo-config.yml',
      `uri: ${JSON.stringify(connection.uri)}\n`,
    );
    const archiveName = `${c.id}.archive.gz.age`,
      manifestName = `${c.id}.manifest.json.age`,
      root = c.profile.encryptedRoots[0];
    const archivePartial = join(root, archiveName + '.partial');
    const dump = child(
      c.profile.tools.dump.path,
      [
        `--config=${configuration}`,
        `--db=${connection.target.database}`,
        '--readPreference=primary',
        '--numParallelCollections=1',
        '--archive',
        '--gzip',
        '--excludeCollection=sessions',
        ...(connection.target.environment === 'test'
          ? [`--excludeCollection=${TEST_RUN_COLLECTION}`]
          : []),
      ],
      c.job,
      scratch.root,
    );
    dump.process.stdin.end();
    let archiveInfo: Awaited<ReturnType<typeof encrypt>> | undefined;
    await settled(
      [
        dump.done,
        encrypt(c.profile, dump.process.stdout, archivePartial, LIMITS.archive, c.job).then(
          (result) => {
            archiveInfo = result;
          },
        ),
      ],
      c.job,
    );
    if (!archiveInfo) throw new Error('Missing settled archive outcome');
    const after = await reconcile(connection.db, connection.target, c.job);
    sameBaseline(before, after);
    const retained = await barrier(c.profile, [c.fingerprint]);
    sameBaseline(frozen, retained);
    const completed = new Date().toISOString();
    const m = ManifestSchema.parse({
      formatVersion: 1,
      digestVersion: 1,
      backupId: c.id,
      sourceDescriptor: connection.target,
      sourceFingerprint: c.fingerprint,
      schemaFingerprint: DATABASE_DEFINITION_FINGERPRINT,
      releaseId: release,
      serverVersion,
      fcv,
      tools: { dump: '100.20.1', restore: '100.20.1', age: '1.3.2' },
      stateTime: frozen.stateTime,
      quiescence: frozen,
      captureStartedAt: started,
      captureCompletedAt: completed,
      collections: BUSINESS_COLLECTIONS,
      ...before,
      invariants: 'PASS',
    });
    const manifestPartial = join(root, manifestName + '.partial'),
      manifestInfo = await encrypt(c.profile, bytes(m), manifestPartial, LIMITS.manifest, c.job);
    // An authenticated EOF read must finish before either partial is promoted.
    await decrypt(c.profile, archivePartial, discard(), LIMITS.archive, c.job);
    sameBaseline(await manifest(c.profile, manifestPartial, c.job), m);
    await barrier(c.profile, [c.fingerprint]);
    await promote(archivePartial, join(root, archiveName));
    await promote(manifestPartial, join(root, manifestName));
    const receipt = ReceiptSchema.parse({
      formatVersion: 1,
      backupId: c.id,
      sourceFingerprint: c.fingerprint,
      stateTime: frozen.stateTime,
      completedAt: completed,
      releaseId: release,
      tools: m.tools,
      recipientSetFingerprint: c.profile.recipientSetFingerprint,
      archive: { filename: archiveName, ...archiveInfo },
      manifest: { filename: manifestName, ...manifestInfo },
    });
    await exclusive(join(root, `${c.id}.receipt.json`), json(receipt));
    await replicate(c.profile, receipt, c.job);
    await decrypt(
      c.profile,
      join(c.profile.encryptedRoots[1], archiveName),
      discard(),
      LIMITS.archive,
      c.job,
    );
    sameBaseline(
      await manifest(c.profile, join(c.profile.encryptedRoots[1], manifestName), c.job),
      m,
    );
    sameBaseline(frozen, await barrier(c.profile, [c.fingerprint]));
    await appendCaptured(c.profile, receipt);
    return {
      outcome: 'CAPTURED',
      qualification: 'NOT RUN',
      securityPreparation: 'NOT RUN',
      publication: 'DISABLED',
    };
  } finally {
    try {
      if (scratch) await scratch.close();
    } finally {
      await connection.close();
    }
  }
}
async function restore(c: Context) {
  if (!c.source || !c.id || !c.profile.targetDescriptor || !c.profile.targetUriFile)
    throw new RecoveryConfig('Explicit source, isolated target and backup identity required');
  if (c.source === c.fingerprint)
    throw new RecoveryConfig('Recovery target must differ from source');
  const set = await trustedSet(c.profile, c.id, c.source, c.job);
  compatible(set.manifest);
  const reviewedSource = await descriptor(c.profile.sourceDescriptor, c.profile);
  sameBaseline(reviewedSource, set.manifest.sourceDescriptor);
  const target = await descriptor(c.profile.targetDescriptor, c.profile, true);
  if (target.host === reviewedSource.host && target.database === reviewedSource.database)
    throw new RecoveryConfig('Source database cannot be the import target');
  if (
    [target.privateWorkspaceId, target.ownerUserId, target.demoWorkspaceId].some(
      (v, i) =>
        v !==
        [
          reviewedSource.privateWorkspaceId,
          reviewedSource.ownerUserId,
          reviewedSource.demoWorkspaceId,
        ][i],
    )
  )
    throw new RecoveryConfig('Restore must preserve archived identity bindings');
  const frozen = await barrier(c.profile, [c.source, c.fingerprint]);
  // No source connection is opened: catalog/descriptor/manifest are the source authority.
  const connection = await openTarget(
    c.profile,
    target,
    c.profile.targetUriFile,
    c.fingerprint,
    true,
  );
  let scratch: Scratch | undefined;
  try {
    if (c.mode === 'verify') {
      const observed = await reconcile(connection.db, target, c.job);
      sameBaseline(frozen, await barrier(c.profile, [c.source, c.fingerprint]));
      const baselineBeforeSecurity = isDeepStrictEqual(observed.baseline, set.manifest.baseline);
      if (baselineBeforeSecurity)
        return {
          outcome: 'IMPORTED_QUARANTINED',
          baselineComparison: 'PASS',
          securityPreparation: 'NOT RUN',
          promotion: 'NOT AUTHORIZED',
        };
      await securityComparison(c, connection, observed, set.manifest);
      sameBaseline(frozen, await barrier(c.profile, [c.source, c.fingerprint]));
      return {
        outcome: 'SECURITY_PREPARED_QUARANTINED',
        baselineComparison: 'AUTHORIZED_SECURITY_DELTA_ONLY',
        custodyQualification: 'NOT RUN',
        promotion: 'NOT AUTHORIZED',
      };
    }
    const names = await connection.db
      .listCollections({}, { nameOnly: true, timeoutMS: c.job.remaining() })
      .toArray();
    if (names.length)
      throw new RecoveryConflict(
        'Restore requires a genuinely empty recovery database; retain any existing or partial target',
      );
    if (c.mode === 'plan')
      return {
        outcome: 'RESTORE_PLAN',
        collections: BUSINESS_COLLECTIONS.length,
        dataWritten: false,
        sourceContacted: false,
      };
    requireApplyContext();
    const server = await connection.db.command({ buildInfo: 1 }, { timeoutMS: c.job.remaining() });
    const parameter = await connection.db
      .admin()
      .command(
        { getParameter: 1, featureCompatibilityVersion: 1 },
        { timeoutMS: c.job.remaining() },
      );
    if (
      server.version !== set.manifest.serverVersion ||
      (parameter.featureCompatibilityVersion as { version?: unknown } | undefined)?.version !==
        set.manifest.fcv
    )
      throw new RecoveryConflict('Explicit compatible server/FCV required');
    scratch = await Scratch.create(c.profile);
    const archive = join(scratch.root, 'restore.archive.gz');
    await exclusive(archive, Buffer.alloc(0));
    await scratch.claim(archive);
    await decrypt(
      c.profile,
      set.archive,
      createWriteStream(archive, { flags: 'r+' }),
      LIMITS.archive,
      c.job,
      set.receipt.archive,
    );
    sameBaseline(
      await manifest(
        c.profile,
        join(c.profile.encryptedRoots[0], set.receipt.manifest.filename),
        c.job,
        set.receipt.manifest,
      ),
      set.manifest,
    );
    sameBaseline(frozen, await barrier(c.profile, [c.source, c.fingerprint]));
    // All authentication/decryption is settled before the first database write.
    await setupVerifiedSchema(connection.db, 'apply', c.job.remaining);
    const configuration = await scratch.write(
      'mongo-config.yml',
      `uri: ${JSON.stringify(connection.uri)}\n`,
    );
    const args = [
      `--config=${configuration}`,
      '--archive',
      '--gzip',
      '--numParallelCollections=1',
      '--numInsertionWorkersPerCollection=1',
      '--stopOnError',
      '--noIndexRestore',
      '--noOptionsRestore',
      '--writeConcern={"w":"majority","j":true}',
      ...BUSINESS_COLLECTIONS.map((name) => `--nsInclude=${reviewedSource.database}.${name}`),
      `--nsExclude=${reviewedSource.database}.sessions`,
      `--nsFrom=${reviewedSource.database}.*`,
      `--nsTo=${target.database}.*`,
    ];
    const importing = child(c.profile.tools.restore.path, args, c.job, scratch.root);
    await settled(
      [
        transfer(createReadStream(archive), importing.process.stdin, LIMITS.archive, c.job),
        transfer(importing.process.stdout, discard(), 16384, c.job),
        importing.done,
      ],
      c.job,
    );
    if (
      await connection.db
        .collection('sessions')
        .countDocuments({}, { timeoutMS: c.job.remaining() })
    )
      throw new RecoveryConflict('Restored sessions must remain empty');
    const observed = await reconcile(connection.db, target, c.job);
    sameBaseline(observed, {
      baseline: set.manifest.baseline,
      securityBaseline: set.manifest.securityBaseline,
    });
    sameBaseline(frozen, await barrier(c.profile, [c.source, c.fingerprint]));
    return {
      outcome: 'IMPORTED_QUARANTINED',
      baselineComparison: 'PASS',
      securityPreparation: 'NOT RUN',
      promotion: 'NOT AUTHORIZED',
    };
  } finally {
    try {
      if (scratch) await scratch.close();
    } finally {
      await connection.close();
    }
  }
}
async function securityComparison(
  c: Context,
  connection: Awaited<ReturnType<typeof openTarget>>,
  observed: Awaited<ReturnType<typeof reconcile>>,
  m: z.output<typeof ManifestSchema>,
) {
  if (!c.profile.securityReviewFile)
    throw new RecoveryConflict(
      'Post-import security preparation and independent review remain required',
    );
  const review = await readJson(c.profile.securityReviewFile, SecurityReviewSchema);
  if (
    review.backupId !== c.id ||
    review.targetFingerprint !== c.fingerprint ||
    Date.parse(review.expiresAt) <= Date.now()
  )
    throw new RecoveryConfig('Current security review differs');
  for (const name of BUSINESS_COLLECTIONS)
    if (!['users', 'workspaces'].includes(name))
      sameBaseline(observed.baseline[name], m.baseline[name]);
  const a = observed.securityBaseline,
    b = m.securityBaseline;
  if (
    a.usersNormalized !== b.usersNormalized ||
    a.workspacesNormalized !== b.workspacesNormalized ||
    a.passwordSha256 === b.passwordSha256 ||
    BigInt(a.authVersion) !== BigInt(b.authVersion) + 1n ||
    BigInt(a.ownerEligibility) !== BigInt(b.ownerEligibility) + 1n ||
    BigInt(a.workspaceEligibility) !== BigInt(b.workspaceEligibility) + 1n ||
    observed.baseline.users?.count !== m.baseline.users?.count ||
    observed.baseline.workspaces?.count !== m.baseline.workspaces?.count
  )
    throw new RecoveryConflict(
      'Recovery changes exceed the explicit credential/eligibility transformation',
    );
  const owner = await connection.db
    .collection('users')
    .findOne(
      { _id: new ObjectId(connection.target.ownerUserId) },
      { timeoutMS: c.job.remaining() },
    );
  if (
    !owner ||
    !(owner.updatedAt instanceof Date) ||
    owner.updatedAt.getTime() < Date.parse(m.stateTime) ||
    owner.updatedBy?.kind !== 'operator' ||
    owner.updatedBy?.userId !== null ||
    (await connection.db
      .collection('sessions')
      .countDocuments({}, { timeoutMS: c.job.remaining() }))
  )
    throw new RecoveryConflict('Owner recovery provenance/session invalidation is incomplete');
}
async function reconcileJob(c: Context) {
  const restored = Boolean(c.profile.targetDescriptor);
  const original = await descriptor(c.profile.sourceDescriptor, c.profile);
  const sourceFingerprint = restored ? targetFingerprint(original) : c.fingerprint;
  if (restored && (!c.profile.targetUriFile || !c.profile.recovery))
    throw new RecoveryConfig('Restored reconciliation requires its independent target capability');
  const target = restored
    ? await descriptor(c.profile.targetDescriptor!, c.profile, true)
    : original;
  if (
    restored &&
    (sourceFingerprint === c.fingerprint ||
      (target.host === original.host && target.database === original.database))
  )
    throw new RecoveryConfig('Restored reconciliation cannot alias the source');
  const connection = restored
    ? await openTarget(c.profile, target, c.profile.targetUriFile!, c.fingerprint, true)
    : await source(c);
  try {
    const frozen = await barrier(
      c.profile,
      restored ? [sourceFingerprint, c.fingerprint] : [c.fingerprint],
    );
    const observed = await reconcile(connection.db, connection.target, c.job);
    sameBaseline(
      frozen,
      await barrier(c.profile, restored ? [sourceFingerprint, c.fingerprint] : [c.fingerprint]),
    );
    if (!c.id)
      return {
        outcome: 'CURRENT_INVARIANTS',
        baselineComparison: 'NOT RUN',
        publicationQualification: 'NOT RUN',
      };
    const set = await trustedSet(c.profile, c.id, sourceFingerprint, c.job);
    compatible(set.manifest);
    sameBaseline(set.manifest.sourceDescriptor, original);
    const expected = {
      baseline: set.manifest.baseline,
      securityBaseline: set.manifest.securityBaseline,
    };
    const exact = isDeepStrictEqual(observed, expected);
    if (!exact && restored) await securityComparison(c, connection, observed, set.manifest);
    else sameBaseline(observed, expected);
    sameBaseline(
      frozen,
      await barrier(c.profile, restored ? [sourceFingerprint, c.fingerprint] : [c.fingerprint]),
    );
    return {
      outcome: 'RECONCILED',
      baselineComparison: exact ? 'PASS' : 'AUTHORIZED_SECURITY_DELTA_ONLY',
      publicationQualification: 'NOT RUN',
      promotion: 'NOT AUTHORIZED',
    };
  } finally {
    await connection.close();
  }
}
export async function run(purpose: 'backup' | 'restore' | 'reconcile') {
  let c: Context | undefined;
  try {
    c = await loadJob(purpose);
    const result = await { backup, restore, reconcile: reconcileJob }[purpose](c);
    console.log(
      JSON.stringify({
        mode: c.mode,
        targetFingerprint: c.fingerprint,
        backupId: c.id ?? null,
        ...result,
      }),
    );
  } catch (error) {
    process.exitCode =
      error instanceof RecoveryConfig ||
      error instanceof InvalidDatabaseTarget ||
      error instanceof z.ZodError
        ? 2
        : error instanceof RecoveryConflict ||
            (error instanceof Error && error.constructor.name === 'SchemaDrift')
          ? 3
          : 1;
    console.error(
      JSON.stringify({
        outcome: 'REFUSED_OR_QUARANTINED',
        exitCode: process.exitCode,
        automaticRetry: false,
        promotion: 'NOT AUTHORIZED',
        reason:
          error instanceof RecoveryConfig || error instanceof RecoveryConflict
            ? error.message
            : 'Configuration, execution or delivery could not be established; retain quarantine',
      }),
    );
  } finally {
    c?.job.close();
  }
}

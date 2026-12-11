import { drainCoreTransactions } from '../infrastructure/database/transactionRunner.js';
import { readSecret } from './ownerCommand.js';
import { readFile } from 'node:fs/promises';
import { isAbsolute } from 'node:path';
import { MongoClient } from 'mongodb';
import { STOCKROOM_MONGO_CLIENT_OPTIONS } from '../infrastructure/database/client.js';
import {
  InvalidDatabaseTarget,
  parseOperatorTarget,
  verifyOperatorConfiguration,
} from '../infrastructure/database/target.js';
import { createTrustedOpeningAuthority } from '../modules/inventory/postingAuthority.js';
import { compileDemoManifest } from './seedData/manifest.js';
import { DEMO_DATASET, DEMO_VERSION } from './seedData/seedIdentity.js';
import { inspectSeed, SeedConflict } from './seedData/analyze.js';
import { executeSeedStep } from './seedData/executeStep.js';

/** Explicit CLI entry point. Importing domain modules, startup and GETs never invoke apply. */
async function main() {
  const flags = process.argv.slice(2),
    allowed = ['--mode', '--dataset', '--version', '--expect-target'];
  if (
    flags.length !== 8 ||
    allowed.some((k) => flags.filter((x) => x === k).length !== 1) ||
    flags.some((v, i) => i % 2 === 0 && !allowed.includes(v))
  )
    throw new InvalidDatabaseTarget(
      'Explicit seed mode, dataset, version and fingerprint are required.',
    );
  const value = (key: string) => flags[flags.indexOf(key) + 1];
  const mode = value('--mode'),
    fingerprint = value('--expect-target');
  if (
    !['plan', 'apply', 'verify'].includes(mode ?? '') ||
    value('--dataset') !== DEMO_DATASET ||
    value('--version') !== String(DEMO_VERSION) ||
    !fingerprint
  )
    throw new InvalidDatabaseTarget('Unsupported seed definition or mode.');
  const file = process.env.STOCKROOM_TARGET_DESCRIPTOR_FILE;
  if (!file || !isAbsolute(file))
    throw new InvalidDatabaseTarget('An absolute reviewed target descriptor is required.');
  let target: ReturnType<typeof parseOperatorTarget>;
  try {
    target = parseOperatorTarget(JSON.parse(await readFile(file, 'utf8')) as unknown);
  } catch {
    throw new InvalidDatabaseTarget(
      'A valid independently reviewed target descriptor is required.',
    );
  }
  const environment = { ...process.env };
  if (environment.STOCKROOM_MONGODB_URI_FILE) {
    try {
      environment.STOCKROOM_MONGODB_URI = await readSecret('STOCKROOM_MONGODB_URI', environment);
    } catch {
      throw new InvalidDatabaseTarget('The protected operator URI source is invalid.');
    }
    delete environment.STOCKROOM_MONGODB_URI_FILE;
  }
  const uri = verifyOperatorConfiguration(target, fingerprint, environment);
  if (
    environment.STOCKROOM_RELEASE_ID !== undefined &&
    !/^[A-Za-z0-9._-]{1,80}$/.test(environment.STOCKROOM_RELEASE_ID)
  )
    throw new InvalidDatabaseTarget('Invalid release identity.');
  if (['staging', 'production'].includes(target.environment) && !environment.STOCKROOM_RELEASE_ID)
    throw new InvalidDatabaseTarget(
      'A release identity is required for a hosted operator command.',
    );
  if (
    !target.demoWorkspaceId ||
    target.demoWorkspaceId === target.ownerUserId ||
    process.env.STOCKROOM_DEMO_ENABLED !== 'false'
  )
    throw new InvalidDatabaseTarget('A distinct unpublished sample binding is required.');
  if (mode === 'apply' && process.env.STOCKROOM_SERVE_MODE !== 'maintenance')
    throw new InvalidDatabaseTarget(
      'Seed apply requires the maintenance barrier and quiesced writers.',
    );
  const manifest = compileDemoManifest(target.demoWorkspaceId);
  const client = new MongoClient(uri, {
    ...STOCKROOM_MONGO_CLIENT_OPTIONS,
    ...(['staging', 'production'].includes(target.environment)
      ? { tls: true, tlsAllowInvalidCertificates: false, tlsAllowInvalidHostnames: false }
      : {}),
  });
  try {
    await client.connect();
    const authority = await createTrustedOpeningAuthority({
      client,
      target,
      expectedFingerprint: fingerprint,
      environment,
      capability: process.env.STOCKROOM_TEST_RUN_CAPABILITY ?? '',
      kind: 'seed',
      displayName: 'Sample Owner',
      sample: true,
    });
    let state = await inspectSeed(client, authority.db, manifest);
    if (mode === 'apply') {
      if (state.analysis.state === 'drift' || state.analysis.state === 'unproven')
        throw new SeedConflict(
          'Existing sample drift or unproven history blocks new dependent writes. Preserve it and inspect the read-only plan.',
        );
      while (state.analysis.completed < manifest.steps.length) {
        const previous = state.analysis.completed;
        // A later apply reproduces the same frozen intent. Missing evidence never becomes a new key.
        await executeSeedStep(authority, manifest.steps[previous]!);
        state = await inspectSeed(client, authority.db, manifest);
        if (
          state.analysis.completed !== previous + 1 ||
          !['prefix', 'complete'].includes(state.analysis.state)
        )
          throw new SeedConflict(
            'The committed prefix could not be confirmed. Preserve the target and reconcile the original step.',
          );
      }
    }
    const drift = state.baseline;
    console.log(
      JSON.stringify({
        target: fingerprint,
        releaseId: environment.STOCKROOM_RELEASE_ID ?? null,
        mode,
        dataset: DEMO_DATASET,
        version: DEMO_VERSION,
        ...state.analysis,
        baseline:
          state.analysis.state === 'complete' ? (drift.length ? 'drift' : 'exact') : 'not-complete',
        issues: [...state.analysis.issues, ...drift],
        published: false,
      }),
    );
    if (mode !== 'plan' && (state.analysis.state !== 'complete' || drift.length))
      process.exitCode = 3;
  } finally {
    await drainCoreTransactions(client);
    await client.close();
  }
}
void main().catch((error: unknown) => {
  console.error(
    error instanceof InvalidDatabaseTarget
      ? error.message
      : error instanceof SeedConflict
        ? error.message
        : 'Seed outcome could not be confirmed. Preserve the target and inspect the original manifest identities before another deliberate apply.',
  );
  process.exitCode =
    error instanceof InvalidDatabaseTarget ? 2 : error instanceof SeedConflict ? 3 : 1;
});

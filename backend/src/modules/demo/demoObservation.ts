import { hasApprovedPublicContent } from '../../scripts/seedData/publicContent.js';
import type { AppConfig } from '../../config/env.js';
import { ApiProblem } from '../../http/apiResponse.js';
import { runCoreTransaction } from '../../infrastructure/database/transactionRunner.js';
import type { Workspace } from '../auth/ownerRepository.js';
import {
  sampleSnapshot,
  type ReadDependencies,
  type SampleSnapshot,
} from '../workspaces/domainSnapshot.js';
import { compileDemoManifest } from '../../scripts/seedData/manifest.js';
import {
  readSampleRecords,
  analyzeRecords,
  reconcileBaseline,
  inspectSeed,
} from '../../scripts/seedData/analyze.js';

const verified = new WeakSet<AppConfig>();
const manifests = new Map<string, ReturnType<typeof compileDemoManifest>>();
function manifestFor(root: string) {
  let manifest = manifests.get(root);
  if (!manifest) {
    manifest = compileDemoManifest(root);
    manifests.set(root, manifest);
  }
  return manifest;
}
/** Startup publication admission only observes; it never seeds, repairs or enables configuration. */
export async function verifyDemoBinding(
  deps: ReadDependencies,
  config: AppConfig,
): Promise<boolean> {
  verified.delete(config);
  const root = config.STOCKROOM_DEMO_WORKSPACE_ID;
  if (
    !config.STOCKROOM_DEMO_ENABLED ||
    !root ||
    root === config.STOCKROOM_PRIVATE_WORKSPACE_ID ||
    root === config.STOCKROOM_OWNER_USER_ID
  )
    return false;
  try {
    const state = await inspectSeed(deps.client, deps.db, manifestFor(root));
    if (state.analysis.state !== 'complete' || state.baseline.length) return false;
    verified.add(config);
    return true;
  } catch {
    return false;
  }
}
const unavailable = () =>
  new ApiProblem(503, 'SERVICE_UNAVAILABLE', 'The sample workspace is currently unavailable.');
export async function demoObservation<T>(
  deps: ReadDependencies,
  config: AppConfig,
  work: (scope: SampleSnapshot) => Promise<T>,
): Promise<T> {
  const root = config.STOCKROOM_DEMO_WORKSPACE_ID;
  if (
    !verified.has(config) ||
    !config.STOCKROOM_DEMO_ENABLED ||
    !root ||
    root === config.STOCKROOM_PRIVATE_WORKSPACE_ID ||
    root === config.STOCKROOM_OWNER_USER_ID
  )
    throw unavailable();
  const manifest = manifestFor(root);
  const result = await runCoreTransaction(
    deps.client,
    async (session, remaining) => {
      const records = await readSampleRecords(deps.db, manifest, session, remaining, false);
      const state = analyzeRecords(manifest, records);
      if (state.state !== 'complete' || reconcileBaseline(manifest, records).length)
        throw unavailable();
      if (!hasApprovedPublicContent(manifest, records)) throw unavailable();
      const workspace = await deps.db
        .collection<Workspace>('workspaces', { promoteLongs: false })
        .findOne(
          { _id: manifest.root, kind: 'demo', status: 'active', plan: 'pro' },
          { session, timeoutMS: remaining() },
        );
      if (!workspace) throw unavailable();
      return work(sampleSnapshot(deps, workspace, session, remaining));
    },
    { kind: 'read' },
  );
  if (result.status === 'committed') return result.value;
  if (result.error instanceof ApiProblem && [404, 409, 422].includes(result.error.status))
    throw new ApiProblem(result.error.status, result.error.code, result.error.message);
  throw unavailable();
}

import { withRawClient } from './replicaSet.js';
import { setupVerifiedSchema } from '../../src/scripts/database/setupDatabase.js';
import {
  createTrustedOpeningAuthority,
  type PostingAuthority,
} from '../../src/modules/inventory/postingAuthority.js';
import { LOCAL_REPLICA_URI } from '../../src/infrastructure/database/target.js';
import { compileDemoManifest } from '../../src/scripts/seedData/manifest.js';
import { executeSeedStep } from '../../src/scripts/seedData/executeStep.js';
import type { Db } from 'mongodb';

/** Positive setup uses the canonical guarded services; no direct balance/history writes. */
export async function withSampleFixture(
  work: (fixture: {
    db: Db;
    authority: PostingAuthority;
    manifest: ReturnType<typeof compileDemoManifest>;
  }) => Promise<void>,
  construction: 'complete' | 'masters' = 'complete',
) {
  await withRawClient(async (client, db, run) => {
    await setupVerifiedSchema(db, 'apply');
    const authority = await createTrustedOpeningAuthority({
      client,
      target: run.target,
      expectedFingerprint: run.fingerprint,
      capability: run.capability,
      kind: 'seed',
      displayName: 'Sample Owner',
      sample: true,
      environment: {
        STOCKROOM_ENVIRONMENT: 'test',
        STOCKROOM_MONGODB_URI: LOCAL_REPLICA_URI,
        STOCKROOM_DB_NAME: db.databaseName,
        STOCKROOM_PRIVATE_WORKSPACE_ID: run.target.privateWorkspaceId,
        STOCKROOM_OWNER_USER_ID: run.target.ownerUserId,
        STOCKROOM_DEMO_WORKSPACE_ID: run.target.demoWorkspaceId!,
      },
    });
    const manifest = compileDemoManifest(run.target.demoWorkspaceId!);
    for (const step of manifest.steps) {
      if (
        construction === 'masters' &&
        !['root', 'warehouse', 'bin', 'product', 'supplier'].includes(step.command)
      )
        continue;
      await executeSeedStep(authority, step);
    }
    await work({ db: authority.db, authority, manifest });
  });
}

import { describe, expect, it } from 'vitest';
import { withRawClient } from '../support/replicaSet.js';
import { setupVerifiedSchema } from '../../src/scripts/database/setupDatabase.js';
import { createTrustedOpeningAuthority } from '../../src/modules/inventory/postingAuthority.js';
import { LOCAL_REPLICA_URI } from '../../src/infrastructure/database/target.js';
import { compileDemoManifest } from '../../src/scripts/seedData/manifest.js';
import { executeSeedStep } from '../../src/scripts/seedData/executeStep.js';
import { inspectSeed } from '../../src/scripts/seedData/analyze.js';

describe('P14 local sample workflow qualification on an owned replica-set database', () => {
  it('constructs the frozen workflows, reconciles literal stock/report expectations and preserves restart identities', async () => {
    await withRawClient(async (client, db, run) => {
      await setupVerifiedSchema(db, 'apply');
      const authority = await createTrustedOpeningAuthority({
        client,
        target: run.target,
        expectedFingerprint: run.fingerprint,
        capability: run.capability,
        environment: {
          STOCKROOM_ENVIRONMENT: 'test',
          STOCKROOM_MONGODB_URI: LOCAL_REPLICA_URI,
          STOCKROOM_DB_NAME: db.databaseName,
          STOCKROOM_PRIVATE_WORKSPACE_ID: run.target.privateWorkspaceId,
          STOCKROOM_OWNER_USER_ID: run.target.ownerUserId,
          STOCKROOM_DEMO_WORKSPACE_ID: run.target.demoWorkspaceId!,
        },
        kind: 'seed',
        displayName: 'Sample Owner',
        sample: true,
      });
      const manifest = compileDemoManifest(run.target.demoWorkspaceId!);
      expect((await inspectSeed(client, db, manifest)).analysis.state).toBe('missing');
      const firstPosting = manifest.steps.findIndex((step) => step.command === 'post');
      expect(firstPosting).toBeGreaterThan(0);
      for (const [index, step] of manifest.steps.entries()) {
        if (index === firstPosting) {
          const prefix = await inspectSeed(client, db, manifest);
          expect(prefix.analysis.state).toBe('prefix');
          expect(prefix.analysis.completed).toBe(index);
          expect(prefix.analysis.next).toBe(step.key);
          expect(prefix.analysis.issues).toEqual([]);
        }
        await executeSeedStep(authority, step);
      }
      const completed = await inspectSeed(client, db, manifest);
      expect(completed.analysis.state).toBe('complete');
      expect(completed.baseline).toEqual([]);
      expect(await db.collection('posting_operations').countDocuments({})).toBe(34);
      expect(await db.collection('stock_movements').countDocuments({})).toBe(30);
      expect(await db.collection('stock_balances').countDocuments({})).toBe(23);
      expect(await db.collection('users').countDocuments({})).toBe(0);
      const accepted = await db
        .collection('posting_operations')
        .find({}, { projection: { _id: 1, operationKey: 1, intentDigest: 1 } })
        .sort({ _id: 1 })
        .toArray();
      const restarted = await inspectSeed(
        client,
        db,
        compileDemoManifest(run.target.demoWorkspaceId!),
      );
      expect(restarted.analysis.state).toBe('complete');
      expect(restarted.baseline).toEqual([]);
      for (const step of manifest.steps.filter((step) => step.command === 'post'))
        await executeSeedStep(authority, step);
      const replayed = await inspectSeed(client, db, manifest);
      expect(replayed.analysis.state).toBe('complete');
      expect(replayed.baseline).toEqual([]);
      expect(await db.collection('stock_movements').countDocuments({})).toBe(30);
      expect(
        await db
          .collection('posting_operations')
          .find({}, { projection: { _id: 1, operationKey: 1, intentDigest: 1 } })
          .sort({ _id: 1 })
          .toArray(),
      ).toEqual(accepted);
    });
  }, 240_000);
});

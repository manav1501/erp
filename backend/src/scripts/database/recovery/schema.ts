import { z } from 'zod';
import { isAbsolute } from 'node:path';
import { DATABASE_DEFINITIONS } from '../../../infrastructure/database/manifest.js';
export const BUSINESS_COLLECTIONS = Object.freeze(
  DATABASE_DEFINITIONS.filter((d) => d.name !== 'sessions').map((d) => d.name),
);
export const LIMITS = {
  archive: 1_073_741_824,
  manifest: 16_777_216,
  jobMs: 1_800_000,
  document: 1_048_576,
} as const;
export const hash = z.string().regex(/^[a-f0-9]{64}$/),
  instant = z.iso.datetime({ precision: 3 }),
  backupId = z.uuidv4(),
  absolute = z.string().refine(isAbsolute);
const tool = z.strictObject({ path: absolute, sha256: hash, version: z.string() });
export const ProfileSchema = z
  .strictObject({
    formatVersion: z.literal(1),
    purpose: z.enum(['backup', 'restore', 'reconcile']),
    environment: z.enum(['local', 'test', 'staging', 'production']),
    sourceDescriptor: absolute,
    sourceUriFile: absolute.nullable(),
    targetDescriptor: absolute.nullable(),
    targetUriFile: absolute.nullable(),
    encryptedRoots: z.tuple([absolute, absolute]),
    failureDomains: z.tuple([z.string().min(1).max(80), z.string().min(1).max(80)]),
    scratchRoot: absolute,
    tools: z.strictObject({
      dump: tool.extend({ version: z.literal('100.20.1') }),
      restore: tool.extend({ version: z.literal('100.20.1') }),
      age: tool.extend({ version: z.literal('1.3.2') }),
    }),
    recipientsFile: absolute,
    recipientSetFingerprint: hash,
    identityFile: absolute,
    catalogFile: absolute,
    barrierFile: absolute,
    encryptedVolumeReview: absolute,
    securityReviewFile: absolute.nullable(),
    recovery: z
      .strictObject({
        runId: z.string().regex(/^[0-9a-f]{32}$/),
        capabilityFile: absolute,
        capabilityDigest: hash,
      })
      .nullable(),
  })
  .superRefine((p, c) => {
    if (p.encryptedRoots[0] === p.encryptedRoots[1] || p.failureDomains[0] === p.failureDomains[1])
      c.addIssue({ code: 'custom', message: 'Distinct reviewed custody locations required' });
    if (p.purpose === 'restore' && (!p.targetDescriptor || !p.targetUriFile || !p.recovery))
      c.addIssue({
        code: 'custom',
        message: 'Restore requires explicit recovery target and capability',
      });
  });
export type Profile = z.infer<typeof ProfileSchema>;
export const BaselineSchema = z.strictObject(
  Object.fromEntries(
    BUSINESS_COLLECTIONS.map((name) => [
      name,
      z.strictObject({
        count: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
        sha256: hash,
      }),
    ]),
  ),
);
export const SecurityBaselineSchema = z.strictObject({
  authVersion: z.string().regex(/^[1-9][0-9]*$/),
  ownerEligibility: z.string().regex(/^[1-9][0-9]*$/),
  workspaceEligibility: z.string().regex(/^[1-9][0-9]*$/),
  passwordSha256: hash,
  usersNormalized: hash,
  workspacesNormalized: hash,
});
export const SecurityReviewSchema = z.strictObject({
  formatVersion: z.literal(1),
  backupId,
  targetFingerprint: hash,
  freshSessionSecrets: z.literal(true),
  ownerCredentialRotated: z.literal(true),
  baselineBeforeSecurity: z.literal(true),
  disabledEligibilityReviewed: z.literal(true),
  acceptedTailResolved: z.literal(true),
  reviewedBy: z.string().min(1).max(120),
  expiresAt: instant,
});
const QuiescenceSchema = z.strictObject({
  formatVersion: z.literal(1),
  fingerprints: z.array(hash).min(1).max(2),
  stateTime: instant,
  expiresAt: instant,
  openInstances: z.literal(0),
  writersDisabled: z.literal(true),
  driverWorkSettled: z.literal(true),
  operatorJobsStopped: z.literal(true),
  approvedBy: z.string().min(1).max(120),
});
export const ManifestSchema = z.strictObject({
  formatVersion: z.literal(1),
  digestVersion: z.literal(1),
  backupId,
  sourceDescriptor: z.strictObject({
    environment: z.enum(['local', 'test', 'staging', 'production']),
    host: z.string(),
    replicaSet: z.string(),
    database: z.string(),
    privateWorkspaceId: z.string().regex(/^[a-f0-9]{24}$/),
    ownerUserId: z.string().regex(/^[a-f0-9]{24}$/),
    demoWorkspaceId: z
      .string()
      .regex(/^[a-f0-9]{24}$/)
      .nullable(),
  }),
  sourceFingerprint: hash,
  schemaFingerprint: hash,
  releaseId: z.string().regex(/^[A-Za-z0-9._-]{1,80}$/),
  serverVersion: z.string(),
  fcv: z.string(),
  tools: z.strictObject({
    dump: z.literal('100.20.1'),
    restore: z.literal('100.20.1'),
    age: z.literal('1.3.2'),
  }),
  stateTime: instant,
  quiescence: QuiescenceSchema,
  captureStartedAt: instant,
  captureCompletedAt: instant,
  collections: z.array(z.string()).length(18),
  baseline: BaselineSchema,
  securityBaseline: SecurityBaselineSchema,
  invariants: z.literal('PASS'),
});
const artifact = z.strictObject({
  filename: z.string(),
  bytes: z.number().int().nonnegative(),
  sha256: hash,
});
export const ReceiptSchema = z
  .strictObject({
    formatVersion: z.literal(1),
    backupId,
    sourceFingerprint: hash,
    stateTime: instant,
    completedAt: instant,
    releaseId: z.string().max(80),
    tools: z.strictObject({
      dump: z.literal('100.20.1'),
      restore: z.literal('100.20.1'),
      age: z.literal('1.3.2'),
    }),
    recipientSetFingerprint: hash,
    archive: artifact,
    manifest: artifact,
  })
  .superRefine((r, c) => {
    if (
      r.archive.filename !== `${r.backupId}.archive.gz.age` ||
      r.manifest.filename !== `${r.backupId}.manifest.json.age` ||
      r.archive.bytes > LIMITS.archive ||
      r.manifest.bytes > LIMITS.manifest
    )
      c.addIssue({ code: 'custom', message: 'Invalid artifact identity or bounds' });
  });
export const CatalogSchema = z.strictObject({
  formatVersion: z.literal(1),
  entries: z
    .array(
      z.strictObject({
        backupId,
        receiptSha256: hash,
        state: z.enum(['CAPTURED', 'VERIFIED', 'FAILED', 'DIAGNOSTIC']),
        copies: z.tuple([absolute, absolute]),
        retention: z.enum(['daily', 'weekly', 'preChange', 'incident']),
        hold: z.boolean(),
        verification: z
          .strictObject({
            targetFingerprint: hash,
            receiptSha256: hash,
            baselineBeforeSecurity: z.literal(true),
            invariants: z.literal('PASS'),
            securityPrepared: z.literal(true),
            custodyVerified: z.literal(true),
            completedAt: instant,
          })
          .nullable(),
      }),
    )
    .max(500),
});
export const BarrierSchema = QuiescenceSchema;
export const VolumeReviewSchema = z.strictObject({
  formatVersion: z.literal(1),
  roots: z.array(absolute).length(3),
  encrypted: z.literal(true),
  expiresAt: instant,
  reviewedBy: z.string().min(1).max(120),
});
export class RecoveryConflict extends Error {}
export class RecoveryConfig extends Error {}

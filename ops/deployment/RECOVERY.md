# Protected recovery operator draft

This is an implementation handoff, not a successful recovery record or authority to operate on private data. No backup, import, credential reset, publication or deployment was run during P13. P14-S14 owns actual tools, fault paths, workload limits, custody, accepted-tail handling and promotion qualification. Use D35/D36 for the complete operating requirements.

## Roles and material

Assign named operator, reviewer and recovery-key custodian before an authorized operation. Actual people, on-call/contact channel, provider account/region, source fingerprint, last verified backup, two custody locations and the recovery point are **UNBOUND** until recorded in the protected operator handoff. Never put those private records or secrets in Git. A directory on another drive is not proof of a distinct failure location. The CLI validates the reviewed records and consistency; it cannot independently prove that a human stopped every writer or that a volume is encrypted.

Use MongoDB Database Tools **100.20.1** and age **1.3.2**, separately installed from reviewed vendor distributions. They are operator tools, not server runtime dependencies. The profile pins absolute executable paths, SHA-256 hashes and exact versions. No arbitrary native arguments or shell interpolation are accepted. Actual utility availability and Linux/Windows behavior remain unqualified.

Keep a closed JSON profile outside the repository, owned by the current operator. On POSIX, files must have no group/other permissions and directories must be private. On Windows, `assert-private-path.ps1` checks current-user ownership and permits Allow ACL entries only for that user, SYSTEM and Administrators. Parent directories are checked; symlink/reparse/path aliases fail. Arrange permissions deliberately; the application never weakens ACLs automatically.

The authoritative closed schema is [`schema.ts`](../../backend/src/scripts/database/recovery/schema.ts). Every profile field is required; explicitly use null where allowed:

| Field | Required content |
| --- | --- |
| `formatVersion`, `purpose`, `environment` | `1`; `backup`, `restore` or `reconcile`; reviewed local/test/staging/production context |
| `sourceDescriptor`, `sourceUriFile` | Absolute protected D35 descriptor path; protected URI file for source reads, or null for offline restore |
| `targetDescriptor`, `targetUriFile` | Absolute protected restore descriptor/URI paths; null when unused |
| `encryptedRoots`, `failureDomains` | Exactly two distinct, nonnested absolute private roots and two independently reviewed failure-domain labels |
| `scratchRoot` | A third private, nonnested, encrypted-volume scratch root |
| `tools.dump`, `tools.restore`, `tools.age` | Each `{path, sha256, version}`; exact versions above |
| `recipientsFile`, `recipientSetFingerprint` | Protected text file containing exactly two distinct reviewed native age recipients; fingerprint below |
| `identityFile` | Held recovery identity, outside artifact/scratch roots; never an adjacent bundled key |
| `catalogFile` | Independent protected trusted catalog, outside artifact/scratch roots; initialized deliberately as `{"formatVersion":1,"entries":[]}` |
| `barrierFile`, `encryptedVolumeReview` | Current protected closed review records described below |
| `securityReviewFile` | Protected completed security-preparation review, or null before that step |
| `recovery` | Null for ordinary backup/reconciliation; restore requires `{runId, capabilityFile, capabilityDigest}` |

Fingerprint the two recipients by trimming nonempty noncomment lines, sorting their ASCII strings, serializing the two-element JSON array without whitespace, then SHA-256 hashing its UTF-8 bytes. Each recipient must be a native `age1…` X25519 recipient. Review both fingerprints out of band. `capabilityDigest` is SHA-256 of the exact UTF-8 secret-file bytes, without trimming. Use fresh unpredictable operator-owned capability material. Never pass a URI, password or identity on the command line. Secret text files have no BOM or incidental trailing newline.

The source descriptor uses the existing D35 identity fields and fingerprint algorithm in [README](README.md). Restore preserves its business identity bindings. The target must be independently reviewed and different from the source; this implementation supports isolated `stockroom_restore_<32 lower-hex runId>` targets. The prefix alone grants no authority: an independent capability, matching expected target fingerprint, actual primary identity and protected context are mandatory. A local recovery target still requires the existing fixed loopback replica set. Hosted targets require authenticated reviewed Atlas SRV/TLS. No source connection is opened by restore; an offline source is supported through the trusted catalog, descriptor and encrypted manifest.

The barrier record has exactly `formatVersion:1`, `fingerprints` (source and, for restore, target), canonical UTC `stateTime`/`expiresAt`, `openInstances:0`, `writersDisabled:true`, `driverWorkSettled:true`, `operatorJobsStopped:true`, and `approvedBy`. Stop every admitting process and other writer, settle late driver/transaction work, disable publication and retain the barrier. Merely setting maintenance is insufficient. Keep this same record unchanged for a capture; an expired or changed barrier fails closed.

The volume review has exactly `formatVersion:1`, the three `roots`, `encrypted:true`, canonical UTC `expiresAt`, and `reviewedBy`. Actual encryption and failure-domain/custody checks require the assigned reviewer. Use distinct identities and profiles for restricted recovery and ordinary runtime access.

## Commands and outcomes

Build first. From the repository root, these are **operator draft commands**, not commands executed by P13:

```text
node backend/dist/scripts/database/backupDatabase.js --mode plan --profile <absolute-backup-profile> --expect-target <source-fingerprint> --backup-id <lowercase-UUIDv4>
node backend/dist/scripts/database/backupDatabase.js --mode apply --profile <absolute-backup-profile> --expect-target <source-fingerprint> --backup-id <same-UUID>
node backend/dist/scripts/database/backupDatabase.js --mode verify --profile <absolute-backup-profile> --expect-target <source-fingerprint> --backup-id <same-UUID>
node backend/dist/scripts/database/restoreDatabase.js --mode plan --profile <absolute-restore-profile> --expect-source <source-fingerprint> --expect-target <target-fingerprint> --backup-id <same-UUID>
node backend/dist/scripts/database/restoreDatabase.js --mode apply --profile <absolute-restore-profile> --expect-source <source-fingerprint> --expect-target <target-fingerprint> --backup-id <same-UUID>
node backend/dist/scripts/database/restoreDatabase.js --mode verify --profile <absolute-restore-profile> --expect-source <source-fingerprint> --expect-target <target-fingerprint> --backup-id <same-UUID>
node backend/dist/scripts/database/reconcileDatabase.js --mode verify --profile <absolute-reconcile-profile> --expect-target <source-fingerprint> --backup-id <same-UUID>
```

Use matching profile purposes. Mode is mandatory; plan and verify never write database data, temporary plaintext, catalogs or qualification state. Plan reads metadata/invariants and verifies the reviewed context. Backup/reconcile use source credentials; restore never does. For a restored-target reconcile profile, retain the archived `sourceDescriptor`, set `sourceUriFile:null`, and supply the isolated `targetDescriptor`/`targetUriFile` and independent `recovery` capability; use the restored target fingerprint. This path never contacts the source. Reconciliation without `--backup-id` reports `baselineComparison: NOT RUN`; current invariants alone are not a backup comparison.

Apply additionally requires explicit `STOCKROOM_SERVE_MODE=maintenance` and `STOCKROOM_DEMO_ENABLED=false`. Backup requires a safe explicit `STOCKROOM_RELEASE_ID`. The tools enforce 30-minute jobs, 1 GiB encrypted/compressed archive limits, 16 MiB manifests and 1 MiB business documents; plan/apply check conservative available space. These are bounds, not earned workload capacity. Native output diagnostics are bounded/redacted and every owned child/stream must settle. Exit codes: **0** requested assertions established, **2** configuration/identity/provenance refusal, **3** drift/conflict/invariant or outstanding verification, **1** execution/uncertain outcome. Safe summaries distinguish CAPTURED, imported quarantine and security-prepared quarantine; none authorizes reopening.

Capture scans all 18 business collections with model-owned constraints and independent source/history arithmetic before and after dump. Sessions and the isolated test ownership marker are excluded. Physical movements, reservation owners, source progress, contribution identities, snapshots, money, first use, current plan/archive predicates and per-product physical-plus-transit conservation are checked. No stock repair or replacement posting is available. The digest retains BSON types through nonrelaxed Extended JSON, recursively sorts object keys, preserves array order/presence/null, sorts documents by `_id`, and hashes each UTF-8 document preceded by its unsigned 8-byte big-endian byte length. Count and digest must both match; even empty collections have a digest.

Capture uses primary reads, one dump collection at a time, gzip archive stdout, native age encryption and exclusive `.partial` outputs. It authenticates decrypted output through EOF before promotion; a derived receipt records exact lengths/hashes. The second encrypted copy is hashed and decrypted through EOF with the held recovery identity. Exclusive hard-link promotion never replaces an existing ID. The protected catalog is atomically extended under an exclusive cooperative lock; all older entries remain. The output is **CAPTURED**, never automatically VERIFIED.

Restore requires both trusted copies, exact receipt hashes from the independent catalog, authenticated manifests/archive and a truly empty recovery database. Every encrypted input is authenticated to EOF before any import write. Canonical constraints are explicitly installed on that empty target; the native import includes only the exact 18 source namespaces, maps them to the target, excludes sessions, preserves indexes/options from the canonical setup and uses majority/journaled writes. No drop, oplog replay, validation bypass, reset, seed, provisioning or retry-on-another-target occurs. Import failures retain the partial target in quarantine. A successful import must reproduce the complete baseline and remains **IMPORTED_QUARANTINED**.

## Deliberate security preparation and promotion hold

Only after the pre-security baseline comparison, separately rotate runtime session secrets and use the existing explicit owner-recovery command. For the isolated restored target, supply `STOCKROOM_RECOVERY_PROFILE_FILE` and `STOCKROOM_RECOVERY_BACKUP_ID`, plus the protected `STOCKROOM_RECOVERY_PASSWORD_FILE` and unpublished maintenance context. Run the existing compiled `recoverOwner.js --mode plan|apply|verify --expect-target <target-fingerprint>`. This branch uses the normal credential/transaction service, requires the entire original baseline and empty sessions before apply, and refuses automatic repeat after any changed or uncertain outcome. It never reactivates disabled users, memberships or workspaces. Plan/verify may report changed credentials that require reconciliation; that is not a no-effect conclusion.

Record actual fresh-session-secret, rotated-owner-credential, disabled-eligibility and accepted-tail reviews in the protected security review: `formatVersion:1`, `backupId`, `targetFingerprint`, `freshSessionSecrets:true`, `ownerCredentialRotated:true`, `baselineBeforeSecurity:true`, `disabledEligibilityReviewed:true`, `acceptedTailResolved:true`, `reviewedBy`, `expiresAt`. Restore verify accepts only the narrowly documented credential hash/authVersion/eligibility/update provenance changes, with every other business count/field unchanged and sessions empty. The review is an operator attestation; P14 must qualify the actual runtime security and custody outcomes.

Keep posting and demo publication closed. Reconcile any later physical activity and uncertain accepted tail against retained keys, source documents and outside knowledge. A missing operation, old internally consistent backup, later rejection, equal balance or healthy process cannot establish that a lost intent never committed. Do not manufacture replacement operation keys or run a generic repair. Escalate unresolved physical/tail differences to the designated owner/reviewer; no reopen or promotion is automated by these tools.

Only a separately authorized qualified recovery may add VERIFIED facts to the protected catalog, linking receipt hash, distinct restored target, pre-security equality, invariants, security and custody. Backup verify reads those facts; it never promotes CAPTURED or writes evidence. Actual P14 evidence and release approval remain required.

## Retention, failures and handoff

Draft retention is seven daily and four weekly points up to 28 days, with explicit pre-change/incident holds and the last valid verified point protected. Assign an attended operator schedule and pruning responsibility; there is no automation or implicit deletion. Check current provider/storage costs and backup age before selecting a recovery point. Actual costs, capacity, cadence, last-good point and recovery time remain unqualified/unbound.

Keep unregistered/failed partial encrypted files diagnostic and unusable; never adopt them as successful sets. Preserve a nonempty/partial target and any uncertain process/transaction ownership. Never delete a catalog lock based only on elapsed time; establish the previous job and children have ended. After all owned work settles, cleanup removes only exact inode/device-owned scratch files and the empty owned directory, never recursive targets. A failed authentication can leave diagnostic plaintext in protected encrypted scratch; the operator must inspect retained ownership and remove plaintext at completion or within four hours of an approved investigation. No secure-erasure claim is made. Record artifact IDs, custody, qualification gaps and exact next safe action in the protected handoff, without private payloads in logs.

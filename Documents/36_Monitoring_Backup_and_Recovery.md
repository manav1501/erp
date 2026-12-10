# 36 - Monitoring, Backup and Recovery

**Qualification routing (DEC-023, 2026-12-09):** P00–P13 own implementation; all test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation now belong to [P14](Implementation/Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Earlier phase labels in procedure/traceability tables identify source context and route through the [migration index](Implementation/Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). They do not gate implementation completion. Product requirements and independent proof obligations are unchanged.


> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and operational-source review: 2026-12-03 (Asia/Calcutta)  
> Location: Documents/36_Monitoring_Backup_and_Recovery.md  
> Status: authored operational specification; monitoring code, operator utilities, backup media, credentials, schedules, hosted resources and recovery verification are not implemented by this document.

## 1. Purpose, authority and operating boundary

Define how the POC operator observes service behavior, protects a consistent recovery point, investigates uncertain posting outcomes and restores a qualified Stockroom environment without corrupting stock or exposing private data. These procedures supply the operational part of NFR-014, NFR-016 and AS-018; they are not an uptime guarantee or evidence that a backup exists.

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository guidelines](../AGENTS.md), [documentation index](README.md), [requirements](02_Features_and_Requirements.md), [release scope](11_POC_Scope_and_Future_Roadmap.md), [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md) and [deployment standards](35_Deployment_and_Environment_Standards.md). Preserve [owner/session behavior](12_Authentication_Workspace_and_Profile_Spec.md), [security/isolation](13_Security_Privacy_and_Workspace_Isolation.md), [inventory history](17_Inventory_Balances_Movements_and_Audit_Spec.md), [data models](29_Data_Model_Spec.md), [API contracts](30_API_Contract_Spec.md), [transaction/retry semantics](31_Inventory_Transactions_Concurrency_and_Idempotency.md), [sample manifest](32_Seed_Data_and_Demo_Dataset_Spec.md) and [testing strategy](34_Testing_Strategy_and_Test_Data.md).

This file owns operational thresholds, retention, backup custody, recovery objectives and runbooks. Documents 29/30/31 retain authority over persisted fields, endpoints, atomicity, accepted identities and uncertainty. An operational script cannot add a public admin endpoint, pending-operation collection, force-post action, generic balance patch or new application role.

The selected topology remains one open Express process on the native Render reference target and one authoritative Atlas application database, with distinct private/demo workspaces and persisted sessions. A temporary isolated recovery database is a controlled restoration target, not a second production business-data architecture. No log SaaS, queue, scheduler service, paid monitoring plan, backup subscription or new cloud storage account is selected.

Only this requested Markdown file is created now. Planned scripts/commands below do not establish that files, packages, provider settings or backups exist. No automated reminder, production schedule, external notification, credential rotation, database access, cleanup or deployment is executed by authoring this document.

## 2. Selected operational decisions

| Decision | Selected first-release policy |
| --- | --- |
| D36-01 | Separate process health, configured-mode readiness, business availability and inventory integrity. One healthy endpoint cannot certify all four. |
| D36-02 | Emit structured allowlisted Pino events to stdout; use provider-native observations and bounded operator checks. Do not add a public metrics/debug endpoint or external telemetry service. |
| D36-03 | Keep diagnostic logs distinct from immutable business evidence. Accepted operations, source records, movements and sales events remain in their existing 29 collections. |
| D36-04 | Use attended/manual POC operation with explicit owners and recorded checks; do not imply 24-hour alert coverage or an installed scheduled backup job. |
| D36-05 | Select a 24-hour recovery-point objective and 4-hour recovery-time objective for the declared POC workload, subject to actual rehearsal and loss/uncertainty resolution. They are targets, not measured guarantees. |
| D36-06 | The baseline backup route is an operator-run, write-quiesced logical dump of all 18 business collections, excluding adapter sessions. Atlas managed backup is optional only when actually available and qualified. |
| D36-07 | Pin MongoDB Database Tools 100.20.1 and age 1.3.2 as operator utilities; preserve all application pins from 03/35. No runtime dependency is added. |
| D36-08 | Encrypt backup data and manifests to reviewed age recipients, keep two verified copies under separate custody, and keep recovery identity material separate from the application host and archive. |
| D36-09 | Capture/transport/decryption checks alone do not qualify a backup. Every retained recovery point needs a clean isolated restore, source-baseline comparison and invariant reconciliation. |
| D36-10 | Restore only into an explicitly guarded empty target with exact schema/indexes; exclude old sessions and require security review, fresh session signing keys and explicit owner credential recovery before promotion. |
| D36-11 | Reconcile all balances, reservations, source progress, transfer transit, movements, accepted identities, snapshots and workspace boundaries; never edit stock/history to make a check pass. |
| D36-12 | An older coherent backup cannot prove the absence of later accepted effects. Lost tail and unknown physical actions must be resolved before normal business writes reopen. |
| D36-13 | Use 35's maintenance barrier for capture, restore promotion, sensitive recovery and rollback. Confirm no old process/operator can admit new business work. |
| D36-14 | Destructive sample reset is a separately authorized, bounded synthetic-only operation with backup and exact scope proof; it is never normal seed rerun or private-data recovery. |

Record actual target facts and departures in the applicable implementation evidence/decision records when those files exist. Routine document authoring does not create or check implementation tasks. [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) will bind the actual tasks, tests and evidence.

## 3. Operating roles, cadence and recovery objectives

### 3.1 Responsibility without extra application users

The POC operator maintains the release, provider access, network/DB credentials and incident record. The backup custodian maintains encrypted copies and offline decryption capability. The same authorized person may perform both duties; these are operational responsibilities, not additional Stockroom accounts, staff seats or application permissions.

Before first release, record who can access the host/Atlas accounts, the protected operator workstation, backup locations and recovery identity material. Define an available owner contact route and account-recovery route in restricted operator context. This document authorizes no message to anyone and creates no email/SMS/pager integration.

Do not depend on a credential or decryption identity stored only on the failed Render host, in the lost application database or in the same removable drive as the sole backup copy. Provider account recovery and Stockroom owner-password recovery are separate processes. Maintain any provider recovery codes through protected operator custody, not Git, screenshots or the business database.

### 3.2 Attended POC cadence

| Occasion | Required operator action |
| --- | --- |
| Start of an attended operating session | Check configured-mode readiness, recent errors, current database/provider quota observations and the latest VERIFIED recovery point's age/custody. |
| Before opening new private stock work | Ensure the recovery-point target is current and no unresolved integrity, secret-exposure or lost-tail blocker remains. If overdue, perform/verify a new backup before proceeding. |
| Each day with private changes | Capture and qualify a recovery point; do not leave the only copy on the workstation/host. Prefer the end of the attended session while all writers can be quiesced. |
| Before schema/data migration, seed upgrade/reset, recovery or incompatible release | Capture a qualified pre-change point and record rollback/recovery compatibility; preserve any separate diagnostic incident copy. |
| After release/restore/credential change | Run the affected 35/36 checks, inspect safe logs and record the actual state and next action. |
| Weekly while the POC is active | Review retention/copy/key availability, quota trends and operator access; apply only explicitly authorized cleanup. |
| At least monthly while the POC remains maintained, and after tool/schema/key changes | Rehearse the complete recovery/cutover procedure on an isolated synthetic target; daily backup qualification remains required separately. |

This is a selected manual policy. There is no installed cron job, application background backup, unattended shell, purchased always-on service or automatic freeze-on-age field in the data model. A missed check is a missed control; record it and pause new work when observed. Do not call a manual cadence continuous protection.

Provider-native health checks remain configured under 35. Operator observations occur on entry, change or incident; a bounded incident watch may take at most five observations one minute apart. Do not add a keep-awake ping loop to defeat Render Free sleeping. Cold-start behavior is recorded separately from warm application health and latency.

### 3.3 Measurable objectives and limits

| Objective | Selected target | Measurement and qualification |
| --- | --- | --- |
| RPO | At most 24 hours of recoverable-state age before the relevant outage/loss boundary | Difference between the selected verified recovery point's quiesced state time and the last known relevant pre-loss state/time; report uncertainty and known lost-tail operations separately. |
| RTO | At most 4 hours to qualified service restoration | From first known service loss or incident declaration, whichever occurred earlier, to one qualified open instance after data/security/lost-tail checks. Include target preparation, keys, restore, reconciliation, smoke and cutover. |
| Planned capture disruption | Target at most 15 minutes for the declared workload | From maintenance admission barrier to permitted original-service reopening after stable capture. This does not omit later isolated verification time from backup qualification. |
| Data-copy integrity | Zero unexplained document/digest/invariant mismatches | Exact source-baseline comparison before deliberate security transformations; zero tolerated broken stock/accepted identities. |
| Backup qualification | Every selected recovery point has two verified encrypted copies and an actual clean restore result | A capture receipt, successful tool exit, decrypted file or count-only comparison does not qualify it. |
| Incident acknowledgement | Within 15 minutes when the responsible operator is attending | Measured from observation; unattended detection/response gaps remain explicit. No 24/7 response promise. |

Use 34's W34-S/W34-R and exact boundary fixtures for qualification. W34-R contains 1000 products and the specified workflow/history counts; do not infer larger capacity from successful sample restore. Record current real data size/counts separately and requalify when exceeding the tested profile.

Use UTC instants with milliseconds in machine records. Display operator dates with the documented timezone, initially Asia/Calcutta for these records; business report/day interpretation remains each workspace's configured zone under 23/30. Measure elapsed procedures with a monotonic clock where available, not subtraction across a changed wall clock.

If the outage start or latest accepted state is unknown, report known bounds and detection delay rather than choosing a later start to meet RTO. A backup's upload/completion time is not its recovery-point time. A 24-hour RPO does not grant permission to lose accepted posting evidence, repeat a shipment or reopen despite unresolved physical effects. Missing tail may make safe restoration exceed the objective; report the failure instead of waiving consistency.

## 4. Structured diagnostic logging

### 4.1 Event schema and purpose

Use selected Pino/pino-http from 03, with explicit serializers at the composition boundary. Emit newline-delimited JSON to stdout. Do not rely on an ephemeral host log file for persistence or pass raw req/res/error objects to default serializers.

Select this finite application event envelope; optional fields are omitted when inapplicable:

| Field | Allowed value / purpose |
| --- | --- |
| timestamp | UTC ISO instant with milliseconds |
| level | info, warn or error; local/test debug may be enabled under 35 without additional data disclosure |
| event | One finite category from the register below |
| releaseId, environment | Validated 35 configuration; no secrets/config object |
| instanceId | Random process-lifetime UUIDv4, regenerated at boot; not a user/session/workspace ID |
| requestId | Server-generated 30 UUIDv4 for a handled HTTP exchange; never trust a supplied value as this ID |
| route | Registered route template, or fixed unknown-api/unknown-web/health category; never the raw target/query |
| method, status | Finite HTTP method label and actual integer status |
| accessScope | public, demo, private or operator; no principal/workspace identifiers |
| action | Allowlisted domain action type where applicable, not payload/source/key |
| elapsedMs | Nonnegative finite monotonic elapsed duration |
| code | Stable 30 error code or finite internal operational category |
| attemptOutcome | 30's applicable notAdmitted, rolledBack, unknown or notApplicable; accepted is recorded by its separate event category |
| bodyAttempts, commitCalls | Bounded observed application counts under 31, not an invented count of every protocol-level wire retry |
| mode, readiness | open/maintenance and ready/notReady where relevant |
| counts, durations | Explicit bounded numeric summary fields for a specific registered event, never an arbitrary object bag |

Define finite event categories: process.starting, process.ready, process.unready, process.draining, process.stopped, process.fatal, http.completed, auth.denied, session.storeFailure, admission.summary, request.deadline, transaction.accepted, transaction.rolledBack, transaction.unknown, transaction.lateOutcome, database.unavailable, integrity.failed, export.completed, export.failed and resource.summary. Operator utilities additionally use operation.started, operation.completed and operation.failed with a finite operation kind.

One success message must mean the action actually reached its contract boundary. transaction.accepted is emitted only after observed accepted majority commit/reconciliation, not after an individual write or callback return. A diagnostic event is not an atomic substitute for the posting_operations row: logging may fail/drop after a valid commit. The ledger, source and effects are authoritative.

Do not add a generic audit collection or duplicate posting log in MongoDB. Source/operation/movement/sales-event history in 29 retains actor, reference and immutable business facts. Ordinary diagnostic retention never deletes those records.

### 4.2 Forbidden content and correlation

Never log passwords, password hashes, connection URIs, usernames embedded in connection errors, session IDs/JSON/cookies, signing keys, CSRF tokens, Authorization headers, raw operation keys/digests, request/response bodies, contact strings, stock-count input, notes or complete owner/workspace records.

Do not log raw query strings/URL paths containing source IDs, error messages containing submitted values, SQL-like/Mongo command payloads, Mongoose validation/cast objects, browser storage or private DTOs. Unknown routes use a fixed label. Normal logs need no IP/email/principal/source label; limiter identities can be processed in memory without disclosure. Do not make user input a metric label or log event name.

Whitelist properties before serializing; add redaction as defense in depth. Normalize known driver/framework errors into safe categories. Catch configuration/child-process errors before a generic logger serializes nested environment/URI fields. If an implementation cannot safely serialize an error, log the category/requestId and retain the limitation rather than dump it.

Use requestId to correlate a specific exchange and any redacted late outcome. A provider's own request marker is separate untrusted/provider metadata, not the app ID. Inspect source/accepted history through authorized application/operator tools when more context is necessary; do not print operation keys simply to improve log search.

Backup archives legitimately contain private business records and encoded owner hashes. They are encrypted restricted recovery material, never diagnostic output or publishable test evidence. A redacted log does not make a database dump safe to commit.

### 4.3 Volume, summaries and retention

Emit at most one ordinary completion event per admitted private request, plus a necessary accepted/unknown/late outcome event. Aggregate successful public/demo reads, health successes and repetitive ordinary public 4xx responses by fixed category instead of logging every hit. A first safe error sample and a per-minute count are sufficient for identical public failure categories.

Resource/admission summaries use a coalesced 60-second process-local window while the process is running, with bounded fixed categories. Include request/status counts, rejected admission counts, occupied export permit, pending tracked command count, RSS/heap, pool observations available through the actual driver and timeout/unknown counts. Timers must not prevent controlled shutdown. No DB scans, synthetic writes or external requests are generated just to emit a summary.

Keep all critical admitted stock outcomes/fatal/integrity events observable without recording private input. Bound public error sampling to ten samples per fixed category per minute, then summarize. Do not build an unbounded in-memory log queue. If stdout/provider capture drops events, record the monitoring limitation; business correctness still depends on the durable ledger.

Render's current Hobby log retention is seven days, and its log capture has a per-instance line-rate limit. Confirm the actual account settings; provider logs can drop events and are not a backup. [Render log retention and limits](https://render.com/docs/logging).

Select seven days for operator-retained routine sanitized log extracts, 30 days after closure for restricted incident diagnostic extracts, and 90 days after release for sanitized release/recovery evidence. Provider retention follows its actual plan and cannot be promised by a local policy. Preserve a specific legal/security hold only when actually applicable; do not invent an indefinite hold. No raw credential/session artifact is retained to satisfy a duration.

Evidence published under the planned Documents/Implementation/Evidence/ conventions contains only sanitized commands/procedures, aggregate assertions and safe fingerprints. Private archives, decrypted restores and raw provider exports live outside the repository under restricted custody. Retention cleanup is explicit and cannot remove the only valid recovery point.

## 5. Health, operational observations and thresholds

### 5.1 Preserve the health contract

Use exactly 35's operational endpoints outside /api/v1:

| Observation | Interpretation | Next action |
| --- | --- | --- |
| /health/live returns 200 status=ok | Handler/process responds | Continue readiness/business checks; do not infer DB/inventory correctness. |
| /health/ready returns 200 status=ready, mode=open | Open-mode initialization/dependency checks currently pass | Verify authorized behavior at the intended origin; this is not a stock reconciliation. |
| /health/ready returns 200 status=ready, mode=maintenance | Ready to serve maintenance traffic | Business API unavailability is intentional; establish change/incident context. |
| /health/ready returns 503 status=notReady | Startup, dependency loss or drain prevents readiness | Inspect safe event categories/configuration/DB reachability and current deployment state. |
| Provider startup page/timeout before app health responds | May be Free cold start or upstream failure | Identify provider state, then make bounded rechecks; do not classify an earlier mutation as failed. |
| Health passes but private/demo/API fails | Routing, session, authorization, projection, query or resource failure remains possible | Check the affected layer rather than restarting/posting blindly. |

No owner sessions, secrets, counts, version dumps or database repair are exposed by health checks. Readiness uses 35's coalesced bounded primary probe and short cached dependency result, not repeated full inventory scans. Monitor maintenance as a distinct state; a provider marking it healthy does not mean the ERP is available.

Use normal read-only private/demo navigation for attended smoke checks. A private check requires current configured owner access; a public probe cannot validate it. Do not keep a real owner password/session in a health monitor, run a production shipment to test availability or let a guessed workspace selector influence a probe.

### 5.2 Initial action thresholds

These are selected operator triggers, not new API quotas, business SLAs or automatic repairs. Evaluate fixed-window counts with their denominator and actual process/restart context.

| Signal | Initial trigger | Response |
| --- | --- | --- |
| DATA_INTEGRITY, broken ledger link or private data in public output | Any confirmed occurrence | Critical: contain exposure/new writes, preserve evidence and follow the integrity/security runbook. |
| Unexpected process fatal/restart loop | Two unexpected restarts within ten minutes, or one crash during possible commit | Inspect instance/deploy/in-flight state; retain uncertain outcomes. |
| Open-mode readiness failure | Three observed failures one minute apart after identifying cold start/maintenance context | Declare service/dependency incident; do not generate an endless poll loop. |
| Admitted private API 5xx | At least five within five minutes, or over 5% with at least 20 observed requests | Review codes/deadlines/DB/session state; no hidden retry storm. |
| Unknown commit/outcome | Every occurrence investigated; three within five minutes escalates | Use R36-02. Quiesce new work when safety/in-flight state cannot be established. |
| Repeated capacity/deadline/export failure | Three same-category failures in five minutes, or one boundary-contract failure | Check declared workload, pools, permits, edge transform and current quotas. |
| Storage/connections/bandwidth/build quota | Warning at 80%, critical at 90% of the actual selected limit | Inspect growth and planned work; pause unsafe heavy work and plan within authorized resources. No automatic tier upgrade/history deletion. |
| Process memory | Warning at 80% of actual host limit over three summaries; OOM/fatal is critical | Inspect buffers/pools/retained requests and compare qualified workload. Do not weaken validation/hashing silently. |
| Recovery-point age | Warning after 20h; overdue after 24h before relevant new work | Capture/qualify a point; record missed control and stop proceeding as though current. |
| Missing copy/key or failed restore verification | Any occurrence | Latest affected set is not VERIFIED; use last valid point and resolve custody/qualification. |
| Unplanned maintenance | No matching active operator/change record | Treat as service incident; establish source revision/mode and old-instance state. |

Quota readings must name the actual account/tier and observation time. Atlas monitoring may expose only a subset of desired metrics; record unavailable observations, not invented values. Process-pool limits are not total cluster connections. A warning does not authorize adding a paid service, removing business history or changing plan entitlements.

## 6. Incident handling and evidence

### 6.1 Severity and initial sequence

Use critical for integrity/privacy/credential exposure or uncontrolled stock effects, high for sustained private unavailability or unresolved posting safety, and routine for a contained POC limitation/degraded public view with private integrity preserved. Severity is an operator assessment, not an API field.

For an observed incident:

1. Record a random incident ID, earliest known start/observation, affected release/environment, safe symptoms and current operator. Keep sensitive details in restricted notes outside public evidence.
2. Establish whether the service is open, intentionally in maintenance, sleeping, draining or restarting. Stop duplicate human/browser/operator submissions for affected work.
3. For integrity/exposure/uncertain writer state, use 35's maintenance barrier and confirm the old open instance/operator state. If the app cannot safely enter maintenance, use an authorized provider/network containment action and record the availability/cleanup limitations.
4. Preserve safe logs, target/release descriptors and relevant authoritative history without changing balances or source status. A diagnostic capture may preserve inconsistent state but cannot be labeled a qualified recovery point.
5. Classify the failure using the runbooks below. Distinguish application rollback, credential recovery, data restore and ordinary lost-response lookup.
6. Verify the selected remedy on an appropriate isolated target when required, then perform only the authorized scoped production action.
7. Reconcile state, security and old/new instance boundaries before reopening. Record actual RPO/RTO, remaining uncertainty, evidence and next action.

There is no unconditional “restart and retry” step. A process restart can clear local counters/permits while leaving a valid committed transaction in Atlas. A successful deployment does not resolve an earlier lost receipt/shipment response.

### 6.2 Incident record and disclosure boundaries

The restricted incident record holds target descriptors, known affected references, access context, timeline and evidence custody. Public/repository evidence uses aliases and safe fingerprints, not customer data, operation keys, raw passwords/hashes or cookies. Do not paste browser storage or a full database record into a ticket/log.

Keep facts, hypotheses, actions and unresolved items distinct. Record each action's scope/authorization and actual effect. Link existing task/decision/handoff records when implementation begins; do not create a competing general task tracker or fabricate a successful check.

Close an incident only after the applicable observable acceptance passes and remaining limitations are explicitly carried. A known accepted result with failed refresh is an accepted posting plus a read/UI issue, not a failed posting. An unknown result remains unknown until supported resolution.

## 7. Backup scope, tools and custody

### 7.1 Business scope and exclusions

Capture the entire authorized database's 18 business collections coherently:

users, workspaces, products, suppliers, customers, warehouses, bins, stock_balances, reservations, purchase_orders, receipts, sales_orders, shipments, sales_order_events, transfers, stock_counts, stock_movements and posting_operations.

Exclude sessions deliberately. The selected adapter collection is recreated empty on restore under 29/35. Session cookies, CSRF state and previously authenticated sessions must not be reactivated from a backup. Native session TTL cleanup is not business history loss.

The archive includes private and sample records in that one database, including encoded owner credentials and immutable operation identities. Do not create separate collection-by-collection recovery points for balances, reservations and movements, back up only the visible report page or treat CSV as a database backup. Preserve BSON Long/ObjectId/Date types, required-null fields, snapshots, controls and source relationships.

Also retain the compatible release artifact or reproducible source/lockfile reference, exact schema/index definition hash, tool versions, target descriptor, safe host configuration descriptor and operator recovery instructions. Runtime/provider/password/age private keys are escrowed separately; they are not put into the data archive or public manifest.

Do not dump admin/local/config databases, Atlas account users/roles, other applications' databases or server-wide state. Atlas Free disallows several tool options, including --oplog, --oplogReplay, user/role dump/restore and --preserveUUID; managed backup availability must be checked rather than assumed. [Atlas Free cluster restrictions](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/).

### 7.2 Operator utility pins

Select **MongoDB Database Tools 100.20.1** for both mongodump and mongorestore. The tools have independent versioning from the selected MongoDB 8.0 server. Official compatibility lists 8.0; use the same tools version for capture/restore and record actual source/target server/FCV. [Tools release notes](https://www.mongodb.com/docs/database-tools/release-notes/dbtools-100.20.0-changelog/), [mongorestore compatibility](https://www.mongodb.com/docs/database-tools/mongorestore/mongorestore-compatibility-and-installation/).

Select **age 1.3.2**, using native X25519 recipient/identity files, for backup-file encryption. Use reviewed official binaries for the actual Windows/Linux architecture and record checksum/provenance before use. This is an operator-only utility required for NFR-014/NFR-016, not an npm/application dependency, paid provider or custom cryptographic implementation. [age 1.3.2 release](https://github.com/FiloSottile/age/releases/tag/v1.3.2), [pinned age manual](https://raw.githubusercontent.com/FiloSottile/age/v1.3.2/doc/age.1).

Inspect actual installed executable paths/version output. Do not replace 03/35's Node/pnpm/MongoDB local pins, assume these tools ship with mongod, install latest implicitly or execute an unreviewed download. Platform support/tool privileges are qualification facts before implementation, not assumptions from a successful search.

The baseline is a replica-set logical backup, not a sharded-cluster backup plan, online PITR, infrastructure snapshot or cross-version database upgrade. Prefer a matching actual server/FCV restoration environment and prove the exact archive route. MongoDB warns that archive/metadata compatibility cannot be inferred from a generic BSON version statement. [Restore behavior and compatibility](https://www.mongodb.com/docs/database-tools/mongorestore/mongorestore-behavior-access-usage/).

### 7.3 Access and encryption boundary

Use 35's explicit target proof, authenticated TLS and temporary workstation allowlisting. A capture credential is database-scoped read-only with verified metadata access; schema/restore work uses a separate scoped setup/recovery credential. Do not use the deployed application credential as a broad backup administrator or leave restore credentials in the web service.

Store tools' sensitive connection values in a protected short-lived --config file, never --uri/--password CLI arguments. MongoDB documents that configuration-file route for secret values. Create it with restrictive owner permissions in encrypted operator scratch space and remove it after the operation; suppress raw child errors that could disclose it. [mongodump secret configuration](https://www.mongodb.com/docs/database-tools/mongodump/).

Use two reviewed age recipients: the normal custodian and a separately protected recovery identity. Every recipient can decrypt; neither is a second factor. Protect the recipient list against replacement and record its public-key fingerprint. Keep private identity files offline/protected outside repository/application host, with an independently recoverable copy. Loss of all identities makes an encrypted backup unrecoverable.

Encrypt the data archive and sensitive manifest separately. Keep two verified encrypted copies on existing operator-controlled storage in different failure locations, with at least one normally disconnected/offsite copy. Two files on the same disk or two folders in one cloud account do not establish independent custody. Actual locations/access/capacity must be recorded; this document purchases no media or account.

age's authenticated encryption detects ciphertext modification; it does not prove which operator created a file. Require an independently protected trusted receipt/catalog of backup IDs and ciphertext hashes plus chain of custody. A receipt supplied only beside an unknown archive is not sufficient provenance. Never restore an unsolicited/untrusted dump.

## 8. Recovery-point artifacts, retention and limits

### 8.1 Artifact set and state

Assign a lowercase UUIDv4 backupId. Use only that identifier in filenames:

| Artifact | Content / access |
| --- | --- |
| `<backupId>.archive.gz.age` | Encrypted compressed native MongoDB archive containing the 18 business collections |
| `<backupId>.manifest.json.age` | Encrypted source baseline, target/version/schema facts, quiescence context, count/digest expectations and qualification inputs |
| `<backupId>.receipt.json` | Minimal non-secret versioned receipt: ID, safe source fingerprint, state time, completion time, tool/release IDs, recipient-set fingerprint, encrypted filenames/lengths/SHA-256 values |
| Trusted catalog entry | Protected custody/qualification record linking the independent receipt hashes, two copy locations, restore result, retention class and last verification |

No artifact belongs in Git, frontend assets or Documents/Implementation/Evidence/. Sanitized evidence references the backup ID/safe fingerprint and aggregate results, not the sensitive files. Do not put decryption identities, credential-bearing target URIs or owner hashes in the receipt.

Use formatVersion=1. Times are canonical UTC instants, hashes are lowercase 64-hex SHA-256, lengths are exact nonnegative integer bytes and filenames must equal the derived names with no paths. Receipt/manifest are closed validated JSON objects; do not execute embedded commands or interpret supplied paths. The implementation task defines schemas from this fixed inventory before use and rejects unknown versions/fields.

Select artifact states in the external catalog: CAPTURED, VERIFIED, FAILED and DIAGNOSTIC. CAPTURED means stable encrypted capture/copy checks passed but restore verification is incomplete. VERIFIED additionally requires the actual clean restore, baseline comparison, invariant and custody checks. FAILED is unusable as a recovery point. DIAGNOSTIC preserves incident state without a correctness claim. These are operator artifact states, not new database or API enums.

Publish no VERIFIED catalog entry until all assertions finish. Partial files use a .partial suffix and exclusive creation; never overwrite an existing backup ID. Promote completed files through a verified same-directory rename and record final hashes only after successful process/stream completion. A crash halfway through cannot leave a complete-looking usable set.

### 8.2 Source manifest and canonical digest

The encrypted manifest records source environment/target descriptor, private/owner/demo bindings, schema/index hash, source server/FCV, tool/release versions, freeze/state/capture times, approved collection set and a separate count plus canonical document digest per business collection. Include the invariant-check result and safe references to unresolved/diagnostic limitations; a failed invariant cannot be hidden by a checksum match.

For digestVersion=1, read each collection in _id ascending order and serialize every document as canonical non-relaxed Extended JSON preserving BSON types. Recursively sort object keys, preserve array order and field presence/null, and use UTF-8 without BOM/formatting whitespace. Prefix each document's byte representation with its 8-byte unsigned big-endian length before SHA-256 hashing the concatenation. Hash the empty stream for an empty collection. Counts are separately checked integers.

Use the actual BSON serializer from the locked graph with independent fixture vectors. This representation is valid only for the closed 29 business field shapes, without arbitrary dollar-prefixed user keys/undefined/custom objects. Metadata hash is separately normalized from expected validator/index definitions; exclude collection UUIDs and transient server statistics, not application fields.

Include all application fields, including revisions/timestamps, snapshots, seed provenance, encoded password hash and accepted identity, in the protected document digest. Never output those values or digest preimages. Equality is checked on the restored baseline before authorized security changes. Aggregate counts or a total-stock sum alone are insufficient.

A digest can detect change but cannot prove that data was correct originally. Pair it with section 11's independent invariants. Two matching scans cannot replace proof that writers were quiesced, and a matched source/restore defect remains a defect.

### 8.3 Retention and operational ceilings

Retain seven daily VERIFIED points and four weekly VERIFIED points, with weekly selection covering up to 28 days. A set serving both classes needs only its two required copies. Preserve the pre-change point through successful change verification; preserve the last known valid point even when older than the nominal window until a replacement is qualified and its removal is explicitly authorized.

Retain DIAGNOSTIC/FAILED incident material only as needed for investigation, initially no more than 30 days after closure, with restricted access and explicit disposal. Failed/partial files do not count toward the valid retention set. Keeping a single old valid set during a failure is an exception to record, not proof that the RPO is current.

Select initial per-set encrypted archive ceiling 1 GiB, encrypted manifest ceiling 16 MiB and decrypted compressed archive ceiling 1 GiB. Source application BSON documents retain 29's 1 MiB limit; the tool/archive format is a different boundary. Supervise capture, restore and full frozen reconciliation as separate jobs with a 30-minute ceiling each. These operator-job budgets do not extend any 30/31 request/transaction deadline.

Check available encrypted scratch/copy space before work and enforce byte/time ceilings while streaming. Exceeding a bound fails the job, never truncates a success or silently skips collections. Current source size/retention growth must fit the actual selected storage; requalify before increasing ceilings.

For plaintext restore scratch, use an encrypted operator volume and restrictive access. Remove decrypted/config files at completion or within four hours if failure investigation requires short retention. Ordinary file deletion is not guaranteed secure erasure on SSDs/snapshots; rely on encryption/key custody and reviewed media disposal, not a claimed overwrite wipe. Do not delete unrelated folders or recursively clean a computed path without verifying its absolute allowed root and exact file ownership.

Retention pruning is a read-only reviewed list followed by an explicitly scoped authorized deletion of named operator-owned sets. No automatic prune runs from backup success, startup or this document request. Never prune the only qualified point, required hold/pre-change set, key material needed by retained sets or business history.

## 9. Consistent backup capture procedure

### 9.1 Establish a genuine write barrier

Use 35's maintenance deployment barrier, not just hidden buttons or an application flag on one of two open instances. Disable public demo publication, stop new private/operator jobs and confirm old open processes have exited/drained. Freeze provision/recovery/seed/reset/migration and direct DBA work as well as HTTP business mutations.

Inventory all credentials/processes that could write to this database. Prevent stale services/operators from issuing new work through authorized credential/network/process controls where necessary; record any affected maintenance DB probe. Do not give a new process a write path while assuming the old one is gone.

Settle/observe tracked in-flight handlers and driver commands, including work outliving an HTTP deadline. Establish that no transaction/commit may still mutate the capture while it runs, using actual lifecycle/driver/server observations available on the target. No fixed wait, source status, absent key or stable balance alone proves this. If supported observations cannot establish quiescence, do not qualify a logical backup; retain the limitation and resolve the writer state/provider route.

An already-settled lost response may remain a client reconciliation task while its accepted history is included in the frozen data. That differs from an unobserved in-flight commit that could change the database during capture. Do not label either rolled back just to proceed.

Native sessions TTL may continue expiring excluded adapter rows; no business TTL exists. The remaining 18 collections must be stable. Do not start a transaction spanning the full dump or assume mongodump takes a coordinated snapshot across separate collections.

### 9.2 Capture steps

1. Validate the explicit operator profile, source fingerprint, independent target descriptor, read credential, tool pins, encrypted output/scratch roots, recipient fingerprints and available space. Plan mode makes no DB/filesystem changes beyond its safe output.
2. Establish the section 9.1 barrier and record the quiesced state time. Read-verify schema/index definitions and complete a source invariant scan. A corrupt source may be captured only as DIAGNOSTIC.
3. Compute protected pre-capture counts/digests for all 18 collections with bounded primary majority-read batches. Keep the complete baseline encrypted/restricted.
4. Launch mongodump for the explicit source database, primary preference, one parallel collection, archive stdout, gzip and exclusion of sessions. No oplog, server-wide dump, user/role export, arbitrary query or per-workspace partial archive.
5. Pipe binary stdout directly through age encryption to an exclusively created .partial archive. Use native child-process argument arrays and byte streams, not a PowerShell text pipeline/redirection or interpolated shell string. Capture/sanitize bounded diagnostics separately.
6. Require successful exit of both tools, complete stream EOF, respected byte/time limits and no unexpected namespace. Encryption success alone cannot hide an upstream dump failure. Kill/settle owned processes on failure and retain FAILED status.
7. While the barrier remains in force, recompute schema/count/document baselines and invariants. They must match the pre-capture baseline exactly; any mutation/drift invalidates this capture.
8. Encrypt the manifest, finalize ciphertext hashes/lengths, complete file promotion and create the trusted receipt/catalog CAPTURED entry. Verify successful decryption to EOF without writing plaintext to public/unencrypted storage.
9. Copy both encrypted files to the second approved custody location and compare final hashes/lengths from that location. Verify that a held recovery identity can decrypt the set; do not assume a successful copy means usable keys.
10. Run section 10's clean isolated restore and section 11 reconciliation against this set. Only then mark VERIFIED with actual timings/results and both copy facts.

The selected flags implement an explicit quiesced application backup. MongoDB supports binary archive/exclusion and primary-read configuration; it does not make the required cross-collection writer barrier automatic. [mongodump reference](https://www.mongodb.com/docs/database-tools/mongodump/), [dump behavior](https://www.mongodb.com/docs/database-tools/mongodump/mongodump-behavior/).

The trusted original service may reopen after step 8 only if capture stability, no unresolved integrity/active-writer issue and the previous current VERIFIED point permit it. This shortens planned capture disruption; the new point remains CAPTURED until steps 9/10 pass. For first release or when no current valid point exists, keep the release gate closed until qualification completes.

A failed capture does not undo previous accepted stock. Preserve the last valid set, stop treating the new set as protection and record exact failure/next action. Do not silently reopen based on a .age filename or a zero exit from only the final pipeline process.

## 10. Clean restore and security preparation

### 10.1 Target guard and provenance

Restore to a newly authorized isolated database named `stockroom_restore_<32hexRecoveryRunId>`, or an equally explicit reviewed empty recovery target. A prefix is not authority. Require an independently held recovery-run capability plus source/target fingerprints, approved host/database/bindings, exact file ownership and expected absence/emptiness. Source and destination must differ. For restoration from a trusted archived set, establish the source identity from its protected capture descriptor/catalog; a lost source does not have to be reachable. Independently verify the actual destination before any import, and never reconnect to a production source merely because a tool has a default.

A production backup clone contains real private data even on localhost. It is restricted recovery material, not a synthetic test fixture. Do not feed it to ordinary test setup, public demo, external analytics or browser screenshots. Prefer a protected encrypted local recovery replica set for routine verification when compatible; actual Atlas promotion still requires target-specific qualification and capacity.

Check the trusted catalog, receipt and ciphertext hashes before decryption. Validate backup ID, known provenance, version, tool pins, recipient identity, source schema/release compatibility and complete expected collection set. A random archive with a matching adjacent receipt is untrusted.

Decrypt both encrypted files to protected encrypted scratch, consume authenticated EOF and require successful age exit **before** starting database import. Reject truncated/tampered/wrong-key/oversized files. A partial plaintext stream is not accepted just because earlier bytes decrypted. Keep decryption identities out of child logs and inherited unrelated process environment.

### 10.2 Import sequence

1. Validate target topology/TLS/credentials, quota/scratch capacity and the owned empty-target guard. Refuse the live application DB, source DB, unrelated database or any nonempty business collection.
2. Use 35's explicit setup plan/apply/verify with the backup's compatible 29 contract to create all required target collections/validators/indexes. sessions is present but empty. Do not provision a new owner or seed into the restore.
3. Verify the archive/manifest allowlist and exact namespace mapping. Generate one explicit --nsInclude per source business collection, exclude source sessions, and map only the reviewed source database prefix to the single target prefix. No caller-supplied wildcard or arbitrary restore argument.
4. Run pinned mongorestore with the authenticated decrypted archive, gzip, one parallel collection/one insertion worker, stop-on-error and explicit majority+journaled write concern. Use --noIndexRestore and --noOptionsRestore because reviewed target constraints already exist. Do not bypass validation.
5. Require tool exit success and no skipped/failed business records; recheck metadata and protected collection counts/digests against the manifest. Business ObjectIds/revisions/Longs/Dates remain unchanged; native collection UUID preservation is neither required nor requested.
6. Run every applicable section 11 invariant. Compare source baseline before deliberate credential/security changes. Verify sessions remains empty and no foreign/source namespace was imported.
7. Mark the isolated baseline result, then either finish backup qualification and securely dispose/quarantine the target, or continue explicit incident-promotion preparation below.

The tool supports namespace selection/mapping, archive input, stopping on import errors and disabling metadata/index restoration; test the generated exact argument list on the pinned version. Do not use --drop, --preserveUUID, --oplogReplay, --restoreDbUsersAndRoles or --bypassDocumentValidation. Never invoke bare mongorestore with its default target. [mongorestore reference](https://www.mongodb.com/docs/database-tools/mongorestore/).

Import is not one atomic operation across all collections. Any failure leaves the owned target quarantined, never readable/public/open. Do not continue importing over a partial target and call the second pass clean. Inspect it, then create a fresh owned target for a new attempt or perform separately authorized exact-target disposal. No automatic database drop is part of plan/apply/verify.

### 10.3 Preparation for promotion

Routine isolated backup verification does not publish the restored DB or require changing the archived credential. Incident promotion is a separate action after baseline checks and section 13's tail assessment:

- Reconfirm the real configured private owner/workspace and sample bindings; compare latest known eligibility/disable/security facts, not just the older backup.
- Keep sessions empty and configure a fresh 35-compliant session signing-secret array with no old verifiers. Do not import old session rows or reuse an old store.
- Use 35's explicit recoverOwner plan/apply/verify with a newly supplied protected password before permitting owner access. Preserve business data and observe the required credential/authVersion/control change.
- Do not silently reactivate a later-disabled user/membership/workspace or restore a known-compromised password as usable. A required eligibility correction needs a separately scoped controlled action under 12/29/31; ordinary provision/seed is not that action.
- Recheck the modified owner/security fields against the narrow authorized change set. Record that full baseline digests now differ only for those deliberate transformations, and rerun affected invariants.
- Requalify target-specific origin/proxy/DB/session/native/CSV behavior under 35, leave demo disabled until its fixed binding/projection checks pass, and preserve exactly one open admitting process.

On promotion, require browsers to resolve access again and retire ordinary private query/form/token state under 07/13. Do not automatically replay queued forms or clear an unresolved original marker merely because the database was restored. A marker whose accepted tail is absent remains an R36-04 investigation, not permission for a replacement posting.

An old backup can rewind authVersion values along with the whole historical database. Do not pretend it is the latest live security state or reset counters to one. Empty sessions plus entirely fresh signing keys prevent old-cookie reuse across that restored history; the explicit recovery action advances the restored owner's version under its contract. Carry forward known later restrictions through an authorized controlled procedure before reopening.

## 11. Independent data reconciliation

### 11.1 Observation and reporting rules

Full reconciliation runs against a frozen source or an isolated unopened restored baseline. Use bounded primary majority-read batches, exact integer arithmetic and 29's actual stored types. A live changing multi-collection scan is not a coherent correctness proof. Routine narrow live inspection follows 31's bounded read-snapshot contract.

Select a 30-minute overall offline scan ceiling, batches of at most 1000 records and at most five seconds per DB read stage, closing cursors/sessions and observing late work safely. These are operator read-job limits, not a longer business transaction. If the dataset cannot fit the measured procedure, stop qualification and resolve the workload/plan; do not skip the expensive checks.

Compute independent expectations from persisted sources/effects and the protected baseline, not only through the production total helper under test. Report PASS, FAIL or NOT RUN for each invariant family, aggregate mismatch counts and safe aliases in publishable evidence. Restricted inspection may identify exact affected records, but no raw private rows/credentials appear in stdout/repository evidence.

### 11.2 Required invariant families

| ID | Independent assertion |
| --- | --- |
| I36-01 Schema and identity | Exact 29 collection/field/type/required-null/enum/range/unique/index rules hold; business IDs and workspace scope are preserved. No unapproved collection, orphan or duplicate identity is ignored. |
| I36-02 Physical balance | For every persisted workspace/product/bin tuple, H equals the sum of all linked immutable physical movement deltas. Include archived and retained-zero rows/history. A movement references an existing matching balance; derived virgin zero summaries are not fabricated stored balances. |
| I36-03 Reservation floor | R equals the sum of active matching reservations; 0 <= R <= H, and A=H-R. Whole-unit checked values remain in 29's supported range. |
| I36-04 Sales commitments | Confirmed/Picked orders have their complete valid single-warehouse allocation/reservation commitments; Shipped commitments are consumed and pre-shipment cancellation releases only that order's active quantities. Required sales timeline events/stamps/evidence agree. |
| I36-05 Purchase progress | Per PO line, arithmetic remainder=ordered-received-closedRemainder is nonnegative and receipt placement sums match received. Open receivable equals that remainder only for Issued/Partially Received; it is zero for Draft/Cancelled/Received/Closed. Draft/Cancelled retain original ordered with received=closedRemainder=0; never force ordered=received+closed+open onto them or hide overreceipt/cancellation of received stock. |
| I36-06 Shipment effects | Each full accepted shipment matches its source/allocation quantities, consumed reservations and negative physical contributions exactly once. No partial shipment, other-order consumption or duplicate source effect. |
| I36-07 Transfer legs/transit | Draft creates no physical effect; In Transit has a complete source dispatch and unavailable derived transit; Received has the full matching destination leg. Scope/warehouses/quantities and accepted leg identities match; no unexplained half-leg. |
| I36-08 Count adjustments | Posted counts retain reviewed expected/counted/variance and provenance. Nonzero lines have exactly matching signed contributions/reasons; zero lines have no zero movement. Count acceptance/freshness/control evidence remains valid without requiring an old captured revision to equal today's later balance revision. |
| I36-09 Accepted identity/effect | Every physical movement/receipt/shipment/required sales event/source transition links to its correct accepted operation/action/source/line/contribution/leg; uniqueness and minimal accepted-result fields hold. Nonphysical keyed actions remain accepted evidence too. |
| I36-10 Snapshots and money | Source/product/location/party/currency snapshots and line prices/costs preserve recorded history; recompute exact declared totals from saved snapshots using Long/bigint bounds, not current catalog prices or binary floats. |
| I36-11 First use and revisions | First-use/currency-lock provenance references valid qualifying accepted evidence, including zero-count locking where applicable. Revisions/controls are valid positive bounded values; do not reconstruct/reset control counters from movement count. |
| I36-12 Scope and plan | Real private/sample bindings are distinct and correct; no sample owner/session or foreign link exists. Current warehouse/unfinished-transfer/plan rules and archive blockers hold while valid readable historical transfers remain preserved after downgrade. |
| I36-13 Global product conservation | For each workspace/product, sum of bin H plus currently in-transit quantity equals cumulative opening + purchase receipts - shipped quantity + signed count adjustments. Transfers redistribute that product; never sum unlike products/units into a conservation proof. |
| I36-14 Baseline and public projection | Before deliberate recovery changes, per-collection document counts/digests equal the protected source baseline. Sample publication, redaction, no-write/no-CSV and fixed-scope DTO checks pass separately; equality alone proves neither privacy nor correctness. |

Quantities expected from POs or transfer transit do not become destination H/A before receipt. Reserve/release/pick/issue/close/cancel events do not create physical movements. A cross-product signed total of zero is not a zero-variance count. Do not repair a mismatch by generating a fictitious opening or manually setting balances.

An operation digest's syntax/source linkage can be checked, but the original exact submitted intent may no longer be reconstructible from today's source/DTO. Do not recompute a new hash from current values and overwrite it. Accepted identities and 31's canonicalization remain authoritative.

Private data is compared to its captured baseline and invariant expectations, not 32's fixed sample counts. For the unedited canonical sample, use 32's 34 accepted operations, 30 physical movements and its full manifest/report expectations. Never add a fake record to make a count match or treat an intentionally drifted sample as the verified canonical baseline.

A failure keeps the restore/integrity incident open. Investigate source, backup, schema/tool version and independent oracle before deciding on a remedy. No read-only verifier includes a fix flag, direct stock patch, deletion of movements or rewrite of posted snapshots.

## 12. Planned operator interfaces and target controls

### 12.1 Script ownership and profiles

Select planned entry points under the existing 04 backend script boundary:

| Planned source | Purpose and finite modes |
| --- | --- |
| backend/src/scripts/database/backupDatabase.ts | plan: inspect target/custody/preconditions; apply: quiesced capture; verify: validate encrypted set/copies plus linked actual restore result |
| backend/src/scripts/database/restoreDatabase.ts | plan: inspect trusted set and guarded target; apply: clean isolated import; verify: baseline/invariant/security-state report |
| backend/src/scripts/database/reconcileDatabase.ts | verify only: read-only full frozen/source/restore reconciliation under section 11 |
| backend/src/scripts/resetDemo.ts | plan/apply/verify only for separately authorized exact synthetic reset under R36-06 |
| Existing recoverOwner.ts/setupDatabase.ts/seedDemo.ts | Retain 35's commands, flags, scope and unchanged-provision semantics |

These files are not created now. Reuse shared config/models and narrow read/services; operator tooling must not be bundled into frontend or public HTTP handlers. No new application package manager, database migration table or installed scheduler is introduced.

Use a closed versioned operator profile outside the repository. It contains purpose, environment, source/target descriptor paths, 35-compatible secret-file references, approved encrypted/scratch roots, tool executable paths/expected versions, recipient/identity file references and backup catalog path as needed. Secret values are never CLI arguments. Unknown fields/purposes fail.

Reuse 35's independently reviewed SHA-256 target fingerprint procedure and actual topology/DB/binding checks. Require the source fingerprint for capture and distinct source/target fingerprints for restore. Recovery-run capability and expected empty target are additional guards, not merely a naming prefix. Validate resolved absolute filesystem roots/file ownership and exclusive paths before writes.

No arbitrary argument passthrough to mongodump/mongorestore/age, command interpolation, shell:true, public target selector or auto-detected first workspace/database is allowed. Binary transfer uses native streams; stdout contains only safe bounded summaries. Default missing mode/target/profile is failure, not apply/localhost.

### 12.2 Command interface to implement

Run from the repository root after a qualified build. Angle-bracket values denote reviewed non-secret IDs/paths/fingerprints; none is a secret to paste into a shell. These are planned commands, not runnable commands verified by this document:

~~~text
pnpm --filter @stockroom/api exec node dist/scripts/database/backupDatabase.js --mode plan --profile <protected-profile-path> --expect-target <source-fingerprint> --backup-id <uuid>
pnpm --filter @stockroom/api exec node dist/scripts/database/backupDatabase.js --mode apply --profile <protected-profile-path> --expect-target <source-fingerprint> --backup-id <uuid>
pnpm --filter @stockroom/api exec node dist/scripts/database/backupDatabase.js --mode verify --profile <protected-profile-path> --expect-target <source-fingerprint> --backup-id <uuid>

pnpm --filter @stockroom/api exec node dist/scripts/database/restoreDatabase.js --mode plan --profile <protected-profile-path> --expect-source <source-fingerprint> --expect-target <restore-fingerprint> --backup-id <uuid>
pnpm --filter @stockroom/api exec node dist/scripts/database/restoreDatabase.js --mode apply --profile <protected-profile-path> --expect-source <source-fingerprint> --expect-target <restore-fingerprint> --backup-id <uuid>
pnpm --filter @stockroom/api exec node dist/scripts/database/restoreDatabase.js --mode verify --profile <protected-profile-path> --expect-source <source-fingerprint> --expect-target <restore-fingerprint> --backup-id <uuid>

pnpm --filter @stockroom/api exec node dist/scripts/database/reconcileDatabase.js --mode verify --profile <protected-profile-path> --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/database/reconcileDatabase.js --mode verify --profile <protected-profile-path> --expect-target <restore-fingerprint> --backup-id <uuid>
~~~

The reconcile command's --backup-id is required for a claimed restored-baseline comparison; without it, the command checks the frozen target's applicable invariants and explicitly reports the archive-baseline comparison NOT RUN. A source pre-capture scan is not a successful restore check.

Plan/verify are read-only with respect to business data, schema, session store and backup set. They may emit the explicitly chosen safe report; they do not promote catalog state, create indexes, provision, seed, import, reset or prune. A separate authorized catalog update records completed qualification after verification; a verify invocation must not secretly do that write.

Select exit 0 for successful requested assertions, 2 for invalid config/target/provenance, 3 for detected conflict/drift/invariant mismatch and 1 for execution failure, consistent with 35. Missing checks stay NOT RUN. Scripts must revalidate apply preconditions, not blindly trust an old plan.

If capture/import exits with an uncertain tool outcome, inspect the exact artifact/owned target. Backup files are never overwritten; a partial restore remains quarantined. Repeating apply is not a safe universal retry. No new accepted business action is invented for administrative utilities.

## 13. Runbooks for service, posting and restore incidents

### R36-01 - Service unavailable or database/session failure

Establish provider sleeping/maintenance/deployment state, live/readiness response, release/instance IDs and safe database/session error categories. Use 35's bounded probes; do not flood a waking Free service or bypass rate limits.

Check canonical origin, proxy profile, HTTPS/cookies, session-store connection, actual Atlas network/credentials/availability, quota/pool exhaustion and artifact compatibility. A session-store failure is temporary unavailability, not invalid credentials or confirmed logout. Do not reprovision the owner or seed because login fails.

If a release regression is isolated and data remains valid, use 35's maintenance/compatible-artifact rollback procedure. If writes may be in flight, preserve unknown outcomes and use R36-02 first. A dependency recovery/restart must be followed by the affected actual checks, including persisted session behavior and one-open-instance confirmation.

### R36-02 - Lost response, uncertain commit or missing original payload

1. Stop new/replacement posting for that intent. Keep 07/30's minimal scoped marker and classify accepted-refresh-failed separately from unknown.
2. Reestablish current authorized owner/workspace access and use 30's body-based operation/source lookup, not a public query/debug URL.
3. Matching accepted evidence means the action happened once. Retire the intent through the coordinator, inspect current source/inventory and never repeat the physical procedure because a refresh failed.
4. If the exact frozen in-memory key/payload remains and the owner deliberately chooses permitted replay, follow 31's same-intent coordinator. Never change key, quantities, revision, allocations or reason and call it a retry.
5. If payload was lost, perform read-only scoped investigation. Do not reconstruct it from the marker/current form or persist full private inputs into browser storage.
6. If not resolved, quiesce relevant new writes and inspect coherent source, accepted operations, physical contributions, reservations/timeline and actual in-flight/commit state through trusted operator context.
7. Record the supported conclusion and limits. Absence of a key/result, later rejection, elapsed time, equal current stock, terminal source state, process death or best-effort abort is not proof of original no-effect.

A documented terminal no-effect resolution requires actual evidence that the original execution cannot still commit and that it produced no accepted effect; when unavailable, keep unresolved. This file adds no generic force-unlock endpoint, time-based terminal lookup or destructive marker-clearing shortcut.

For non-keyed create/edit/review/plan/profile actions, inspect canonical identity/current revision/provenance under 31. Do not fabricate posting identities or equate an equal current value with proof of that original response. A later deliberate edit is a new reviewed action after uncertainty is understood.

### R36-03 - Integrity failure or unexpected stock

Enter the maintenance barrier and preserve the exact source/release context. Take a restricted DIAGNOSTIC capture only when the available quiescence state permits; label any limitation. Never promote a corrupt capture to VERIFIED because it copied accurately.

Run section 11 against a frozen view, identify the first mismatching source/effect/constraint family and compare a known valid recovery point. Investigate deployment/schema drift, unauthorized data changes, incomplete restoration or an implementation defect. Use real isolated reproduction under 34, not edits to the live ledger.

Correct a real-world physical discrepancy through the existing reviewed count/adjustment workflow only after software/data correctness and operation history are established. A count is not a repair for missing accepted operations, orphan reservations, forged movements or broken source linkage. Those require a specifically reviewed coherent recovery/migration; no generic balance-setting script exists.

Reopen only when the authorized remedy, independent invariants and affected transaction/isolation tests pass. Preserve historical sources and actual physical activity; do not invent compensating stock to conceal an unexplained difference.

### R36-04 - Database loss, corrupt target or restoration

1. Contain new writes and identify the best available VERIFIED point, latest surviving source/history and all known later physical/private operations. Preserve any surviving source read-only.
2. Record the real loss interval, recovery-point age and known/unknown lost tail. If a newer coherent source survives, prefer a new qualified capture rather than knowingly discarding accepted history.
3. Restore into a clean guarded isolated target under section 10, verify the protected baseline and all invariants, and record actual duration/capacity/limitations.
4. Resolve post-backup tail and security state before selecting this target as authoritative. Perform the explicit credential/session preparation and target-specific release checks.
5. Enter/confirm 35's one-open-instance barrier. Change the reviewed runtime DB/target descriptor to the qualified recovered target only within the authorized cutover.
6. Keep the old source/partial target quarantined and unreachable by a writer; never dual-write or serve a mixture of old/new databases.
7. Run actual smoke/reconciliation checks, record RPO/RTO/lost-tail disposition and reopen only when the completion gate below passes.

A newer accepted receipt/shipment/transfer may have changed real stock after the backup. Restoring an older ledger can lose its deduplication identity as well as quantities. Exact baseline equality does not make repeating that action safe. Do not blindly replay remembered requests, generate new keys, import selected movements alone or treat a physical count as restoration of accepted identity.

Safe reopening needs the coherent later history from an authoritative surviving source/recovery artifact, or a separately designed and authorized complete recovery procedure preserving source/effect/accepted identities and physical truth. If that evidence is irretrievable or old uncertain intents could still be duplicated, keep normal posting closed and carry a precise blocker. RPO/RTO targets do not waive this requirement or authorize a fictitious no-effect decision.

The POC provides no generic automated tail replayer, PITR engine or restore-epoch API field. Such capabilities require their own owning-contract change before implementation. Temporary offline inspection remains possible while service is in maintenance; do not invent a third public read-only recovery mode.

### R36-05 - Credential/signing-key exposure or owner lockout

Distinguish the affected scope: application owner credential, session signing key, runtime DB credential, operator credential, provider account or backup decryption identity. Contain the relevant access through authorized controls, preserve safe evidence and use trusted provider/operator recovery routes. Never obtain new credentials from sample defaults or .env.example.

For owner password recovery, follow 35's recoverOwner command with a protected new password and verified existing IDs. Advance authVersion/relevant controls atomically and prove old-session rejection. Keep membership/status/business records unchanged unless a separately authorized eligibility action is explicitly required. Normal provisioning rerun remains unchanged/skipped.

For a compromised signing key, deploy entirely fresh keys without retaining the compromised verifier and ensure old sessions cannot regain access. For ordinary non-compromise rotation, preserve 35's bounded verifier window instead. Stop old processes and inspect session-store behavior; deleting cookies in one browser is not global invalidation.

Rotate affected DB/provider credentials/network access under their actual supported procedures and update only the required runtime/operator context through maintenance. Reverify connectivity, session/recovery behavior and secret redaction. Do not assume an account change immediately cancels an already dispatched commit.

For backup-key exposure, treat retained archives accessible to the attacker as potentially disclosed. Protect copies, replace recipients for future sets and establish newly encrypted qualified points. Re-encryption cannot undo earlier disclosure. Preserve necessary old decryption capability for retained valid sets only under reviewed restricted custody; do not delete the sole recoverable point without a replacement.

### R36-06 - Explicit synthetic demo reset

Normal seed plan/apply/verify preserves edits/drift under 32. Reset is a separate destructive request/action, not automatic maintenance, deployment, backup verification or a daily demo refresh.

A reset plan requires explicit canonical sample workspace/dataset/version, source fingerprint, no active writer/seed job, publication disabled and a qualified pre-reset backup. Prove kind=demo, fixed ID distinct from private, exact dataset provenance, no sample user and no unknown foreign relationship. Compare a full protected plan digest of the exact sample records and expected deletion counts; ambiguity blocks reset.

Select a first-release reset ceiling of 2000 total synthetic business records. This bounds the small canonical sample and must be qualified under the actual transaction budget. Exceeding it requires a separately reviewed procedure, never a loop of partial deletions. No private data or adapter sessions are selected.

The separately authorized reset apply removes the sample-owned records and root coherently in one bounded MongoDB transaction, with the exact verified scope and current plan digest. Child collection predicates include workspaceId=the verified demo ID; workspaces uses its exact _id. users must have no matching sample owner and is not deleted; sessions has no workspace envelope and is not bulk-scanned/deleted as “demo.” Keep the private root/user and all private records untouched.

This is the explicit destructive synthetic-dataset exception, not a correction of posted private history. Never detach root seed metadata alone, retain orphan synthetic movements, delete by collection name without scope, drop a shared collection or remove immutable history through an ordinary API. Do not record a fake stock posting as a reset receipt.

After verified reset completion, run 35/32's normal sample apply and full verify while unpublished. Require private baseline counts/digests unchanged, correct new sample invariants/provenance and complete public redaction/no-write checks before enabling demo. Every reset apply additionally requires a fresh single-use trusted operator capability bound to target, plan and backup ID, recorded as consumed in protected operator custody before dispatch. Reuse fails even if a recreated sample happens to have equal values. A lost reset response is inspected against the old plan; do not replay deletion against a newly seeded dataset or automatically mint a replacement capability. This record is outside the business database, not a new collection or posting action.

The planned resetDemo command uses explicit --mode, --profile, --expect-target, --expect-plan and --backup-id inputs. Its invocation is allowed only after the separately scoped reset authorization exists; the flag/plan digest itself is not permission. Failures keep sample unavailable. Do not reset private stock, owner credentials, private plan or currency as a side effect.

## 14. Restore rehearsal and release verification

### 14.1 Required rehearsal procedure

Before first release, after material tool/schema/security/restore changes and at the monthly cadence, exercise the end-to-end procedure with 34's isolated synthetic data. Include pending reservations, partial PO receipt/open remainder, a shipped order, an in-transit transfer, posted nonzero/zero count, archived history, locked currency and distinct private/demo workspaces.

Capture an independently expected baseline, perform the real quiesced encrypted backup, verify two copies/key recovery, restore to a fresh guarded replica-set target, inspect raw BSON/indexes and reconcile all I36 families. Then rehearse the security preparation, one-open-instance cutover and safe post-recovery lookup/smoke on the synthetic service.

Measure the full declared RTO, capture disruption, encoded archive size, restore/index/scan times, memory/connections and recovery-point age. Use W34-R as the representative scale and retain W34-L file/row/byte cases where relevant. Do not claim a four-hour target from timing only the mongorestore process.

Routine qualification of an actual private backup is a restricted data-recovery operation, not ordinary automated tests. It proves that specific set and its guarded restore; it does not permit publishing its records/screenshots or applying destructive fixtures to it. Synthetic fault evidence complements, rather than replaces, the actual archive restore result.

Exercise wrong target/source/capability, nonempty target, malformed/untrusted receipt, wrong identity, missing copy, truncated/tampered ciphertext, wrong tool/schema, byte/time exhaustion, interrupted pipe, import duplicate/validation failure, missing accepted evidence and missing key/tail evidence. Every failure must stay quarantined without source/private changes or misleading success.

### 14.2 Verification matrix

All runtime/operator/provider checks are **NOT RUN at this authoring stage**. These IDs are specifications for future tasks/evidence, not completed checkboxes.

| Check | Observable acceptance | Evidence scope |
| --- | --- | --- |
| V36-01 Log contract/redaction | Registered finite events correlate actual outcomes; secrets/private input/URI/error payloads never reach stdout, child logs or retained evidence | Unit/config/error-path tests plus actual safe logger/browser/provider inspection |
| V36-02 Health/monitoring | 35 endpoint shapes/modes/cache/probe limits remain exact; maintenance/cold-start/business failure distinguished; bounded summaries/alerts do not create writes/sessions | Real composition and authorized target observations |
| V36-03 Target and file guards | Wrong/missing target/profile/capability, unsafe paths, symlinks, overwrite, nonempty restore target and untrusted set fail before mutations | Isolated native Windows/Linux operator tests; actual ownership checks |
| V36-04 Capture consistency | Genuine maintenance/writer barrier, stable all-collection baselines and native dump exclude sessions without losing business BSON/history | Real replica set and actual chosen Atlas route |
| V36-05 Pipe/process failure | Upstream/downstream failure, crash, disconnect, timeout and oversize never leave a VERIFIED or complete-looking partial set | Native child/stream tests with synthetic data; bounded cleanup |
| V36-06 Encryption/custody | Correct recipient identities decrypt; wrong/tampered/truncated files fail; two independent copies/hash catalog work without application-host secrets | Actual file/identity/copy recovery, no key disclosure |
| V36-07 Clean restore/schema | Exact compatible constraints preexist, all business data imports, sessions stays empty, no source/unrelated namespace changed | Raw BSON/metadata/digests and generated tool-argument assertions |
| V36-08 Independent reconciliation | I36-01..I36-14 pass on valid fixtures and fail on labeled targeted anomalies; no repair side effect | Real isolated replica-set scans and independent arithmetic/source oracles |
| V36-09 Uncertain posting | Accepted/lost response and in-flight ambiguity resolve correctly or remain unresolved; absence/restart never unlocks a duplicate | V31/V34 real driver faults plus UI/authorized lookup behavior |
| V36-10 Older backup/lost tail | Internally valid older prefix with later physical effects cannot reopen merely from counts/digest match; supported recovery preserves identities | Synthetic restore-tail scenario and operator decision evidence |
| V36-11 Session/owner recovery | Restored old cookies/sessions cannot authenticate; fresh signing keys and explicit credential recovery work; known restrictions preserved | Real adapter/API/browser and restricted security change report |
| V36-12 Demo isolation/reset | Canonical sample is separate, reset scope/ceiling/transaction guards work, private baselines unchanged and publication waits for verify | Explicitly authorized synthetic reset rehearsal; no private deployment reset |
| V36-13 Retention/key availability | Seven daily/four weekly selection and holds are reviewed, only authorized named files eligible, last valid point/needed identity preserved | Guarded synthetic custody/retention plan; real access verification |
| V36-14 Objectives/capacity | Full timed W34-R recovery/capture meets selected objectives on the named environment; unavailable target/capacity remains open | Actual measured end-to-end procedure, target/version/resources and limits |
| V36-15 Rollout/restore promotion | Only one active admitting instance/authoritative DB, no stale operator writer or unsafe mixed source/restore traffic | 35 maintenance/kill/cutover rehearsal and actual release observations |
| V36-16 Completion/evidence | Incident/release records state real results, RPO/RTO/loss limitations and next action; no required FAIL/NOT RUN presented as ready | 34/35/37 traceability and operational review |

Use appropriate Vitest/Supertest/Playwright checks under 34, plus actual native tools, replica set and provider observations. Mocks cannot prove encrypted file recoverability, transaction quiescence, edge behavior or restored stock correctness. Store sanitized evidence under the eventual implementation conventions; private artifacts remain outside the repository.

Release acceptance includes AS-014 for owner/session handling, AS-015 for currency/history preservation, AS-016 for seed/private separation and AS-018-C03 through AS-018-C07 for restore, workload, logs, procedures and traceability. Relevant V31/V34/V35 results remain required; passing a recovery check does not certify the full application.

## 15. Implementation dependencies and completion gate

Future work belongs to 04's existing config/logging/database/server/middleware/script boundaries. Use [33's coding standards](33_Development_and_Agent_Coding_Standards.md), 34's synthetic target/fault discipline and 35's existing entry-point/profile/rollout rules. Phase/sprint plans reference these contracts rather than maintain another copy of the runbook/task list.

Execution binds to the planned [P13 phase](Implementation/Phase_13_Deployment_and_Portfolio_Release/00_Phase_Plan.md), [deployment/backup sprint](Implementation/Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md), [release/handoff sprint](Implementation/Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md) and [release checklist](Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md). Those files and 37 may not yet exist; their links establish ownership, not completed planning/implementation.

| Dependency / fact | Resolution before affected operational claim |
| --- | --- |
| Actual account/service/Atlas/network/role/topology facts | 35 target record plus supported read/metadata/restore commands and maintenance observations |
| Operator tools, binaries and schema/argument/profile implementations | Pinned/provenance-checked builds, reviewed finite interfaces and actual V36 evidence |
| Capture quiescence and unresolved command visibility | Real proof of stopped admission/writers/settled DB work; otherwise no qualified logical recovery point |
| Encrypted storage/key/independent copy availability | Named restricted custody, access/capacity checks and actual successful decryption/restore |
| Full source baseline and canonical serialization | Fixture-qualified digest/type handling, complete I36 scan and actual manifest comparisons |
| Later history/physical actions after a selected point | Authoritative coherent tail or a separately reviewed complete recovery; unresolved loss blocks normal posting |
| Security rollback/restriction review | Fresh sessions/keys, explicit owner recovery and known later eligibility restrictions preserved |
| Current data size and RPO/RTO capability | Measured declared workload, actual elapsed recovery/loss interval and honest unattended/capacity limits |
| Evidence/control/traceability records | Existing owning task/phase/37 bindings updated during authorized implementation; no fabricated PASS |

A recovery/cutover completion gate requires valid target/artifact provenance, compatible schema, full reconciliation, authorized security state, lost-tail resolution, single-writer service qualification and recorded actual results. A restore command's success, responsive health route, matched total stock or owner login alone cannot satisfy it.

At this documentation stage, the file is complete after content/path/consistency review. Monitoring, backups and recovery remain planned until executable implementation and applicable checks are actually verified. This request creates no implementation records, backup set, credential, source/configuration change or operational action.

# Stockroom Blockers and Open Questions

**Local P14 scope (2026-12-11):** User authorized available local qualification and labeled dummy panels, while deferring final merge and leaving real captures/external gates open. No reviewed hosted/recovery custody context is bound; age/Database Tools/NVDA were not found on PATH (not proof they are absent elsewhere). No actual-host, native backup/restore, custody or manual-AT proof is inferred. Existing BLK-005/006/007 remain OPEN.

**Current routing (DEC-023):** Qualification-only blockers (including browser/AT, evidence binding, actual host and recovery proof) now belong to P14 and do not block independent P00–P13 implementation. Use [migration index](Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md) for exact source-task/register owners. Real missing production capabilities/contracts or before-action target safeguards still constrain their affected implementation/action. BLK-005/006/007 remain OPEN qualification obligations, not development closure gates.

> Reconciled: 2026-12-09 (Asia/Calcutta)\
> Register: 2 RESOLVED (planning/source), 5 OPEN with scoped local observations retained\
> Runtime qualification: incomplete; no application check run by this update

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\

> Location: Documents/Implementation/BLOCKERS_AND_OPEN_QUESTIONS.md\





## 1. Purpose, authority and current scope

This register owns unresolved conditions and their scoped resolution, not task completion. The repository contains the complete authored planning tree and existing foundation/authentication/P03 source. [PROGRESS](PROGRESS.md) owns consolidated current state; [HANDOFF](HANDOFF.md) owns resumption; [D37 sections 16-17](../37_Requirements_Traceability_Matrix.md#16-current-planned-task-bindings) own planned task associations. Sprint files own exact task/AC/VERIFY states. Product and exact data/API/consistency contracts remain in their existing owners.

Reconciled from branch `codex/p03-catalog-contacts-locations` at source HEAD `206a881` and stored P00/P01/P02 evidence. This update inspects documentation/source/Git only; it neither accesses protected external configuration nor earns runtime/host/recovery PASS. Older absence/close-out statements are superseded for current state, while original evidence remains historical.

## 2. Interpret the register correctly

OPEN means the record's remaining resolution condition is unproved or unmet. It does not automatically mark every affected coding task BLOCKED. RESOLVED is restricted to the stated planning/source scope; it does not grant runtime acceptance. Keep local readiness, execution and earned exit distinct.

Use NOT STARTED / IN PROGRESS / BLOCKED / DONE for canonical task state and PASS / FAIL / NOT RUN for checks. A task cannot be DONE while a required assertion is NOT RUN, but root development-first mode permits independent code work to continue. Keep old scoped passes with their source/date/environment limitations; no broad PASS is inferred from a test count.

There are seven stable records: BLK-001 and BLK-002 are RESOLVED in their stated scope; BLK-003 through BLK-007 remain OPEN. BLK-004 retains historical local readiness and only its remaining qualification is open. No new blocker/task ID or project-wide stop is introduced.

## 3. Initial register

| Record | Current scope | Disposition |
| --- | --- | --- |
| [BLK-001](#blk-001) | Complete authored execution plans and planned task bindings | RESOLVED (planning) |
| [BLK-002](#blk-002) | Legal incoming-stock report oracle | RESOLVED (source) |
| [BLK-003](#blk-003) | Real private/deployed configuration bindings remain unqualified | OPEN |
| [BLK-004](#blk-004) | Remaining exact environment and persistence qualification | OPEN (remaining qualification); local readiness retained |
| [BLK-005](#blk-005) | Concrete host, edge and service behavior remain unqualified | OPEN |
| [BLK-006](#blk-006) | Recovery custody, clean restore, security and accepted-tail proof | OPEN |
| [BLK-007](#blk-007) | Exact executed assertion and evidence associations remain incomplete | OPEN (runtime); planned task routes resolved |

## 4. Current records

### BLK-001

**Complete authored execution plans and planned task bindings**

| Field | Current record |
| --- | --- |
| Status / last reviewed | RESOLVED (planning); 2026-12-09 (Asia/Calcutta) |
| Exact remaining condition / resolved scope | All 14 phase plans, 30 sprints and 403 canonical tasks exist. D37 binds all 102 requirements, 114 acceptance children and 95 verification families forward/reverse. This resolves missing planning, not runtime coverage. |
| Affected owner/task/gate | P00 and all later canonical sprint definitions; D37 §§16-17; SG-01. |
| Observed proof and limits | Content/identifier/path checks on 2026-12-09; current source HEAD 206a881. No runtime check. |
| Resolution / next action | Before a selected task consumes an interface, inspect that actual capability and its still-applicable proof. Do not recreate plans or restart P00 because an older snapshot says they are absent. |
| Safe independent work | Follow root development-first mode and actual consumed prerequisites; this record assigns no task or external action. |

### BLK-002

**Legal incoming-stock report oracle**

| Field | Current record |
| --- | --- |
| Status / last reviewed | RESOLVED (source); 2026-12-09 (Asia/Calcutta) |
| Exact remaining condition / resolved scope | D23 source correction remains reconciled: eligible PO10/received3/closed0 contributes7, PO2/received0/closed0 contributes2; legal incoming9. P10 runtime query/oracle assertions are not earned by that source correction. |
| Affected owner/task/gate | DEC-019; G37-03; Q-002; P00-S02-T006; P10-S01/P10-S02. |
| Observed proof and limits | Historical content evidence in Evidence/P00/P00-S02-T006/20261207T053500Z-r01; no new runtime result. |
| Resolution / next action | Use the corrected fixture through normal legal PO/receipt/closure producers in the existing P10 tasks when assigned. Preserve runtime NOT RUN until actual evidence. |
| Safe independent work | Follow root development-first mode and actual consumed prerequisites; this record assigns no task or external action. |

### BLK-003

**Real private/deployed configuration bindings remain unqualified**

| Field | Current record |
| --- | --- |
| Status / last reviewed | OPEN; 2026-12-09 (Asia/Calcutta) |
| Exact remaining condition / resolved scope | Synthetic local owner/session/settings observations exist under P02. The actual private/deployed owner/workspace, currency/timezone, protected credentials/secrets, target/config/network bindings are not inspected or established by this reconciliation. Do not infer real deployment values from sample or test fixtures. |
| Affected owner/task/gate | D12/D13/D29/D35; DEC-003/004; P02-S01 provision/recovery interfaces; P13-S01 real target tasks. |
| Observed proof and limits | Retained P02 synthetic evidence only; protected external resources were not queried. |
| Resolution / next action | Resolve exact protected values and independently verify target identity before the respective real provisioning/deployment/operational action. Keep secrets out of records. Independent local development does not require guessed private inputs. |
| Safe independent work | Follow root development-first mode and actual consumed prerequisites; this record assigns no task or external action. |

### BLK-004

**Remaining exact environment and persistence qualification**

| Field | Current record |
| --- | --- |
| Status / last reviewed | OPEN (remaining per-row qualification); local readiness retained @ `5a8ed6f`; P13 Linux/provider/failover remains separate; 2026-12-09 (Asia/Calcutta) |
| Exact remaining condition / resolved scope | `EV-P01-EXIT-20261209T072000Z-r01` records aggregate local observations of Node 24.22.1/pnpm 10.34.5, Argon2, workspace lint/typecheck/build, 64/64 unit tests, 20/20 real replica-set integration tests on Docker MongoDB 8.0.38 `stockroom-local`, and 5-browser Playwright E2E green. P01 remains IN PROGRESS until each VERIFY row is individually bound to its own run record. Actual Linux/provider/native/failover qualifications remain P13. |
| Affected owner/task/gate | DEC-020/021/022; P01-S01/S02 canonical task rows; P13-S01 toolchain/host qualification; SG-02/SG-07. |
| Observed proof and limits | Evidence/P01 retains local observations and original limitations; full required per-task coverage remains open. No DB, install, process or test action performed here. |
| Resolution / next action | Use the existing locally evidenced harness for dependency-ready development. When qualification is assigned, bind exact assertions or run missing checks at their real layer. Do not repeat a blanket local-complete claim or treat Docker observations as host acceptance. |
| Safe independent work | Follow root development-first mode and actual consumed prerequisites; this record assigns no task or external action. |

### BLK-005

**Concrete host, edge and service behavior remain unqualified**

| Field | Current record |
| --- | --- |
| Status / last reviewed | OPEN; 2026-12-09 (Asia/Calcutta) |
| Exact remaining condition / resolved scope | Render/Atlas same-origin deployment remains a selected reference, not an accepted target. Actual account/tier/region/domain/network/cost/capacity, runtime/native/proxy/session/routing, one-open-instance admission and complete uncompressed CSV byte/Content-Length behavior need actual evidence. Repository pin selection proves no provider support. |
| Affected owner/task/gate | D35 §§2/4/8/9/12/14/15; DEC-016/022; P13-S01 target/build/edge/rollout tasks; P13-S02 smoke; SG-07. |
| Observed proof and limits | No actual deployed target qualified by this reconciliation. Local CSV/build/API evidence cannot close host gates. |
| Resolution / next action | Inspect current official provider facts and protected target context during covered P13 work, then earn the actual target checks. Continue independent implementation. No paid fallback, provisioning or deployment is authorized by this register. |
| Safe independent work | Follow root development-first mode and actual consumed prerequisites; this record assigns no task or external action. |

### BLK-006

**Recovery custody, clean restore, security and accepted-tail proof**

| Field | Current record |
| --- | --- |
| Status / last reviewed | OPEN; 2026-12-09 (Asia/Calcutta) |
| Exact remaining condition / resolved scope | Actual supported backup tools, protected recovery identities, two-copy custody/capacity, owned empty restore target and attended operator availability remain unestablished. Actual coherent capture/clean restore/independent reconciliation/security/tail/timing evidence is also missing. Selected RPO24h/RTO4h remain objectives, not measured guarantees. |
| Affected owner/task/gate | D36 §§7-14; D35 operational/rollout interfaces; DEC-017; P13-S01 recovery capability/capture/restore/rollback tasks and P13-S02 refresh/smoke; SG-08. |
| Observed proof and limits | No recovery point, archive, custody or restore target is qualified by this documentation update. |
| Resolution / next action | Establish safe capability/ownership before the action that earns its result; do not require a successful restore before starting that same authorized rehearsal. Keep qualification/release closed if required custody, history/tail or security checks are missing. Independent code work continues. |
| Safe independent work | Follow root development-first mode and actual consumed prerequisites; this record assigns no task or external action. |

### BLK-007

**Exact executed assertion and evidence associations remain incomplete**

| Field | Current record |
| --- | --- |
| Status / last reviewed | OPEN (runtime); planned task routes resolved; 2026-12-09 (Asia/Calcutta) |
| Exact remaining condition / resolved scope | D37 planned task routes now exist for every requirement/child/check. Exact executed test/assertion/branch/evidence/source applicability is only partially recorded. P02 current desktop Firefox and manual NVDA+Edge are NOT RUN; many task VERIFY rows remain unearned. Planned bindings do not replace these observations. |
| Affected owner/task/gate | D37 §§14/16/17; D34 required matrix; canonical P01/P02/P03 and later qualification tasks; P12 verification and P13 release reconciliation. |
| Observed proof and limits | Historical scoped P00/P01/P02 passes retained; P03 runtime qualification NOT RUN. No full release requirement or AS/V family is newly passed here. |
| Resolution / next action | Use actual source/task ownership, preserve scoped passes and missing negative/race/rollback/native/AT/host branches. Bind exact evidence when qualification is assigned. Do not block independent coding on unavailable browser/AT/host lanes or close DONE from source presence alone. |
| Safe independent work | Follow root development-first mode and actual consumed prerequisites; this record assigns no task or external action. |

## 5. Original Q records: specified policy versus remaining facts

Q-001..Q-012 retain their specified product/architecture dispositions in DECISIONS_LOG and the owning specifications. Do not reopen allocation, lifecycle, quantity/money, demo CSV, archive or retry policy because an old document calls the later owner uncreated. Material new conflicts still require an owning-contract change.

Remaining configuration/target/native/host/recovery/evidence facts are routed through BLK-003..007. They do not change Stockroom's single-owner POC scope, simulated plans, whole-unit stock, immutable history, workspace isolation or Pro entitlements.

## 6. Gate routing and safe independent work

SG gates remain staged capability/safety obligations in the master/schedule. Separate before-action readiness from the result earned by the procedure itself; no self-dependency is created. Missing full task/phase acceptance does not reverse a safe existing interface or require all future consumers before independent development.

P03 continues from its existing partial branch/source. P04 physical opening and later postings still require their real scoped controls, coordinator and producer readiness. P13 actual host/recovery actions remain subject to existing coverage, ownership, safe target and qualification requirements.

## 7. Triage, resolution and focused questions

Inspect the real task, source, exact missing assertion/input and its owner before blocking it. Record the narrow affected action and safe next step. Ask only for a material decision that existing requirements/configuration cannot resolve; do not ask for raw secrets or repeat authorization already supplied.

Resolve a record only for its actual stated scope and preserve the dated evidence/context. Partial local readiness can remain useful while a broader target or verification condition is OPEN. A regression reopens its affected condition rather than erasing prior observations.

## 8. Evidence, uncertainty and safe resolution

Retain historical PASS/FAIL observations with revision/environment/procedure limitations; record unrun assertions as NOT RUN. A mock, source inspection, screenshot, test-count summary or backup capture cannot stand in for its required real assertion. Missing accepted-operation history or ambiguous commit outcome remains unresolved until the consistency/recovery contract supplies actual proof.

This register update creates no runtime evidence and executes no tool installation, database/seed/reset, test/browser/AT, deployment, backup or recovery operation.

## 9. Future record fields

Keep stable BLK IDs. Each future update records disposition/date, exact condition, affected requirements/tasks, owner, before-action/exit boundary, safe next step, evidence/context and limitations. Do not create a second task tracker or invent a new task merely to fill an association.

## 10. Current continuation

Resume through HANDOFF on the actual current branch. Select actual unmet development work after reading its canonical task and existing source. Keep all missing qualification open and retain source/evidence history. The complete authored plan tree and planned bindings no longer constitute an absence blocker.

### BLK-008 — observed landing reflow regression, 2026-12-14

RESOLVED for the specific landing defect only: P14-S13-T026 / source P12-S02-T007-VERIFY-001. Actual 320px browser viewport yielded document scrollWidth 361 because the illustrative workflow table overflowed its container. Source now uses a labeled focusable horizontal-scroll region; frontend rebuild and actual browser rerun are required, and all other route/state branches remain unqualified. No body-wide clipping or weakened assertion is permitted. Evidence: Evidence/P14/P14-S13-T001/20261214T040824Z-r01/README.md.

BLK-008 update: original-checkout build and five-lane landing rerun PASS at the tested 320–1440 widths. Initial FAIL remains in evidence. The broader all-route/state assertion is NOT RUN, not PASS; T026 remains incomplete. Original interrupted browser targets are retained, and the separate original-checkout Edge lifecycle rerun passed.

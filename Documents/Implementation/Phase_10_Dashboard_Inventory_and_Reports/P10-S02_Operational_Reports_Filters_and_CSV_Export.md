# P10-S02 - Operational reports, filters and CSV export

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S11
> Updated: 2026-12-11 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P10-S02-T001](#p10-s02-t001) | Verify actual S01 read, entitlement and export-fixture readiness | DONE | [P14-S11-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t017) |
| [P10-S02-T002](#p10-s02-t002) | Integrate exact four-report, export-input and response contracts | DONE | [P14-S11-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t018) |
| [P10-S02-T003](#p10-s02-t003) | Complete four canonical report queries and coherent JSON observations | DONE | [P14-S11-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t019) |
| [P10-S02-T004](#p10-s02-t004) | Complete all report screens, applied filters and authoritative states | DONE | [P14-S11-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t020) |
| [P10-S02-T005](#p10-s02-t005) | Implement fixed typed CSV projections and safe byte encoding | DONE | [P14-S11-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t021) |
| [P10-S02-T006](#p10-s02-t006) | Deliver complete bounded private Pro export preparation and response | DONE | [P14-S11-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t022) |
| [P10-S02-T007](#p10-s02-t007) | Integrate real export dispatch, full-file verification and current browser lifetime | DONE | [P14-S11-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t023) |
| [P10-S02-T008](#p10-s02-t008) | Prove report oracles, exact matching 26 and per-response observation semantics | MIGRATED | [P14-S11-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t024) |
| [P10-S02-T009](#p10-s02-t009) | Qualify typed CSV parsing, supported import and exact row/byte limits | MIGRATED | [P14-S11-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t025) |
| [P10-S02-T010](#p10-s02-t010) | Prove preparation permits, deadlines, faults and transfer cleanup | MIGRATED | [P14-S11-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t026) |
| [P10-S02-T011](#p10-s02-t011) | Qualify final Pro checkpoint, private/demo isolation and retired access | MIGRATED | [P14-S11-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t027) |
| [P10-S02-T012](#p10-s02-t012) | Measure report/export workload, numeric precision and bounded resources | MIGRATED | [P14-S11-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t028) |
| [P10-S02-T013](#p10-s02-t013) | Qualify actual report/download browsers, keyboard, AT and visual states | MIGRATED | [P14-S11-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t029) |
| [P10-S02-T014](#p10-s02-t014) | Reconcile independent full report/CSV outcomes and current P10 phase exits | MIGRATED | [P14-S11-T030](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t030) |
| [P10-S02-T015](#p10-s02-t015) | Validate downstream report interfaces and actual-edge qualification handoff | MIGRATED | [P14-S11-T031](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t031) |
| [P10-S02-T016](#p10-s02-t016) | Reconcile task evidence, traceability and the resumable phase handoff | MIGRATED | [P14-S11-T032](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t032) |

## 6. Atomic tasks

### P10-S02-T001

**Verify actual S01 read, entitlement and export-fixture readiness**

- [x] P10-S02-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Consumed actual public read collaborators, canonical plan policy, pinned serializer and configured private read/session controls; no prerequisite qualification gate added. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t017) |

#### 1. Objective and scope

Establish the usable canonical inventory/low-stock/movement/dashboard/read-context and early low-view handoff plus current owner/plan services before report/export consumers. Assessment does not require a future runtime result to exist.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Establish the usable canonical inventory/low-stock/movement/dashboard/read-context and early low-view handoff plus current owner/plan services before report/export consumers. Assessment does not require a future runtime result to exist. | FR-REP-001/002/003 supporting; NFR-012/018; AS-018-C07 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | P10 §§4–7; master §7.11; schedule S01→S02; S01 T013–T015; protocol; SG-05; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/002/003 supporting; NFR-012/018; AS-018-C07 | P10 §§4–7; master §7.11; schedule S01→S02; S01 T013–T015; protocol; SG-05 | Actual consumed handoff; Independent legal fixtures and safe layers; Honest current versus later context | P10-S02-T001-AC-001; P10-S02-T001-AC-002; P10-S02-T001-AC-003 | T002 exact contracts and independent provider assessment may proceed within actual authorization; report/export runtime needs earned S01/current access/plan interfaces. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry assessment / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01 T003–T014 inventory/low/movement/dashboard/public read and early report-view owners | S01 authored NOT STARTED; no operational P10 source evidence at foundation | Verify exact query/predicate/finite DTO/snapshot/visible-group/context/route/current lifetime interfaces | No rebuilding low engine or checked plan/model as capability |
| Current P02/D12/D13/D24 session/CSRF/workspace/timezone/plan services; actual manifests/driver/serializer | Actual prerequisites must be inspected | Real Starter/legitimate Pro/current eligibility access, safe source/query/encoding/resource collaborators | No raw plan patch/demo privilege/public switch |
| Existing D23/D32/D34 fixture/Evidence/control owners | Reconciled source oracle, actual export checks unrun | Owned normal source/clock/replica/browser/AT/import/workload/boundary/cleanup resources | No source/test/export/DB/operator action by authoring |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect applicable instructions/current branch/worktree/status, P10 phase/master/schedule/protocol/S01 current records and actual source/tests/results; preserve unrelated work and genuine local foundation evidence.
2. Verify real S01 canonical read/session/deadline/current versus archived/derived-zero/full matching visible-group/source context/date/query/metadata capabilities, actual low-stock API/view and dashboard links. Its authored tasks are not implementation proof.
3. Confirm current configured-owner/session/workspace/timezone/CSRF/Origin/entitlement and legitimate synthetic Starter→Pro services. No waiting for P11 full billing to enforce export; no raw Pro flag, borrowed sample exception or client authority.
4. Carry actual D23 §12/DEC-019 already reconciled legal incoming 7 + 2 = 9 and D32/F34-09 combined normal stock/source oracle. Map F34-10 exact 26 independent IDs/exclusions separately from sample 30, encoder-only invalid-domain vectors and W34 workloads.
5. Inspect actual scripts/installed serializer/driver/read timeouts/owned replica/import app/browser/AT/resource targets, legal one-active/no-unfinished downgrade fixtures and tracked cleanup. Record exact missing prerequisite/affected task during implementation; continue independent authorized ready assessment.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T001-AC-001 | Inspect real S01 code/interfaces/normal results and current upstream access/plan services | Exact usable S01 source/read/view/current entitlement interface or precise missing dependency gates runtime consumer; authored source model/checkbox not PASS | P10-ENTRY-003/004; S01 T014; P10-V01 | P10-S02-T001-VERIFY-001 |
| P10-S02-T001-AC-002 | Inspect D23/DEC-019/D32/D34/current manifests/targets | Source correction recognized reconciled; real normal source/26/CSV/boundary/plan/import/browser/replica resources mapped, no fake stock/plan or self-encoder oracle | SG-05; P10-ENTRY-005/006; P10-V02/V11–V15 | P10-S02-T001-VERIFY-002 |
| P10-S02-T001-AC-003 | Review local P01 records and actual target availability | Preserve genuine P01/DEC-021 local results, no report/export/current browser/provider/edge/failover/restore PASS inferred; exact next ready action | AS-018-C07; P10-V25/V26; protocol | P10-S02-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t017). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S02-T002

**Integrate exact four-report, export-input and response contracts**

- [x] P10-S02-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Finite four-report and strict non-keyed export contracts, full-match summaries, LimitContext and CSV observation/header bounds integrated. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t018) |

#### 1. Objective and scope

Bind strict report query/DTO/summary/date/export/error/header contracts across existing canonical shared owners. This sprint consumes S01 types and adds no competing schema or posting action.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Bind strict report query/DTO/summary/date/export/error/header contracts across existing canonical shared owners. This sprint consumes S01 types and adds no competing schema or posting action. | FR-REP-001/002/003; FR-APP-002; BR-024; NFR-004/010 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D23 §§5–9; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15; D31 §16.1; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/002/003; FR-APP-002; BR-024; NFR-004/010 | D23 §§5–9; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15; D31 §16.1 | Strict family/query/export body; Finite row/summary/header representation; Canonical source and non-keyed ownership | P10-S02-T002-AC-001; P10-S02-T002-AC-002; P10-S02-T002-AC-003 | T003 completes canonical report family; T005 encoder and T006 server pipeline consume these exact inputs/projections. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry assessment / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T001 | entry | Verify actual S01 read, entitlement and export-fixture readiness; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/reports/; inventory/common exports and tests | S01 contracts planned; common scalars exist, inspect actual exports | Four exact report queries/finite summary/observation types and ExportInput(kind), fixed slugs/errors/header metadata | No server crypto/models/authority in browser contracts |
| Backend report parser/projection and frontend report URL/export-body adapters | Planned/reuse actual S01 shared adapters | Closed supported filters/defaults/sort/row identity/safe errors and deliberate compatible report switching | No arbitrary columns/pipelines/page/selection forwarding or private body echo |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse InventoryQuery/LowQuery/MovementQuery and integrate exact OutstandingQuery q/warehouseId/supplierId/productId/expected-day bounds with finite sort keys; no generic warehouseScope on outstanding. LowQuery has no bin/date/archive filter, stock queries have no historical dates.
2. Preserve D30 literal normalized search≤100 code points/current versus recorded labels, W/B parent exclusivity, finite repeated movementType/status fields and exact API/browser enum adapters. Repeated singleton/operator/comma-list/unknown fields reject, not unfiltered fallback.
3. Integrate exact finite InventoryRow/LowRow/OutstandingRow/Movement, common meta/page/observation and four summaries: full matching counts, only visible group keys' full-match totals≤100 and explicit totalsScope/caption, separate warehouseContext≤100.
4. Define ExportInput(kind)={filters,sort,order} for four exact slugs, filters corresponding query fields excluding L/sort/order. Explicit page/pageSize/selectedRows/columns/unknown overrides invalid. Protected non-keyed POST with Idempotency-Key forbidden; no posting ledger/PublicAction/journal/replay identity.
5. Bind exact safe scalar/date/aggregate/revision/error/context behavior and complete CSV response header/media/filename/observation/no-store/no-transform/byte contract. No money/valuation/contact credential/private control columns or alternate response envelope.
6. Verify meaningful query/body/export/serialization/normalization/problem boundary checks and actual package/API/UI consumers; persisted report rows/cache/job/download URL are not added.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T002-AC-001 | Valid four reports/defaults/filters/order/body and invalid unknown/pagination/selection/column/header/operator/date shapes | Exact D30 route-specific schema/adapters/closed non-paginated export, no widened query/client workspace/Idempotency-Key action or guessed timestamp variant | D30 §§2/5/12/14; AS-013-C03/C04/C06; P10-V07 | P10-S02-T002-VERIFY-001 |
| P10-S02-T002-AC-002 | Serialize normal/derived-zero/historical report rows and matching metadata | Exact identities/nulls/current-recorded types/visibleGroupsFullMatch≤100/safe numeric/revision/date/meta and fixed complete-file header contract, no raw BSON/BigInt/private fields | D29/30; P10-V10/V12/V22; NFR-004/010 | P10-S02-T002-VERIFY-002 |
| P10-S02-T002-AC-003 | Inspect actual reports/inventory/low/UI exports and action classification | Existing S01 low/movement/inventory contracts reused, reports owns export/read adapter; both-plan views/private Pro export, no duplicate report engine/ledger/journal/schema | D04/23/24/30/31; master §7.11 | P10-S02-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t018). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S02-T003

**Complete four canonical report queries and coherent JSON observations**

- [x] P10-S02-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Four report endpoints share GET/export predicates, projections and order; scoped positive outstanding PO lines and full-match groups use one observation. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t019) |

#### 1. Objective and scope

Deliver actual current-inventory, low-stock, outstanding-purchase and movement report APIs using the earned S01 read platform and source public collaborators. Report rows, counts and finite group/context totals share one bounded primary observation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Deliver actual current-inventory, low-stock, outstanding-purchase and movement report APIs using the earned S01 read platform and source public collaborators. Report rows, counts and finite group/context totals share one bounded primary observation. | FR-REP-001/002; FR-INV-001/002/003 supporting; BR-001/002/018/024; AS-013-C01/C02/C03/C07 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D17/18/23 §§3/5–8; D29 §§7–13/15–18; D30 §§3/5/12; D31 §16.1; D34 §12; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/002; FR-INV-001/002/003 supporting; BR-001/002/018/024; AS-013-C01/C02/C03/C07 | D17/18/23 §§3/5–8; D29 §§7–13/15–18; D30 §§3/5/12; D31 §16.1; D34 §12 | Four normal independent row sets; Finite full-match coherent metadata; Reusable full-matching query boundary | P10-S02-T003-AC-001; P10-S02-T003-AC-002; P10-S02-T003-AC-003 | T004 normal report screens and T006 full export collection consume the same public readers and exact predicates. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T002 | entry | Integrate exact four-report, export-input and response contracts; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/reports/ reports.routes/controller/query/public/mapper equivalents | Planned owner; reuse actual S01 low report adapter/view | GET four exact /reports/<kind> finite queries, full matching counts/visible-group summaries | No duplicated stock/low/movement models or controller imports |
| Existing inventory/low/movement and purchasing/product/location source public reads | Actual S01/current normal source capability required | Same normalized predicate/projection/order/session/deadline plus eligible PO-line reader | JSON pagination and future bounded export consume same predicate, not current page |
| backend/tests/integration/reports.queries.test.ts; focused policy tests | Planned normal four-family/source/date/group assertions | Independent expected IDs/quantities/historical/status/zero snapshots and failure/no-effect | UI T004, full shared observation/static 26 T008 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse canonical inventory/low/movement readers and early low route in the same owner; complete all four exact report endpoints. No change to S01 dashboard/low-stock formulas/URLs or extra report feature.
2. Current inventory retains persisted/warehouseZero/binZero identities and active/archive/all/low-before-bin semantics; LowRow active product/warehouse inclusive A<=threshold, purchase-only incoming and inbound/outbound transit separate from availability and additive bin totals.
3. OutstandingQuery returns one positive receivable line only from Issued/Partially Received, recorded supplier/product/unit/warehouse/required expected Day and ordered/received/closed/open values. Draft/Received/Closed/Cancelled excluded. Unbounded date default includes overdue; malformed persisted expected Day is DATA_INTEGRITY, not omitted supply/undated workflow.
4. Movement report reuses immutable recorded affected-location nonzero physical rows and exact source/actor/reason/time/type/identity order; netChange is change over filtered window, not reconstructed closing stock or a pseudo-event.
5. Apply exact validated literal filters/order before pagination. Full matching row/pair/PO/product counts and full-match totals for exactly visible group keys≤100/caption/totalsScope/warehouse context≤100 under same bounded primary read session/timezone. No page sum or all-groups-embedded claim.
6. Separate core normalized predicate/projection/order from pagination so T006 can collect full matching rows at a new export-time observation with sentinel/budget; no export built from JSON page/cache or independent divergent filter helper.
7. Expose actual safe errors/no-store/observation metadata and fail required component queries as unavailable/overflow/integrity rather than partial/zero. Verify normal four-family current/archive/source/known-zero/parent/date/group and invalid query/no-business-effect cases.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T003-AC-001 | Normal legal F34-09/source/archived label/zero/PO-status/physical fixture through current report API | Exact stock-row/pair/eligible PO line/nonzero-contribution sets/H/R/A/supply/history/unit labels/source links, no status/availability/granularity substitution or new persisted truth | AS-013-C01; P10-V02/V03/V06; D23 §5 | P10-S02-T003-VERIFY-001 |
| P10-S02-T003-AC-002 | Normal >page/>100groups/same product across bins/warehouses/dates and invalid/required read cases | Exact defaults/sorts/pages/full counts/visible-key full-match groups/context/caption/timezone single observation or unavailable, no page sums/overlong embedded arrays/failed-as0/broadened filter | AS-013-C02/C03/C07; P10-V07–V10/V22 | P10-S02-T003-VERIFY-002 |
| P10-S02-T003-AC-003 | Inspect actual JSON reader and export collection caller contract | Single canonical normalized predicate/order/projection and scoped public session/deadline, later export full matching rows independent of page; no duplicate stock/low engine/business/control writes | FR-REP-002/003; D23 §7/D30 §12/D31 §16.1 | P10-S02-T003-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t019). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S02-T004

**Complete all report screens, applied filters and authoritative states**

- [x] P10-S02-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | All report screens/navigation and compatible state switches, searchable pagination, truthful units/counts, current scope and stale/error states integrated. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t020) |

#### 1. Objective and scope

Deliver the actual four-report navigation/views and applied URL/query/filter/group/observation behavior, reusing S01's low-stock destination. Export dispatch is integrated only with the real T006 pipeline in T007.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Deliver the actual four-report navigation/views and applied URL/query/filter/group/observation behavior, reusing S01's low-stock destination. Export dispatch is integrated only with the real T006 pipeline in T007. | FR-REP-001/002; FR-APP-002; NFR-006/007/008; AS-013-C01/C02/C03/C07; AS-017-C01/C07/C08/C09/C10 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D07/08/13/23 §§6–7/10; D26/27/28 §§5/9; D30 query/meta/errors; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/002; FR-APP-002; NFR-006/007/008; AS-013-C01/C02/C03/C07; AS-017-C01/C07/C08/C09/C10 | D07/08/13/23 §§6–7/10; D26/27/28 §§5/9; D30 query/meta/errors | Normal four-view consumer and labels; Applied URL and compatible switching; Current state lifetime and deferred export integration | P10-S02-T004-AC-001; P10-S02-T004-AC-002; P10-S02-T004-AC-003 | T005/T006 provide complete backend CSV, T007 composes real report-state export; full current UI evidence T013. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T003 | entry | Complete four canonical report queries and coherent JSON observations; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/reports/; features/reports/; S01 low-stock feature and shared read views | Planned actual family, low view must be reused not cloned | Four exact routes plus /app/reports compatible redirect, finite API-backed tables/filters/captions/history links | No client stock/report engine or alternate low page |
| Shared URL/query/search/date/select/table/pagination/access/tokens/status owners | Actual S01/common platform required | Canonical applied keys/scope/report-kind transitions/stale states and epoch guards | No private DTO/forms/CSV bytes/tokens in persistent caches |
| tests/e2e/reports.filters.spec.ts; frontend/tests/ | Planned normal full-family actual browser/query assertions | URL/back-forward/reset/compatible state/zero/date/groups/error/real source links | Full browser/AT matrix T013 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Expose all four D28 report routes/navigation and /app/reports redirect preserving only compatible validated state. Reuse current low view; both private plans retain all report reads and safe fixed demo counterparts through owning context.
2. URL owns applied report/filter/query/sort/order/page/pageSize, local temporary search until application. Canonical input/IME/debounce/Enter, parent bin invalidation, apply resets page 1 and reload/back/forward/direct links exact.
3. On report-kind switch retain only deliberate compatible validated warehouse/product/search context; reset incompatible sort/page/date/bin/supplier/archive/type values and show newly applied scope. Unsupported outgoing warehouseScope on outstanding cannot silently broaden.
4. Render truthful row/pair/distinctSKU/PO-line/document/movement counts, full matching visible-group caption, grouped units and warehouse-wide supply context. Stock versus low full-warehouse basis and event timezone versus expected-day date labels visible, source history recorded.
5. Show loading/real zero/no matches/unavailable/offline/invalid filters/denied/stale background separately. Old results only visibly stale within same authorized exact applied filter/context, no cross-query placeholder or locally recomputed totals.
6. Wire current access-scoped QueryClient/keys/epochs/source/threshold/archive/plan/timezone invalidation without optimistic H/R/group totals. Retire late DTO/cache/toast/nav on logout/demo/relogin/context change; safe source links stay current context.
7. Provide accurate Starter CSV explanation/simulated billing destination and sample CSV unavailable banner; no fake export enabled before actual pipeline+client integration. T007 adds complete real dispatch/file outcomes rather than a stub.
8. Verify actual normal all-family filter/source/row/group/empty/error/stale/current lifetime cases with correct URL/body state boundaries; T008/T011/T013 earn full source/race/security/native/AT qualification.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T004-AC-001 | Actual API-backed family/current zero/history/source/group states on Starter/Pro | Four exact routes/captions/granularities/date/timezone/source links/observations authoritative, S01 low retained; no client totals, unsupported read gate or fake export | FR-REP-001/002; AS-013-C01; P10-V06/V10 | P10-S02-T004-VERIFY-001 |
| P10-S02-T004-AC-002 | Real search/IME/select/date/sort/page/apply/parent change/report switch/reload/back-forward/invalid shape | Exact compatible preserved state/explicit resets/defaults/page 1/max 100/beyond-range and safe invalid errors, no silent unfiltered report or borrowed incompatible filters | AS-013-C02/C03/C07; P10-V07/V08; D28 §5 | P10-S02-T004-VERIFY-002 |
| P10-S02-T004-AC-003 | Failed/delayed query after new filter/private-demo/logout/relogin/plan/timezone change | Zero/empty/unavailable/stale/denied distinct, no retired data/token/cache/toast/nav/private persistence; readable plan/export explanation but no fake download success before T007 | AS-017-C07–C10; D07/13/23 §10; P10-V18/V19/V21 | P10-S02-T004-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t020). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S02-T005

**Implement fixed typed CSV projections and safe byte encoding**

- [x] P10-S02-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Fixed typed CSV columns, UTF-8 BOM/comma/CRLF, exact numeric cells and text formula protection with incremental encoded-byte bound using installed csv-stringify. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t021) |

#### 1. Objective and scope

Provide one bounded report encoder with exact D23 fixed schemas/format/typed formula defenses and actual UTF-8 byte accounting. Meaningful encoder proof is separate from real authenticated export and supported spreadsheet import integration.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Provide one bounded report encoder with exact D23 fixed schemas/format/typed formula defenses and actual UTF-8 byte accounting. Meaningful encoder proof is separate from real authenticated export and supported spreadsheet import integration. | FR-REP-003; NFR-004/010/017; AS-013-C05/C06 |
| Current consumer and later boundary | Bounded encoder provider; T006 actual protected full pipeline/T007 normal browser/T009 real supported import prove their own consumer scope. | D23 §9; D29/30 safe scalars/CSV projection; D34 §§7/12.3/15; selected locked serializer; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-003; NFR-004/010/017; AS-013-C05/C06 | D23 §9; D29/30 safe scalars/CSV projection; D34 §§7/12.3/15; selected locked serializer | Fixed projection and format provider; Typed formula and byte guard; Provider and normal consumer boundary | P10-S02-T005-AC-001; P10-S02-T005-AC-002; P10-S02-T005-AC-003 | T006 consumes encoder in complete current export; T009 independently qualifies bytes, persisted-valid cases and actual supported import. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T002 | entry | Integrate exact four-report, export-input and response contracts; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T003 | entry | Complete four canonical report queries and coherent JSON observations; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/reports/ CSV projection/encoder owner and focused tests | Planned reusable owner; csv-stringify installed pin must be inspected | Four fixed ordered header/type projections, format/formula guard and byte ceiling | No parallel encoder/raw JSON response/guessed monetary column |
| packages/contracts report types/constants; normal report row mappers | Actual T002/T003 finite DTO/type interface | Canonical type-safe numeric/text/instant/day/optional-empty/zero data cells | Do not stringify numeric negatives before serializer |
| backend/tests/unit/reports.csv.test.ts; independent test-only parser/byte vectors | Planned meaningful pure and later normal integration oracles | Independent literal expected headers/parsed cells/UTF-8 bytes | Encoder-only invalid-domain characters labeled; actual normal/import qualification T009 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read actual installed csv-stringify/lockfile behavior and D23 §9 literal header arrays; implement fixed per-kind projection with common Observed at UTC and Workspace timezone followed by exact ordered semantic columns. No arbitrary selected columns/extra title/filter preamble/totals footer/error row.
2. Emit UTF-8 BOM, comma delimiter, double-quote escaping and CRLF records. Canonical ISO UTC instants/date-only days/plain whole-number quantities, optional empty cells, numeric 0, no localized grouping/unit suffix or invented bin for warehouseZero.
3. Validate numeric cell type/range/exactness and pass genuine numeric values through serializer; numeric movement -3 remains numeric, text -3 protected, no nonfinite/fraction/unsafe integer/text in numeric column or premature string coercion.
4. Apply schema-aware text protection before serialization: ASCII/fullwidth =,+,-,@, leading tab/CR/LF and dangerous prefix after leading whitespace/control. Prepend one apostrophe to original content without trimming/deleting it, keep escape_formulas:true defense and prevent double-prefixing.
5. Preserve identifiers/SKU000123 as strings without formula-format workaround; CSV import has no universal type schema, document import-as-text help. No emails/phones/addresses/credentials/private controls/operation key/digest/raw request columns.
6. Count actual complete encoded UTF-8 bytes including BOM/header/quoting/escaping/CRLF/formula expansion/multibyte before success; bounded collection/buffer≤10,485,760 and terminal overflow signal to T006, no partial valid file on error.
7. Verify meaningful typed literal policy/header/byte/zero-row unit corpus with independent parser/byte oracle. CRLF/control cases rejected by domain remain encoder-only, never seeded as normal records. T006 earns actual normal server consumer; T009 earns normal browser/parser/import and exact boundary evidence.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T005-AC-001 | Four legal finite report row types/zero matches/optional/derived-zero/time cells | Exact literal columns/order/common observation fields/BOM/comma/CRLF/escaping/canonical typed values and header-only zero valid, no footer/preamble/error/money/private fields | D23 §9; P10-V12; AS-013-C05 | P10-S02-T005-VERIFY-001 |
| P10-S02-T005-AC-002 | ASCII/fullwidth/whitespace/control/quote/multibyte/text -3/numeric -3/SKU000123 cases and bounded output | Single safe text prefix preserving original content, numeric negative untouched, exact actual UTF-8 count/ceiling and no stringification/double-prefix/formula-format workaround | NFR-010; D23 §9; P10-V13/V14 | P10-S02-T005-VERIFY-002 |
| P10-S02-T005-AC-003 | Inspect actual projection callback/size/error behavior used by server | One existing report owner, bounded typed byte/error contract consumable by T006; unit proof not real authorization/full transfer/import PASS or future consumer self-gate | D04/23/30; master §7.11; protocol | P10-S02-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t021). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S02-T006

**Deliver complete bounded private Pro export preparation and response**

- [x] P10-S02-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Private Pro export implements three attempts/minute, one preparing process/workspace permit, 10001 sentinel, 5s read/10s preparation and fresh stored-session/Pro checkpoint; late work/delivery ownership is drained. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t022) |

#### 1. Objective and scope

Implement real protected non-keyed report export from normalized full matching data through bounded snapshot/encoding/current eligibility/checkpoint/headers/delivery. Complete all guards before any attachment output.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Implement real protected non-keyed report export from normalized full matching data through bounded snapshot/encoding/current eligibility/checkpoint/headers/delivery. Complete all guards before any attachment output. | FR-REP-003; BR-024/026; NFR-003/004/009/010/017; AS-013-C04/C06 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D23 §§7–11; D24 CSV checkpoint; D30 §§2–3/12/14–15; D31 §§14.3/16.1; D35 §§8.4/9; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-003; BR-024/026; NFR-003/004/009/010/017; AS-013-C04/C06 | D23 §§7–11; D24 CSV checkpoint; D30 §§2–3/12/14–15; D31 §§14.3/16.1; D35 §§8.4/9 | Actual all-matching complete endpoint; Admission and complete pre-output guards; Fresh final checkpoint and no recall; Header/transfer and cleanup boundary | P10-S02-T006-AC-001; P10-S02-T006-AC-002; P10-S02-T006-AC-003; P10-S02-T006-AC-004 | T007 composes real browser dispatch/full-file validation; T008–T012 prove matching/bounds/fault/eligibility/resource branches on actual normal sources. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T003 | entry | Complete four canonical report queries and coherent JSON observations; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T005 | entry | Implement fixed typed CSV projections and safe byte encoding; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/reports/ reports.routes/controller/export service/admission equivalents | Planned actual report owner/current query+encoder prerequisites | POST /api/v1/reports/:kind/export protected Pro read, four fixed kinds, complete byte response/typed failure | No K action/ledger/journal/job/download URL/persistent file |
| Current session/workspace/plan/security/limiter owners; canonical report public readers; database read helpers | Actual normal services required | Current admission/final fresh authority, workspace/process permit, shared deadline/scope/snapshot and safe cleanup | No raw plan flag, stock/plan fence held through browser transfer or bypass identity |
| backend/tests/integration/reports.export.test.ts; actual response/header/byte owner | Planned normal endpoint and negative guard cases | Independent complete source/predicate/bytes/checkpoint/no-effect consumer assertion | Broad fault/race/limit matrix T008–T012, actual browser T007 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact authenticated current private workspace/Pro/session, protected Origin/CSRF, fixed report kind/body/no Idempotency-Key and D30 applicable admission/rate policies before new preparation. Starter denies, fixed demo recognized export denies irrespective of owner cookie/Pro sample.
2. Acquire one preparing permit per workspace and per initial API process, no queue; exact EXPORT_BUSY/Retry-After 1. Use existing bounded limiter semantics/capacity rather than extra service/multi-instance assumption. Track actual preparation and request resources to terminal settlement.
3. Collect/validate full matching projected rows with same normalized GET predicate/sort at one new bounded primary snapshot, no page/pageSize/selectedRows/browser cache/group-page truncation. Bounded 10,001st sentinel rejects over 10,000 data rows, no unbounded upfront cartesian/master materialization.
4. Enforce 5s read and 10s total preparation from admission including encoding/final checks with actual driver/pool/cursor/selection bounds. Close read snapshot/cursors before browser delivery; no business/control/stock/plan mutation or accepted operation created.
5. Use T005 fixed typed encoding, count complete actual bytes≤10,485,760 including all formatting and fail whole output on row/byte/projection/timeout before attachment. Zero-match normal success is header-only with observation headers, not failed-query fallback.
6. After complete valid bytes and released DB snapshot, freshly re-resolve current session/workspace/Pro immediately before success headers. Visible revocation/downgrade discards output with owning 401/403; checkpoint first may admit file despite later change, no recall/stock/plan lock through transfer.
7. Send exact text/csv;charset=utf-8, uncompressed actual Content-Length, safe ASCII stockroom-<kind>-<UTC yyyyMMddTHHmmssZ>.csv, no-store/no-transform/no app CSV compression, X-Request-ID/X-Report-Kind/X-Report-Observed-At/X-Workspace-Timezone/X-Report-Row-Count. No raw search/contact/path in headers/name, no JSON envelope/footer.
8. Before output return exact typed problem/no attachment; after output error abort response, never append JSON/save partial success/error row. Release actual permit/cursor/session/buffers safely on all success/failure/abort/disconnect paths after owned work settles; keep delivery buffer lifecycle tracked.
9. Verify real normal full endpoint for each report, private Pro/nonzero/zero matching and baseline denial/schema/limit/checkpoint/media/header/no-effect cases before T007 browser consumes it. Own current full runtime qualification remains T008–T012, not a future PASS entry to develop pipeline.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T006-AC-001 | Normal eligible private Pro four reports, static source/sort and real normal data/zero matches | One new full matching export observation and exact complete fixed typed bytes/headers, never page-only/current cache/selected rows/summary projection; valid header-only zero and no business/control/source/accepted change | AS-013-C04/C06; P10-V11/V12/V24; D30 §12 | P10-S02-T006-VERIFY-001 |
| P10-S02-T006-AC-002 | Current Starter/demo/security/body/permit/over-row/over-byte/read/encode failure | Exact safe typed denial/limit/timeout/busy before attachment, strict non-keyed read/no journal/ledger/job and no truncated success/partial output/unbounded prep | BR-024/026; P10-V14/V15/V17/V19 | P10-S02-T006-VERIFY-002 |
| P10-S02-T006-AC-003 | Normal encoding paused before fresh session/workspace/Pro check versus checkpoint first then later lawful change | Revoked/lost-Pro before checkpoint discards bytes/no attachment, checkpoint first may finish; no stale client flag/current source snapshot changes/relabeling bytes/locks through transfer | P10-V16; AS-013-C06; D24/D31 §14.3 | P10-S02-T006-VERIFY-003 |
| P10-S02-T006-AC-004 | Actual normal full representation and preparation/disconnect/output error path | Exact uncompressed length/media/safe name/observation/no-store/no-transform; before-output Problem vs after-output abort/no appended JSON, actual resources owned/released and no private retained file | P10-V17/V18/V24; D35 §8.4; NFR-010/017 | P10-S02-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t022). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S02-T007

**Integrate real export dispatch, full-file verification and current browser lifetime**

- [x] P10-S02-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Native Fetch complete-file verification uses applied full predicates, 60s client bound, no duplicate/automatic replay, exact metadata/bytes and retired-context cancellation with Blob URL cleanup. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t023) |

#### 1. Objective and scope

Complete actual report-state-to-export UX with native Fetch, accurate outcomes, full bounded byte/media/length validation and scoped Blob/object URL cleanup. Export is a fresh protected read, not a posting replay.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Complete actual report-state-to-export UX with native Fetch, accurate outcomes, full bounded byte/media/length validation and scoped Blob/object URL cleanup. Export is a fresh protected read, not a posting replay. | FR-REP-003; NFR-006/007/008/010; AS-013-C04/C06; AS-017-C07/C08/C09/C10 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D07/08/13/23 §10; D26/27/28 report behavior; D30 §§2/12/14; D35 §8.4; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-003; NFR-006/007/008/010; AS-013-C04/C06; AS-017-C07/C08/C09/C10 | D07/08/13/23 §10; D26/27/28 report behavior; D30 §§2/12/14; D35 §8.4 | Real applied full export offer; Truthful error and transfer state; Current scope and buffer disposal | P10-S02-T007-AC-001; P10-S02-T007-AC-002; P10-S02-T007-AC-003 | T008–T011 qualify full source/date/boundary/fault/scope behavior; T013 complete actual supported current browser/AT/style matrix. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T004 | entry | Complete all report screens, applied filters and authoritative states; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T006 | entry | Deliver complete bounded private Pro export preparation and response; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/reports/ export adapter/hook/state; actual report page/shared action/status/dialog owners | Actual T004 report family and T006 endpoint required | Applied normalized full predicate/sort dispatch, plan/sample messaging and complete download outcomes | No export job/key/marker, auto background queue or optimistic report mutation |
| Existing native Fetch/current auth/CSRF/access epoch/abort/Blob utilities | Actual platform inspect/reuse | Same-origin protected read, client 60s total file deadline, bounded complete byte verification and current-context offer | No private bytes/DTO/token in local/session/service-worker storage |
| tests/e2e/reports.export.spec.ts; frontend/tests/ | Planned real normal endpoint/browser/network cases | Matching full file/media/length/source/retired-state/URL cleanup oracle | Complete normal fault/matrix T010/T011/T013 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Construct exact ExportInput from applied report kind/filter/sort/order excluding pagination/selection/columns and unsaved temporary search; export from page 2 requests all matching rows. Show export-time data may differ from current view, selected bounds and current observation context.
2. Starter retains all report views with reachable simulated Pro/billing explanation; fixed sample visible readonly/no CSV. Pro real action shows idle/preparing/busy/limit/access/problem/complete-offered/aborted states, not a stub or hidden control-only authorization.
3. Native Fetch current same-origin/CSRF/Origin policy and client 60s complete export budget; inspect status and expected CSV media before creating any Blob/link. Parse pre-output Problem Details, reject HTML login/JSON-as CSV/wrong media/unbounded response.
4. Read complete bounded bytes and verify actual uncompressed declared Content-Length/metadata against contract before file offer; no browser download event alone/partial body/byte mismatch as complete. Actual provider transform proof remains P13, not inferred from Fetch decompression.
5. Validate captured current access epoch/principal/workspace/mode/report action lifetime before buffer offer/toast/navigation/link trigger; abort/discard on retirement/navigation/logout/demo/relogin as documented. Revoke object URLs and release buffers after use/unmount; private CSV/data/token not persisted.
6. Prevent repeated accidental preparation while pending; deliberate retry obtains new observation/current eligibility/permit. No operation key/minimal posting journal/frozen posting body/reconstructed replay/automatic reconnect/offline queue or stock state change.
7. Known accepted stock posting followed by failed report refresh stays accepted. Browser success means complete prepared/offered file, not saved/imported proof. Verify real normal full family/static 26/zero row/error/current scope integration with independent bytes.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T007-AC-001 | Normal real Pro report on page 1/page 2/applied search/filter/sort with complete endpoint output | Exact no-pagination applied body, full matching bytes/schema/media/length verified before Blob/link, correct bounds/new-observation copy/plan/demo explanations and no fake saved/imported claim | AS-013-C04; P10-V11/V12/V18; D23 §10 | P10-S02-T007-VERIFY-001 |
| P10-S02-T007-AC-002 | Typed pre-output failure/HTML/JSON/wrong media/truncated/length mismatch/abort/busy/deadline case | Actionable correct error/limit/no corrupt file offer or partial success, client 60s/shared resource lifetime respected, no new stock/journal/replay/automatic mutation queue | AS-013-C06; P10-V17/V18; NFR-010 | P10-S02-T007-VERIFY-002 |
| P10-S02-T007-AC-003 | Late private response after logout/demo/relogin/principal/workspace/navigation, cleanup after offer/failure | No retired DTO/cache/toast/nav/private file offer/persistent payload, actual abort/disposal/object URL revocation, deliberate retry fresh read/current authorization | AS-017-C07–C10; D07/13; P10-V18/V19 | P10-S02-T007-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t023). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S02-T008

**Prove report oracles, exact matching 26 and per-response observation semantics — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t024) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S02-T009

**Qualify typed CSV parsing, supported import and exact row/byte limits — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t025) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S02-T010

**Prove preparation permits, deadlines, faults and transfer cleanup — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t026) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S02-T011

**Qualify final Pro checkpoint, private/demo isolation and retired access — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t027) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S02-T012

**Measure report/export workload, numeric precision and bounded resources — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t028) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S02-T013

**Qualify actual report/download browsers, keyboard, AT and visual states — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t029) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S02-T014

**Reconcile independent full report/CSV outcomes and current P10 phase exits — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T030](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t030) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S02-T015

**Validate downstream report interfaces and actual-edge qualification handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T031](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t031) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S02-T016

**Reconcile task evidence, traceability and the resumable phase handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T032](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t032) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p10-s02---operational-reports-filters-and-csv-export"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="4-inspected-baseline-and-readiness"></a>
<a id="5-task-index-and-intended-execution-order"></a>
<a id="6-atomic-tasks"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="7-sprint-integration-and-verification"></a>
<a id="8-sprint-exit-acceptance"></a>
<a id="9-deliverables-and-downstream-handoff"></a>
<a id="10-risks-decisions-blockers-and-records"></a>

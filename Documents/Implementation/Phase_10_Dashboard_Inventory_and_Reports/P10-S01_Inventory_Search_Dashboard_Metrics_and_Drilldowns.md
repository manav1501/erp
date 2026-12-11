# P10-S01 - Inventory search, dashboard metrics and drilldowns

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
| [P10-S01-T001](#p10-s01-t001) | Verify actual source, access and legal-oracle readiness | DONE | [P14-S11-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t001) |
| [P10-S01-T002](#p10-s01-t002) | Integrate exact inventory, movement, dashboard and low-stock read contracts | DONE | [P14-S11-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t002) |
| [P10-S01-T003](#p10-s01-t003) | Provide bounded scoped read observations and public collaborator interfaces | DONE | [P14-S11-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t003) |
| [P10-S01-T004](#p10-s01-t004) | Implement canonical inventory, low-stock and source-context reads | DONE | [P14-S11-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t004) |
| [P10-S01-T005](#p10-s01-t005) | Implement immutable movement history with exact date and affected-location filters | DONE | [P14-S11-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t005) |
| [P10-S01-T006](#p10-s01-t006) | Compose one-observation dashboard metrics with correct distinct counts | DONE | [P14-S11-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t006) |
| [P10-S01-T007](#p10-s01-t007) | Deliver actual inventory and movement screens with applied URL state | DONE | [P14-S11-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t007) |
| [P10-S01-T008](#p10-s01-t008) | Complete dashboard UI and real low-stock/receiving/sales/movement drilldowns | DONE | [P14-S11-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t008) |
| [P10-S01-T009](#p10-s01-t009) | Qualify coherent snapshots, full-match groups, dates and read no-effect | MIGRATED | [P14-S11-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t009) |
| [P10-S01-T010](#p10-s01-t010) | Verify both-plan scope, fixed-demo denial and current query lifetimes | MIGRATED | [P14-S11-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t010) |
| [P10-S01-T011](#p10-s01-t011) | Measure actual query workload, numeric bounds and resource cleanup | MIGRATED | [P14-S11-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t011) |
| [P10-S01-T012](#p10-s01-t012) | Qualify actual current routes, browsers, keyboard and assistive behavior | MIGRATED | [P14-S11-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t012) |
| [P10-S01-T013](#p10-s01-t013) | Reconcile complete normal inventory-dashboard-drilldown outcomes | MIGRATED | [P14-S11-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t013) |
| [P10-S01-T014](#p10-s01-t014) | Validate the reusable read and early low-stock handoff to S02 | MIGRATED | [P14-S11-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t014) |
| [P10-S01-T015](#p10-s01-t015) | Reconcile canonical task evidence, traceability and resumable records | MIGRATED | [P14-S11-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t015) |

## 6. Atomic tasks

### P10-S01-T001

**Verify actual source, access and legal-oracle readiness**

- [x] P10-S01-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Inspected integrated P04-P09 source producers, stock identity/commitment provenance, configured private access and both-plan read eligibility; reused canonical owners. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t001) |

#### 1. Objective and scope

Establish the usable stock/source/read/session/master/plan interfaces and safe normal fixtures required by this sprint. Readiness assessment is permitted before any absent runtime capability has been delivered.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Establish the usable stock/source/read/session/master/plan interfaces and safe normal fixtures required by this sprint. Readiness assessment is permitted before any absent runtime capability has been delivered. | FR-INV-001/002/003; FR-DSH-001/002 supporting; NFR-012/018; AS-018-C07 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | P10 §§4–6; master §7.11; schedule P10-S01 dependencies; protocol; SG-05; D23 §12/D32 §16.1; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002/003; FR-DSH-001/002 supporting; NFR-012/018; AS-018-C07 | P10 §§4–6; master §7.11; schedule P10-S01 dependencies; protocol; SG-05; D23 §12/D32 §16.1 | Actual producer map; Legal normal fixtures and safe resources; Truthful baseline and next action | P10-S01-T001-AC-001; P10-S01-T001-AC-002; P10-S01-T001-AC-003 | T002 contracts and T003 bounded read provider can be developed within verified scope; complete normal metrics require actual upstream capabilities. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P04/P05-S02/P07-S02/P08-S02/P09-S02 code/public interfaces/evidence | Plans/models present, normal capabilities not established by authoring | Verify canonical H/R/physical/source/transit/count/closure/current access and shared read services | No predecessor checkbox/model as runtime proof |
| Current P02/P03 workspace/session/entitlement/product/bin/warehouse services; existing controls | Actual producer code and evidence must be inspected | Current scope, timezone, genuine master identities/archive rules, legitimate Starter→Pro fixture path | No raw plan or stock patches |
| Existing manifests, replica harness, Evidence policy and HANDOFF | Foundation local evidence exists; P10 checks unrun | Owned normal source/clock/replica/browser/AT/workload/cleanup resources and exact missing branch | No app/DB/operator action by document authoring |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect root/scoped instructions, assigned branch/worktree/status, current phase/schedule/protocol/records and actual code/tests; preserve unrelated foundation and authoring work.
2. Verify real public inventory/source read collaborators, durable zero/history identity, actual purchase/receive/close/ship/transfer/count accepted facts, current source states and reservation provenance. Central complete-metrics prerequisites are actual P05-S02/P07-S02/P08-S02/P09-S02 with P04/current P02/P03 capabilities.
3. Confirm authoritative owner/session/workspace/timezone/master/entitlement and normal synthetic configured-owner access. Pro multi-warehouse fixtures use legitimate simulated upgrade; no borrowed demo exception or test privilege switch.
4. Inspect D23 §12 and DEC-019 source reconciliation: legal open 7 + open 2=incoming 9 already corrected. Map D32/F34-09 combined normal stock/greedy-reservation/history construction and independent expected IDs, not raw R/progress rows.
5. Identify exact safe owned targets/scripts/constraints/normal producers/current browser+AT/resources and cleanup readiness. Record missing capability and affected task in existing owners during implementation; independent contract/query assessment may proceed without a blanket new gate.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T001-AC-001 | Inspect current implementation/public interfaces/results | Each consumed real source/access/read/stock/master capability is usable or a precise missing branch gates its runtime consumer; foundation models/authored plans do not pass readiness | P10-ENTRY-003/004; P10-V01; protocol | P10-S01-T001-VERIFY-001 |
| P10-S01-T001-AC-002 | Inspect current D23/DEC-019, D32/F34-09 and actual target/manifests | Source correction recognized as already reconciled; normal R/source/stock/plan provenance and owned replica/browser/AT/workload resources mapped, not passed by raw or no-R substitute | SG-05; P10-ENTRY-005/006; P10-V02 | P10-S01-T001-VERIFY-002 |
| P10-S01-T001-AC-003 | Review actual HANDOFF/PROGRESS and absent sprint consumers | Preserve recorded local P01/DEC-021 limits; no P10/private metrics/host/failover/backup/restore PASS inferred, exact next ready work or dependency identified | AS-018-C07; P10-V26 | P10-S01-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t001). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S01-T002

**Integrate exact inventory, movement, dashboard and low-stock read contracts**

- [x] P10-S01-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Closed inventory/movement/dashboard/low/report/export DTOs; repeated semantic movement types, contribution/leg fields, strict query bounds and derived-zero identities. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t002) |

#### 1. Objective and scope

Bind strict shared query/finite DTO/metadata/problem schemas and browser-to-API adapters for this sprint, including the supporting low-stock destination. D29/D30 retain storage/wire authority.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Bind strict shared query/finite DTO/metadata/problem schemas and browser-to-API adapters for this sprint, including the supporting low-stock destination. D29/D30 retain storage/wire authority. | FR-INV-001/003; FR-DSH-001/002; FR-REP-001/002 supporting; FR-APP-002; BR-024/025; NFR-004 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D17 §8; D23 §§3–7; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/003; FR-DSH-001/002; FR-REP-001/002 supporting; FR-APP-002; BR-024/025; NFR-004 | D17 §8; D23 §§3–7; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15 | Strict query and adapter boundary; Finite identity and summary contracts; Canonical ownership and consumer classification | P10-S01-T002-AC-001; P10-S01-T002-AC-002; P10-S01-T002-AC-003 | T003 supplies bounded observation; T004/T005/T006 implement real readers, T007/T008 consume the exact contracts. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P10-S01-T001 | entry | Verify actual source, access and legal-oracle readiness; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/inventory/; dashboard/; reports/; common exports/tests | Common contracts exist; operational areas planned | Exact InventoryQuery/MovementQuery/DashboardQuery/LowQuery and finite rows/summaries/meta/problem projections | No independent browser DTO or database logic in contracts |
| Backend query parsers/mappers; frontend shared URL/API adapters | Planned/reuse actual owner equivalents | Allowlisted canonical API filter/sort/enums and browser mapping | No raw database pipeline/client workspace authority |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Integrate closed D30 query shapes: inventory q/state/W/B/product/lowStock; movements q/W/B/product/movementType/local-day range; dashboard W only/default active/no pagination; LowQuery q/W/product with active-only eligibility. Bin requires matching warehouseId; W is warehouseId or warehouseScope=active, mutually exclusive.
2. Preserve literal outer-trim/NFC≤100-code-point search, current versus recorded fields, allowed repeated movementType/status sets, exact lifecycle/UI slug adapters, finite sort/order and stable identity tie-breakers. Unknown fields/operators/repeated singleton/unsupported dates or selectors reject.
3. Integrate exact balance/warehouseZero/binZero display identities/nulls, InventorySummary visibleGroupsFullMatch/warehouseContext, MovementSummary, LowRow/LowSummary and Dashboard fields. Rows are finite arrays with exact common meta/page/observation; no raw model/control/source payload.
4. Use canonical input/query/scalar bounds and exact safe output integer/revision handling. Dates are Day values with event-calendar semantics, not an invented timestamp variant; exact errors include scoped404/own-parent422/FILTER_CONTEXT_CHANGED409/read unavailable.
5. Define meaningful schema/export/serialization/normalization boundary checks and register actual API/UI consumers. No export body/ledger/action/key/journal or package/version/provider selection added here.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T002-AC-001 | Valid default/min/max/search/set/scope/date shapes plus invalid operators/unknown/repeated/foreign-parent cases | Exact D30 allowlists/defaults/enum adapters, no coerced/broadened query, bin/W consistency and safe typed errors | D30 §§2/5/14; AS-013-C03; P10-V07/V08 | P10-S01-T002-VERIFY-001 |
| P10-S01-T002-AC-002 | Serialize genuine and derived-zero rows, summaries/dashboard/low projections | Exact real versus null mutation identity/display keys, bounded visible-group/context arrays and canonical metadata/scalars; no raw BSON/BigInt/private control fields | D30 §§3–4/12/15; BR-025; P10-V03/V10/V22 | P10-S01-T002-VERIFY-002 |
| P10-S01-T002-AC-003 | Inspect actual package exports/route/state adapters | One shared contract/read owner, both plans included, supporting low-stock read retained in reports; no competing stock store/export posting action or future S02 dependency cycle | D04/23/28; master cross-phase controls | P10-S01-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t002). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S01-T003

**Provide bounded scoped read observations and public collaborator interfaces**

- [x] P10-S01-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Exposed caller-owned mode/workspace/session/deadline read collaborators; coherent read-only primary snapshots and observation metadata with tracked actual runner settlement. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t003) |

#### 1. Objective and scope

Integrate the reusable read-only primary-snapshot/context/deadline/numeric boundary used by real inventory, movement, low-stock and dashboard readers. Full query semantics are earned by later normal consumers.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Integrate the reusable read-only primary-snapshot/context/deadline/numeric boundary used by real inventory, movement, low-stock and dashboard readers. Full query semantics are earned by later normal consumers. | NFR-003/004/009/012/017; FR-INV-001 supporting; AS-013-C07; BR-024 |
| Consumer and later boundary | Bounded provider, real query/metric/browser consumers explicitly earn their normal integration in later tasks of this sprint. | D04 public module interfaces; D17 §8.3; D23 §7; D29 §§15–18; D30 §§2–3; D31 §§4.2/16.1; D34 §§4/12/15; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-003/004/009/012/017; FR-INV-001 supporting; AS-013-C07; BR-024 | D04 public module interfaces; D17 §8.3; D23 §7; D29 §§15–18; D30 §§2–3; D31 §§4.2/16.1; D34 §§4/12/15 | Actual bounded observation provider; Required-read failure and bounds; Declared provider versus normal consumer scope | P10-S01-T003-AC-001; P10-S01-T003-AC-002; P10-S01-T003-AC-003 | T004 actual inventory/low-stock and T005 movements/T006 dashboard earn normal semantics; T009 integrates concurrency/group/no-effect oracles. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P10-S01-T002 | entry | Integrate exact inventory, movement, dashboard and low-stock read contracts; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/infrastructure/database/ bounded read/session helpers; actual database client | Foundation client/Core exists, read composition inspect | One primary read-only snapshot when multiple queries, remaining-time/context/session propagation and safe cleanup | Not the mutating user/workspace-fence posting coordinator |
| Canonical inventory/product/location/purchase/sales/transfer/count <module>.public.ts read interfaces | Actual upstream services required; planned narrow additions | Same caller observation/context for scoped predicates/projections and exact sums | No sibling model/controller imports, nested hidden snapshot or materialized report cache |
| backend/tests/integration/; backend/tests/unit/; existing replica harness | Planned bounded-provider tests | Actual read-only/session/deadline/error/serialization capability and normal consumer contract | Full normal inventory/dashboard integration T004–T006/T009 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Resolve current authoritative private or fixed demo read context under existing access owners. Pass nonoptional trusted workspace/access mode/session/deadline and checked numeric helpers; no client workspace/mode grants access.
2. For composite responses use one bounded primary read-only snapshot transaction with majority commit/same session, or equivalent single aggregate; rows/counts/context/timezone/full matching visible groups cannot use independent snapshots.
3. Expose narrow module public read projections and a caller-owned observation boundary; sequential same-session database work, no independent transaction/commit inside collaborator or direct cross-module model/controller import.
4. Enforce ordinary read 5s database/client 8s boundaries from existing contracts with actual driver/cursor/pool/selection behavior, finite projections/intermediates and safe cancellation/settlement. A timer alone cannot prove the database work stopped.
5. Reads perform no business/control/revision/stock/source/use/currency/accepted-operation writes. Legitimate in-memory limiter/session authorization infrastructure is distinct; no dummy stock write to obtain snapshot consistency.
6. Verify bounded provider using actual isolated database/read context and explicitly labeled component assertions. Full source-specific semantics/concurrent normal producer/read tests belong T004–T006/T009; provider development does not require their future PASS.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T003-AC-001 | Compose safe scoped read collaborators on owned replica with valid current context | One primary snapshot/session/deadline and exact trusted scope across collaborators, no nested mutating coordinator or hidden observation/stock/control writes | D31 §16.1; P10-GATE-003; P10-V09 | P10-S01-T003-VERIFY-001 |
| P10-S01-T003-AC-002 | Required query/serialization/driver deadline fails or disconnects | Response safely unavailable/exact problem, never partial success/derived0/fresh metric; no new scheduling beyond budget and resources actually settled/released | NFR-009/017; D30 §§2/14; P10-V22/V23 | P10-S01-T003-VERIFY-002 |
| P10-S01-T003-AC-003 | Inspect interfaces and current consumer bindings | T004–T006 receive same public observation/checked arithmetic; bounded provider proof not full query/freshness/metrics/browser acceptance and no future-success self-gate | Master §7.11; protocol; P10-V01/V09 | P10-S01-T003-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t003). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S01-T004

**Implement canonical inventory, low-stock and source-context reads**

- [x] P10-S01-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Canonical inventory and whole-warehouse low-stock projections retain zeros and archive semantics, separate purchase/transit context and full-match visible group totals. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t004) |

#### 1. Objective and scope

Deliver the complete inventory reader and shared low-stock pair/read projection with genuine known-zero/archive/whole-warehouse semantics and incoming/transit context. Reports retains its low-stock API owner; this provider is reused by real drilldown T008 and S02.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Deliver the complete inventory reader and shared low-stock pair/read projection with genuine known-zero/archive/whole-warehouse semantics and incoming/transit context. Reports retains its low-stock API owner; this provider is reused by real drilldown T008 and S02. | FR-INV-001/002; FR-REP-001/002 supporting; BR-001/002/013/014/024/025; AS-013-C01; AS-017-C06 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D14/16/17 §§3–4/8; D23 §§3/5.1–5.2/6–7; D29 §§7/15–18; D30 §§5/12; D31 §16.1; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002; FR-REP-001/002 supporting; BR-001/002/013/014/024/025; AS-013-C01; AS-017-C06 | D14/16/17 §§3–4/8; D23 §§3/5.1–5.2/6–7; D29 §§7/15–18; D30 §§5/12; D31 §16.1 | Real persisted/derived inventory identity; Full-warehouse low-stock qualification; Source context and grouped matching totals; Strict/no-effect reader failure | P10-S01-T004-AC-001; P10-S01-T004-AC-002; P10-S01-T004-AC-003; P10-S01-T004-AC-004 | T006 dashboard consumes canonical low/source facts; T007 inventory UI and T008 real low-stock report destination integrate the same reader without duplicated logic. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P10-S01-T003 | entry | Provide bounded scoped read observations and public collaborator interfaces; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ inventory.queries/public interfaces/routes/mapper; canonical balance readers | Models present, operational queries planned | GET /inventory finite persisted/derived-zero/filter/sort/page/group results and shared low-pair projection | One inventory truth; no new balance/available/transit collection |
| Canonical purchasing/transfers/products/warehouses read public interfaces | Actual normal source/master services required | Status-qualified purchase incoming, separate transfer transit/full warehouse low qualification/context | Same current observation; no raw unrelated source rows or page-based supply |
| backend/src/modules/reports/ low-stock public reader adapter; packages/contracts affected exports | Planned supporting read seam | LowQuery/LowRow/LowSummary canonical projection consumed by T008 actual destination | S02 reuses/finishes report family, no copied second low engine |
| backend/tests/integration/inventory.queries.test.ts; targeted unit tests | Planned normal source/known-zero/group tests | Independent ID/quantity/context/absence/archive oracle | Actual UI T007/T008 and cross-task T009 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact scoped query/current linked product/warehouse/bin/master state; inventory active default, archived persisted rows with any archived master, all combines both plus eligible active missing observations.
2. Read canonical balances including retained zeros. Derive warehouseZero only for eligible active product/warehouse with no persisted balance, binZero only for explicit actual valid bin absence; null fake balance/revision and exact display keys. Never combine warehouse missing summary with persisted bin rows for same pair, insert a balance/bin or use display key as mutation authority.
3. Compute A=H−R with exact checked quantities. Shared low-pair projection sums all active bins per active product/warehouse and qualifies A<=threshold before inventory bin narrowing; threshold 0/A0 and active warehouse without bins qualify, another warehouse surplus does not hide pair.
4. Compose eligible Issued/Partially Received positive PO remaining and genuine inTransit dispatched-unreceived quantities through same-session source public reads. Incoming purchase, inbound/outbound transfer context and once-counted workspace transit remain separate from availability/bin totals.
5. Filter/sort deterministically before pagination; return exact matching counts and only visible group keys' full-filter totals≤100 with correct captions/totalsScope. Inventory group warehouseId=null; warehouseContext for visible product/warehouse pairs≤100 full warehouse context before bin narrowing, no repeated additive supply.
6. Return shared LowRow/LowSummary projection through reports' narrow adapter for T008. Dashboard T006 deduplicates/counts full matching product IDs within a bounded scoped aggregate, never counts low report page or SKU/bin rows.
7. Detect inconsistent archived nonzero H/R or broken source/required query as exact safe integrity/unavailable problem, not hidden stock/derived zero. Verify actual normal F34-09/current/archive/bin/threshold/zero/strict query/group/no-effect cases.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T004-AC-001 | Normal retained zero, absent product/warehouse/bin, warehouse without bins and current/archive/all filters | Exact finite row kind/display/nulls with no duplicate pair/derived archived zero or read materialization; valid archive history retained and archived nonzero anomaly safely fails | FR-INV-001; P10-V03; D30 §12 | P10-S01-T004-VERIFY-001 |
| P10-S01-T004-AC-002 | Normal multi-bin/multi-warehouse product with threshold boundary/known zero and narrowed bin filter | Inclusive available basis computed before narrowing, correct low pairs/distinct products, no incoming/transit/other warehouse surplus masking; LowRow/LowSummary exact shared read | AS-013-C01; BR-001/002; P10-V02/V03/V06 | P10-S01-T004-VERIFY-002 |
| P10-S01-T004-AC-003 | Normal legal incoming 7 + 2 = 9/transit 3 and same product spanning page/warehouses/bins | Canonical source-state qualified supply/context separate from H/R/A; visible keys full matching totals/context scope exact, no page sums/repeated additive quantities or mixed-unit grand total | FR-INV-002; P10-V02/V10; SG-05 | P10-S01-T004-VERIFY-003 |
| P10-S01-T004-AC-004 | Invalid/foreign/wrong-parent/filter/page/sort or required read/integrity/overflow failure | Exact safe problem or truthful successful empty beyond-range, no broadened query/failed as zero/partial summary and no business/control/source/stock/evidence writes | BR-024/025; NFR-009/017; P10-V03/V07/V22/V24 | P10-S01-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t004). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S01-T005

**Implement immutable movement history with exact date and affected-location filters**

- [x] P10-S01-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Immutable movement projection now retains exact contribution/leg, repeated type filtering, stable identity order and workspace-local date boundaries. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t005) |

#### 1. Objective and scope

Complete the canonical physical movement list/detail reader, finite summary and source-link data used by inventory, recent movements and later movement reports. No physical event is added by read composition.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Complete the canonical physical movement list/detail reader, finite summary and source-link data used by inventory, recent movements and later movement reports. No physical event is added by read composition. | FR-INV-003/004 supporting history; BR-018/024; FR-APP-002; AS-017-C06; AS-013-C02/C03/C07 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D17 §§6/8.2–8.3; D23 §§5.4/6–7; D28 §§5/9; D29 §§12/15–18; D30 §§4–5/12; D31 §16.1; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-003/004 supporting history; BR-018/024; FR-APP-002; AS-017-C06; AS-013-C02/C03/C07 | D17 §§6/8.2–8.3; D23 §§5.4/6–7; D28 §§5/9; D29 §§12/15–18; D30 §§4–5/12; D31 §16.1 | Actual immutable filtered list/detail; Stable26 and finite full-match groups; Calendar, failure and no-effect | P10-S01-T005-AC-001; P10-S01-T005-AC-002; P10-S01-T005-AC-003 | T006 recent movements and T007 actual list/detail/source UI consume this canonical reader; S02 reuses it for report/CSV. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P10-S01-T003 | entry | Provide bounded scoped read observations and public collaborator interfaces; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ movement queries/public interface/routes/mapper | Physical model exists, normal query owner planned | GET /movements and /movements/:id exact immutable finite DTO/query/summary | Affected warehouse/bin, not transfer counterpart/source union |
| Shared date/query/numeric contracts and source read collaborators | Actual read context/provider T003 required | Recorded SKU/name/unit/source/actor/reason, scoped historical links and local event-time conversion | No raw actor credential/search keys/control documents |
| backend/tests/integration/movements.queries.test.ts; focused date/adapter tests | Planned normal physical/source/date fixtures | Literal matching IDs/stable tie ordering/boundary/group/no-effect oracle | Browser T007, dashboard T006, full report/CSV later S02 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use exact MovementQuery and scoped historical product/bin/warehouse selectors, literal search on recorded movement fields, finite movementType mapping, affected warehouse/bin filtering and authorized detail/source relationships.
2. Map immutable source/contribution/type/leg/balance/recorded snapshots/actor/time/reason exactly. Include guarded opening/receipt/shipment/transfer legs/nonzero count only, no reserve/pick/release/closure/zero-count pseudo-events or mutation API.
3. Default postedAt descending then ID descending, allow ascending with same-direction identity tie. Apply filters/order before page, exact matchingMovements and visible group full-match netChange by product/unit/affected warehouse, not a closing stock total.
4. Convert from/to Day in the observation's current configured workspace timezone to [local start,next local day start) UTC. No explicit timestamp variant/fixed 24h/defaultUTC; reject invalid/reversed/unresolvable maximum end and preserve exact metadata.
5. Verify F34-10's normal 26 included IDs with same-time identity ties/excluded warehouse/day/foreign, plus independent Kolkata / New York 23/25-hour/start/end vectors. Use trusted isolated clock, never client posting time or raw movement inserts.
6. Preserve authorized archive/rename recorded history and scope-correct source links. Fail required query/integrity/numeric bound safely, no business/control/movement writes; tests use independent manifests, not this reader as its own expected oracle.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T005-AC-001 | Normal physical sources/recorded-label changes/archive, transfer counterpart and nonphysical/zero count actions | Exact authorized nonzero immutable movement rows/detail/source context, affected-location predicates, recorded snapshots/actor/reason and no invented event or private actor field | FR-INV-003; BR-018; P10-V04/V06 | P10-S01-T005-VERIFY-001 |
| P10-S01-T005-AC-002 | Normal F34-10 unchanged matching IDs with exclusions/tied times and mixed product/warehouse groups | 25 + 1/total 26 and exact deterministic IDs/order, full matching visible group net values/counts, correct empty/max/beyond page and no self-filter oracle | AS-013-C02/C03; P10-V07/V10/V11 | P10-S01-T005-VERIFY-002 |
| P10-S01-T005-AC-003 | Trusted local day/DST boundary, foreign/wrong parent/invalid query/date/read failure | Exact independent 23 / 24 / 25-hour inclusion/errors/meta, no broadened/failed as zero/partial history and no business/control/physical evidence changes | AS-013-C07; P10-V08/V09/V22/V24 | P10-S01-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t005). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S01-T006

**Compose one-observation dashboard metrics with correct distinct counts**

- [x] P10-S01-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | One-observation dashboard counts distinct low SKUs, receivable PO documents and Confirmed/Picked orders, with latest ten physical contributions. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t006) |

#### 1. Objective and scope

Deliver the complete dashboard API using full canonical low-pair, eligible purchase, sales-state and immutable movement facts under one bounded observation. Distinct document/SKU metrics remain separate from report row counts.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Deliver the complete dashboard API using full canonical low-pair, eligible purchase, sales-state and immutable movement facts under one bounded observation. Distinct document/SKU metrics remain separate from report row counts. | FR-DSH-001/002 supporting parameters; BR-001/002/018/024; AS-017-C06; AS-013-C01/C07 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D23 §§3–4/7/12; D28 §9; D29 source/index contracts; D30 §§3/5/12/14; D31 §16.1; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DSH-001/002 supporting parameters; BR-001/002/018/024; AS-017-C06; AS-013-C01/C07 | D23 §§3–4/7/12; D28 §9; D29 source/index contracts; D30 §§3/5/12/14; D31 §16.1 | Distinct full-source metric oracle; Exact active scope/current selector; One coherent bounded response; Finite contract and consumer readiness | P10-S01-T006-AC-001; P10-S01-T006-AC-002; P10-S01-T006-AC-003; P10-S01-T006-AC-004 | T008 real dashboard and all drilldowns consume API; T009 qualifies integrated observations/oracles. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P10-S01-T004 | entry | Implement canonical inventory, low-stock and source-context reads; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T005 | entry | Implement immutable movement history with exact date and affected-location filters; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/dashboard/dashboard.queries.ts; dashboard.routes/mapper/public interface | Planned module, no actual dashboard at foundation baseline | GET /dashboard exact DashboardQuery/DTO, one observation and bounded latest 10 | No persisted dashboard totals or second stock truth |
| Actual inventory/purchasing/sales/movement public read interfaces | Normal scoped source platform prerequisite | Full distinct low product/positive-open PO/Confirmed-Picked SO IDs or bounded aggregate counts, recent physical rows | No page-only counts/separate hidden query snapshots |
| backend/tests/integration/dashboard.queries.test.ts; focused policy tests | Planned legal normal granularity/source/scope cases | Independent distinct-ID/physical/source-time/snapshot expectations | UI/drilldowns T008; concurrency T009 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate DashboardQuery only warehouseId or warehouseScope=active, default explicit All active even if one. Resolve actual selected active warehouse set0..3 under current trusted context; invalidated archived selector409 FILTER_CONTEXT_CHANGED, unknown/foreign scoped404, no silent fallback.
2. Count distinct active product IDs low in at least one selected active warehouse from full warehouse A<=threshold including known zero. Deduplicate/count inside a bounded scoped aggregate; never count pair/bin rows or low report page.
3. Count distinct Issued/Partially Received POs with any positive eligible line at selected receiving warehouses; status-sensitive open quantity, not line/page count. Count SOs Confirmed or Picked at selected fulfillment warehouses, excluding Draft/Shipped/Cancelled, no new combined fulfillment state.
4. Use canonical movement reader/query projection for latest 10 actual nonzero contributions affecting selected warehouses, postedAt/ID descending. Counterpart mention cannot admit row, physical sources only.
5. Return exact Dashboard.warehouseScope and four components with one meta.observation/timezone/context. Composite reader shares T003 snapshot; any required query fails whole response unavailable, not zero card or mixed old/new current result.
6. Verify legal F34-09 SKU2 versus pair3/A1/B2, a three-line PO with two open lines counted once, legitimate sales state/source transitions, empty eligible-warehouse setup and independent recent source IDs. All-active empty is genuine after successful reads, not unresolved auth/error.
7. Expose only scoped semantic facts for T008 browser drilldown builders; no API-generated private link for demo or materialized metric cache. Qualify actual normal API/source boundary before UI handoff, current broad concurrency T009.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T006-AC-001 | Normal legal stock/zero/transit/purchase/three-line PO/sales states across eligible active warehouses | Correct low distinct SKU vs pairs, eligible PO document not line, Confirmed/Picked SO count and latest 10 affected physical contributions; no page/nonphysical/source-status substitution | FR-DSH-001; P10-V02/V04; D23 §4 | P10-S01-T006-VERIFY-001 |
| P10-S01-T006-AC-002 | Default/one/empty active warehouses, archived invalidated/unknown/foreign selector | Explicit exact current scope; zero setup only successful read, safe exact409/404/422 invalid selectors no broadened All/fresh failed as zero or unauthorized rows | P10-V05/V19; D30 §5/14 | P10-S01-T006-VERIFY-002 |
| P10-S01-T006-AC-003 | Valid normal posting/master/threshold change between internal dashboard queries or required query failure | All four components/timezone observe one bounded primary snapshot or whole response unavailable, no control/stock mutation/persisted total | AS-013-C07; V31-14; P10-V09/V24 | P10-S01-T006-VERIFY-003 |
| P10-S01-T006-AC-004 | Actual API/dashboard schema plus T008 target contract inspection | Exact bounded DTO/recent≤10/canonical count arithmetic/no private source-link authority; full semantic link facts ready without future S02 PASS to build this producer | D30 §§3/12/15; P10-V22; master §7.11 | P10-S01-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t006). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S01-T007

**Deliver actual inventory and movement screens with applied URL state**

- [x] P10-S01-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Reused inventory/movement screens with applied URL state, normalized filters, scope-correct keys, recorded effect metadata and response observations. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t007) |

#### 1. Objective and scope

Complete API-backed inventory/movement list/detail/source navigation and filter/query lifetimes on existing routes. No visible zero, grouping caption or stale state is inferred from a failed or retired request.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Complete API-backed inventory/movement list/detail/source navigation and filter/query lifetimes on existing routes. No visible zero, grouping caption or stale state is inferred from a failed or retired request. | FR-INV-001/002/003; FR-APP-002; NFR-006/007/008; AS-017-C01/C06/C07/C08/C09/C10; AS-013-C02/C03 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D07/08/13/26/27/28 §§5/9; D17 §11; D23 §§6–7/10; D30 exact query/DTO/meta; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002/003; FR-APP-002; NFR-006/007/008; AS-017-C01/C06/C07/C08/C09/C10; AS-013-C02/C03 | D07/08/13/26/27/28 §§5/9; D17 §11; D23 §§6–7/10; D30 exact query/DTO/meta | Normal complete list/detail consumer; Applied state and strict user queries; Read lifetime and truthful failures | P10-S01-T007-AC-001; P10-S01-T007-AC-002; P10-S01-T007-AC-003 | T008 integrates dashboard links into these real screens; T010/T012 finish security/current matrix and T011 measured reads. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P10-S01-T004 | entry | Implement canonical inventory, low-stock and source-context reads; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T005 | entry | Implement immutable movement history with exact date and affected-location filters; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/inventory/; pages/movements/; features/inventory/; shared page/route equivalents | Planned wrappers/features; reuse actual D04 structure | Real /app/inventory, /app/movements and movement detail/context links | No new stock action/input or parallel client stock cache |
| Shared URL/search/select/table/pagination/status/query/access/token owners | Actual common UI/access foundation required | Normalized applied query keys/context, search IME/debounce, metadata/captions/states and late-response guards | No private DTO/query/CSV stored persistently |
| tests/e2e/inventory-movements.spec.ts; frontend/tests/ | Planned actual normal source/network UI cases | Filter/sort/page/back/forward/zero/group/history/current context assertions | Full native/engine/manual/AT qualification T012 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire actual strict API/query DTOs to exact protected inventory/movement routes; both private plans included, shared safe demo views only through owning supported context. No stock input derived from displayKey/missing row.
2. URL owns applied search/filter/archive/bin/product/type/date/sort/page/pageSize, local temporary search until applied. IME/debounce/Enter, parent change invalidating bin, apply resets page 1, back/forward/reload/direct links reconstruct canonical state.
3. Show real H/R/A/units, persisted versus known-zero context, separate warehouse incoming/inbound/outbound quantities and correct visible-group full-match caption. No mixed-unit grand total/page-summed balance/low-pair count mislabeled SKU.
4. Movement UI shows recorded source/actor/reason/signed physical type/posting time and authorized historical links. Date label uses configured timezone and exact local-day meaning; filter source/affected location not counterpart.
5. Distinguish loading/setup-empty/no matches/known-zero/invalid filter/unavailable/offline/background-stale/read-denial/current group scope. Keep prior data visibly stale only for same authorized applied filter/context; no previous-filter placeholder disguised as new matches.
6. Query keys include access epoch/mode/workspace/normalized effective query/page; retire forms/tokens/queryclients/results on current context change and guard late completion/cache/toast/navigation. No business mutation on mount/search/filter/focus/reconnect.
7. Verify actual normal filter/no-result/zero/error/group/history and URL cases including26/page 25 + 1/max 100/beyond-range; current accessibility and full matrix T012, independent read races T009.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T007-AC-001 | Actual stock/derived-zero/group/source history through both-plan API-backed views | Correct physical/committed/available/warehouse supply labels, zero identity/captions/history links and finite matching page context, no client recomputation/store/materialization | AS-017-C06; P10-V03/V06/V10; D23 §10 | P10-S01-T007-VERIFY-001 |
| P10-S01-T007-AC-002 | Real search/IME/filter/parent/sort/date/page change, reload/back/forward/invalid selectors | Exact URL/query/default/reset/compatible scope and real server errors, no unfiltered fallback;25 + 1/max 100/empty beyond-range accurate and labels accessible | AS-013-C02/C03; P10-V07/V08; D28 §5 | P10-S01-T007-VERIFY-002 |
| P10-S01-T007-AC-003 | Required query fails or late response after new filter/retired private-demo/principal context | Unavailable/stale/empty/known-zero distinct, no cross-query placeholder/old cache/token/toast/navigation/private persistent DTO or stock-post rollback claim | AS-017-C07–C10; P10-V18/V19/V21 supporting; D07/13 | P10-S01-T007-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t007). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S01-T008

**Complete dashboard UI and real low-stock/receiving/sales/movement drilldowns**

- [x] P10-S01-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p10-dashboard-reports; attached isolated worktree from main c24d7c7 |
| Execution/evidence | Delivered All active/single-active dashboard and real low-stock, receivable, status-union sales and movement drilldowns; empty/failed/stale states are distinct. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S11. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S11-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t008) |

#### 1. Objective and scope

Deliver actual dashboard selector/cards/recent sources and each meaningful destination. Implement the needed shared low-stock report GET/view early in its existing report owner, avoiding S01→S02→S01 completion cycles.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Deliver actual dashboard selector/cards/recent sources and each meaningful destination. Implement the needed shared low-stock report GET/view early in its existing report owner, avoiding S01→S02→S01 completion cycles. | FR-DSH-001/002; FR-REP-001/002 supporting low-stock read; FR-APP-002; AS-017-C06; AS-013-C01/C03; NFR-006/007/008 |
| Consumer and later boundary | Real low-stock report read/view is early supporting work retained in reports/inventory owners so dashboard link works now. S02 completes remaining all-four report/CSV integration. | D23 §§4/5.2/7/10; D28 §§5/9; D30 §§5/12/15; master early supporting-work rule; P10 §§5–7; master §7.11 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DSH-001/002; FR-REP-001/002 supporting low-stock read; FR-APP-002; AS-017-C06; AS-013-C01/C03; NFR-006/007/008 | D23 §§4/5.2/7/10; D28 §§5/9; D30 §§5/12/15; master early supporting-work rule; P10 §§5–7 | Actual dashboard and active selector; Real supported low-stock destination; Receiving/sales/movement/source links; Observation/ownership and remaining report scope | P10-S01-T008-AC-001; P10-S01-T008-AC-002; P10-S01-T008-AC-003; P10-S01-T008-AC-004 | T009–T013 qualify current normal semantics/observations/security/performance/UI; T014 hands these same low/report/read interfaces to S02. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P10-S01-T004 | entry | Implement canonical inventory, low-stock and source-context reads; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T006 | entry | Compose one-observation dashboard metrics with correct distinct counts; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T007 | entry | Deliver actual inventory and movement screens with applied URL state; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| T004 shared low reader→this task's real report endpoint/view→later S02 | before action / downstream | Low-stock destination fully works in canonical reports owner before S01 completion; S02 reuses it for report family/CSV | NOT RUN; S02 atomic association UNBOUND | Avoid S01→S02→S01 success loop or dead404/mock link; actual early placement recorded when implementing | Complete real bounded low read/view and all existing receiving/sales/movement targets, then hand shared owner to S02 |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/dashboard/; features/dashboard/; real shell/router/shared selectors/cards | Planned real current dashboard wrappers/features | API-backed /app and scoped safe demo equivalents with distinct metrics/observation/selector/status | No client totals/live stock hold or fabricated combined state |
| backend/src/modules/reports/ low-stock routes/query adapter/public reader; frontend/src/pages/reports/ and features/reports/ low-stock view | Planned early supporting consumer, canonical reader T004 | Real GET /reports/low-stock and /app/reports/low-stock using exact LowQuery/LowRow/LowSummary/current UI | Keep reports/inventory owners; S02 extends/reuses, no second report module or full CSV claim |
| Actual /app/receipts receivable and /app/sales-orders current pages/API adapters; movements/source link owner | Upstream actual receiving/sales consumers required; verify present | Support correct W active or warehouseId, positive-open/default receivable, confirmed+picked union and page reset | Small complete existing-owner integration, no new queue lifecycle |
| tests/e2e/dashboard-drilldowns.spec.ts; API low-stock integration; frontend tests | Planned actual normal full-link destination assertions | Unchanged fixture metric/row distinctness, changed-new observation and target scope | Full report family/CSV integration remains S02 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Render exact actual Dashboard data with explicit All active default even one active warehouse; one active selection, genuine empty setup/low zero versus unavailable, current observation and allowed refresh. Invalidated archived selector never silently broadens to All.
2. Build exact D28 context-aware URLs: low→/app/reports/low-stock; receipts→/app/receipts?view=receivable; dispatch→/app/sales-orders?status=confirmed&status=picked; recent→/app/movements plus authorized source links. Preserve warehouseId or supported warehouseScope=active, reset page 1 and map demo prefixes without private link.
3. Implement supporting LowQuery endpoint/view now through reports' canonical adapter to T004 low reader; exact active-only full-warehouse pairs/safe query/page/sort/LowSummary/captions/known-zero/observation states. Dashboard SKU 1 low at 2 warehouses leads to 2 pair rows / 1 distinct SKU, no misreported count.
4. Check actual receiving/sales destination APIs/UI preserve positive receivable and status-union/W filters. Fix affected adapters/public queries in their existing owners if needed; no Draft/terminal receipt inclusion/new combined fulfillment state/empty placeholder navigation.
5. On static normal fixture follow every real link and compare independent expected IDs/source statuses/warehouse set; low count versus pairs and PO documents versus lines distinguished. Intervening legitimate work gives a new destination observation, not forced equality against stale card.
6. Deliver loading/error/stale/keyboard/focus/semantic links/current access and both-plan behavior. Early low-stock supporting scope is a planned integration placement, not a new feature/contract; when implementing update existing affected phase/traceability/record associations under protocol.
7. Leave remaining current-inventory/outstanding/movement report family integration, export affordance/encoding/permit/checkpoint/download behavior to S02; do not enable fake CSV, claim all reports complete, or require S02 future PASS before S01 is consumable.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T008-AC-001 | Normal API-backed default/one/empty/invalidated scope with loading/error/stale/current observations | Correct labeled distinct cards/recent source rows, exact whole-response failure/selector handling and accessible actual links; no client metric rebuild/failed as zero/scope fallback | FR-DSH-001; P10-V04/V05/V21 | P10-S01-T008-VERIFY-001 |
| P10-S01-T008-AC-002 | Click low card on unchanged normal multi-warehouse/known-zero fixture | Real exact low-stock API/view in reports owner shows full-warehouse qualifying pairs/distinct SKU/group/page metadata and preserved scope; no 404/mock/blank placeholder/future S02 cycle | FR-DSH-002; FR-REP-001/002 supporting; P10-V03/V05/V06/V10 | P10-S01-T008-VERIFY-002 |
| P10-S01-T008-AC-003 | Click every normal card/recent-source link with one or all-active selection | Correct existing receiving positive-open/confirmed+picked SO/movement affected-warehouse/source destinations/context/page 1 and expected IDs, no invented queue state/private link from demo | AS-017-C06; D28 §§5/9; P10-V04/V05/V19 | P10-S01-T008-VERIFY-003 |
| P10-S01-T008-AC-004 | Post legitimate source change between dashboard and click; inspect shared reader/route handoff | Destination new observation truthful, low-stock shared owner/interface not duplicated; S02 four-report/CSV remains explicitly unqualified while all actual S01 drilldowns function now | AS-013-C07; master §7.11/cross-phase controls; P10-V09/V26 | P10-S01-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S11-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t008). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P10-S01-T009

**Qualify coherent snapshots, full-match groups, dates and read no-effect — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t009) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S01-T010

**Verify both-plan scope, fixed-demo denial and current query lifetimes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t010) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S01-T011

**Measure actual query workload, numeric bounds and resource cleanup — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t011) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S01-T012

**Qualify actual current routes, browsers, keyboard and assistive behavior — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t012) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S01-T013

**Reconcile complete normal inventory-dashboard-drilldown outcomes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t013) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S01-T014

**Validate the reusable read and early low-stock handoff to S02 — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t014) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P10-S01-T015

**Reconcile canonical task evidence, traceability and resumable records — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S11-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md#p14-s11-t015) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p10-s01---inventory-search-dashboard-metrics-and-drilldowns"></a>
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
<a id="7-sprint-integration-and-verification"></a>
<a id="8-sprint-exit-acceptance"></a>
<a id="9-deliverables-and-downstream-handoff"></a>
<a id="10-risks-decisions-blockers-and-records"></a>

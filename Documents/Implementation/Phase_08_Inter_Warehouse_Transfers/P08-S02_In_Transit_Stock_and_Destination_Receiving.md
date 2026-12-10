# P08-S02 - In-transit stock and destination receiving

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S09
> Updated: 2026-12-10 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P08-S02-T001](#p08-s02-t001) | Establish actual dispatch and destination-intake readiness | DONE | [P14-S09-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t016) |
| [P08-S02-T002](#p08-s02-t002) | Integrate exact complete receipt and terminal-history contracts | DONE | [P14-S09-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t017) |
| [P08-S02-T003](#p08-s02-t003) | Complete unavailable transit reads and fixed-destination review data | DONE | [P14-S09-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t018) |
| [P08-S02-T004](#p08-s02-t004) | Implement atomic full destination receipt and canonical intake | DONE | [P14-S09-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t019) |
| [P08-S02-T005](#p08-s02-t005) | Deliver full destination-placement review and safe receipt consumer | DONE | [P14-S09-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t020) |
| [P08-S02-T006](#p08-s02-t006) | Complete immutable two-leg history and current consumer integration | DONE | [P14-S09-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t021) |
| [P08-S02-T007](#p08-s02-t007) | Prove receipt atomic faults and one-time canonical intake races | MIGRATED | [P14-S09-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t022) |
| [P08-S02-T008](#p08-s02-t008) | Qualify finishing, lawful archive and retained history after downgrade | MIGRATED | [P14-S09-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t023) |
| [P08-S02-T009](#p08-s02-t009) | Qualify receipt and historical-leg original-intent recovery | MIGRATED | [P14-S09-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t024) |
| [P08-S02-T010](#p08-s02-t010) | Verify full receipt scope, Pro admission and fixed-demo privacy | MIGRATED | [P14-S09-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t025) |
| [P08-S02-T011](#p08-s02-t011) | Qualify current receipt and two-leg screens across the required UI matrix | MIGRATED | [P14-S09-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t026) |
| [P08-S02-T012](#p08-s02-t012) | Verify complete conservation, canonical identity and bounded coherent reads | MIGRATED | [P14-S09-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t027) |
| [P08-S02-T013](#p08-s02-t013) | Validate both P08 sprints and downstream transfer interfaces | MIGRATED | [P14-S09-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t028) |
| [P08-S02-T014](#p08-s02-t014) | Reconcile both sprints, phase acceptance and resumable records | MIGRATED | [P14-S09-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t029) |

## 6. Atomic tasks

### P08-S02-T001

**Establish actual dispatch and destination-intake readiness**

- [x] P08-S02-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | Guarded canonical Draft/read/source posting services implement exact stock, identity, plan and accepted-operation contracts. Workspace typecheck, production build and changed-source lint PASS; runtime qualification remains P14-S09. |
| Blocking condition | No implementation blocker; qualification remains P14-S09 |
| Qualification owner | [P14-S09-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t016) |

#### 1. Objective and scope

Verify the actual S01 immutable full dispatch/unfinished-work/current source handoff and canonical current Pro/intake/accepted platform before receipt consumers. An authored S01 or present foundation model is not evidence of accepted dispatch.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Establish actual dispatch and destination-intake readiness | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-003/004 supporting; NFR-005/012/018; AS-018-C07 |
| Current versus later boundary | T002 exact receipt contracts can be inspected independently; runtime T003+ require actual consumed S01/P02/P03/P04 capabilities. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-003/004 supporting; NFR-005/012/018; AS-018-C07 | P08 §§4-6/12; master §7.9; schedule P08-S01→P08-S02/SG-03/04; S01-T002/T013/T014; D21/24/29-31; protocol | Verify the actual S01 immutable full dispatch/unfinished-work/current source handoff and canonical current Pro/intake/accepted platform before receipt consumers. An authored S01 or present foundation model is not evidence of accepted dispatch. | P08-S02-T001-AC-001, P08-S02-T001-AC-002, P08-S02-T001-AC-003 | T002 exact receipt contracts can be inspected independently; runtime T003+ require actual consumed S01/P02/P03/P04 capabilities. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01/P04/P02/P03 current capabilities | before action | Readiness/contract review may assess missing producer; dependent runtime needs actual safe full dispatch/negative/source/Pro/intake/accepted/current security | Foundation/authoring present, normal P08 operational proof absent | Map exact missing capability and required current branch | Continue safe assessment/schema content, no assumed positive source/Pro/stock or engine |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md; parent00_Phase_Plan.md | Existing plans/all S01 tasks NOT STARTED at inspection | Verify actual S01-T002 owning review closure and normal T013/T014 source/effect/current interface evidence | Do not consume raw In Transit/negative movement/accepted fixture |
| backend/src/modules/transfers/; backend/src/modules/inventory/; workspace/master public interfaces | Foundation models present; operational services not observed | Inspect actual normal source/plan/parent/intake/operation/current lookup/recovery capabilities | One canonical source and stock engine |
| backend/src/infrastructure/database/; backend/tests/support/replicaSet.ts; existing Evidence guide | Present local foundation/harness/policy | Verify safe normal stock/Pro/location and run-owned replica/browser/AT resources/budgets/quiescence | No DB/operator/seed/reset executed by readiness review |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect root/scoped/protocol/phase/S01 instructions, current status/branch/writer context and actual source/evidence, preserving unrelated changes.
2. Verify real guarded Pro/two-lawful-warehouse/manual Draft/full dispatch and intact immutable source/negative leg/source revision/plan/accepted identity/current authorized lookup. Require real S01-T002 owning reconciliation before claiming its dispatch producer safe.
3. Inspect actual P04 current intake/canonical first-row/stock/control/accepted platform and P02/P03 owner/session/CSRF/Pro/master services; preserve P01 local evidence without converting it into operational receipt qualification.
4. Identify normal P06 reservation producers for sourceR2/destination-R preservation fixtures when those assertions run, no orphan R or no-R substitute. Inspect actual manifests/owned target/current browser/AT resources and finite cleanup budgets.
5. Record exact capability or missing dependency/affected task and next independent authorized action in existing executing owners. Readiness assessment is an output, not a requirement to assume its own future PASS before starting.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T001-AC-001 | Normal consumed source proof: Inspect actual S01 code/hand-off/owner reconciliation/results | Accepted normal full dispatch/source/negative leg/current Pro/owning review closure established or precisely missing; no plan/model/raw future state counted as producer | P08-ENTRY-003/004; S01-T002/T013/T014 | P08-S02-T001-VERIFY-001 |
| P08-S02-T001-AC-002 | Safe current platform/fixtures: Inspect actual intake/control/operation/Pro/location/normal stock and resource targets | Exact selected ready capability/normal R fixture or missing current branch, owned safe replica/browser/AT/scripts/quiescence mapped; no future P11 UI dependency | SG-03/04; NFR-012 | P08-S02-T001-VERIFY-002 |
| P08-S02-T001-AC-003 | Honest foundation/current boundary: Review actual local P01 and required P08 evidence | Preserve recorded local foundation/DEC-021/native-host caveat; no receipt/normal source/AT/global/restore PASS inferred, next action exact | AS-018-C07; protocol | P08-S02-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t016). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S02-T002

**Integrate exact complete receipt and terminal-history contracts**

- [x] P08-S02-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | Guarded canonical Draft/read/source posting services implement exact stock, identity, plan and accepted-operation contracts. Workspace typecheck, production build and changed-source lint PASS; runtime qualification remains P14-S09. |
| Blocking condition | No implementation blocker; qualification remains P14-S09 |
| Qualification owner | [P14-S09-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t017) |

#### 1. Objective and scope

Integrate the exact full destination receipt input/output, canonical placement/leg identities and Received source/history shapes without creating a receipt Draft, extra stock counter or purchase/shipment record.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate exact complete receipt and terminal-history contracts | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-003/004; BR-003/013/014/023/024/025; NFR-004/009 |
| Current versus later boundary | T003 reads/placement form and T004 intake use exact shared identities; current S01 dispatch review contract stays its owning prerequisite, no new balance-review input. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-003/004; BR-003/013/014/023/024/025; NFR-004/009 | D21 §7/10/12; D29 §§4/10/13/15-18; D30 §§1-6/11/13-15; D31 §11 | Integrate the exact full destination receipt input/output, canonical placement/leg identities and Received source/history shapes without creating a receipt Draft, extra stock counter or purchase/shipment record. | P08-S02-T002-AC-001, P08-S02-T002-AC-002, P08-S02-T002-AC-003 | T003 reads/placement form and T004 intake use exact shared identities; current S01 dispatch review contract stays its owning prerequisite, no new balance-review input. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T001 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual S01/P04/P02/P03 current capabilities | before action | Readiness/contract review may assess missing producer; dependent runtime needs actual safe full dispatch/negative/source/Pro/intake/accepted/current security | Foundation/authoring present, normal P08 operational proof absent | Map exact missing capability and required current branch | Continue safe assessment/schema content, no assumed positive source/Pro/stock or engine |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/transfers/; packages/contracts/src/index.ts; packages/contracts/tests/ | Planned/reuse actual S01 area; common contracts present | Strict TransferReceiveInput, finite Transfer/row/result/placements schemas and exports | Exact caller BinSelect quantity, server placement IDs |
| backend/src/modules/transfers/models/transfer.model.ts; canonical inventory stockMovement/stockBalance/postingOperation owners | Present P01 models; actual completeness/indexes inspect | Received complete placements/stamps and source/action/effect/balance/reference constraints | No separate transfer receipt collection or mutable transit/usage counter |
| backend/tests/integration/schema.validators.test.ts; actual setup/index owner | Existing/planned targeted schema/index checks | Exact BSON/null/state/100-line/200-placement/identity/quantity/export tests where affected | Contract component proof not normal receipt |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read exact D29/30/31 and current S01 exports/model/setup; use strict Expected+lines of transferLineId/placements:{bin:BinSelect,quantity:InPositiveQty}. Every dispatched line once/full sum, unique destination bin per line,≤200 placements total.
2. Keep receipt form row keys temporary; request contains no placementId/client-created movement/balance ID/source override/price/currency/status. Server assigns stable placement IDs once for acceptance; source and destination counts may differ.
3. Integrate finite Transfer/TransferRow/current result/history states and exact nullable stamps/canonical numeric/BSON representation with actual canonical models/constraints. Received retains dispatch/source facts and complete destination placements; transit derived, no duplicate progress counter.
4. Inspect exact operation action-key/single-source-action and independent transfer/sourceLine/destination contribution/transferReceipt movement constraints, canonical balance tuple/reference/seed/read indexes; install only task-related missing owning setup, no reset.
5. Verify meaningful strict input/output/scalar/identity/sum/bounds/index/runtime exports at required layers and bind actual consumers; no schema-only full receipt/Pro/API/UI PASS.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T002-AC-001 | Exact full strict input: Valid complete lines/placements plus omitted/duplicate/partial/zero/excess/wrong type/extra ID/override variants | Selected strict Expected/BinSelect/current revision/positive quantity/full line set/sums/≤100 lines≤200 total enforced; no client placement identity/new fields | D30 §11; D21 §7; BR-003/024 | P08-S02-T002-VERIFY-001 |
| P08-S02-T002-AC-002 | Canonical terminal/leg identities: Inspect actual transfer/model/installed validator/index contract | One transfer/stock/operation owner, exact Received/dispatch/receipt/placements/state and independent effect/source/action/balance constraints; no receipt Draft/counter/TTL/pending claim | D29 §§10/13/15-18; BR-025 | P08-S02-T002-VERIFY-002 |
| P08-S02-T002-AC-003 | Exports and caller/server distinction: Consume shared contracts across API/web and response mapping | Runtime/type export agrees; server stable destination IDs in bounded output only, current DTO/accepted historical summary distinct; no executable backend logic in shared contracts | D04 §7; D29/D30 | P08-S02-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t017). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S02-T003

**Complete unavailable transit reads and fixed-destination review data**

- [x] P08-S02-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | In Transit detail preserves full source plan and obligation, unavailable transit, scoped current context and fixed destination selection without source re-deduction. Workspace typecheck, production build and targeted lint PASS. Qualification/evidence remain P14-S09. |
| Blocking condition | No implementation blocker; qualification remains P14-S09 |
| Qualification owner | [P14-S09-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t018) |

#### 1. Objective and scope

Deliver actual source-bound In Transit/detail/list and full destination selector/review data from normal dispatch. Transit is the immutable dispatched obligation, not current source availability or destination stock.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete unavailable transit reads and fixed-destination review data | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-004; BR-002/013/014; NFR-003/006/009/017; AS-007-C01/C04; AS-017-C06 |
| Current versus later boundary | T004 normal receipt producer consumes intact dispatch; T005 actual full placement/recovery form, T006 terminal history actual integration. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-004; BR-002/013/014; NFR-003/006/009/017; AS-007-C01/C04; AS-017-C06 | D21 §§3/7/10-11; D29 §10; D30 §§4-5/11/15; D31 §16.1; D07/28 | Deliver actual source-bound In Transit/detail/list and full destination selector/review data from normal dispatch. Transit is the immutable dispatched obligation, not current source availability or destination stock. | P08-S02-T003-AC-001, P08-S02-T003-AC-002, P08-S02-T003-AC-003 | T004 normal receipt producer consumes intact dispatch; T005 actual full placement/recovery form, T006 terminal history actual integration. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T002 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/transfers.queries.ts; transfers.mapper.ts; transfers.routes.ts | Planned/reuse actual S01 read owner | Exact TransferQuery/finite complete Transfer and current fixed-destination eligible bins | No alternate transit queue API/stock store |
| frontend/src/pages/transfers/TransfersPage.tsx; TransferDetailPage.tsx; frontend/src/features/transfers/ | Planned/reuse actual S01 route/features | Actual status-filtered In Transit detail/negative history/full unresolved quantities/placement context | Current source/destination stock separately observed |
| backend/tests/integration/; tests/e2e/; frontend/tests/ | Planned normal actual source/read cases | Full source/transit/filter/parent/error/exception/read-no-effect assertions | Actual Received history integration T006 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use real normal S01 accepted dispatch/current source, not raw state. Compose complete frozen line/product/unit/source allocation/balance/negative leg/dispatch stamp and full unresolved quantities with trusted destination parent.
2. Exact GET transfers query q/status/product/source/destination/created interval/created-at-desc stableID/default25/max100/full meta; In Transit via allowed status, no dispatch-time sort/view endpoint/transfer CSV.
3. Show transit unavailable at both locations, no destination bin assumed or on-hand increase. Current source H/A may have changed; full transit obligation remains until accepted receipt. Failed required read unavailable, not zero/resolved.
4. Resolve active destination BinSelect/current metadata revision within fixed active same-workspace parent; no wrong/source/foreign same-code substitution. No need an old pre-dispatch destination balance revision or source stock to still be present.
5. Explain actual incomplete/damaged arrival/invalid destination keeps In Transit for investigation; no partial/full false success/cancel/reroute/reverse/write-off. Read view cannot complete the transfer.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T003-AC-001 | Actual unavailable full obligation: Normal source12/R2/dest3 dispatch5 and later legal source stock change | Current In Transit full5 immutable source/negative facts, source/dest on-hand separately authoritative, transit counted once and unavailable; no automatic intake or fresh source-A dependency | AS-007-C01; BR-002/013; D21 §7 | P08-S02-T003-VERIFY-001 |
| P08-S02-T003-AC-002 | Exact scoped review/query: Allowed status/reference/parent/product/date/page variants and fixed-destination selectors | Finite exact query/sort/meta/empty page/context and current eligible BinSelect; no foreign/wrong-parent detail/default bin/old stock token or failed-read zero | D30 §5/11; NFR-003/017 | P08-S02-T003-VERIFY-002 |
| P08-S02-T003-AC-003 | Exception and read-only lifecycle: Incomplete/damaged arrival or invalid destination; attempt edit/cancel/delete/reroute/reverse/partial | Original accepted dispatch/transit/source/effects intact, explicit investigation and selected denial, no read side effect/placeholder Received/positive movement | AS-007-C04/C05; D21 §§7-8 | P08-S02-T003-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t018). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S02-T004

**Implement atomic full destination receipt and canonical intake**

- [x] P08-S02-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | Guarded canonical Draft/read/source posting services implement exact stock, identity, plan and accepted-operation contracts. Workspace typecheck, production build and changed-source lint PASS; runtime qualification remains P14-S09. |
| Blocking condition | No implementation blocker; qualification remains P14-S09 |
| Qualification owner | [P14-S09-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t019) |

#### 1. Objective and scope

Implement normal transfer.receive on the same transfer owner: full dispatched lines into valid fixed-destination bins, source unchanged, destination H increase/R unchanged, all transit resolved once with positive leg/source/plan/accepted facts atomic.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement atomic full destination receipt and canonical intake | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-003; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C02/C03/C05 |
| Current versus later boundary | T005 actual safe receipt form and T006 two-leg/current history consume this real normal producer, no general intake exposure before current source/API/lookup/journal/security/outcome qualifies. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-003; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C02/C03/C05 | D21 §7/9; D29 §§7/10/13/15-18; D30 §11; D31 §§4-8/11/14-18; P08-GATE-005/006 | Implement normal transfer.receive on the same transfer owner: full dispatched lines into valid fixed-destination bins, source unchanged, destination H increase/R unchanged, all transit resolved once with positive leg/source/plan/accepted facts atomic. | P08-S02-T004-AC-001, P08-S02-T004-AC-002, P08-S02-T004-AC-003, P08-S02-T004-AC-004 | T005 actual safe receipt form and T006 two-leg/current history consume this real normal producer, no general intake exposure before current source/API/lookup/journal/security/outcome qualifies. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T002 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T003 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| T003 current reads and T005 actual safe receipt consumer | before action | Normal service producer may develop in isolated owned composition; general form admission only after full atomic source/effect/accepted/current read/lookup/journal/security/outcome ready | NOT RUN | Earn producer then consumer without future own-PASS self-cycle | No public bypass/placeholder positive intake/partial source writer or mocked normal success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/transfers.service.ts; transfers.routes.ts; transfers.controller.ts | Planned/reuse actual S01 source owner | POST /transfers/:id/receive K(transfer.receive)/exact full input/200 accepted | Same source/plan/control/accepted platform |
| backend/src/modules/inventory/ canonical intake/balance/movement/operation primitives; database runner/checked primitives | Present foundation models/Core; actual P04 domain service prerequisite | Resolve/create canonical destination tuple and full checked H+=q/R unchanged | No second source deduction/sales release/transit bin/counter |
| backend/src/modules/transfers/models/transfer.model.ts; current workspace/master collaborators | Existing canonical models/actual service readiness required | Stable placements/source-line/receipt leg/stamp/Received/unfinished/control facts | No PO receipt/sales shipment/extra mutable audit model |
| backend/tests/integration/transfers.receive.test.ts; backend/tests/unit/ | Planned normal actual full intake/invalid/rollback/replay cases | Independent source/reserved/destination/transit/physical/result oracles | No raw Received/positive row/accepted fixture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual normal S01 source/effect/Pro/accepted/read platform. Preallocate stable operation/placement/movement IDs once per reviewed input for permitted body retry; one business client/session sequentially.
2. Validate current auth/origin/CSRF/safe key/body/source and matching accepted preflight before new Pro/state/revision/master checks. Acquire genuine current owner/workspace/plan/currency-applicable/master/destination balance/source controls in31 order.
3. Require current In Transit/original source revision/intact accepted dispatch/full frozen lines/warehouse relationships; validate every line exactly once/full quantity, BinSelect revision/current fixed parent, positive unique-bin placements≤200 and exact checked range/sums.
4. Do not recheck source A as new dispatch, deduct source again, consume/release any sales R or require old destination stock revision. Existing legal destination H changes between review/post are handled by current guarded intake; BinSelect metadata revision still exact.
5. Resolve/create real canonical destination balance tuple, preserve existing R/firstUse and advance applicable H/freshness/control once per grouped affected row. First positive row/identity/use facts atomic, no phantom stock or alternate bin fallback.
6. Persist complete server-ID placements and one positive movement per placement: source=transfer/sourceLineId=transfer line/contributionId=destination placement/leg=transferReceipt/type=transferReceipt/counterpart=source warehouse, exact other29/31 fields.
7. CAS In Transit→Received/original revision/receipt stamp once with source/dispatch plan unchanged; end canonical unfinished under planControlRevision, preserve prior currency/unit/source provenance, insert accepted operation last in same transaction.
8. Required failure aborts this receipt's entire destination/source/identity/control/use facts and leaves prior accepted dispatch/H deduction/transit intact. Known commit response/logging/refresh failure doesn't unaccept. Same key stable replay, fresh terminal repeat no alias/effect.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T004-AC-001 | Full one-time normal receipt: Normal S01 source12/R2/dest3 dispatch5 then complete destination receipt | Source7/R2 unchanged,dest8/transit0,total15, exact complete server placements/positive leg/Received/stamp/ended unfinished/accepted identity; full separate source/receipt lineage | AS-007-C02; BR-013; V31-08 | P08-S02-T004-VERIFY-001 |
| P08-S02-T004-AC-002 | Intake not redispatch or stale destination-stock hold: Normal source fully sent to0; or legal source activity/destination stock revision changes after review; existing destR/absent tuple independent fixtures | Full receipt doesn't require source A/deduct source again or obsolete dest stock revision; R unchanged/canonical first row/firstUse valid/current BinSelect revision checked, no stock substitute/repair | D21 §7.3; D31 §11; P08-V07 | P08-S02-T004-VERIFY-002 |
| P08-S02-T004-AC-003 | Exact complete parent/line/lifecycle validation: Omit/duplicate/partial/zero/excess/foreign/wrong/source/inactive/stale BinSelect or invalid transfer state/override | Full safe typed rejection/no new receipt effects, prior dispatch/transit preserved; no false damaged partial success/reroute/reverse/extra financial record | AS-007-C05/C06; D30 §11/14 | P08-S02-T004-VERIFY-003 |
| P08-S02-T004-AC-004 | Atomic accepted receipt identity: Required write failure, original accepted key replay and fresh-key terminal repeat | No tentative receipt facts on definite abort; original accepted summary stable/no second H/positive effect/control/material change, new protected repeat no alias; original dispatch untouched | BR-021/023/025; V31-01/05 | P08-S02-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t019). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S02-T005

**Deliver full destination-placement review and safe receipt consumer**

- [x] P08-S02-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | Full receipt form uses explicit active-bin placements with no receive-all default, checks complete line sums and freezes ordered body/labels for review and shared posting recovery. Workspace typecheck, production build and targeted lint PASS. Qualification/evidence remain P14-S09. |
| Blocking condition | No implementation blocker; qualification remains P14-S09 |
| Qualification owner | [P14-S09-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t020) |

#### 1. Objective and scope

Integrate actual full placement form/review and original-intent coordinator for normal In Transit source. Owner reviews complete actual arrival into explicit valid destination bins; no automatic/partial receipt or persisted receipt Draft.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver full destination-placement review and safe receipt consumer | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-003/004; NFR-006/007/008; BR-013/023; AS-007-C02/C03/C05; AS-017-C06-C10 |
| Current versus later boundary | T006 qualifies full two-leg/current consumers; T007-T012 current normal source-specific fault/race/plan/recovery/security/UX/read proof before sprint/phase exits. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-003/004; NFR-006/007/008; BR-013/023; AS-007-C02/C03/C05; AS-017-C06-C10 | D21 §§7/9/11; D07/08/13/26/27/28; D30 §§11/13-14; D31 §16; SG-04; P08-GATE-005/006 | Integrate actual full placement form/review and original-intent coordinator for normal In Transit source. Owner reviews complete actual arrival into explicit valid destination bins; no automatic/partial receipt or persisted receipt Draft. | P08-S02-T005-AC-001, P08-S02-T005-AC-002, P08-S02-T005-AC-003 | T006 qualifies full two-leg/current consumers; T007-T012 current normal source-specific fault/race/plan/recovery/security/UX/read proof before sprint/phase exits. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T003 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T004 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| SG-04; P08-GATE-005/006; this actual source consumer | before action | Actual full normal source/API/result/detail/lookup/minimal marker/frozen memory/current security/outcome qualifies before enabled receipt submit | NOT RUN | Qualifier earned while implementing actual normal consumer, T009 broader faults not waiver | No fake source/result/auto queue/persisted private body/reconstructed lost placement |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/transfers/TransferReceivePage.tsx; frontend/src/features/transfers/ | Planned documented /app/transfers/:transferId/receive wrapper/feature | Every dispatched line/full destination placement/review/current source expectedRevision | Temporary form keys distinct from server placement IDs |
| frontend/src/ shared operation/access/query/coordinator owners | Actual S01/P04 selected coordinator required | Frozen full receipt body/key/epoch/minimal marker/current lookup/no queue/accepted-vs-current | No private quantities/placements/full DTO/body in storage |
| backend/src/modules/transfers/; packages/contracts/src/transfers/; existing detail/list readers | Actual T002-T004 normal inputs/result/read platform | Bind full normal protected API/accepted source detail/lookup/error contract | No production fixture source or placeholder success |
| tests/e2e/; frontend/tests/ | Planned actual normal placement/form/API/lifetime checks | Split/consolidate/full sums/dirty/refetch/error/accepted/unknown/close before admission | T009/T011 full current recovery/matrix required |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Load actual complete In Transit/frozen source/full quantities/current revision and fixed destination, explain actual full arrival required. Each line once/full positive placements, explicit active bins,≤200 total; allow split/consolidation independent source bin count.
2. Use exact shared schema/RHF stable temporary row keys; caller sends only transferLineId/BinSelect/quantity with Expected. No client placement IDs/full source override/cost/currency/automatic default bin or partial receipt Draft.
3. On explicit complete review freeze exact ordered receipt input/key/source/epoch in memory. Required safe minimal marker before Fetch, retry:false/networkMode always/local duplicate guard, no offline/reconnect/resume automatic post.
5. Record known acceptance before invalidation, link actual Received detail/source/positive-negative history and current stock separately; accepted-refresh-failed stays accepted. Dirty input/refetch never rebases expectedRevision/BinSelect/quantities or triggers dispatch.
6. Unknown result uses bounded current-authorized lookup/explicit surviving-original memory replay only; safe Close/Escape/unmount/abort not business cancel/server rollback, reload lost body not rebuilt from current source. No new key/repeated physical receiving/resend/reroute/false rollback.
7. Verify actual normal full split/consolidation placement/negative input/error/stale/duplicate/offline/accepted/refresh-failed/response-loss/close/reload/current security and actual Received read. Invalidate current source/list/transit/product/bin/inventory/movements/dashboard/report/plan/archive blockers per actual server results.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T005-AC-001 | Full normal actual placement and arrival review: Normal In Transit source full lines, split/consolidated explicit destination bins and complete review | Every line full positive valid parent/sums/≤200 exact payload, actual normal one-time Received result/real source links, no partial/default/source override/extra receipt model | AS-007-C02/C05; D21 §7; D30 §11 | P08-S02-T005-VERIFY-001 |
| P08-S02-T005-AC-002 | Original review and current required action safety: Dirty form/refetch/stale bin/source/duplicate/offline then explicit submit | No silent rebase/auto placement/queue/overwrite, exact original key/body/current security and safe marker/actual lookup/outcome qualifies before dispatch; server stable placement IDs only | P08-GATE-005/006; SG-04; AS-017-C07/C08 | P08-S02-T005-VERIFY-002 |
| P08-S02-T005-AC-003 | Accepted/unknown/close physical boundary: Acceptance with refresh loss or response loss/close/unmount/reload/body loss | Acceptance before refresh/current source separate, honest unknown/bounded read-only lookup/original replay, no rebuilt input/new key/physical rereceive/resend/false rollback, safe persistent status | AS-005; AS-017-C07-C10; V34-19 | P08-S02-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t020). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S02-T006

**Complete immutable two-leg history and current consumer integration**

- [x] P08-S02-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | Received/source/leg history, accepted replay links and inventory/plan/archive/cache consumers preserve recorded facts separately from current metadata and outcomes. Workspace typecheck, production build and targeted lint PASS. Qualification/evidence remain P14-S09. |
| Blocking condition | No implementation blocker; qualification remains P14-S09 |
| Qualification owner | [P14-S09-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t021) |

#### 1. Objective and scope

Integrate actual Received source/full placements/dispatch and receipt effects/current stock/unfinished/archive readers with truthful cache invalidation. Accepted dispatch history remains historical when current source is Received.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete immutable two-leg history and current consumer integration | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-004; BR-013/018/019/027; NFR-009/017; AS-007-C03/C04; AS-009-C01/C02/C05; AS-017-C06 |
| Current versus later boundary | T008 completes lawful terminal archive/downgrade/read/replay; T012 actual full two-leg coherent query/conservation closes selected normal history assertions. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-004; BR-013/018/019/027; NFR-009/017; AS-007-C03/C04; AS-009-C01/C02/C05; AS-017-C06 | D16/17/21 §§7-11; D29 §§10/13; D30 finite Transfer/row/result/movement queries; D07/31 coherent reads | Integrate actual Received source/full placements/dispatch and receipt effects/current stock/unfinished/archive readers with truthful cache invalidation. Accepted dispatch history remains historical when current source is Received. | P08-S02-T006-AC-001, P08-S02-T006-AC-002, P08-S02-T006-AC-003 | T008 completes lawful terminal archive/downgrade/read/replay; T012 actual full two-leg coherent query/conservation closes selected normal history assertions. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T003 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T004 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T005 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/transfers.queries.ts; transfers.mapper.ts; inventory/current plan/archive public readers | Actual S01/T003/T004 normal owners required | Full source/receipt placements/negative-positive physical/accepted leg/current terminal context | No event-as-movement or deleted history/transit counter |
| frontend/src/pages/transfers/TransferDetailPage.tsx; TransfersPage.tsx; frontend/src/features/transfers/ | Actual normal routes/features required | Received/history/old-source context, immutable recorded unit/bin/warehouse facts and links | Actual current H/plan usage separately observed |
| backend/tests/integration/; tests/e2e/ | Planned actual terminal lineage/cache/read cases | Normal Received source, original dispatch/receipt replay/current metadata/refresh failures | Normal archive/downgrade historical branch T008 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use actual normal dispatch→full receipt, not raw Received/placement rows. Compose source fixed lines/source allocations/dispatch stamp plus complete independent destination placements/receipt stamp and negative-positive movements/result links.
2. Retain source reference/product/unit/source/destination bin/warehouse and trusted actor/time snapshots after lawful names/metadata changes; current labels supplemental. No source plan resnapshot or invented one-to-one leg-bin mapping.
3. Verify status filtered In Transit no longer contains source after receipt, complete history/current detail retains both legs and0 transit. No double-counted inbound/outbound, extra purchase incoming/receipt/shipment or hidden terminal deletion.
4. After accepted receipt invalidate actual transfer/list/transit/source-destination product/bin/inventory/movement/report/dashboard/canonical plan/unfinished/archive contexts. No optimistic H/transit/status/math; failed read unavailable and acceptance survives refresh failure.
5. Replay original accepted dispatch after Received and original receipt, with old reviewed revisions/metadata input; preserve historical accepted summary without current Received→InTransit/cache rollback or extra physical/control facts.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T006-AC-001 | Actual complete independent leg lineage: Normal source full receipt after accepted dispatch | Received retains immutable original plan/dispatch and full destination receipt placements/stamps/negative+positive per-contribution/accepted links, transit0 and source unchanged, no extra model/pseudo movement | FR-TRF-004; AS-007-C02/C03; V34-13 | P08-S02-T006-VERIFY-001 |
| P08-S02-T006-AC-002 | Current caches and immutable recorded facts: Accepted receipt/current refresh/metadata edit or read failure | All affected source/transit/inventory/movement/plan/archive readers truthful, snapshots retained, acceptance before refresh and error not zero, no optimistic double intake or mixed summary | AS-009-C01/C02/C05; NFR-009/017 | P08-S02-T006-VERIFY-002 |
| P08-S02-T006-AC-003 | Historical replay distinct from current source: Original dispatch/receipt key replay after normal Received | Original bounded accepted result stable/no new physical/source/control material effect, current Received not reverted to old InTransit, scope current and source detail refreshed separately | BR-023/027; AS-007-C03; D29 §13/31 | P08-S02-T006-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t021). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S02-T007

**Prove receipt atomic faults and one-time canonical intake races — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t022) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S02-T008

**Qualify finishing, lawful archive and retained history after downgrade — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t023) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S02-T009

**Qualify receipt and historical-leg original-intent recovery — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t024) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S02-T010

**Verify full receipt scope, Pro admission and fixed-demo privacy — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t025) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S02-T011

**Qualify current receipt and two-leg screens across the required UI matrix — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t026) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S02-T012

**Verify complete conservation, canonical identity and bounded coherent reads — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t027) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S02-T013

**Validate both P08 sprints and downstream transfer interfaces — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t028) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S02-T014

**Reconcile both sprints, phase acceptance and resumable records — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t029) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p08-s02---in-transit-stock-and-destination-receiving"></a>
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
<a id="7-sprint-integration-and-verification"></a>
<a id="8-sprint-exit-acceptance"></a>
<a id="9-deliverables-and-downstream-handoff"></a>
<a id="10-risks-decisions-blockers-and-records"></a>

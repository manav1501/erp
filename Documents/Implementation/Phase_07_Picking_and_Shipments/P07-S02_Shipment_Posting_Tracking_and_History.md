# P07-S02 - Shipment posting, tracking and history

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S08
> Updated: 2026-12-10 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P07-S02-T001](#p07-s02-t001) | Establish actual Picked-source and posting-platform readiness | DONE | [P14-S08-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t016) |
| [P07-S02-T002](#p07-s02-t002) | Integrate exact shipment, tracking and history contracts | DONE | [P14-S08-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t017) |
| [P07-S02-T003](#p07-s02-t003) | Implement atomic full own-reservation shipment posting | DONE | [P14-S08-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t018) |
| [P07-S02-T004](#p07-s02-t004) | Deliver immutable shipment history and linked record screens | DONE | [P14-S08-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t019) |
| [P07-S02-T005](#p07-s02-t005) | Deliver full shipment review, tracking and safe dispatch consumer | DONE | [P14-S08-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t020) |
| [P07-S02-T006](#p07-s02-t006) | Integrate consumed commitments and historical source consumers | DONE | [P14-S08-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t021) |
| [P07-S02-T007](#p07-s02-t007) | Prove atomic shipment faults and terminal race outcomes | MIGRATED | [P14-S08-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t022) |
| [P07-S02-T008](#p07-s02-t008) | Qualify shipment accepted identity and uncertain-outcome recovery | MIGRATED | [P14-S08-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t023) |
| [P07-S02-T009](#p07-s02-t009) | Qualify shipment scope, current eligibility and historical access | MIGRATED | [P14-S08-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t024) |
| [P07-S02-T010](#p07-s02-t010) | Verify shipment screens across current browser and assistive matrix | MIGRATED | [P14-S08-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t025) |
| [P07-S02-T011](#p07-s02-t011) | Prove zero identity, legal archive and retained shipment history | MIGRATED | [P14-S08-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t026) |
| [P07-S02-T012](#p07-s02-t012) | Verify conservation, receive-to-ship prefix and bounded reads | MIGRATED | [P14-S08-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t027) |
| [P07-S02-T013](#p07-s02-t013) | Validate P07 and M3 contribution with downstream interfaces | MIGRATED | [P14-S08-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t028) |
| [P07-S02-T014](#p07-s02-t014) | Reconcile both P07 sprints, phase exits and resumable records | MIGRATED | [P14-S08-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t029) |

## 6. Atomic tasks

### P07-S02-T001

**Establish actual Picked-source and posting-platform readiness**

- [x] P07-S02-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Complete strict fulfillment contracts and shared sales posting owners with same-session commitment validation, scoped reads and immutable effects. Workspace typecheck, production build and targeted lint PASS; runtime qualification remains P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t016) |

#### 1. Objective and scope

Assess the actual S01 normal Picked/full own-reservation/same return-cancellation handoff and the consumed P04/P02/P03 safety platform before shipment work. Produce a precise readiness map; no missing runtime capability is inferred from authored plans or foundation models.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Establish actual Picked-source and posting-platform readiness | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-003/004 supporting; FR-SAL-003/004; NFR-005/012/018; AS-018-C07 |
| Outside/current-to-later boundary | T002 contracts can proceed within actual safe readiness; normal runtime consumers require verified S01/P04/P02/P03 capabilities, not an assumed task status. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003/004 supporting; FR-SAL-003/004; NFR-005/012/018; AS-018-C07 | P07 §§4-6/12; master §7.8; schedule P07-S01→P07-S02/SG-04; S01-T013/T014; D19/20/29-31; protocol startup | Assess the actual S01 normal Picked/full own-reservation/same return-cancellation handoff and the consumed P04/P02/P03 safety platform before shipment work. Produce a precise readiness map; no missing runtime capability is inferred from authored plans or foundation models. | P07-S02-T001-AC-001, P07-S02-T001-AC-002, P07-S02-T001-AC-003 | T002 contracts can proceed within actual safe readiness; normal runtime consumers require verified S01/P04/P02/P03 capabilities, not an assumed task status. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| S01-T013/T014/P04/P02/P03 actual capability and P01 foundation records | before action | Readiness/contract review may assess a producer gap; dependent runtime domain actions require actual normal Picked/full own set/same return-cancel/current security/control/accepted platform | P01 local foundation recorded; normal P07 runtime proof absent | Assess precise missing dependency, not an assumed requirement to pass before starting its own readiness review | Continue safe assessment/contracts; gate affected runtime consumer, no raw positive state/engine |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/Implementation/Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md | Existing14 planned tasks, all NOT STARTED at inspection | Inspect actual normal Picked/return interface and real T013/T014 evidence before runtime consumer | S01 remains actual prerequisite, not schema-only future state |
| backend/src/modules/sales/models/; backend/src/modules/inventory/models/; backend/src/infrastructure/database/ | Present foundation models/Core primitives; operational services not observed | Inspect actual source/own-set/accepted identity/genuine control/current security producer | P04/P06/S01 owners; no duplicate engine |
| backend/tests/support/replicaSet.ts; Documents/Implementation/Evidence/README.md | Existing foundation harness/policy | Verify safe owned synthetic targets/manifests/budgets/quiescent cleanup and browser/AT resources | No DB/operator/seed/reset executed by readiness review |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions, Git/worktree/status, assigned scope and writers; read phase/S01/master/schedule/protocol/current controls, preserving unrelated changes.
2. Inspect actual normal Confirmed→Picked producer, frozen full source/own active set, current revision and exact return-cancel service/UI, accepted-key lookup and current/read-versus-recorded semantics. Verify evidence corresponding to S01-T013/T014 rather than checkbox alone.
3. Inspect consumed P04 same-client/session/control/accepted/effect runner and P02/P03 security/master/relationship services. P01 local runner/models/harness PASS does not prove operational shipping or protected owner readiness.
4. Verify normal legal stock fixture from guarded opening or actual P05 receipt, isolated real replica/browser/AT resources and manifests/scripts. Do not add P05 as universal hard entry or create positive H/R/Picked rows directly.
5. Record exact usable interface or missing capability/affected task in existing executing records; independent contract/readiness work may proceed, dependent runtime admission stays gated.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T001-AC-001 | Producer readiness distinguished from authoring: Inspect actual S01 handoff/source and qualifying evidence | Normal Picked/full own set/same complete return-cancel owner and original source/result interface established or precisely missing; no plan/model/raw future-state counts as proof | P07-ENTRY-003/004; S01-T013/T014 | P07-S02-T001-VERIFY-001 |
| P07-S02-T001-AC-002 | Safe execution context: Assess actual manifests, isolated target and consumed shared services | Current authorized scope/writer/security/control/effect/fixture/resource readiness mapped; missing producer blocks only affected runtime consumer | NFR-012; P07 §§4/6; SG-04 | P07-S02-T001-VERIFY-002 |
| P07-S02-T001-AC-003 | Honest existing foundation result: Review P01 local evidence and current records | Preserve recorded local PASS/DEC-021 caveat; no reset or blanket P06/P07 qualification; future source/native-host/restore branches remain explicit | AS-018-C07; protocol | P07-S02-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t016). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S02-T002

**Integrate exact shipment, tracking and history contracts**

- [x] P07-S02-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Complete strict fulfillment contracts and shared sales posting owners with same-session commitment validation, scoped reads and immutable effects. Workspace typecheck, production build and targeted lint PASS; runtime qualification remains P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t017) |

#### 1. Objective and scope

Integrate the exact shipment input/output, nullable tracking, immutable persisted model and named source/effect constraints in canonical sales/inventory/shared owners. This bounded contract outcome supplies actual posting/history/form consumers without redefining schemas or claiming shipment success.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate exact shipment, tracking and history contracts | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-003/004; FR-SAL-004; BR-003/004/006/018/019/023/025; NFR-004/009 |
| Outside/current-to-later boundary | T003 consumes persisted/wire identity; T004 history and T005 form consume exact read/nullable tracking contracts. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003/004; FR-SAL-004; BR-003/004/006/018/019/023/025; NFR-004/009 | D20 §§6-7/10-12; D29 §§4/7.2/9.1-9.3/13/15-18; D30 §§1-6/10/13-14; D31 §§5-8/10.3/14-18 | Integrate the exact shipment input/output, nullable tracking, immutable persisted model and named source/effect constraints in canonical sales/inventory/shared owners. This bounded contract outcome supplies actual posting/history/form consumers without redefining schemas or claiming shipment success. | P07-S02-T002-AC-001, P07-S02-T002-AC-002, P07-S02-T002-AC-003 | T003 consumes persisted/wire identity; T004 history and T005 form consume exact read/nullable tracking contracts. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T001 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| S01-T013/T014/P04/P02/P03 actual capability and P01 foundation records | before action | Readiness/contract review may assess a producer gap; dependent runtime domain actions require actual normal Picked/full own set/same return-cancel/current security/control/accepted platform | P01 local foundation recorded; normal P07 runtime proof absent | Assess precise missing dependency, not an assumed requirement to pass before starting its own readiness review | Continue safe assessment/contracts; gate affected runtime consumer, no raw positive state/engine |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/sales/; packages/contracts/src/index.ts | Common package present; sales contracts planned/reuse actual S01 | Strict Expected+trackingReference nullable ship input; finite Shipment/PostedShipmentRow/history/result contracts | Express/controller, read mappers and React consumers |
| backend/src/modules/sales/models/shipment.model.ts; salesOrder.model.ts; salesOrderEvent.model.ts | Present P01 models, inspect actual completeness | Exact immutable shipment, terminal source/stamps/event and bounded links/arrays | One canonical sales owner; no top-level fulfillment model |
| backend/src/modules/inventory/models/reservation.model.ts; stockMovement.model.ts; postingOperation.model.ts | Present canonical owners | Exact whole terminal own rows and independent movement/action/key/source uniqueness | No new ledger/reservation schema/TTL/pending claim |
| packages/contracts/tests/; backend/tests/integration/ schema/index checks | Existing/planned targeted layers | Meaningful exact input/BSON/response bounds/runtime exports/index assertions | Actual positive shipping producer remains T003 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read D29/D30/D31 exact required/null/scalar/bounds/state/result contracts and inspect current exports/models/setup; reconcile material discrepancy in owning specification before dependent implementation.
2. Export strict ship input Expected+{trackingReference:Text(120)|null}; all members required unless marked optional. UI absence maps null; missing member, non-null blank, invalid Unicode/control/line breaks/type/extra quantity/bin fields reject under D30.
3. Reuse canonical immutable shipment/source/event/own reservation/movement/operation definitions with100 source lines/200 total allocations and bounded results. Shipment snapshots derive full source and required exact prices/units/address/currency, never arbitrary request objects.
4. Inspect/install only missing owned constraints using existing setup policy: uq_shipments_order, uq_shipments_operation, action-key/single-source-action, independent movement source-effect, event sourceRevision/operation, reference and applicable seed/read indexes. No automatic destructive reset.
5. Verify strict finite schemas, selected BSON/nullable/stamp/embedded identity/precision and runtime package exports at appropriate isolated layers. No mutable shipment Draft/delivery/tracking-edit/returns state or competing model.
6. Bind exact consumer interface and remaining actual posting/read/UI ownership; contract checks do not qualify whole shipping.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T002-AC-001 | Strict nullable tracking input: Validate absent business tracking, valid supplied text and invalid wire variants | Explicit null and normalized1-120-code-point text valid; missing key/nonnull blank/invalid Unicode/control/line break/extra overrides reject; required revision/scalars exact | D30 §§1-6/10; D20 §6 | P07-S02-T002-VERIFY-001 |
| P07-S02-T002-AC-002 | Canonical immutable identity and constraints: Inspect actual validators/indexes and bounded record/result examples | Single canonical shipment/source/own-row/effect/event/accepted ownership, exact named keys/options and100/200 bounds; no TTL/pending claim/partial reservation counter | D29 §§7.2/9/13/15-18; BR-025 | P07-S02-T002-VERIFY-002 |
| P07-S02-T002-AC-003 | Exact snapshots, numeric types and exports: Use finite source-derived shipment/row DTO across API/web package boundary | Selected integer quantities/minor amounts/revisions/nulls/BSON conversion and required snapshots retained; runtime/type exports work, contract pass not business shipment evidence | BR-003/004/006; D04 §7; D29/D30 | P07-S02-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t017). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S02-T003

**Implement atomic full own-reservation shipment posting**

- [x] P07-S02-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Complete strict fulfillment contracts and shared sales posting owners with same-session commitment validation, scoped reads and immutable effects. Workspace typecheck, production build and targeted lint PASS; runtime qualification remains P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t018) |

#### 1. Objective and scope

Implement actual normal sales.ship in the existing sales coordinator. Commit complete own reservation consumption, corresponding H/R deductions, one immutable shipment, negative physical contributions, source/event and accepted identity as one guarded outcome.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement atomic full own-reservation shipment posting | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-003; BR-011/018/019/021/022/023/024/025; NFR-005/009; AS-006-C04 |
| Outside/current-to-later boundary | T004 consumes actual accepted source/shipment/history; T005 integrates actual safe review consumer only after full transaction/result/read capability exists. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003; BR-011/018/019/021/022/023/024/025; NFR-005/009; AS-006-C04 | D20 §§6-7/9/12; D29 §§7.2/9/13/15-18; D30 §10; D31 §§4-8/10.3/14-18 | Implement actual normal sales.ship in the existing sales coordinator. Commit complete own reservation consumption, corresponding H/R deductions, one immutable shipment, negative physical contributions, source/event and accepted identity as one guarded outcome. | P07-S02-T003-AC-001, P07-S02-T003-AC-002, P07-S02-T003-AC-003, P07-S02-T003-AC-004 | T004 consumes actual accepted source/shipment/history; T005 integrates actual safe review consumer only after full transaction/result/read capability exists. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T002 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| T004 actual history/read and T005 safe review | before action | Normal producer service may develop/test in isolated owned composition, but general Confirm shipment admission waits for complete result/read/lookup/journal/current-security/outcome consumer | NOT RUN | Earn producer and later consumer without requiring their future PASS before producer implementation | No public test bypass/stub/temporary partial stock writer; full source/effect contract from first action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.routes.ts; sales.controller.ts; sales.service.ts | Planned representative files, reuse actual S01/P06 equivalents | POST /sales-orders/:id/shipments normal protected sales.ship coordinator | One source owner and same cancellation boundary |
| backend/src/modules/inventory/ canonical stock/reservation/movement/accepted primitives | Models present, actual P04 protocols prerequisite | Group exact own quantities, checked current H/R/whole row/source transitions/effect insert | No direct balance patch or second engine |
| backend/src/modules/sales/models/shipment.model.ts; salesOrder.model.ts; salesOrderEvent.model.ts | Existing canonical models | Complete stable shipment/line/alloc/source/event/operation linkage in same caller transaction | Immutable posted facts; no draft shipment stub |
| backend/tests/integration/sales.shipment.test.ts; backend/tests/unit/ | Planned actual normal producer cases | Normal opening/receipt→confirm→pick→ship, independent own/O2 H/R/effects/replay/failure | No raw positive Shipped/consumed/accepted fixture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual current source/cancel/inventory/public services and Core runner. Generate stable operation/shipment/line/event/movement IDs once per reviewed intent and use one transaction session sequentially.
2. Validate current auth/origin/CSRF/safe key/body/source; matching accepted preflight precedes new state/master/revision rejection under D31. For new ship acquire genuine selected user/workspace/currency/master/balance/source/own-row controls in canonical order, then recheck current Picked/original revision/full frozen destination/source facts.
3. Load and compare entire original own active reservation set to full saved line/allocation/bin/balance quantities; check local invariants/current grouped totals. H without matching own set insufficient; do not require free A>=own quantity or pre-confirmation balance review revision, clamp totals or reallocate.
4. Conditionally reduce each affected H/R by grouped own q with exact matched/modified checks and selected stock freshness advance; consume only those whole rows with this operation stamp. Preserve every other order's commitment.
5. Create one full immutable source-derived shipment with required recorded price/unit/destination/location and tracking/null; append one negative movement per shipment allocation, source=shipment/sourceLineId=shipment line/contributionId=original allocation/leg shipment/type salesShipment and exact remaining D29/31 fields.
6. CAS SO Picked→Shipped/original revision once with shipmentId/trusted stamp, append one consume/full-plan/shipment event, insert accepted operation last. All required balance/reservation/shipment/source/movement/event/use/control/identity facts commit together or abort together; no external physical/carrier action in callback.
7. Return201 accepted summary/Location actual shipment only after known acceptance. Original-key replay stable; fresh terminal repeat rejects under exact ALREADY_POSTED/STATE rules, no alias. Diagnostics after known commit cannot unaccept.
8. Verify normal O1/O2 and all-own A0, full multi-bin/product conservation, strict invalid-state/own-set negatives and targeted rollback/replay. General form admission waits for T004/T005 actual read/recovery consumer; T007/T008 broaden required fault/race/ambiguity proof.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T003-AC-001 | Full own quantity/effect outcome: Normal H10/O1R4/O2R2, O1 Picked then full shipment | H6/R2/A4, O1 consumed/O2 active; one shipment/SO Shipped/stamp/revision/event/accepted result and exact per-allocation negative4; all source/IDs/snapshots agree | AS-006-C04; BR-011; V31-07 | P07-S02-T003-VERIFY-001 |
| P07-S02-T003-AC-002 | Owned zero-free stock and current facts: Normal H4/R4/A0 own-full source; separate intact own set after unrelated legal balance revision change | Full ship4 accepts→H0/R0/A0 without free-A/old confirm-review gate/new allocator; wrong/missing/other-order/terminal set rejects fully even if H sufficient | D20 §7.2; D31 §10.3 | P07-S02-T003-VERIFY-002 |
| P07-S02-T003-AC-003 | Complete atomic accepted identity: Inject required record failure or replay same original accepted key | Definite abort no partial stock/row/source/shipment/effect/event/identity; original stable replay no extra deduction/event/control/material write, fresh source repeat cannot alias | BR-021/023/025; V31-01/05 | P07-S02-T003-VERIFY-003 |
| P07-S02-T003-AC-004 | No unsupported new transition: New ship Draft/Confirmed/Cancelled or partial/split/alternate bin/client price/quantity override; new cancel Shipped | Exact typed rejection and no effect for that attempt; full valid normal Picked only; shipped history immutable, no reverse/returns/delivery/partial state | AS-006-C05; D20 §7.3; D30 §10 | P07-S02-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t018). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S02-T004

**Deliver immutable shipment history and linked record screens**

- [x] P07-S02-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Immutable posted history and shipment detail show recorded commercial/destination/tracking facts, scoped source/context/movement links and stale/error states. Workspace typecheck, production build and targeted lint PASS; qualification/evidence remain P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t019) |

#### 1. Objective and scope

Deliver actual protected posted-shipment list/detail and source/customer navigation, extending the existing fulfillment history view. Read immutable posted snapshots and exact finite projections; Ready to ship queues remain source-state reads and do not create shipment stubs.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver immutable shipment history and linked record screens | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-004; FR-SAL-004; BR-006/018/019; NFR-003/006/009/017; AS-009-C01/C02/C05; AS-017-C05 |
| Outside/current-to-later boundary | T005 can link actual accepted detail/source/history; T006 integrates consumed commitments/current caches and T011 verifies normal legal post-ship archive snapshots. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-004; FR-SAL-004; BR-006/018/019; NFR-003/006/009/017; AS-009-C01/C02/C05; AS-017-C05 | D15 history; D20 §§6/10-12; D29 §§9/13/15.2; D30 §§4-5/10/14-15; D28 route register; D31 §16.1 | Deliver actual protected posted-shipment list/detail and source/customer navigation, extending the existing fulfillment history view. Read immutable posted snapshots and exact finite projections; Ready to ship queues remain source-state reads and do not create shipment stubs. | P07-S02-T004-AC-001, P07-S02-T004-AC-002, P07-S02-T004-AC-003 | T005 can link actual accepted detail/source/history; T006 integrates consumed commitments/current caches and T011 verifies normal legal post-ship archive snapshots. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T002 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T003 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.queries.ts; sales.mapper.ts; sales.routes.ts; sales.controller.ts | Planned/reuse S01 queues and current source/event readers | GET /shipments?view=history and /shipments/:id, exact finite scope/snapshot/date/query behavior | Canonical shipment read owner |
| frontend/src/pages/sales/ShipmentsPage.tsx; ShipmentDetailPage.tsx; frontend/src/features/sales/ | Planned/reuse S01 wrapper and shared sales feature | Actual /app/shipments History and /app/shipments/:shipmentId, safe source/customer/movement links | No tracking edit/delete/delivery controls |
| Existing customer/order/history/context consumers; frontend/src/app/router/AppRouter.tsx | Inspect current wrappers/routes before new file | Readable recorded context and linked current scoped facts, route/filter state and all read states | No private projection in demo caches |
| backend/tests/integration/; tests/e2e/; frontend/tests/ | Planned normal accepted history/read/navigation checks | Exact filters/search/sort/date/page/full metadata/snapshots/immutability/empty/unavailable | T010/T011 broaden actual UI/query workload |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Compose normal T003 accepted shipment history/detail with scope on all customer/SO/product/bin/warehouse/movement/result joins. Use exact Shipment/PostedShipmentRow projections and separately bounded events, no raw model serialization.
2. History view accepts exact ShipmentHistoryQuery q/customerId/warehouseId/salesOrderId/D(postedAt), posted-at descending/stable shipment ID. Search literal shipment/SO reference only; queue filters remain shipDate and source states, no invented tracking/address search.
3. Use exact normalized query, default25/max100,1-based pages/full matching meta and successful empty out-of-range. Posting UTC interval uses inclusive start/exclusive end and documented workspace-timezone date control conversion, distinct from planned date-only shipDate.
4. Wire actual History/detail/source/customer/context links and loading/empty/filter/error/stale read states before shipment form success links are exposed. Display tracking safely as immutable text/absence, not executable markup/link/carrier status.
5. Preserve confirmed source customer/address/unit/price/currency/location facts after lawful master/default/address changes; show current labels separately and retain later legal archive readability. No current-default refresh/resnapshot/financial invoice.
6. Verify normal source/shipment/physical links and exact filters/date/page/security/immutable methods in API and actual browser. Read response is one coherent bounded observation per D31; next page/refetch new observation, no held review transaction.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T004-AC-001 | Actual posted history/query semantics: Normal multiple posted shipments and exact reference/customer/warehouse/source-SO/date/page variants | Only authorized actual posted records, stable posted-at order and full finite meta/defaults/empty-page semantics; no queue stubs/tracking query/foreign joins | FR-FUL-004; D20 §10; D30 §5 | P07-S02-T004-VERIFY-001 |
| P07-S02-T004-AC-002 | Complete retained record and links: Normal shipment with recorded destination/price/unit/bin; lawful subsequent master/default/address changes | Immutable recorded facts/nullable tracking/actor/time and SO/customer/movement/operation lineage remain readable, current labels separate; required success links resolve | AS-009-C01/C02/C05; AS-017-C05 | P07-S02-T004-VERIFY-002 |
| P07-S02-T004-AC-003 | Immutable readable safe surface: Attempt shipment edit/delete/cancel/tracking edit/unsupported method; failed read/foreign ID | Exact30 safe denial/no business effect, no false empty/zero or raw private data; real read views accessible, tracking display inert | BR-018; NFR-003/009/017; D30 | P07-S02-T004-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t019). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S02-T005

**Deliver full shipment review, tracking and safe dispatch consumer**

- [x] P07-S02-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Full shipment review keeps tracking/checklists private in memory, freezes submitted intent, retains unresolved outcomes and settles late acceptance before another dispatch. Workspace typecheck, production build and targeted lint PASS; qualification/evidence remain P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t020) |

#### 1. Objective and scope

Integrate the normal Picked full-shipment review and optional business tracking with actual protected posting/history/accepted lookup and shared operation coordinator. Qualify current per-consumer safety before enabling Confirm shipment.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver full shipment review, tracking and safe dispatch consumer | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-003/004; BR-011/023; NFR-006/007/008; AS-006-C04; AS-005; AS-017-C07-C10 |
| Outside/current-to-later boundary | T006 completes all affected current read/cache/history consumers; T007-T012 qualify actual shipping-specific races/recovery/security/browser/conservation before sprint/phase exit. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003/004; BR-011/023; NFR-006/007/008; AS-006-C04; AS-005; AS-017-C07-C10 | D20 §§6/9/11; D07/08/13/26/27/28; D30 §§1-6/10/13-14; D31 §16; P07-GATE-005/006; SG-04 | Integrate the normal Picked full-shipment review and optional business tracking with actual protected posting/history/accepted lookup and shared operation coordinator. Qualify current per-consumer safety before enabling Confirm shipment. | P07-S02-T005-AC-001, P07-S02-T005-AC-002, P07-S02-T005-AC-003 | T006 completes all affected current read/cache/history consumers; T007-T012 qualify actual shipping-specific races/recovery/security/browser/conservation before sprint/phase exit. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T003 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T004 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/sales/SalesOrderShipPage.tsx; frontend/src/features/sales/ | Planned documented /app/sales-orders/:salesOrderId/ship wrapper/feature; reuse actual equivalent | Complete source-derived read-only quantity/bin/destination/price review and temporary tracking form | No partial/alternate-bin/edit snapshot fields |
| frontend/src/ shared operation coordinator/access/query owners | Actual P04/P06/S01 consumer foundation required | Frozen original revision/key/tracking body in memory; minimal journal/lookup/epoch/accepted-vs-current feedback | No second coordinator/store/persistent private body |
| backend/src/modules/sales/; packages/contracts/src/sales/ | T002-T004 actual strict action/result/read owners | Bind real201/Location/Problem Details/current source/history to normal review | No mocked ready source or fixture accepted response in production |
| tests/e2e/; frontend/tests/ | Planned normal source/form/API/storage/lifetime cases | Tracking null/supplied/dirty/refetch, full review and safe accepted/unknown before admission | T008/T010 complete broad recovery/current browser matrix |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read complete current Picked/frozen source/own set and original source revision; show full warehouse/customer/destination/products/units/quantities/bins/prices. Quantity/locations/destination immutable; shipDate context not timer or actual posting timestamp.
2. Use RHF/shared strict schema for temporary plain tracking, explicit blank→null. Normalize valid supplied text per30, show safe field errors; don't omit required trackingReference or persist input/address/review checklist.
3. At explicit reviewed submit freeze exact Expected+tracking body/key/source/epoch in memory. Write/validate mandatory minimal marker before Fetch, mutation retry:false/networkMode always/local duplicate guard, no offline/reconnect/resume automatic dispatch.
4. Integrate actual normal source/API/accepted lookup/result/history, current CSRF/origin/security and exact accepted/rejected/unknown state before enabling action. T008 later broad fault cases do not postpone this base safety gate. Use isolated normal producer composition to develop/qualify, no public bypass or placeholder success.
5. Record known acceptance before asynchronous invalidation and link actual detail/source/history. Accepted-refresh-failed stays accepted with separate stale/current read warning; old recorded result never overwrites newer current source. Unknown uses bounded read-only lookup/explicit surviving-original replay only.
6. Keep safe Close view/Escape/persistent unresolved status/one announcement; close or Fetch abort is not stock/business cancellation. Retain S01 return-cancel entry only when current Picked and no conflicting local intent; no blind repeated physical send/return/new key after uncertainty.
7. Verify actual normal tracking-null/supplied success, invalid text, dirty input/refetch/stale revision, duplicate/offline, loss/close/reload/current access and accepted-refresh failure. Invalidate source/queues/shipment/customer/reservations/inventory/movements/dashboard-report/archive contexts via actual authoritative readers.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T005-AC-001 | Complete normal full review and optional tracking: Normal Picked source with absent business tracking or valid supplied text, explicit review/submit | Exact full source read-only, null/supplied wire correct; accepted one201 result/actual detail/source links and full stock effect once; no partial input/repricing/resnapshot/carrier behavior | AS-006-C04; D20 §6; D30 §10 | P07-S02-T005-VERIFY-001 |
| P07-S02-T005-AC-002 | Original revision/body and safe admission: Dirty tracking plus background refetch/stale source/duplicate click/offline/reconnect | No silent overwrite/rebase/auto dispatch; original reviewed revision/key/body preserved, current actual source/API/marker/security/lookup/outcome qualified before enabled submit | P07-GATE-005/006; SG-04; AS-017-C07/C08 | P07-S02-T005-VERIFY-002 |
| P07-S02-T005-AC-003 | Accepted, uncertain and close outcomes: Actual acceptance with refresh failure, lost response, close/unmount/reload/body loss | Known acceptance before refresh, correct historical summary/current source; uncertainty survives and rechecks safely, lost body not reconstructed/new-key guessed; no repeat physical dispatch/return or false rollback | AS-005; AS-017-C07-C10; V34-19 | P07-S02-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t020). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S02-T006

**Integrate consumed commitments and historical source consumers**

- [x] P07-S02-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Consumed commitment history, SO shipment/preparation facts, historical pick lists, queue transitions and affected cache/context consumers are connected. Workspace typecheck, production build and targeted lint PASS; qualification/evidence remain P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t021) |

#### 1. Objective and scope

Complete actual Shipped source, consumed reservation, shipment/physical history and customer/order/context readers with the correct cache invalidation. Preserve accepted pick/ship historical meaning separately from current terminal source and immutable snapshots.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate consumed commitments and historical source consumers | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-SAL-003/004 completion contribution; FR-FUL-004; BR-006/018/019; NFR-009/017; AS-009-C01/C02/C05; AS-017-C05 |
| Outside/current-to-later boundary | T007/T008 consume actual terminal source for fault/race/recovery; T011 current zero/archive/history and T012 full phase/M3 contribution remain required. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003/004 completion contribution; FR-FUL-004; BR-006/018/019; NFR-009/017; AS-009-C01/C02/C05; AS-017-C05 | D15/17/19/20 §§10-12; D29 §§7.2/9/13; D30 finite source/event/result/movement queries; D07 invalidation | Complete actual Shipped source, consumed reservation, shipment/physical history and customer/order/context readers with the correct cache invalidation. Preserve accepted pick/ship historical meaning separately from current terminal source and immutable snapshots. | P07-S02-T006-AC-001, P07-S02-T006-AC-002, P07-S02-T006-AC-003 | T007/T008 consume actual terminal source for fault/race/recovery; T011 current zero/archive/history and T012 full phase/M3 contribution remain required. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T003 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T004 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T005 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.queries.ts; sales.mapper.ts; canonical inventory read public interface | Existing/planned source/event/current shipment readers | Whole active/consumed rows, terminal source, full shipped event/negative movement/accepted result lineage | No event-as-movement or deletion/recycling |
| frontend/src/pages/sales/; frontend/src/features/sales/; current customer/inventory/context consumers | Actual current S01/T004/T005 consumers required | Source/customer/history links, queue removal, current stock/reservation/movement/cache refresh | No optimistic stock math or old result overwriting terminal status |
| backend/tests/integration/; tests/e2e/ | Planned normal terminal read/cache/history regressions | Normal prior pick replay after ship, null/supplied tracking and refresh/read faults | No raw Shipped/consumed fixture proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Produce source through actual normal confirm→pick→ship. Verify original frozen plan/confirmed/picked stamps remain and matching reservations retain terminal consumed stamp/identity rather than disappearing or acquiring partial remaining counters.
2. Read SO Shipped/shipmentId/shipped provenance, one shipped consume/full-plan/shipment event, actual negative per-allocation physical contributions and bounded accepted summary under exact scope. Picking/release/reserve events remain separate nonphysical timeline entries.
3. Integrate actual source→shipment→customer/history/movement/product/bin links and queue transitions: Picked exits Ready to ship; History contains actual immutable shipment. Historical pick list remains readable for Shipped source.
4. Invalidate all actual affected queries after accepted shipment: SO/detail/timeline/queues, shipment/customer history, matching own commitments, bin/product inventory/movements/dashboard/reports and archive blockers. Existing read failure stays unavailable, no zero or client-derived balance.
5. Replay original accepted pick and ship after normal shipment/current metadata change. Preserve accepted historical source status/result without stale Picked/full DTO write to current Shipped cache; current projection refreshed separately.
6. Verify retained source/unit/price/address/bin/actor/time and scoped links after valid edits; T011 proves legal physical clearance/archive and zero identity with real shipment producer. Run current read/cache/API/browser assertions and bind exact evidence.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T006-AC-001 | Actual terminal lineage and queue membership: Normal Picked full shipment | Shipped source/full original plan/stamps, own consumed rows, shipped event/shipment/physical contributions/accepted links coherent; no active queue membership or stub, retained historical pick list readable | FR-SAL-004; FR-FUL-004; AS-009-C02; D29 | P07-S02-T006-VERIFY-001 |
| P07-S02-T006-AC-002 | Truthful affected cache invalidation: Known accepted shipment then normal refresh or injected read failure | Actual source/customer/stock/commitment/movement/history contexts refresh; acceptance survives read failure and failed read not zero; no optimistic decrement or incomplete page sum | D07; NFR-017; AS-017-C05 | P07-S02-T006-VERIFY-002 |
| P07-S02-T006-AC-003 | Historical result versus current state: Original accepted pick/ship replay after source Shipped and metadata/default changes | Original accepted summary stable/no duplicate effects or material controls; current source remains Shipped, recorded snapshots unchanged, linked history authorized and current labels supplemental | BR-006/023; AS-005; AS-009-C01/C05 | P07-S02-T006-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t021). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S02-T007

**Prove atomic shipment faults and terminal race outcomes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t022) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S02-T008

**Qualify shipment accepted identity and uncertain-outcome recovery — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t023) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S02-T009

**Qualify shipment scope, current eligibility and historical access — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t024) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S02-T010

**Verify shipment screens across current browser and assistive matrix — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t025) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S02-T011

**Prove zero identity, legal archive and retained shipment history — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t026) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S02-T012

**Verify conservation, receive-to-ship prefix and bounded reads — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t027) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S02-T013

**Validate P07 and M3 contribution with downstream interfaces — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t028) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S02-T014

**Reconcile both P07 sprints, phase exits and resumable records — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t029) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p07-s02---shipment-posting-tracking-and-history"></a>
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

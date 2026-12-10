# P07-S01 - Pick queue, pick lists and Picked-order cancellation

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
| [P07-S01-T001](#p07-s01-t001) | Establish actual P06 and stock-platform readiness | DONE | [P14-S08-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t001) |
| [P07-S01-T002](#p07-s01-t002) | Integrate exact pick and return contracts in canonical owners | DONE | [P14-S08-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t002) |
| [P07-S01-T003](#p07-s01-t003) | Deliver scoped fulfillment queues and complete pick-list reads | DONE | [P14-S08-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t003) |
| [P07-S01-T004](#p07-s01-t004) | Implement atomic full preparation on the existing sales coordinator | DONE | [P14-S08-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t004) |
| [P07-S01-T005](#p07-s01-t005) | Complete same-owner Picked return cancellation and real review UI | DONE | [P14-S08-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t005) |
| [P07-S01-T006](#p07-s01-t006) | Deliver full preparation review and safe Mark picked consumer | DONE | [P14-S08-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t006) |
| [P07-S01-T007](#p07-s01-t007) | Integrate real Picked and returned source history consumers | DONE | [P14-S08-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t007) |
| [P07-S01-T008](#p07-s01-t008) | Qualify preparation and return atomic faults and legal races | MIGRATED | [P14-S08-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t008) |
| [P07-S01-T009](#p07-s01-t009) | Qualify original-intent recovery and action lifetimes | MIGRATED | [P14-S08-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t009) |
| [P07-S01-T010](#p07-s01-t010) | Verify current scope, admission and cleanup constraints | MIGRATED | [P14-S08-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t010) |
| [P07-S01-T011](#p07-s01-t011) | Qualify current screens across required browser and assistive matrix | MIGRATED | [P14-S08-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t011) |
| [P07-S01-T012](#p07-s01-t012) | Verify coherent stock/history reads and bounded workload | MIGRATED | [P14-S08-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t012) |
| [P07-S01-T013](#p07-s01-t013) | Validate preparation and cancellation handoff to shipment sprint | MIGRATED | [P14-S08-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t013) |
| [P07-S01-T014](#p07-s01-t014) | Reconcile sprint acceptance and resumable records | MIGRATED | [P14-S08-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t014) |

## 6. Atomic tasks

### P07-S01-T001

**Establish actual P06 and stock-platform readiness**

- [x] P07-S01-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Complete strict fulfillment contracts and shared sales posting owners with same-session commitment validation, scoped reads and immutable effects. Workspace typecheck, production build and targeted lint PASS; runtime qualification remains P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t001) |

#### 1. Objective and scope

Establish the exact actual confirmed-order/own-reservation/cancellation interface, safe targets and existing implementation ownership before changing preparation. Readiness is this task's output; no pick or return effect is performed to manufacture missing producers.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001/002; FR-SAL-003/004 supporting; NFR-005/012/018; AS-018-C07 | P07 §§4-6; master §7.8; schedule P06-S02→P07-S01 and SG-04; D19 confirmation/cancellation; D20 §§3-5/8/12; D29 §§7.2/9/13/15-18; D30 §10; D31 §§4-8/10; protocol startup | Establish the exact actual confirmed-order/own-reservation/cancellation interface, safe targets and existing implementation ownership before changing preparation. Readiness is this task's output; no pick or return effect is performed to manufacture missing producers. | P07-S01-T001-AC-001, P07-S01-T001-AC-002, P07-S01-T001-AC-003 | Named next/remaining owner: T002 consumes verified source/contract readiness; independent authorized contract review can proceed while an exact runtime producer gap remains recorded. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T001-AC-001, P07-S01-T001-AC-002, P07-S01-T001-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P06-S02/P04/P02/P03 actual consumed services; P01 foundation records | before action | Readiness/contract review may assess a missing producer; actual dependent domain execution requires normal confirmed full own set, same cancel owner and current selected primitives | P01 recorded local foundation PASS only; domain proof not established | Precise missing capability may be an assessed output, not an assumption or permission to fake it | Continue safe assessment/contract work; gate only affected downstream runtime action |

#### 4. Existing implementation and expected files

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions, branch/status, assigned scope and writer ownership; read current phase/schedule/protocol and producer records without resetting concurrent P01 work.
2. Inspect actual P06 normal confirmation, complete frozen source/full active own set, cancellation service, source revision/event/read/result identity and qualifying evidence corresponding to P06-S02-T013/T014. If absent, record the exact capability/affected consumer in existing executing control records; don't implement a second engine.
3. Inspect actual P04 coordinator/control/accepted-operation/current lookup and P02/P03 current owner/workspace/CSRF/master services. Existing P01 runner/models do not prove these consumers.
4. Inspect manifests/scripts and run-owned replica/browser targets, normal opening/receipt fixture and quiescent cleanup. No stock/session/operator/seed/reset command is implied by this readiness inspection.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T001-AC-001 | Available source versus planned producer: Inspect repository/producer records and an actual normal confirmed fixture if producer-ready | Exact full source/own-set/same cancellation owner is demonstrated or precisely missing; no authored checkbox or raw H/R/Picked row is reported as readiness | P07-ENTRY-003/004; D20 §12 | P07-S01-T001-VERIFY-001 |
| P07-S01-T001-AC-002 | Safe target and scope: Prepare selected implementation/check context | Authorized writer/target, current security/prerequisites, isolated replica resources and cleanup defined; missing capability blocks only affected dependent action | P07-ENTRY-001/005/006; NFR-012 | P07-S01-T001-VERIFY-002 |
| P07-S01-T001-AC-003 | Honest current foundation baseline: Reconcile current P01 evidence and historical P07 phase snapshot | Retain P01 local foundation result and Docker/host caveat; no P06/P07 transaction/domain PASS inferred; actual evidence references safe | AS-018-C07; protocol completion | P07-S01-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t001). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S01-T002

**Integrate exact pick and return contracts in canonical owners**

- [x] P07-S01-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Complete strict fulfillment contracts and shared sales posting owners with same-session commitment validation, scoped reads and immutable effects. Workspace typecheck, production build and targeted lint PASS; runtime qualification remains P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t002) |

#### 1. Objective and scope

Make the exact bounded pick-list, pick acknowledgement and existing cancellation-return contracts available to actual sales/API/UI consumers, preserving canonical sales events and inventory reservation/accepted models. This is a bounded contract/model integration, not a claim that a business action is implemented.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001/002; FR-SAL-003/004; BR-003/006/010/012/019/023/025; NFR-004 | D20 §§3-5/8; D29 §§4/7.2/9.1/9.3/13/15-18; D30 §§1-6/10/14; D31 §§5-8/10.2/10.4 | Make the exact bounded pick-list, pick acknowledgement and existing cancellation-return contracts available to actual sales/API/UI consumers, preserving canonical sales events and inventory reservation/accepted models. This is a bounded contract/model integration, not a claim that a business action is implemented. | P07-S01-T002-AC-001, P07-S01-T002-AC-002, P07-S01-T002-AC-003 | Named next/remaining owner: T003 consumes read DTOs; T004/T005 consume exact public action contracts and canonical source/event identities. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T002-AC-001, P07-S01-T002-AC-002, P07-S01-T002-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T001 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02/P04/P02/P03 actual consumed services; P01 foundation records | before action | Readiness/contract review may assess a missing producer; actual dependent domain execution requires normal confirmed full own set, same cancel owner and current selected primitives | P01 recorded local foundation PASS only; domain proof not established | Precise missing capability may be an assessed output, not an assumption or permission to fake it | Continue safe assessment/contract work; gate only affected downstream runtime action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/sales/; packages/contracts/src/index.ts | Sales area planned; common scalars/exports already exist | Export exact PickList, InAck, Expected pick/cancel inputs, finite event/query/result DTO contracts using selected scalars | Backend route and frontend feature consumers |
| backend/src/modules/sales/models/salesOrder.model.ts; salesOrderEvent.model.ts | Existing P01 models; verify completeness against D29 | Preserve status/stamps/returns, event full acknowledgement and source revision/operation constraints | Canonical sales coordinator |
| backend/src/modules/inventory/models/reservation.model.ts; postingOperation.model.ts | Existing canonical models; inspect don't duplicate | Preserve active/terminal exact own row, immutable identity, key/source uniqueness and bounded result contract | P04 and sales action services |
| packages/contracts/tests/; backend/tests/integration/schema.validators.test.ts | Existing test roots; new targeted checks planned | Assert meaningful strict input/output/BSON/index boundaries and exports without duplicating all foundation tests | T003-T006 normal consumers |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read exact D29/D30 shapes, nullable/required members, scalar wire/BSON conversion and current package exports. Resolve any incompatible shape in the owning contract before dependent implementation, not by inventing fields.
2. Add/reuse strict shared pick-list/pick/cancel/query/event DTOs; Input quantity is canonical positive decimal string, output quantity checked safe number; exact InAck has only allocationId and quantity.
3. Inspect actual canonical source/event/reservation/operation validators/indexes; integrate only missing task-related contract pieces through owning setup policy. Pick acknowledgements live in event, Picked returns in cancellation/event; no mutable checkbox collection, new state, pending-key claim, TTL or reservation counter.
4. Keep same source-action/key identity and strict closed objects; don't add mandatory cancellation reason, bin override or another cancel endpoint.
5. Verify package runtime/type exports and relevant schema/index/input boundaries on the appropriate isolated layer; update actual affected consumers/records with bounded handoff limitations.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T002-AC-001 | Exact closed input and complete bounded DTO: Validate minimal exact pick/cancel and finite PickList/event examples | Required members/positive quantities/revisions/IDs/bounds enforced; unknown keys, fractions, zero, malformed/duplicate identity rejected per owner; no invented reason/bin/header boolean | D30 §§2-6/10/14; BR-003; NFR-004 | P07-S01-T002-VERIFY-001 |
| P07-S01-T002-AC-002 | Canonical durable identities: Inspect actual source/event/reservation/accepted validators and installed constraints | One sales source/event owner; correct stamp/returns and event sourceRevision/operation uniqueness; active/terminal whole-row and action-key/single-source-action constraints retained | D29 §§7.2/9/13/15-18; BR-025 | P07-S01-T002-VERIFY-002 |
| P07-S01-T002-AC-003 | No runtime overclaim from contract pass: Consume exports from web/API without action implementation | Runtime exports/types agree; schema pass does not claim pick/return/stock/API/UI completion and no new posting engine exists | D04 §7; D20 §12 | P07-S01-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t002). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S01-T003

**Deliver scoped fulfillment queues and complete pick-list reads**

- [x] P07-S01-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Default To pick/Ready to ship queues and complete read-only historical walking lists are connected with scoped filters and stable pagination. Workspace typecheck, production build and targeted lint PASS; qualification/evidence remain P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t003) |

#### 1. Objective and scope

Provide actual protected To pick/Ready to ship read projections and usable read-only queue/pick-list screens from the frozen source plan. Qualify current normal Confirmed/Cancelled branches now, and hand actual Picked membership integration to T007 after its normal producer exists.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001; FR-SAL-004 contribution; BR-006/019/024; NFR-003/006/009/017; AS-003-C04; AS-017-C01/C05 | D20 §§3-4/10-12; D29 §9/read indexes; D30 §§4-5/10/14-15; D28 route register; D07 scoped query state | Provide actual protected To pick/Ready to ship read projections and usable read-only queue/pick-list screens from the frozen source plan. Qualify current normal Confirmed/Cancelled branches now, and hand actual Picked membership integration to T007 after its normal producer exists. | P07-S01-T003-AC-001, P07-S01-T003-AC-002, P07-S01-T003-AC-003 | Named next/remaining owner: T004 derives preparation only from these exact saved facts; T005/T006 use complete current review; T007 qualifies actual Picked/Cancelled queue and history integration. Posted shipments/history remain P07-S02. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T003-AC-001, P07-S01-T003-AC-002, P07-S01-T003-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T002 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.routes.ts; sales.controller.ts; sales.queries.ts; sales.mapper.ts | Planned representative sales-layer files, reuse actual equivalents | Protected GET /shipments queue views and /sales-orders/:id/pick-list, source-bound finite snapshots/joins | Canonical sales reads, no shipment stub |
| frontend/src/pages/sales/ShipmentsPage.tsx; SalesOrderPickListPage.tsx | Planned route wrappers in selected layout | Actual /app/shipments queue tabs and /app/sales-orders/:salesOrderId/pick-list read screens | Shared sales feature/table/checklist components |
| frontend/src/features/sales/; frontend/src/app/router/AppRouter.tsx | Feature planned; foundation router exists | Scoped queries, URL filters/pagination, loading/empty/error/current-vs-recorded context and source links | Actual current private scope, finite demo compatibility |
| backend/tests/integration/; tests/e2e/; frontend/tests/ | Existing test roots or planned domain cases | Independent membership/full-plan/filter/scope/empty/error and usable read checks | T007 closes later actual Picked state branch |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement same-session scoped sales read composition and exact D30 FulfillmentQuery; To pick defaults Confirmed, Ready to ship fixes Picked. Preserve allowed fields/sort/date-only filters, 1-based pagination, default25/max100, exact full matching metadata and successful empty out-of-range page.
2. Implement complete bounded PickList from saved source/allocation/reservation identities and recorded facts, walking order bin code/SKU/stable IDs. Never run allocation preview/reallocate from free stock or substitute current customer address/product defaults.
3. Require workspace/parent-scoped linked IDs and exact state/read contract. Never-confirmed Draft/Cancelled receives STATE_CONFLICT; historically confirmed terminal source retains accepted plan. Missing/inconsistent commitments produces actionable unavailable/integrity/reconciliation behavior, never omitted row/zero.
4. Wire actual protected read screens/links/filters and accessible complete scrolling/grouping. Mark picked and shipping entry remain unavailable until their actual owned action consumers are qualified; do not present fake successful buttons or build S02 shipment history.
5. Verify actual normal current source reads/filtering/security and read UI. Pure typed projections for later states are labeled component/contract checks only; T007 must later execute actual normal Picked/returned source membership/history.
6. Bind assertions and remaining integration in task/phase/traceability records during execution; preserve all original source snapshots.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T003-AC-001 | Correct queue selection and filters: Normal Confirmed and never-confirmed/confirmed Cancelled source reads with documented query variants | Only exact scoped fixed-state records appear; normalized literal SO search, customer/warehouse/planned-date filters, allowed stable sort and full metadata work; read has no stock/event/key effect | FR-FUL-001; D20 §§4/10; D30 §5 | P07-S01-T003-VERIFY-001 |
| P07-S01-T003-AC-002 | Complete immutable ordered pick list: Normal confirmed multi-line/multi-bin source and legitimate master metadata/address changes | Every accepted allocation/ID/SKU/unit/bin/full quantity and recorded destination shown in exact walking order; visual grouping preserves identities; no allocator/current-default rewrite | AS-003-C04; BR-006; D20 §4.2 | P07-S01-T003-VERIFY-002 |
| P07-S01-T003-AC-003 | State, scope and unavailable distinction: Draft/historically confirmed Cancelled/foreign ID/failed commitment lookup and empty out-of-range page | Exact 30 state/non-disclosure/error envelope; retained accepted list where eligible, no foreign join detail, false empty/no commitments or missing-row repair; later normal Picked branch remains explicit T007 | D30 §§10/14; AS-010; NFR-017 | P07-S01-T003-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t003). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S01-T004

**Implement atomic full preparation on the existing sales coordinator**

- [x] P07-S01-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Complete strict fulfillment contracts and shared sales posting owners with same-session commitment validation, scoped reads and immutable effects. Workspace typecheck, production build and targeted lint PASS; runtime qualification remains P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t004) |

#### 1. Objective and scope

Implement the actual normal protected sales.pick server producer and source/event/accepted identity integration while general Mark picked UI remains gated. Real confirmed producers and current own commitments qualify preparation without any physical deduction or release.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-002; BR-010/019/021/022/023/024/025; NFR-005; AS-006-C02 | D20 §§3/5/9/12; D29 §§7.2/9.1/9.3/13/15-18; D30 §10; D31 §§4-8/10.2/14-18 | Implement the actual normal protected sales.pick server producer and source/event/accepted identity integration while general Mark picked UI remains gated. Real confirmed producers and current own commitments qualify preparation without any physical deduction or release. | P07-S01-T004-AC-001, P07-S01-T004-AC-002, P07-S01-T004-AC-003, P07-S01-T004-AC-004 | Named next/remaining owner: T005 uses this real normal Picked producer only in the isolated owned integration lane before broad UI exposure; T006 composes actual preparation review; T008/T009 finish current fault/race/recovery proof. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T004-AC-001, P07-S01-T004-AC-002, P07-S01-T004-AC-003, P07-S01-T004-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T002 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T003 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| T005/T006 action consumer integration | before action | T004 normal producer may develop in isolated owned composition; complete actual full Picked return/cancel and per-action safety before general Mark picked exposure | NOT RUN; future earned consumer gate | No reverse dependency requiring the return outcome before writing its actual producer; no broad unsafe pick promotion | Produce actual normal source in isolated harness only, no public bypass/new writer |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.routes.ts; sales.controller.ts; sales.service.ts | Planned representative owned coordinator/HTTP files | POST /sales-orders/:id/pick with strict Expected+complete InAck and sales.pick key | Actual normal producer for T005 harness and T006 UI |
| backend/src/modules/inventory/; backend/src/infrastructure/database/transactionRunner.ts; checkedPrimitives.ts | Canonical models/foundation Core present; consumed P04 protocols must be verified | Reuse current authority/master/balance/source controls, exact own-set check and bounded accepted runner | No second transaction/session/reservation engine |
| backend/src/modules/sales/models/salesOrder.model.ts; salesOrderEvent.model.ts | Present canonical persisted owners | Single source CAS/stamp/revision and immutable full acknowledgement event plus accepted result | No new mutable checkbox array or physical movement |
| backend/tests/integration/sales.pick.test.ts; backend/tests/unit/ | Planned targeted test paths, inspect actual equivalents | Normal confirm→pick, full acknowledgements, independent H/R/source/freshness/event/result assertions and negatives | No raw positive Picked/accepted fixture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual P06 coordinator/public reads and P04 action/control/accepted runner; extend those owners rather than creating a standalone preparation transaction framework.
2. Validate strict current-auth/security/key/body/source identity; reconcile matching accepted preflight before new-action state/revision/master gates under D31. For a new pick, acquire genuine required current controls in canonical order and recheck original Confirmed source/revision and complete frozen own active set.
3. Check every exact acknowledgement identity/full positive quantity and whole source-line/allocation/reservation relation. Reject partial/extra/duplicate/wrong/foreign/stale/terminal/inconsistent sets; don't compare free A against own quantity or obsolete pre-confirmation balance review revisions.
4. In one sequential caller transaction, preserve H/R/reservation lifecycle and balance business freshness; make genuine control-only balance use as selected, source CAS to Picked once, trusted stamp/revision, one picked event retaining full acknowledgements and immutable accepted operation last. Generate stable event/operation IDs once for allowed body retry.
5. Verify H10/R6/A4 and all-own H4/R4/A0 picks, actual source/event/result/index links, rejected-attempt no new effects and normal old-key replay. Required record failure aborts all provisional control/source/event effects; diagnostic failure after known commit does not unaccept.
6. Keep normal Mark picked UI promotion gated on T005 complete return path and T006 per-consumer recovery/security qualification. Use only isolated constructor-injected test composition for producer integration; no public bypass header/route, raw future source or production failpoint.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T004-AC-001 | Preparation changes only preparation: Normal legal H10/O1R4/O2R2 then full pick O1 | H10/R6/A4 and active own rows unchanged, balance stock revision unchanged, required control use advances correctly; SO Picked/stamp/revision plus one full ack event/accepted identity, no movement/shipment | AS-006-C02; BR-010/019; V31-07 | P07-S01-T004-VERIFY-001 |
| P07-S01-T004-AC-002 | Owned zero-free stock remains pickable: Normal guarded opening4→confirm4 gives H4/R4/A0; also intact own set after unrelated legal stock/release revision change | Full pick accepts without new free availability/pre-confirmation review gate/reallocation; H/R/freshness preserved and own relations remain exact | D20 §5.2; D31 §10.2 | P07-S01-T004-VERIFY-002 |
| P07-S01-T004-AC-003 | Exact complete new-action validation: Submit malformed/incomplete/duplicate/foreign/wrong/partial/stale/terminal or inconsistent own intent | Exact typed rejection and no business effect for that attempt; no dropped rows, hidden repair, overwrite, partial pick or other-order change | D20 §5; D30 §§10/14; BR-024 | P07-S01-T004-VERIFY-003 |
| P07-S01-T004-AC-004 | Atomic accepted identity: Record-write failure, same original accepted key and conflicting key body | Required failure aborts tentative source/event/control/accepted facts; matching replay preserves original stable result without another event/revision; changed ordered intent/revision/source conflicts | BR-021/023/025; V31-01/05 | P07-S01-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t004). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S01-T005

**Complete same-owner Picked return cancellation and real review UI**

- [x] P07-S01-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Picked return checklist starts unchecked and submits exact original-bin full acknowledgements through the existing cancellation owner; Draft/Confirmed behavior is retained. Workspace typecheck, production build and targeted lint PASS; qualification/evidence remain P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t005) |

#### 1. Objective and scope

Extend the existing sales cancellation service and shared cancel page to require every original-bin/full-quantity return acknowledgement for a normal Picked order. Complete this real API/UI/operation-recovery branch before allowing Mark picked admission; Draft/Confirmed cancellation retains its selected empty-return contract.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003/004 contribution; BR-010/012/019/021/022/023/024; AS-006-C01/C03; NFR-003/006/007/008 | D19 cancellation/cleanup; D20 §8; D29 §§7.2/9/13; D30 §§10/13-14; D31 §§4-8/10.4; D07/13/27/28; P06-GATE-007 and P07-GATE-003 | Extend the existing sales cancellation service and shared cancel page to require every original-bin/full-quantity return acknowledgement for a normal Picked order. Complete this real API/UI/operation-recovery branch before allowing Mark picked admission; Draft/Confirmed cancellation retains its selected empty-return contract. | P07-S01-T005-AC-001, P07-S01-T005-AC-002, P07-S01-T005-AC-003, P07-S01-T005-AC-004 | Named next/remaining owner: T006 may qualify/enable actual Mark picked only after this normal return path and shared per-action safety are usable. T008-T012 close required integrated qualifications; S02 ship/cancel remains unqualified. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T005-AC-001, P07-S01-T005-AC-002, P07-S01-T005-AC-003, P07-S01-T005-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T003 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T004 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.service.ts; sales.routes.ts; sales.controller.ts | Existing P06 cancellation owner must be reused; file representatives planned | Existing POST /sales-orders/:id/cancel admits exact Picked full return on same owner | No shipment-controller release path or new cancel endpoint |
| backend/src/modules/inventory/ canonical reservation/balance primitives | Existing model owners; actual P04/P06 services required | Exact whole own release CAS, R decrement/freshness/current controls, H preserved | Other orders untouched; no returned-stock intake |
| frontend/src/pages/sales/ shared cancellation wrapper; frontend/src/features/sales/ | P06 cancel entry planned/actual inspect; no competing return app | Extend /app/sales-orders/:salesOrderId/cancel for complete original-bin return checklist | Shared mutation coordinator, forms, safe status and operation lookup |
| backend/tests/integration/sales.cancel.test.ts; tests/e2e/ | Planned reuse/extend actual cancellation cases | Normal confirm→pick via T004→physical-return attestation→cancel API/UI plus invalid ack/security/recovery checks | Attestation is operator claim, not measured physical proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current P06 Draft/Confirmed cancellation and narrow safe same-scope archived-reference cleanup exception. Preserve canonical owner, source/event/accepted identity and empty returnAcknowledgements for those prior states.
2. Use actual T004 normal producer in isolated owned composition to reach Picked; no direct state/H/R/accepted patch. Read complete current original allocation set and source revision, and show every SKU/unit/bin/full quantity and return consequence.
3. Require explicit owner-performed return and acknowledgement for each exact allocation/full quantity. No prechecked row/header-only/partial/alternate-bin acknowledgement, mandatory reason, new role/device/partial-return state or positive return movement.
4. Under the same current-auth/key/preflight/genuine transaction boundary, revalidate Picked source/revision and exact complete own active rows. Release only those whole rows, decrement grouped R without changing H, preserve others and all frozen prior stamps/plan, persist cancellation action/returns, release event/provenance and accepted identity together.
5. Wire real shared cancel UI/coordinator: original frozen intent/revision/key in memory, minimal marker before dispatch, bounded current-authorized lookup, explicit safe original replay, epoch guards and no queued action. Qualify actual normal-source accepted/error/unknown/reload/accepted-refresh-failed behavior before enabling this form; T009 broadens required fault/lifetime coverage, not the basic safety contract.
6. Explain attestation/incomplete Confirmed preparation and multi-tab physical limitations. Conflict/unknown directs original source/operation investigation, never blindly repeat physical return, release commitments early or send a replacement key.
7. Verify independent H10/R2/A8 after O1 return/cancel and O2 preserved, event/returns/released/accepted provenance, strict invalid-set no-effect branches and Draft/Confirmed regression. Record evidence satisfying return-path-before-pick promotion.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T005-AC-001 | Complete normal Picked return and exact own release: Normal H10/O1R4/O2R2→pick O1 via T004; owner explicitly acknowledges all original returns then cancel | Cancelled retains confirmed/picked stamps/frozen plan and full return provenance; H10/R2/A8, O1 whole rows released/O2 active; release event/accepted result coherent; no movement/shipment/extra owner | AS-006-C03; D20 §8; V31-07 | P07-S01-T005-VERIFY-001 |
| P07-S01-T005-AC-002 | Strict return set and prior lifecycle contract: Partial/empty/header-only/duplicate/foreign/wrong quantity/alternate-bin/extra/stale acknowledgement; separate Draft/Confirmed normal cases | Picked invalid attempts reject with no release/new event; Draft/Confirmed require[] and keep existing behavior; no mandatory reason or new endpoint, no Shipped cancellation admission | AS-006-C01/C03; D30 §10; D31 §10.4 | P07-S01-T005-VERIFY-002 |
| P07-S01-T005-AC-003 | Actual return consumer safety before pick exposure: Use actual cancel form on T004 normal source; storage/lookup/current security/dirty/close/acceptance-refresh failures | Complete accessible explicit review, original memory intent/minimal predispatch marker, truthful accepted/unknown and safe close; no persisted private checklist/body or old-epoch result; original reconciliation avoids repeated handling | SG-04; AS-005; AS-017-C07-C10; D07/13/28/31 | P07-S01-T005-VERIFY-003 |
| P07-S01-T005-AC-004 | Same-owner integration gate: Inspect routes/call graph and required normal return evidence before enabling Mark picked | One canonical sales cancellation/own-release path; actual API/UI/provenance qualified; test producer development not mistaken for general action admission; no temporary no-ack Picked release | P06-GATE-007; P07-GATE-003; FR-SAL-003 | P07-S01-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t005). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S01-T006

**Deliver full preparation review and safe Mark picked consumer**

- [x] P07-S01-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Mark picked uses original revision, complete acknowledgements, access-scoped posting recovery and dirty-form protection; no physical stock deduction occurs. Workspace typecheck, production build and targeted lint PASS; qualification/evidence remain P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t006) |

#### 1. Objective and scope

Integrate actual complete pick-list preparation review with the normal sales.pick API and shared accepted-operation coordinator. Enable the documented Mark picked action only after the real Picked-return path exists and this consumer's security/marker/outcome behavior qualifies.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-002; FR-SAL-004 contribution; BR-010/023; NFR-006/007/008; AS-006-C02; AS-005; AS-017-C07-C10 | D20 §§4-5/8-9/11; D07/08/13/26/27/28; D30 §§10/13-14; D31 §§8/10.2/16; SG-04; P07-GATE-003/004/006/007 | Integrate actual complete pick-list preparation review with the normal sales.pick API and shared accepted-operation coordinator. Enable the documented Mark picked action only after the real Picked-return path exists and this consumer's security/marker/outcome behavior qualifies. | P07-S01-T006-AC-001, P07-S01-T006-AC-002, P07-S01-T006-AC-003, P07-S01-T006-AC-004 | Named next/remaining owner: T007 consumes real Picked queues/source/events; T008/T009/T010/T011 qualify broader races/recovery/security/UI before sprint exit; no shipment consumer is enabled by this task. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T006-AC-001, P07-S01-T006-AC-002, P07-S01-T006-AC-003, P07-S01-T006-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T003 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T004 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T005 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/sales/SalesOrderPickListPage.tsx; frontend/src/features/sales/ | Read-only producer T003; action behavior planned | Explicit per-allocation full preparation checklist/review/submit, original revision and accepted/current separation | No /pick browser route or partial state |
| frontend/src/ shared operation coordinator/query/access owners | Inspect actual P04/P06 coordinator; directory/file locators follow D04/D07 | Reuse marker, freeze/original key, bounded lookup/explicit replay, current access/epoch and status/close behavior | No second store/engine or local payload persistence |
| backend/src/modules/sales/; packages/contracts/src/sales/ | Actual producer T004 and exact shared contracts T002 | Bind exact protected pick action/error/result transport to actual normal source | T005 actual return gate remains mandatory |
| frontend/tests/; tests/e2e/ | Planned targeted normal-source consumer checks | Real form/API/lookup/storage/state/focus checks and full checklist reachability | T009/T011 expand recovery/browser matrix |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse T003's source-bound complete list and D26/27 components; display recorded order/warehouse/SKU/bin/unit/full quantities and explain owner preparation/attestation. Every row starts unacknowledged; grouping/scrolling retains each stable allocation identity.
2. Keep original reviewed SO revision and full acknowledgement order/body/key frozen at explicit dispatch; background reads cannot auto-check/rebase/overwrite dirty state. Required incomplete handling stays Confirmed/reserved, with actionable return-to-assigned-bin instruction before abandoning/Confirmed cancellation.
3. Compose exact sales.pick mutation through shared coordinator: required minimal marker before network dispatch, body memory-only, retry:false/networkMode always, explicit local duplicate rejection/no automatic offline/reconnect/resume dispatch and current security/epoch.
4. Use exact protected accepted lookup and original in-memory replay rules. Persist known acceptance before cache invalidation; old accepted Picked summary cannot overwrite a later current terminal source. Route/dialog close is not business cancel/rollback; preserve unresolved original status and safe recheck.
6. Invalidate source/timeline/To pick/Ready to ship/dispatch summaries after accepted pick, while H/R stock remains authoritative unchanged. No optimistic deduction, automatic return/release, navigation-driven mutation or duplicate physical picking instruction.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T006-AC-001 | Full explicit normal preparation: Open normal Confirmed list, leave an allocation unacknowledged, then explicitly complete all and review/submit | Incomplete form cannot send a partial pick; actual complete action yields Picked source/event once, unchanged stock/commitments and queue transition; no default tick/header-only completion | AS-006-C02; D20 §5; D28 form behavior | P07-S01-T006-VERIFY-001 |
| P07-S01-T006-AC-002 | Original review and safe dispatch: Dirty checklist, background refetch/source revision change, duplicate click/offline/reconnect | No silent rebase/auto-ack/payload overwrite/queued mutation; exact original revision/key/body dispatched only explicitly, duplicate blocked and stale typed review feedback preserves intent | AS-017-C07/C08; D07/31 | P07-S01-T006-VERIFY-002 |
| P07-S01-T006-AC-003 | Accepted, refresh-failed and unknown distinguishable: Actual accepted source with refresh loss, response loss, close/unmount/reload/body loss | Known acceptance kept before refresh; historical summary separate from current status; unknown remains until current-authorized lookup/allowed exact replay; no replacement key/reconstruction/false rollback/repeated physical pick | AS-005; AS-017-C07-C10; V34-19 | P07-S01-T006-VERIFY-003 |
| P07-S01-T006-AC-004 | Required first-action gate: Normal Mark picked admission is promoted | T005 normal complete return cancellation available, required minimal marker/current security qualified for pick, full review keyboard reachable; partial handling warning and safe source/return links usable | P07-GATE-003/004/006/007; SG-04 | P07-S01-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t006). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S01-T007

**Integrate real Picked and returned source history consumers**

- [x] P07-S01-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p07-picking-shipments; isolated attached worktree |
| Execution/evidence | Source/customer/bin/product links, immutable event/accepted history and release/pick cache invalidations are connected without rewriting current source state from historical results. Workspace typecheck, production build and targeted lint PASS; qualification/evidence remain P14-S08. |
| Blocking condition | No implementation blocker; qualification remains P14-S08 |
| Qualification owner | [P14-S08-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t007) |

#### 1. Objective and scope

Finish the real Picked/Cancelled read and cache/history integration that could not be qualified by T003's Confirmed producer alone. Show retained plan, pick/return provenance, own active/released commitments and current versus recorded accepted facts across queue/source/customer/inventory consumers.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001/002; FR-SAL-003/004; BR-006/018/019; NFR-009/017; AS-003-C04; AS-009-C01/C02/C05; AS-017-C01/C05 | D15 customer history; D17 source/physical separation; D19 history; D20 §§4/8/10-12; D29 §§7.2/9.3/13; D30 finite source/event/result reads; D07 invalidation | Finish the real Picked/Cancelled read and cache/history integration that could not be qualified by T003's Confirmed producer alone. Show retained plan, pick/return provenance, own active/released commitments and current versus recorded accepted facts across queue/source/customer/inventory consumers. | P07-S01-T007-AC-001, P07-S01-T007-AC-002, P07-S01-T007-AC-003 | Named next/remaining owner: T008-T012 qualify integrated invariants/queries/lifetimes; T013 hands accepted Picked and same cancellation interfaces to P07-S02, which owns actual Shipped/consumed/shipment history. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T007-AC-001, P07-S01-T007-AC-002, P07-S01-T007-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T003 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T005 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T006 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.queries.ts; sales.mapper.ts; source event read owner | Actual T003 projection and T004/T005 producers required | Complete current/historical plan/events/own commitment composition and bounded event paging | No unbounded source timeline or pseudo physical rows |
| frontend/src/pages/sales/; frontend/src/features/sales/; existing customer/inventory consumers | Planned/reused actual source/detail/customer/reservation views | Normal Confirmed→Picked→Cancelled status/list/link/release invalidation and provenance presentation | Shipment detail/history deferred S02, not a fake record |
| backend/tests/integration/; tests/e2e/ | Planned real source/read/cache cases | Normal typed-independent retained snapshots/lineage and no stale accepted DTO overwrite | Customer/master current labels supplemental only |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use normal T006 preparation and T005 return/cancel to produce actual Picked and historically picked Cancelled sources; retain all original confirmed/picked/return facts, no raw future-state fixtures.
3. Read timeline as separately bounded immutable events; relate original active/released reservations and accepted-operation summary without converting reserve/pick/release into physical movements or exposing internal controls.
4. Integrate actual source/customer/order/bin/product/movement links and recorded facts after legitimate master/name/address/default changes; a missing/foreign linked record follows exact current scope policy, not live snapshot repair.
5. Apply pick and release invalidation to existing actual consumers; cancelled release updates R/A, while pick H/R is unchanged. Reject current/historical aliasing: old accepted pick replay remains historical even if source later Cancelled.
6. Verify independent current source/commitment/event/movement/read snapshots and actual browser links/cache refresh, including empty/error/unavailable behavior and scoped replay. Record explicit future S02 Shipped/consumed/shipment and legal physical clearance branches.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T007-AC-001 | Actual queue/lifecycle read branch: Normal confirm→pick→full return cancellation | Exact queue membership each state, immutable retained list/picked/return facts and bounded source events; no shipment record/physical pick or return contribution invented | FR-FUL-001; AS-003-C04; D20 §§3/4/8 | P07-S01-T007-VERIFY-001 |
| P07-S01-T007-AC-002 | Recorded lineage and consumer invalidation: Normal master metadata/address/default changes and accepted pick/cancel refresh | Recorded source/unit/price/destination/bin and actor/time remain; source/customer/commitment/context links correctly scoped; pick stock unchanged, cancel own R/A refreshed without client arithmetic | AS-009-C01/C02/C05; AS-017-C05; NFR-009/017 | P07-S01-T007-VERIFY-002 |
| P07-S01-T007-AC-003 | Historical accepted result versus current source: Replay original accepted pick after later actual cancellation; separately force read refresh failure | One historical accepted summary, no second event/change or old Picked overwrite; current Cancelled source remains canonical, acceptance and freshness failure distinct | BR-023; AS-005; D29 §13/D30/D31 | P07-S01-T007-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S08-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t007). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P07-S01-T008

**Qualify preparation and return atomic faults and legal races — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t008) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S01-T009

**Qualify original-intent recovery and action lifetimes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t009) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S01-T010

**Verify current scope, admission and cleanup constraints — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t010) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S01-T011

**Qualify current screens across required browser and assistive matrix — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t011) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S01-T012

**Verify coherent stock/history reads and bounded workload — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t012) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S01-T013

**Validate preparation and cancellation handoff to shipment sprint — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t013) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P07-S01-T014

**Reconcile sprint acceptance and resumable records — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S08-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md#p14-s08-t014) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p07-s01---pick-queue-pick-lists-and-picked-order-cancellation"></a>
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

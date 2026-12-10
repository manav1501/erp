# P14-S07 - P06 qualification

> Implementation status: NOT STARTED
> Work mode: QUALIFICATION
> Source phase: [P06](../Phase_06_Sales_Orders_and_Reservations/00_Phase_Plan.md)

## Execution boundary

Ordinary entry requires P00–P13 implementation DONE. Earlier targeted qualification requires an explicit user request. Existing recorded results remain historical observations at their original revision/scope, not new runs. Read source tasks and current implementation before extending tests or executing procedures. Production behavior is owned by its original phase; qualification is owned here.

## Task index

| Task | Qualification outcome | Status |
| --- | --- | --- |
| [P14-S07-T001](#p14-s07-t001) | Qualify Verify actual producer readiness and owned sales execution context | NOT STARTED |
| [P14-S07-T002](#p14-s07-t002) | Qualify Implement exact SO, Draft event and confirmation-entry contracts | NOT STARTED |
| [P14-S07-T003](#p14-s07-t003) | Qualify Implement atomic valid SO Draft creation with material source event | NOT STARTED |
| [P14-S07-T004](#p14-s07-t004) | Qualify Implement complete Draft replacement, retained snapshots and no-op events | NOT STARTED |
| [P14-S07-T005](#p14-s07-t005) | Qualify Implement scoped SO lists, recorded detail, finite timeline and public source readers | NOT STARTED |
| [P14-S07-T006](#p14-s07-t006) | Qualify actual ordinary Draft API, source-event atomicity and current control races | NOT STARTED |
| [P14-S07-T007](#p14-s07-t007) | Qualify Deliver actual sales list, recorded detail and finite Draft timeline UI | NOT STARTED |
| [P14-S07-T008](#p14-s07-t008) | Qualify Deliver complete create/edit forms with deliberate customer and shipping snapshots | NOT STARTED |
| [P14-S07-T009](#p14-s07-t009) | Qualify Deliver saved-source confirmation entry and exact reviewed-plan integration contract | NOT STARTED |
| [P14-S07-T010](#p14-s07-t010) | Qualify current sales Draft/read/entry screens and accessibility lifetimes | NOT STARTED |
| [P14-S07-T011](#p14-s07-t011) | Run affected Draft/entry integration checks and audit actual S02 readiness | NOT STARTED |
| [P14-S07-T012](#p14-s07-t012) | Reconcile sprint records and exact S02 confirmation handoff | NOT STARTED |
| [P14-S07-T013](#p14-s07-t013) | Qualify P06-S01 integration and legacy sprint exits | NOT STARTED |
| [P14-S07-T014](#p14-s07-t014) | Qualify Verify actual S01 source and safe stock/coordinator readiness | NOT STARTED |
| [P14-S07-T015](#p14-s07-t015) | Qualify Complete exact allocation, reservation, confirm/cancel and event contracts | NOT STARTED |
| [P14-S07-T016](#p14-s07-t016) | Qualify Implement complete candidate discovery and real read-only greedy preview | NOT STARTED |
| [P14-S07-T017](#p14-s07-t017) | Qualify Implement complete atomic reviewed confirmation and active own reservations | NOT STARTED |
| [P14-S07-T018](#p14-s07-t018) | Qualify Implement Draft/Confirmed whole cancellation and exact own release | NOT STARTED |
| [P14-S07-T019](#p14-s07-t019) | Qualify Integrate populated commitments, timeline, lookup and no-repair reconciliation | NOT STARTED |
| [P14-S07-T020](#p14-s07-t020) | Qualify full candidate, last-unit, source, identity and rollback races | NOT STARTED |
| [P14-S07-T021](#p14-s07-t021) | Qualify Wire and qualify actual full server confirmation review before dispatch | NOT STARTED |
| [P14-S07-T022](#p14-s07-t022) | Qualify Deliver actual Draft/Confirmed cancellation review and guarded P07 return interface | NOT STARTED |
| [P14-S07-T023](#p14-s07-t023) | Qualify actual confirmation/cancellation lookup, marker and recovery lifetimes | NOT STARTED |
| [P14-S07-T024](#p14-s07-t024) | Qualify complete current sales/reservation/cancellation browser and AT states | NOT STARTED |
| [P14-S07-T025](#p14-s07-t025) | Run affected full P06 integration and independent evidence checks | NOT STARTED |
| [P14-S07-T026](#p14-s07-t026) | Validate frozen commitment and same-owner cancellation handoff to P07 | NOT STARTED |
| [P14-S07-T027](#p14-s07-t027) | Reconcile both P06 sprints, current phase exits and downstream records | NOT STARTED |
| [P14-S07-T028](#p14-s07-t028) | Qualify P06-S02 integration and legacy sprint exits | NOT STARTED |
| [P14-S07-T029](#p14-s07-t029) | Qualify P06 phase procedures and legacy exits | NOT STARTED |

## Atomic tasks

### P14-S07-T001

**Qualify Verify actual producer readiness and owned sales execution context**

- [ ] P14-S07-T001 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T001](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t001) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T001/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 | P06 sections 4/6/12; master section 7.7; schedule P06-S01; protocol; D34 section 4; D35 | Establish usable actual customer/address/source/master/control/query/transaction/recovery contracts and safe owned context before implementing sales Drafts; P00 planning evidence does not establish sales runtime readiness. | P06-S01-T001-AC-001, P06-S01-T001-AC-002, P06-S01-T001-AC-003 | T002 onward consume verified actual producers. S01 defines no accepted confirmation, reservation, cancellation or physical stock effect. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P03-S02/P04-S02/P02 and consumed catalog/location source/contracts/tests/evidence | Inspect current equivalents | Real trusted current scope/select-retain/address/unit/currency/master/source/transaction/query/provider interfaces | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Existing owning task/phase/control/evidence and independent harness descriptors | Existing records; no P06 runtime evidence observed | Actual authorization/branch/worktree/target/run/worker/constraint/resources/cleanup readiness | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T001-VERIFY-001 — Actual producers inspected | P06-S01-T001-AC-001; P06-ENTRY-003/004; protocol; FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 | Inspect actual source/constraints/nonempty producer procedures and scoped evidence, not authored checkbox; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Consumed normal source/control/address/query/transaction interfaces verified usable or exact missing capability remains open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T001-VERIFY-002 — Owned context established | P06-S01-T001-AC-002; D34 section 4; NFR-012; FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 | Compare independent descriptors with actual topology/bindings/ownership, fail closed; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Independent target/app/run/worker/resources/cleanup capability matches actual context before writes | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T001-VERIFY-003 — Scope and user work preserved | P06-S01-T001-AC-003; AS-018-C07; AGENTS; FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 | Review actual instructions/Git/task/context/next action and retained user changes; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | One actual active task and authorized current scope, no unrelated record/index/branch/runtime action or implied subagent | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T002

**Qualify Implement exact SO, Draft event and confirmation-entry contracts**

- [ ] P14-S07-T002 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T002](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t002) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T002/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | D19 sections 3–5/10/12; D29 sections 2–4/9.1/9.3/13/15–18; D30 sections 2–6/10/13/14; D04 | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | P06-S01-T002-AC-001, P06-S01-T002-AC-002, P06-S01-T002-AC-003 | T003/T004 use same source/event contracts; T009 uses typed saved-order/review interfaces. S02 owns actual server candidate policy/preview/confirm/reservations/cancel/accepted source integration. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/sales/ and actual scalar/source/operation/public export owners | PLANNED; reuse canonical contracts | SOCreate/SODraftReplace/SOQuery/SO/SourceRow/EventQuery/Event and exact ConfirmationPreview/ConfirmInput schema/types | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| backend/src/modules/sales/models/salesOrder.model.ts, salesOrderEvent.model.ts; sales.validation.ts; sales.mapper.ts | PLANNED; inspect existing equivalents | Exact SO/event raw fields/nulls/states/identity/scalars and safe projections | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual reviewed constraint owner/migration and contract/persistence tests | PLANNED; reuse P01 infrastructure | SO reference/read/seed and event/source revision/operation index options, no request/startup DDL | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T002-VERIFY-001 — Exact current source/scalar model | P06-S01-T002-AC-001; D29 sections 9.1/9.3/16; V31-15; FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Independent model/codec/strict schema/1-100-101/zero-blank/overflow/raw BSON vectors and negative owned DB probes; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Closed SO/Draft/event/null/identity/range/revision/price contracts and supported literal states, no privileged coercion/input leak | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T002-VERIFY-002 — Actual constraints/DTO exports | P06-S01-T002-AC-002; BR-019/025; D29 section 15; D30 sections 4/6/10; FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Inspect installed manifests/options and independent codec/model/projection/runtime export plus rejected or explicitly aborted constraint probes. Actual positive source/event linkage is qualified through normal T003/T004/T006 producers, not a reverse prerequisite to building their contract; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Exact source/reference/event indexes/options and safe explicit DTO/meta mappings compile/serialize as owned | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T002-VERIFY-003 — Future entry contract honest | P06-S01-T002-AC-003; P06-GATE-003; FR-SAL-002 contribution; FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Compiled interfaces/schema/presentation fixtures and mounted route/write-set review; real accepted linkage explicitly S02; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Exact reviewed input/preview/return types available without accepted source/allocator/endpoint/marker behavior claimed | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T003

**Qualify Implement atomic valid SO Draft creation with material source event**

- [ ] P14-S07-T003 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T003](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t003) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T003/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | D19 section 4; D29 sections 4/6/9.1/9.3; D30 sections 6/10; D31 sections 6/10.1/14 | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | P06-S01-T003-AC-001, P06-S01-T003-AC-002, P06-S01-T003-AC-003, P06-S01-T003-AC-004 | T004 replaces these real Drafts; T005/T007/T008 consume actual source/events. S02 later confirms saved complete source with real allocator, not a create-side shortcut. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/services/createSalesOrder.ts; salesOrder.repository.ts; event repository/controller/routes | PLANNED per D04; inspect equivalents | One ordinary same-session source/use/control/event transaction and exact create response | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/product/location/workspace/current user public collaborators | PLANNED/reuse P02/P03/P04 owners | Reviewed select/address/current scope/unit/currency/master eligibility and grouped use | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| backend/tests/integration/ actual sales Draft and event test owner | PLANNED; actual selectors inspected | Real valid create/source/event/identity/no-stock/rollback oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T003-VERIFY-001 — Complete valid create | P06-S01-T003-AC-001; FR-SAL-001; D30 section 10; AS-015-C04; FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | Actual Supertest/owned replica valid/new-select/line/amount/date/address/header/response corpus and independent raw source; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Only full valid source/core fields/line identity/money/select contract accepted; deliberate null shipping legal, foreign/wrong-family/inactive/malformed denied | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T003-VERIFY-002 — Source/event/use atomic | P06-S01-T003-AC-002; BR-019/021/024; AS-009-C06; AS-015-C06; FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | Actual write-boundary faults/current legal master/currency writers and coherent independent source/event/control/unit before-after; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | One material Draft source/creation event with correct null/empty fields/revision/provenance and genuine grouped control/unit/data guard or whole definite rollback | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T003-VERIFY-003 — No stock/posting effect | P06-S01-T003-AC-003; D31 section 10.1; NFR-008; FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | Complete relevant owned collection/source/lock observations plus no automatic retry/key/journal behavior; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No incoming/stock/reservation/movement/accepted operation/first posting lock from create; existing unrelated facts preserved | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T003-VERIFY-004 — Create result/uncertainty truthful | P06-S01-T003-AC-004; D30 sections 3/6/10/13; FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | Actual create/no-response/strict header/projection and independent metadata/request identity assertions; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Exact returned IDs/Location/assignments safe; clientKey/values do not become durable deduplication promise | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T004

**Qualify Implement complete Draft replacement, retained snapshots and no-op events**

- [ ] P14-S07-T004 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T004](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t004) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T004/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | D19 section 4; D29 sections 4/9; D30 sections 6/10; D31 sections 6/10.1/14 | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | P06-S01-T004-AC-001, P06-S01-T004-AC-002, P06-S01-T004-AC-003, P06-S01-T004-AC-004 | T005 reads real updated source/timeline; T008 exposes deliberate exact edits. S02 must separately validate immutable confirmed source restrictions and full action races on its normal producer. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ complete Draft replacement service/source/event repositories/validation/controller | PLANNED; reuse actual create/source owner | Original expectedRevision/Draft full CAS, exact same-product line identity/snapshot rules and material event | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/product/warehouse/workspace public controls | PLANNED/reuse canonical owners | Union old/retained/removed/new dependency participation, explicit reviewed refresh and unit/currency facts | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual sales replacement/snapshot/no-op/race/fault tests | PLANNED | Independent saved source/event/ID/revision/address/price/control oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T004-VERIFY-001 — Stable complete replacement | P06-S01-T004-AC-001; FR-SAL-001; D30 section 6; AS-017-C05; FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | Actual normal create/replace/reorder/remove/replace/duplicate/foreign/stale/source-state API and independent ID/source oracle; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Original Draft/source revision/unique line relations enforced, same-product IDs retained and replacements/new assignments correct | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T004-VERIFY-002 — Snapshot/shipping deliberate | P06-S01-T004-AC-002; BR-006; AS-009-C01/C05; AS-015-C05; FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | Actual current master updates/saved 1250/default 1500/same-customer address retain/selection and independent source snapshots; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Saved price/address/customer/unit/location survives metadata/default/removal; explicit refresh/change valid and hidden incompatible context rejected | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T004-VERIFY-003 — Material/no-op event correct | P06-S01-T004-AC-003; BR-019/021; D31 section 10.1; FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | Real same-client faults/no-op/stale/revision/index observations and coherent independent raw source/event baseline; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | One event per changed revision, no event/revision for fresh no-op, stale no-op rejected and complete source/event/control/use rollback | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T004-VERIFY-004 — Current guards/no stock effect | P06-S01-T004-AC-004; AS-009-C06; AS-015-C06; BR-024; FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | Actual legal control/selection/archive/settings writers and complete physical/control/use/lock observations; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Old+new reference eligibility/unit/currency ordering genuine and no stock/commitment/accepted/first-lock change | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T005

**Qualify Implement scoped SO lists, recorded detail, finite timeline and public source readers**

- [ ] P14-S07-T005 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T005](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t005) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T005/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 | D19 sections 7/10/12; D29 sections 9/15.2/17; D30 sections 4/5/10; D04 sections 5/6; D31 section 16.1 | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | P06-S01-T005-AC-001, P06-S01-T005-AC-002, P06-S01-T005-AC-003 | T006 qualifies server source/guards; T007/T008/T009 use real current source/events. S02 adds actual preview/reservation/committed result and finite confirmation/cancellation events. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ source/event repositories, sales.public.ts, mapper/controller/routes | PLANNED; reuse canonical source owner | GET source list/detail/events and narrow current source/nonterminal/dependency readers | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/location/inventory source read composition and app query conventions | PLANNED/reuse narrow public producers | Current scope/recorded facts/source relationship/dependency context without stock writes | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual sales list/detail/events/query/index/observation tests | PLANNED | Independent current source/full matching metadata/paged material event/foreign/read-failure oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Test actual read plans/query bounds/date semantics/HTTP negative/body/method/foreign/error/no-business-write paths. Stock read or source error never becomes fabricated zero availability/unreserved state.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T005-VERIFY-001 — Exact scoped finite reads | P06-S01-T005-AC-001; D30 sections 4/5/10; NFR-003/004; FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 | Actual Supertest/owned DB multi-page/material edit/no-op/literal/date/filter/missing/foreign/read-error/query-plan corpus; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Real source/list/detail/EventQuery filters/sort/page/metadata/method/body/no-store/DTO and current Draft event history correct | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T005-VERIFY-002 — Recorded source/observation safe | P06-S01-T005-AC-002; BR-006/019/024; NFR-014/017; FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 | Independent complete raw source/events/context and current metadata/no-write/DTO/observation assertions; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Complete saved snapshots/material source/event IDs and coherent scope preserved; no current master rewrite/page sum/internal/foreign leak or GET business write | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T005-VERIFY-003 — Narrow handoff honest | P06-S01-T005-AC-003; P06-GATE-003; FR-SAL-004 contribution; FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 | Actual route/public import/query/fixture/write-set and receiving S02/P07 map review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual current source/dependency interface usable; no fake accepted preview/commitment/terminal history/new DTO authority field | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T006

**Qualify actual ordinary Draft API, source-event atomicity and current control races**

- [ ] P14-S07-T006 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T006](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t006) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T006/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 | P06-VERIFY-001/002/008/011/012 current ordinary branches; D34 sections 4/7/9/11; D35; protocol | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | P06-S01-T006-AC-001, P06-S01-T006-AC-002, P06-S01-T006-AC-003, P06-S01-T006-AC-004 | T007–T009 consume actual ordinary source/read contracts and server proof. Actual S02 full candidates/confirmation/cancel/last-unit/accepted K browser proof remains separately required. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual source/contracts/event/HTTP/query/selection tests and owned barrier/fault/resource support | PLANNED task outputs | Independent schema/source/event/control/identity/current snapshot/private scope oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Canonical source/event services and master/workspace collaborators under T002–T005 | PLANNED/reuse actual owners | Fix current source/guard/no-op/rollback/race gaps without alternative contracts or duplicate transaction runner | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Task-owned safe Evidence context | NONE RECORDED for this P06 task | Actual source/revision/target/layer/procedure/result/limits and retained failures | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify actual ordinary Draft API, source-event atomicity and current control races | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 |
| S02/fulfillment/global boundary | T007–T009 consume actual ordinary source/read contracts and server proof. Actual S02 full candidates/confirmation/cancel/last-unit/accepted K browser proof remains separately required. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

1. Inspect actual scripts/nonempty selectors/driver/constraints and owned target/app/run/worker/cleanup capability before mutable tests.
2. Create all positive current source/event/master fixtures through normal valid services; test exact scalar/line/identity/address/price/currency/query/header/body/DTO/index/meta/source constraints.
3. Verify real source create/update/material event atomicity and no-op/stale rules with independent raw source/control/unit/currency/event baselines and complete unaffected physical collections.
4. Inject failure after each applicable user/workspace/master/unit/source/event write and before commit, including later-line failure, with same-client transaction assertions; event failure cannot leave a material source revision.
5. Race two old-revision different Draft replacements and legal first-reference/unit edit, current customer/address selection/master edit, old+new source dependency/archive and ordinary currency/settings writers.
6. Use A-first/B-first/true simultaneous pre-fence barriers plus ten fresh-fixture overlaps per critical initial race under D34; assert legal ordering for each operation (same-value no-op does not require an artificial single winner).
7. Test no source relabeling/hidden snapshot refresh/self-stale grouped use and exact real monetary-data guard, including zero prices; no currency-free products or unsafe rewritten stock/lock fixture.
8. Verify current private security/session/CSRF/origin/method/body/header/foreign/wrong-family and demo owner-cookie denials; both private plans include sales Draft operations.
9. Exercise response loss/read outage as ordinary create/edit uncertainty with no Idempotency-Key/accepted operation/client retry/identity-by-values promise; reuse genuine producer runner/resource proof at declared layer.
10. Do not invoke/mount fake preview/confirm/cancel or commit accepted future states/reservations to claim FR-SAL-002/race/AS-005 K proof. Label contract/codec/negative state vectors honestly.
11. Capture actual source/target/layer/expected/actual/limits/failures; settle owned in-flight work before cleanup and never use private/deployed fallback.
12. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T006-AC-001 | Current exact API/model/read checks | Required ordinary strict input/scalar/identity/method/header/query/source/event/DTO/security/index behavior passes or stays open | V34-01/02/09; V31-13/15 | [P06-S01-T006-VERIFY-001](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t006) |
| P06-S01-T006-AC-002 | Complete source/event rollback | No partial source/material event/use/currency/control/physical current-attempt effect after definite applicable fault | BR-019/021; V31-01 | [P06-S01-T006-VERIFY-002](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t006) |
| P06-S01-T006-AC-003 | Genuine ordinary writer ordering | Source edit/selection/first use/archive/currency races yield legal exact revision/snapshot/dependency ordering and no orphan/history reset | AS-009-C06; AS-015-C06; V31-11/12; V34-21 | [P06-S01-T006-VERIFY-003](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t006) |
| P06-S01-T006-AC-004 | Runtime/proof scope truthful | Ordinary lost create remains inspection/review, no fake accepted preview/reservation/K/native/host/global proof or unsafe cleanup | NFR-008/012/014/018; P06 section 12 | [P06-S01-T006-VERIFY-004](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t006) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T006-VERIFY-001 — Current exact API/model/read checks | P06-S01-T006-AC-001; V34-01/02/09; V31-13/15; FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 | Inspected actual nonempty Supertest/replica/assertion corpus with independent records/canaries/installed constraints; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Required ordinary strict input/scalar/identity/method/header/query/source/event/DTO/security/index behavior passes or stays open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T006-VERIFY-002 — Complete source/event rollback | P06-S01-T006-AC-002; BR-019/021; V31-01; FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 | Actual real replica source/event/control write-boundary failures and coherent independent baseline, not mock/cleanup proof; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No partial source/material event/use/currency/control/physical current-attempt effect after definite applicable fault | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T006-VERIFY-003 — Genuine ordinary writer ordering | P06-S01-T006-AC-003; AS-009-C06; AS-015-C06; V31-11/12; V34-21; FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 | Separate actual sessions/pre-fence A-first/B-first/overlap/ten fresh critical repetitions with independent source/guard oracle; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Source edit/selection/first use/archive/currency races yield legal exact revision/snapshot/dependency ordering and no orphan/history reset | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T006-VERIFY-004 — Runtime/proof scope truthful | P06-S01-T006-AC-004; NFR-008/012/014/018; P06 section 12; FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 | Actual request/fixture/write-set/layer/privacy/resource/evidence/current-versus-later obligation review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Ordinary lost create remains inspection/review, no fake accepted preview/reservation/K/native/host/global proof or unsafe cleanup | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T007

**Qualify Deliver actual sales list, recorded detail and finite Draft timeline UI**

- [ ] P14-S07-T007 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T007](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t007) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T007/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 | D07/D08/D26/D27; D19 sections 10/11; D28 sections 3–6/11; D30 sections 4/5/10 | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | P06-S01-T007-AC-001, P06-S01-T007-AC-002, P06-S01-T007-AC-003 | T008 adds complete ordinary create/edit forms; T009 supplies real saved-source confirmation entry with unbound S02 action safely gated. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ source API/query-key/list/detail/events views and thin pages/sales/ wrappers | PLANNED per D04; reuse actual provider/query/shared UI | Exact /app/sales-orders and /app/sales-orders/:salesOrderId, finite source timeline/context | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual scoped navigation/table/date/currency/read/error/shared link components | PLANNED/reuse P02/P03 components | Applied filters/page/sort/history/back and faithful recorded source facts | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| frontend/tests/sales/ and actual browser read test owner | PLANNED | Independent URL/request/DTO/read-state/epoch/source/event oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T007-VERIFY-001 — Exact source/event routes and queries | P06-S01-T007-AC-001; FR-SAL-004 contribution; AS-017-C05; FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 | Actual API-backed component/browser normal fixtures, independent URL/request/row/event/recorded facts/link observations; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual list/detail/timeline URL/filters/date/sort/page/meta/navigation match exact DTOs and current normal source events | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T007-VERIFY-002 — Recorded read feedback honest | P06-S01-T007-AC-002; BR-006/019; NFR-017; FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 | Actual source/address/default/name changes/read failure/pagination/DOM and current-versus-recorded source oracle; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Nullable saved destination, retained source prices/labels/events and finite error/empty/stale states, no fake availability/reservation/history | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T007-VERIFY-003 — Scope/lifetimes accessible | P06-S01-T007-AC-003; AS-017-C07/C08; AS-010-C05; FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 | Actual provider/browser navigation/deferred reads/query context/DOM/request observations; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Current scope/filter/epoch and keyboard/read labels safe, no retired/foreign/demo cache/link/toast leakage | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T008

**Qualify Deliver complete create/edit forms with deliberate customer and shipping snapshots**

- [ ] P14-S07-T008 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T008](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t008) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T008/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | D19 sections 4/11; D07/D08/D26/D27; D28 section 11.1; D30 sections 6/10/13 | Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty. | P06-S01-T008-AC-001, P06-S01-T008-AC-002, P06-S01-T008-AC-003, P06-S01-T008-AC-004 | T009 uses actual saved Draft/nullable complete shipping source. T010/T011 qualify required current forms and cross-task checks; real stock review/confirm stays S02. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ SO form/line/selection/shipping/raw scalar/submit/source API adapter owners; thin new/edit pages | PLANNED; reuse canonical RHF/Zod/scalar/query components | /app/sales-orders/new and /app/sales-orders/:salesOrderId/edit, exact SOCreate/SODraftReplace and assignments | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/product/warehouse selectors and saved snapshot/source provider conventions | PLANNED/reuse P03/S01 query owners | Same-name customer IDs, same-contact address/new review/retain/default rules and current currency context | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual Draft component/API-backed browser form tests | PLANNED | Independent DOM/raw request/source revision/assignment/snapshot/no-stock/ordinary uncertainty oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T008-VERIFY-001 — Complete exact ordinary form | P06-S01-T008-AC-001; FR-SAL-001; AS-017-C05; AS-015-C04; FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | Actual normal API-backed create/edit/reorder/replace/remove/duplicate/stale/no-op form and independent raw request/source/ID/event assertions; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Real required fields/zero-blank/line/amount/date/currency/selection and strict create/replace/assignment/no-op behavior with no hidden stock/posting | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T008-VERIFY-002 — Customer/address/price history deliberate | P06-S01-T008-AC-002; BR-006; AS-009-C01/C05; AS-015-C05; FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | Actual master/address/default/warehouse/name/refetch sequences and independent dirty/saved source snapshot/selection oracle; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Nullable/default/primary/select/retain/removal/customer change and saved 1250/current 1500 preserve reviewed intended destination/facts | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T008-VERIFY-003 — Dirty/revision/access lifetime safe | P06-S01-T008-AC-003; AS-017-C07/C08; AS-010-C05; FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | Actual provider/source/master delayed reply/stale error/assignment/epoch/browser request/DOM observations; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Background/late replies cannot overwrite input/reprice/adopt expectedRevision or fill retired query/navigation state | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T008-VERIFY-004 — Ordinary uncertainty/no persistence honest | P06-S01-T008-AC-004; D30 sections 6/13; NFR-008/014; FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | Actual response loss/reconnect/reload/storage/request counts/known versus unknown source and user feedback assertions; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No K key/marker/accepted identity promise, payload persistence/automatic resubmit/queued reconnect/matching-values dedup; safe inspection remains | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T009

**Qualify Deliver saved-source confirmation entry and exact reviewed-plan integration contract**

- [ ] P14-S07-T009 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T009](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t009) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T009/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | P06 sections 3.1/3.2/5/6; central schedule S01/S02 split; D19 sections 4–6/11; D27/D28 section 11.1; D30 section 10; D31 section 10.1 | Provide the real saved-order/destination/commercial review entry and typed preview/ConfirmInput presentation/composition boundary, keeping all stock policy and dispatch unavailable until S02's real producer qualifies it. | P06-S01-T009-AC-001, P06-S01-T009-AC-002, P06-S01-T009-AC-003, P06-S01-T009-AC-004 | T011/T012 hand this source/typed review contract to S02. S02 implements actual full candidate server preview/whole-order reserve/cancel, real K UI/lookup/recovery and all stock/race acceptance before enablement. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ saved confirmation-entry view/typed review components and thin existing confirm route wrapper | PLANNED; reuse actual source API/query/forms | /app/sales-orders/:salesOrderId/confirm reads actual saved SO facts/shipping context, no fake stock plan/action | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Exact shared sales ConfirmationPreview/ConfirmInput types and narrow real-adapter composition interfaces | PLANNED contract outputs; runtime producer belongs S02 | Closed source/bin/balance/review identity and typed real preview/dispatch hooks, no new persisted readiness/capability/API flag | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual saved-entry source/API tests and separately labeled pure review/codec component fixtures | PLANNED | Current real saved source read versus controlled presentation proof, no accepted confirmation claim | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

10. Test actual current saved-source entry read/loading/missing/error/access/dirty-source navigation and separate presentation fixtures; no dependency on S02 future PASS to complete this declared entry contract.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T009-VERIFY-001 — Actual saved entry usable | P06-S01-T009-AC-001; FR-SAL-002 entry; AS-017-C05; D28 section 11.1; FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | Actual source/API-backed browser/route/read/access/null-destination/DOM/network assertions; no future endpoint call; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Real saved-source/destination/commercial facts and nullable shipping setup/back/edit paths available at agreed route without stock readiness invention | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T009-VERIFY-002 — Exact review contract/presentation | P06-S01-T009-AC-002; D30 section 10; P06-GATE-003; FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | Independent pure schema/codec/review component fixture tests labeled component/contract only, not actual stock preview; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Typed valid server ready/shortage/plan/revision/order/bounds mapping and ConfirmInput conversion preserve owning shape and original review | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T009-VERIFY-003 — No unqualified action/effect | P06-S01-T009-AC-003; P06-GATE-005; SG-04; NFR-008; FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | Actual network/route/adapter/type/production bundle/write-set/DOM review with current real source entry; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No dispatchable confirm/manual allocator/key/marker/queued mutation/fake accepted source or backend success stub before real S02 qualification | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T009-VERIFY-004 — Receiving gate concrete | P06-S01-T009-AC-004; Central schedule; FR-SAL-002 remainder; FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | Actual interface/consumer/state/assertion handoff review, unauthored S02 atomic binding UNBOUND; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Exact real source/preview/dispatch/current lookup/replay/marker/outcome owner and mandatory S02 qualification recorded with no reverse dependency | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T010

**Qualify current sales Draft/read/entry screens and accessibility lifetimes**

- [ ] P14-S07-T010 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T010](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t010) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T010/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | P06-VERIFY-002/015 current ordinary/entry branches; D08/D26/D27/D28; D34 section 13 | Verify actual current source/Draft/finite timeline/saved confirmation-entry screens across required current browser/keyboard/AT/style/access states without counting typed preview fixtures as business behavior. | P06-S01-T010-AC-001, P06-S01-T010-AC-002, P06-S01-T010-AC-003, P06-S01-T010-AC-004 | T011/T012 consume actual current screen/lane results; required current missing resource remains open, actual S02 new action/stock screens need their own qualification. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual sales list/detail/new/edit/events/saved-entry/shared feedback/selector/line components and targeted tests | PLANNED current task outputs | Fix current source/form/error/navigation/identity/read/entry accessibility/lifetime defects | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual supported browser/input/keyboard/NVDA/style/test owner | PLANNED; actual tools/resources inspected | Current screen/environment observations; future real preview/confirm/cancel/fulfillment S02/P07 | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Verify actual current source/Draft/finite timeline/saved confirmation-entry screens across required current browser/keyboard/AT/style/access states without counting typed preview fixtures as business behavior.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify current sales Draft/read/entry screens and accessibility lifetimes | Verify actual current source/Draft/finite timeline/saved confirmation-entry screens across required current browser/keyboard/AT/style/access states without counting typed preview fixtures as business behavior. | FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 |
| S02/fulfillment/global boundary | T011/T012 consume actual current screen/lane results; required current missing resource remains open, actual S02 new action/stock screens need their own qualification. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

1. Inspect actual OS/browser/channel/binary/version/DPR/viewport/input/AT/app/source/isolated fixture context and required current lanes; no installed tool assumptions from reference projects.
2. Exercise actual normal-source list/new/edit/detail/events/entry with nullable and saved/retained shipping, long labels/many lines/exact zero prices/date/currency and real saved versus dirty snapshots.
3. Cover loading/paused/offline/empty/no-match/error/no-data/not-found/invalid filter/source stale/no-op/save accepted/refresh-failed/save-uncertain/access retirement states; no fabricated stock preview/accepted confirmation production state.
4. Qualify stable supported Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit at applicable 320x800/390x844/768x1024/1024x768/1440x900, every evaluated current screen at least 390/1440.
5. Chromium/WebKit390 portrait/landscape touch is labeled emulation, not native-device proof.
6. Use actual keyboard/NVDA+Edge for same-name customer/warehouse/product/address/date/raw numeric/line add-remove-reorder labels, summaries/errors/source/event links and saved-entry navigation/focus.
7. Check contrast/200% text+zoom/320 CSS-pixel reflow/user spacing/forced colors/reduced motion, full readable bounded line review and no hidden unreviewed rows/hover-only errors.
8. Exercise actual background source/master refetch/filter/back/unmount/late assignment/principal/workspace/demo/reauth callbacks without old-scope query/toast/nav/dirty overwrite or automatic form submit.
9. Keep presentation-only ready/shortage/stale fixtures labeled at component layer; actual stock/accepted K/recovery/cancellation screens and first dispatch checks belong S02.
10. Record real results/limits and missing required current lane precisely; NOT RUN/FAIL current browser/AT/style cannot defer wholesale to P12 or be inferred from DOM/emulation/static review.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T010-AC-001 | Current actual matrix qualifies | Required current source/Draft/events/entry engines/viewports/input/states verified or explicit required missing lane remains open | V34-18/19; D34 section 13 | [P06-S01-T010-VERIFY-001](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t010) |
| P06-S01-T010-AC-002 | Keyboard/AT/styles usable | Actual labeled forms/source/event/errors/summary/focus/reflow/contrast/spacing/motion and complete saved review usable | AS-017-C09/C10; NFR-006 | [P06-S01-T010-VERIFY-002](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t010) |
| P06-S01-T010-AC-003 | Dirty/access lifetime truthful | Ordinary save uncertainty/refetch/assignment/entry/navigation/old epoch preserves useful source review and no private cache/DTO/nav leak | AS-017-C07/C08; AS-010-C05 | [P06-S01-T010-VERIFY-003](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t010) |
| P06-S01-T010-AC-004 | Scope/evidence honest | Component preview vectors never actual stock/K proof; no missing current lane/fulfillment/native/host/global acceptance overclaim | NFR-014/018; P06 section 12 | [P06-S01-T010-VERIFY-004](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t010) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T010-VERIFY-001 — Current actual matrix qualifies | P06-S01-T010-AC-001; V34-18/19; D34 section 13; FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual API-backed browser/version/OS/DPR/viewport/input/source/layer evidence, no static/engine/native substitution; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Required current source/Draft/events/entry engines/viewports/input/states verified or explicit required missing lane remains open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T010-VERIFY-002 — Keyboard/AT/styles usable | P06-S01-T010-AC-002; AS-017-C09/C10; NFR-006; FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Real keyboard/NVDA+Edge/manual/computed style/independent expected interaction observations; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual labeled forms/source/event/errors/summary/focus/reflow/contrast/spacing/motion and complete saved review usable | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T010-VERIFY-003 — Dirty/access lifetime truthful | P06-S01-T010-AC-003; AS-017-C07/C08; AS-010-C05; FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual provider/source/master delayed response/error/reload/storage/navigation/DOM/request procedure; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Ordinary save uncertainty/refetch/assignment/entry/navigation/old epoch preserves useful source review and no private cache/DTO/nav leak | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T010-VERIFY-004 — Scope/evidence honest | P06-S01-T010-AC-004; NFR-014/018; P06 section 12; FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual artifact/environment/layer/privacy/current-versus-S02/P07 owner review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Component preview vectors never actual stock/K proof; no missing current lane/fulfillment/native/host/global acceptance overclaim | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T011

**Run affected Draft/entry integration checks and audit actual S02 readiness**

- [ ] P14-S07-T011 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T011](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t011) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T011/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 | P06-VERIFY-001/002/008/011/012/015/016 current branches; P06 sections 9/12; D34/D35/Evidence; D37 section 14 | Reconcile current ordinary source/event/API/UI/entry contracts and required independent checks, fixing introduced cross-task regressions before claiming the scoped S02 handoff. | P06-S01-T011-AC-001, P06-S01-T011-AC-002, P06-S01-T011-AC-003, P06-S01-T011-AC-004 | T012 reconciles actual scoped records; S02 atomic associations remain UNBOUND until its sprint exists and actual implementation readiness is verified. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual affected shared/source/event/API/frontend/public readers/constraints/scripts/tests/import graph | PLANNED prior outputs | Relevant nonempty format/lint/type/build/export/unit/component/API/replica/browser/AT checks and real source consumers | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual task-owned sanitized artifacts and source/control/event/identity oracle | NONE RECORDED for P06 at authoring | Source/revision-or-worktree/target/layer/procedure/expected/actual/limits/failure history and handoff | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Reconcile current ordinary source/event/API/UI/entry contracts and required independent checks, fixing introduced cross-task regressions before claiming the scoped S02 handoff.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Run affected Draft/entry integration checks and audit actual S02 readiness | Reconcile current ordinary source/event/API/UI/entry contracts and required independent checks, fixing introduced cross-task regressions before claiming the scoped S02 handoff. | FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 |
| S02/fulfillment/global boundary | T012 reconciles actual scoped records; S02 atomic associations remain UNBOUND until its sprint exists and actual implementation readiness is verified. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

1. Inspect actual diff/manifests/scripts/lockfiles/nonempty selectors/constraints/current outputs and valid unchanged P03/P04 evidence; reuse qualified unchanged proof and rerun affected/failed branches.
2. Run actual relevant format/lint/typecheck/build/runtime exports/import graph/unit/component/API/real replica/browser/AT checks, no command invented from reference repository or unrelated repeated full suite.
3. Trace a real complete ordinary new sales Draft->list/detail/events->material edit->no-op->saved entry through actual UI/API, source/event/revision/snapshot/assignment/guard effects and no H/R/reservation/movement/accepted K.
4. Audit real nullable shipping/default-primary/select-retain/customer change/address removal/saved 1250/default 1500/stale/old+new references/source event failure/no-op and ordinary create uncertainty contracts across backend and forms.
5. Verify exact current security/HTTP/query/current scope/plan/demo/read/dirty/epoch/browser/AT results and no unsafe cleanup/private payload/credential leak; required current FAIL/NOT RUN stays open.
6. Audit current confirmation-entry network/route/type/review composition: actual saved facts, no unimplemented preview call/fake ready/accepted/dispatch/marker/client allocator, component vectors honestly labeled.
7. Confirm S02 consumes actual valid Draft/line/shipping/price/currency/control/source/read/event/review types without hand-built Confirmed source or reverse future-success prerequisite.
8. Retain exact S02 full greedy candidate/preview/whole reserve/shortage/stale/limit/last-unit/own cancel/events/accepted lookup/marker/replay/browser obligations before enabling its action. Picked/ship remain P07, not hidden current TODOs.
9. Review actual evidence scope/owned target/resource settlement/failure history and forward-reverse task/assertion/source/check binding, no repair patch or private/deployed fallback.
10. Do not require task12 or sprint/phase DONE before this review; this procedure earns current verification/readiness, T012 reconciles final actual records.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T011-AC-001 | Required current checks agree | Actual nonempty source/event/contract/API/replica/UI/entry/browser/AT checks pass or exact required gap remains open | P06 current exits; V34-09/18/19/21/24 | [P06-S01-T011-VERIFY-001](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t011) |
| P06-S01-T011-AC-002 | Current real Draft flow coherent | Complete create/edit/no-op/list/detail/events/saved entry reflect exact source/identity/snapshots/guards and no stock/K effect | AS-017-C05; P06-VERIFY-002 | [P06-S01-T011-VERIFY-002](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t011) |
| P06-S01-T011-AC-003 | S02 interface safe and concrete | Actual source/review contracts usable, all actual stock/confirmation/cancel/K consumers explicitly remain S02 before dispatch | P06-GATE-003/005; SG-04 | [P06-S01-T011-VERIFY-003](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t011) |
| P06-S01-T011-AC-004 | Privacy/resource/global limits retained | No unsafe cleanup/credential/private source leak, hidden required current gap or global/native/host/restore acceptance | NFR-012/014/018; P06 section 12 | [P06-S01-T011-VERIFY-004](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t011) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T011-VERIFY-001 — Required current checks agree | P06-S01-T011-AC-001; P06 current exits; V34-09/18/19/21/24; FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 | Inspect actual scripts/assertions/results/revision/target/layer and valid unchanged evidence, not command exit alone; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual nonempty source/event/contract/API/replica/UI/entry/browser/AT checks pass or exact required gap remains open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T011-VERIFY-002 — Current real Draft flow coherent | P06-S01-T011-AC-002; AS-017-C05; P06-VERIFY-002; FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 | Actual normal API-backed browser plus coherent independent source/event/physical/control before-after; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Complete create/edit/no-op/list/detail/events/saved entry reflect exact source/identity/snapshots/guards and no stock/K effect | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T011-VERIFY-003 — S02 interface safe and concrete | P06-S01-T011-AC-003; P06-GATE-003/005; SG-04; FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 | Inspect actual interface/mounted surface/query/fixture/layer/receiving assertion map, no fake confirmation; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual source/review contracts usable, all actual stock/confirmation/cancel/K consumers explicitly remain S02 before dispatch | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T011-VERIFY-004 — Privacy/resource/global limits retained | P06-S01-T011-AC-004; NFR-012/014/018; P06 section 12; FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 | Actual owned target/late work/artifact/source/write-set/privacy/remaining owner review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No unsafe cleanup/credential/private source leak, hidden required current gap or global/native/host/restore acceptance | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T012

**Reconcile sprint records and exact S02 confirmation handoff**

- [ ] P14-S07-T012 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S01-T012](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t012) |
| Source phase / sprint | P06 / P06-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T012/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint, parent P06, D37 and existing Implementation control/spec/evidence references | Existing docs; update only under authorized implementation | Actual task/index/phase/progress/traceability/decision/blocker/handoff agreement without unrelated reset | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual saved source/event/read/review contracts and contextual artifacts | PLANNED task outputs; no P06 evidence at authoring | Concrete consumed S02 interface/task or UNBOUND association and exact remaining independent assertions | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Bind actual current Draft/read/event/entry implementation and scoped verification to owning records and an exact ready S02 next action, preserving unrelated P00/P05 evidence and every unearned stock/global obligation.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T012-AC-001 | Current records consistent | Real current task/assertion/check/index/phase/progress/evidence and next action agree without fabricated PASS/hidden gap | AS-018-C07; protocol | [P06-S01-T012-VERIFY-001](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t012) |
| P06-S01-T012-AC-002 | Traceability scoped | Exact current requirement/AS/task/AC/VERIFY/V/source/context/result/artifact bindings, presentation-only proof not accepted stock | D37 section 14; Evidence guide | [P06-S01-T012-VERIFY-002](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t012) |
| P06-S01-T012-AC-003 | S02 next action concrete | Actual valid source/control/event/entry interfaces and exact next ready task or missing/UNBOUND context, no unsafe bypass or reverse prerequisite | P06-GATE-003/005; P06-EXIT-021 | [P06-S01-T012-VERIFY-003](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t012) |
| P06-S01-T012-AC-004 | Global phase remainder explicit | No confirmed/reserved/cancelled/picked/shipped/full global/sample/report/native/restore/release claim from scoped S01 | P06 section 12; NFR-018 | [P06-S01-T012-VERIFY-004](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t012) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T012-VERIFY-001 — Current records consistent | P06-S01-T012-AC-001; AS-018-C07; protocol; NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021 | Independent actual source/records/procedures/artifacts/results and retained failure history review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Real current task/assertion/check/index/phase/progress/evidence and next action agree without fabricated PASS/hidden gap | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T012-VERIFY-002 — Traceability scoped | P06-S01-T012-AC-002; D37 section 14; Evidence guide; NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021 | Actual forward-reverse binding/context/privacy/source/layer/artifact review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Exact current requirement/AS/task/AC/VERIFY/V/source/context/result/artifact bindings, presentation-only proof not accepted stock | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T012-VERIFY-003 — S02 next action concrete | P06-S01-T012-AC-003; P06-GATE-003/005; P06-EXIT-021; NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021 | Inspect actual receiving interface/record/producer proof and complete future K action gate; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual valid source/control/event/entry interfaces and exact next ready task or missing/UNBOUND context, no unsafe bypass or reverse prerequisite | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T012-VERIFY-004 — Global phase remainder explicit | P06-S01-T012-AC-004; P06 section 12; NFR-018; NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021 | Exact remaining current versus S02/P07/global assertion/owner map; no family-only promotion; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No confirmed/reserved/cancelled/picked/shipped/full global/sample/report/native/restore/release claim from scoped S01 | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T013

**Qualify P06-S01 integration and legacy sprint exits**

- [ ] P14-S07-T013 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source sprint | [P06-S01](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md) |

#### Required procedures

Execute inherited integration/exit procedures after the source qualification tasks. Legacy dependency and future-owner wording is contextual; P14 owns all qualification. Validate source capabilities and action-specific target permissions before running. Preserve each independent row and result.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P06-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P06-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P06-S01-ENTRY-003 | Actual safe shared ordinary transaction/source/current control/query and source-reader contracts usable | Actual P04-S02/P03-S02/P02 consumed capabilities; P06-ENTRY-003/004 | NONE RECORDED for P06 | NOT RUN | T001 verifies exact usable interface/evidence; authored predecessor and P00 content PASS insufficient |
| P06-S01-ENTRY-004 | Actual scoped customer/address/product/warehouse/currency/unit/select-retain/API/provider/scalar interfaces usable for selected work | D14–D16/D29–D31 and actual producer public interfaces | NONE RECORDED for P06 | NOT RUN | No supplier/login/hidden primary-address fallback or new universal P05 stock prerequisite |
| P06-S01-ENTRY-005 | Independently owned mutation/verification target/app/DB/replica/run/worker/ports/constraints/cleanup capability before writes | D34 section 4/D35; actual harness/resource descriptors | NONE RECORDED for P06 | NOT RUN | Establish exact capability before procedure; no private/deployed fallback |

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P06-S01-INTEGRATION-001 — exact source/event and entry contracts | T002–T005/T009; P06-VERIFY-001 current; V34-01/02/09; V31-15 | Independent raw BSON/codec/model/installed index/reference/scalar/select-retain/row/query/DTO/meta/no-op/event/typed future review corpus; real current positive records through normal Draft producer | Exact finite owned contracts and safe mapping; no duplicate event/reservation model/TTL/sequence/new schema/key authority or fake future accepted state | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-002 — valid source creation/nullable shipping | T003/T008; P06-VERIFY-002; FR-SAL-001; AS-017-C05 | Actual normal customer/one warehouse/date/currency/1–100 distinct product lines, positive quantity/zero price allowed, null versus reviewed same-customer shipping, exact create IDs/assignments/Location | Valid complete Draft and one creation event, no stock/reservation/operation/first-lock effect; wrong supplier/foreign/address/blank/duplicate/overflow denied | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-003 — complete replacement/saved snapshots | T004/T008; AS-009-C01/C05; AS-015-C05; P06-VERIFY-002 | Real same-product reorder/edit/product replacement/removal/line assignment, saved 1250/default 1500/name/address removal/retained or explicitly refreshed destination/customer and warehouse change | Stable intended IDs/snapshots/prices/shipping, no current-master rewrite/hidden old address/recycled identity/auto-rebase | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-004 — material event/no-op/source atomicity | T003/T004/T006; BR-019/021; P06-VERIFY-008 current | Actual changed create/edit/no-op/stale source and faults after each applicable user/workspace/master/use/source/event write/before commit; independent coherent raw source/event/control oracle | Exactly one header event per material source revision, fresh no-op no new material revision/time/event, stale conflict, no partial source/event/control/use/currency effect after definite abort | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-005 — current source/master/use/currency races | T003/T004/T006; AS-009-C06; AS-015-C06; V31-11/12; V34-21 | Separate real sessions/normal source and legal master/archive/unit/selection/settings writers, A-first/B-first/simultaneous before genuine gate and ten fresh-fixture overlaps per critical initial race | Legal current review/revision/snapshot/old+new dependency/use/data guard ordering; no self-stale group/orphan/old-currency relabel or fake unlocked stock | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-006 — exact scoped source/list/event reads | T005/T007; FR-SAL-004 contribution; P06-VERIFY-012 current | Real >one event page via normal material edits, no-op/query literal/date/status/customer/W/sort/page/empty/foreign/read outage/coherent observation and actual query plans | Full matching metadata/recorded source/history/finite events, no unbounded/page-sum/internal/foreign leak or failed-read-as-zero/GET materialization | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-007 — current HTTP/security/family/plan/demo | T002–T006/T008; P06-VERIFY-012; V31-13; V34-01/03/17 | Current/expired/revoked session, CSRF/origin/method/header/body/strict fields, foreign customer/supplier/address/product/warehouse/source/line/event/filter IDs, both private plans/demo with owner cookie | Current authorized scope only, correct safe denial/no business effect, no accidental Pro gate/raw errors/Idempotency-Key or marker accepted on ordinary save | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-008 — ordinary source forms/lifetimes/uncertainty | T007/T008/T010; AS-017-C05/C07/C08; AS-010-C05; NFR-008 | Actual API-backed raw fields/snapshot/source/assignment/refetch/filter/back/unmount/old-epoch/no-response create/edit/reload/offline/reconnect/browser storage and independent network/source oracle | Useful dirty/revision/source state preserved, no price/address rebase/retired DTO/cache/toast/nav, payload persistence/auto queue/matching-values dedup/posting replay promise | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-009 — real saved entry versus typed future review | T002/T009/T011; P06-GATE-003/005; SG-04 | Actual saved-source entry/API/nullable or complete destination with no preview request/dispatch, plus separately labeled independent component/codec ready/shortage/plan/revision/ConfirmInput fixtures | Current entry usable and safe, exact typed future contract, no manual allocator/fake accepted source/operation/marker/production stub or stock proof from fixture | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-010 — current browser/keyboard/AT/style | T007–T010; P06-VERIFY-015 current; V34-18/19 | Actual current list/new/edit/detail/events/saved-entry normal states across required D34 supported engine/input/viewport/keyboard/NVDA+Edge/style matrix and recorded source context | Current required lanes pass or open NOT RUN; correct labels/error/focus/complete saved review/reflow/contrast/spacing/motion; no static/engine/native/stock substitution | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-011 — relevant actual checks and scoped handoff | T011/T012; P06-VERIFY-016; AS-018-C07; V34-24 | Actual inspected nonempty scripts/assertions/source/export graph/constraints/artifacts/revision/target/layer/privacy/owned resources and forward-reverse record/receiving review | Required current checks/records agree and exact actual S02 interface/remaining K/stock/global assertions retained; no fake future service/evidence or unsafe cleanup | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P06-S01-EXIT-001 | Actual valid ordinary sales Draft source/event/list/detail/forms and saved confirmation-entry contracts are implemented and qualified at their required current layers, ready for S02's real server stock/K integration without fake accepted behavior. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P06-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P06-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P06-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P06-S01-EXIT-005 | Exact current SO/event/input/query/identity/scalar/reference/index/DTO and typed future review contracts implemented under canonical owners | T002–T005/T009; P06-EXIT-007 current contribution; INTEGRATION-001 | NONE RECORDED for P06 | NOT RUN | No duplicate reservation/event schema/TTL/sequence/unowned action/new DTO authority field or request-time DDL |
| P06-S01-EXIT-006 | Actual complete ordinary Draft source/API/UI and deliberate null/select-retain shipping/stable row/price/money/use/data guards work with no stock/commitment/posting effect | T003/T004/T008; P06-EXIT-008; INTEGRATION-002/003 | NONE RECORDED for P06 | NOT RUN | Real required field/bound/zero-blank/nullable address/saved 1250/default 1500/stale/no-op/assignment/ordinary uncertainty cases required |
| P06-S01-EXIT-007 | Every material Draft source revision has exactly one matching immutable event in same transaction; no-op/stale and definite rollback/control ordering correct | T003/T004/T006; INTEGRATION-004/005; BR-019/021 | NONE RECORDED for P06 | NOT RUN | Required real ordinary source/event faults/races, no read-only/no-op guard or mock/cleanup proof |
| P06-S01-EXIT-008 | Actual current scoped source/detail/finite timeline/read interfaces and real current consumers/query/recorded facts/security/both-plan/demo behavior qualify | T005–T008; P06 current source read/security contributions; INTEGRATION-006/007 | NONE RECORDED for P06 | NOT RUN | No fake committed history/unbounded arrays/internal/private leakage/failed-read zero or accidental Pro restriction |
| P06-S01-EXIT-009 | Real saved-source confirmation entry and exact typed preview/input contract usable without stock policy/preview call/K dispatch, with concrete S02 qualifier | T009; P06-GATE-003/005; INTEGRATION-009 | NONE RECORDED for P06 | NOT RUN | No successful stub/fake ready/accepted confirm/client allocator/K marker or component fixture as real stock evidence |
| P06-S01-EXIT-010 | Actual current ordinary form/refetch/source identity/access/uncertainty behavior and required browser/keyboard/NVDA/style matrix pass | T007–T010; P06-EXIT-019 current contribution; INTEGRATION-008/010 | NONE RECORDED for P06 | NOT RUN | Required current FAIL/NOT RUN stays open, no blanket S02/P12 deferral or static/DOM/emulation/native inference |
| P06-S01-EXIT-011 | Actual affected quality/build/type/contract/API/replica/browser/AT/resource/privacy checks and scoped records/evidence agree | T011/T012; INTEGRATION-011; AS-018-C07 | NONE RECORDED for P06 | NOT RUN | Inspect real nonempty selectors/context, reuse valid unchanged proof, retain failures/current gap and preserve unrelated work |
| P06-S01-EXIT-012 | Actual valid Draft/line/snapshot/currency/control/source-event/read/review interface and exact next S02 action handed off with remaining global limits | T012; P06-GATE-003/005; P06-EXIT-021 | NONE RECORDED for P06 | NOT RUN | External atomic associations UNBOUND until authored; no FR-SAL-002/003/complete004/phase/M3/global/sample/report/native/host/restore/release completion from S01 |

Create per-task P14 evidence for new assertions. DONE requires all required result-bearing checks PASS and their evidence, including review of every linked source task.


### P14-S07-T014

**Qualify Verify actual S01 source and safe stock/coordinator readiness**

- [ ] P14-S07-T014 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T001](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t001) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T014/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 | P06 sections 4/6/12; S01 T002–T012; master section 7.7; schedule P06-S02; D34 section 4; D35; protocol | Verify real valid sales Draft/event/read/entry, canonical stock/current controls/lookup/client interfaces and owned context before consuming them; foundation files and inspection evidence are not sales runtime proof. | P06-S02-T001-AC-001, P06-S02-T001-AC-002, P06-S02-T001-AC-003 | T002 onward consume verified real producers; no confirmation or reservation capability is earned by authoring this file. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01/P04/P03/P02 contracts/source/tests/evidence and current foundation app/package graph | Inspect current equivalents | Normal Draft/stable line/shipping/price/event/entry and same-client stock/coordinator/current authority/read/recovery capability | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing control/evidence/owned harness descriptors | Existing docs; no P06 runtime proof observed | Current branch/user changes/run/app/DB/replica/worker/constraints/resources/cleanup readiness | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T001-VERIFY-001 — Actual producer consumed | P06-S02-T001-AC-001; P06-GATE-001/002/003; SG-04; FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 | Inspect actual source/installed constraints/nonempty producer assertions/evidence, not file count or foundation fixture; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Real S01 Draft/read/event/entry and safe stock/lookup/client/current control capability usable or exact missing dependency stays open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T001-VERIFY-002 — Owned target established | P06-S02-T001-AC-002; D34 section 4; NFR-012; FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 | Compare actual topology/bindings/ownership to independent descriptors; fail closed; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Independent expected resource/app/run/worker/cleanup bindings match actual context before writes | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T001-VERIFY-003 — Authority/status preserved | P06-S02-T001-AC-003; AS-018-C07; protocol; FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 | Actual instructions/Git/task/context review and precise dependency-ready next action; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | One actual active task, exact current scope and unrelated file/index/branch/evidence preserved | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T015

**Qualify Complete exact allocation, reservation, confirm/cancel and event contracts**

- [ ] P14-S07-T015 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T002](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t002) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T015/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 | D19 sections 3–10; D29 sections 4/7.2/9/13/15–18; D30 sections 4/6/10/13/14; D31 sections 5/8/10 | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | P06-S02-T002-AC-001, P06-S02-T002-AC-002, P06-S02-T002-AC-003 | T003–T005 build actual normal preview/confirm/cancel on these interfaces. P07 owns actual Picked-return/pick/ship integration and qualified normal future states. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/sales/ and existing scalar/operation exports; S01 source/event model/mapper/validation | PLANNED; reuse current actual owners | Exact ConfirmationPreview/ConfirmInput/CancelSalesInput/accepted/problem/SourceRow/SO/Event shapes | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Inventory-owned reservation model/repository/public contract and accepted evidence/source interfaces | PLANNED/reuse P04 owner | Immutable identity/active-terminal state/full own-set sums/CAS and exact installed indexes | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual contract/codec/schema/index/export tests | PLANNED; inspect actual selector owners | Independent finite vector/negative or aborted DB layer, actual accepted linkage later T004/T005/T006 | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T002-VERIFY-001 — Exact closed interfaces | P06-S02-T002-AC-001; D30 sections 10/13/14; V31-15; FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 | Independent 0/1/200/201/revision/duplicate/unknown/null/quantity/array order/compiled type vectors; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Strict finite preview/confirm/cancel/scalar/bounds/reason-free state/input/DTO schemas and typed exports preserve owning contract | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T002-VERIFY-002 — Canonical reservation identity/constraints | P06-S02-T002-AC-002; D29 sections 7.2/15/16; BR-025; FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 | Inspect actual installed definitions and independent model/codec/negative-or-aborted constraint probes, positive linkage later normal producers; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Exact immutable full own-set/state/index options, no duplicate model/TTL/remaining counter/key partition | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T002-VERIFY-003 — Safe source/event/result mapping | P06-S02-T002-AC-003; BR-019/023; D29/D30/D31; FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 | Independent serializer/export/source-result/body/digest/actor privacy vectors and canonical ownership graph review; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Finite IDs/stamps/source/ordered result bounds and private projection exact, no fabricated accepted future Picked/Shipped record | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T016

**Qualify Implement complete candidate discovery and real read-only greedy preview**

- [ ] P14-S07-T016 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T003](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t003) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T016/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 | D19 sections 4/5; D30 section 10; D31 sections 6/10.1/16.1; D34 sections 7/8/9 | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | P06-S02-T003-AC-001, P06-S02-T003-AC-002, P06-S02-T003-AC-003 | T004 invokes the same policy inside genuine mutation boundary and revalidates exact reviewed plan. S01 entry becomes real stock preview only when T008 wires this actual producer. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ preview/candidate policy/service/repository/public read and exact route/controller | PLANNED; extend S01 owner | GET /sales-orders/:id/confirmation-preview and one shared deterministic policy for preview and transactional confirm | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual scoped inventory/product/warehouse/bin read interfaces and bounded snapshot runner | PLANNED/reuse canonical current producers | Complete authoritative candidate H/R/identity/revision/eligibility observation, no GET materialization | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual preview/policy/query/read/API tests | PLANNED | Independent literal plans/full availability/empty stock/limits/foreign/no-write oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Test literal demand5 at A-01 A3/A-02 A4 ->3/2; A5/B1 request3/2 shortage; separate sufficient B2, missing shipping, wrong parent/foreign/inactive/read outage, real candidate beyond first 200 and computed 200/201 complexity.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T003-VERIFY-001 — Real complete ready/shortage preview | P06-S02-T003-AC-001; AS-003-C01/C02; D30 section 10; FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 | Actual API/owned replica normal Draft+stock, independent candidate/source/control/physical before-after and literal expected DTO; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual eligible saved source produces exact full plan or all short observations with allocations=[], no hold/write/physical or source change | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T003-VERIFY-002 — Canonical full candidate policy | P06-S02-T003-AC-002; AS-003-C04 policy; V31-03; FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 | Normal >200-bin fixtures/positive far candidate and 200/201 plan, independent full-query/plan/oracle and input-limit separate vectors; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Exact code/ID greedy and whole universe/true availability, no first 200/manual/cross-warehouse/incoming/transit fallback; computed limit distinct | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T003-VERIFY-003 — Current shipping/scope/error safe | P06-S02-T003-AC-003; AS-003-C03; NFR-003/004/017; FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 | Actual finite HTTP/current and foreign/source/body/query/method/read-failure/budget/no-write corpus; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Missing complete saved address/active or scoped relationship/required read fails exact contract without leakage/fake zero or balance materialization | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T017

**Qualify Implement complete atomic reviewed confirmation and active own reservations**

- [ ] P14-S07-T017 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T004](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t004) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T017/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | D19 sections 5–7/9; D29 sections 4/7.2/9/13/15; D30 sections 10/13/14; D31 sections 4–8/10.1/14–16 | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | P06-S02-T004-AC-001, P06-S02-T004-AC-002, P06-S02-T004-AC-003, P06-S02-T004-AC-004 | T005 cancels genuine confirmed own commitments; T006 populates real source/lookup/history; T007 qualifies actual last-unit/phantom/fault/replay and T008 binds real form before dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ confirmation coordinator/source adapter/repositories/routes/controller | PLANNED; reuse canonical source and P04 accepted core | Exact K(sales.confirm)/ConfirmInput and one whole-source CAS/event/result | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing inventory.public.ts checked reserve/reservation/active sum/accepted operations plus current master/workspace controls | PLANNED/reuse actual P04/P03/P02 interfaces | Same-client session/deadline, sorted genuine current eligibility/candidate/balance predicates | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual confirmation atomicity/shortage/stale/identity API/replica tests | PLANNED | Independent complete source/stock/reservation/event/lock/control/evidence oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

11. Qualify real A5/B1 request3/2 whole failure and independent sufficient B2, stale/invalid relationships/later-line faults and original accepted replay; later T007 supplies wider race/driver corpus.
12. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T004-VERIFY-001 — Whole source reserve or rollback | P06-S02-T004-AC-001; AS-003-C01/C02; BR-009/021; FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | Actual normal Draft/stock/API/replica with independent literal per-product quantities/full current write-set; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | All A3/B2 commitments accepted only in sufficient branch, shortage B1 leaves whole Draft/source/H/R/rows/event/accepted facts at baseline | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T004-VERIFY-002 — Exact reviewed policy/identity | P06-S02-T004-AC-002; AS-003-C03/C04 policy; V31-03; FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | Actual preview-then-mutable candidate/revision/input cases and independent deterministic fact/freshness oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Current full candidate recomputation and source/bin/balance review enforce shortage/stale/limit/foreign/duplicates without substitution | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T004-VERIFY-003 — Atomic evidence/nonphysical effect | P06-S02-T004-AC-003; BR-001/019/021/025; V31-01; FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | Actual raw complete source/reservation/event/control/lock/result/physical records and first/later write faults; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | One source revision/full own active set/reserve event/accepted result/use/control, H unchanged/no movement/shipment, definite fault aborts all | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T004-VERIFY-004 — Replay/current result truthful | P06-S02-T004-AC-004; BR-023; AS-005-C03/C04; V31-05; FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | Real accepted normal confirm/evidence/current metadata/later cancel when available/old revision/key conflict and DTO/control observations; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Original accepted identity before new gates, no duplicate reserve/event/control, current source read distinct and prior lock provenance preserved | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T018

**Qualify Implement Draft/Confirmed whole cancellation and exact own release**

- [ ] P14-S07-T018 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T005](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t005) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T018/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 | D19 sections 7–9; D20 section 8; D29 sections 7.2/9; D30 section 10; D31 sections 6–8/10.4/14–16 | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | P06-S02-T005-AC-001, P06-S02-T005-AC-002, P06-S02-T005-AC-003 | T006 proves current own history/lookup, T009 current cancel UI. T013 hands same source/cancellation owner to P07, including mandatory full original-bin return before actual picked release. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ cancellation coordinator/source adapter/event/repositories/routes | PLANNED; single sales owner | Exact K(sales.cancel)/Expected+returnAcknowledgements state/source CAS/event/result | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Canonical inventory own-active-set/release/state transition and master dependency controls | PLANNED/reuse P04/P03/P02 | Exact current scoped reservation identities/quantity/status/revision/terminal stamps and checked R release | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual cancel/own-set/rollback/source-state API and real replica tests | PLANNED | Independent normal H10/O1R4/O2R2 and Draft/source/event/other-order oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Qualify normal Draft cancellation and H10/O1R4/O2R2 ->cancel O1 H10/R2/A8, wrong/foreign/duplicate/missing own-set/no-op/terminal/stale/key/definite faults. Actual Picked/Shipped acceptance/races require P07 normal producer, not raw positive states.
9. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T005-VERIFY-001 — Whole current cancellation correct | P06-S02-T005-AC-001; AS-006-C01; BR-012/019; FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 | Normal stock/Draft/confirm/cancel API/replica and independent complete own/other-order/source/event/physical oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Draft no release or Confirmed exact O1 full release to H10/R2/A8, O2 active2 preserved, source/event/terminal rows linked with no physical movement | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T005-VERIFY-002 — Mismatch/atomic replay safe | P06-S02-T005-AC-002; BR-021/023/024/025; V31-07; FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 | Independent identity/status vectors plus actual current negative/fault/key/replay tests; no corrupted positive fixture as valid business proof; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Wrong own identities/quantity/status/revision/relationship or definite write fault fails without approximate/clamped release; original accepted replay once/new-key conflict | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T005-VERIFY-003 — Picked/ship handoff guarded | P06-S02-T005-AC-003; P06-GATE-007; D20 section 8; FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 | Code/contract/state dispatch/typed acknowledgement/receiving action gate review; actual Picked/Shipped evidence expressly unqualified; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Exact common state/ack interface, no empty-ack Picked fallback/second release/path or fake future state acceptance; real qualification P07 before pick | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T019

**Qualify Integrate populated commitments, timeline, lookup and no-repair reconciliation**

- [ ] P14-S07-T019 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T006](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t006) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T019/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 | D19 sections 7/10/11; D17; D29 sections 7/9/13; D30 sections 4/5/10/13; D31 section 16.1; D36 read-only diagnostics | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | P06-S02-T006-AC-001, P06-S02-T006-AC-002, P06-S02-T006-AC-003 | T007/T010 use actual source/lookup/reconciliation evidence; T008/T009 real forms link current source/result; P07/P09/P10 receive exact frozen/current canonical facts. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Existing sales/public source/event/read mappers and inventory own commitment queries | PLANNED; extend S01/P04 owners | Real full source/alloc/reservation/event/result/recorded facts and finite timeline | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing operation source resolver/evidence and current inventory/customer/location/blocker consumers | PLANNED/reuse narrow application composition | Actual authorized PO-independent sales source binding/majority lookup/current history and no-repair diagnostics | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Qualify actual source/API/majority accepted lookup/KEY_REUSE/current security/foreign/error and complete history links, preserving canonical source/model ownership.
9. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T006-VERIFY-001 — Actual commitment/history source faithful | P06-S02-T006-AC-001; AS-003-C04 contribution; FR-SAL-004; BR-019; FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 | Actual normal confirm/cancel/material edit source/API and independent complete raw records/matching projections/history pagination; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Complete full current SO/own allocation/reservation/events/result identities, safe snapshots/timeline and accepted-current separation | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T006-VERIFY-002 — Coherent conservation/current consumers | P06-S02-T006-AC-002; BR-001/024; V34-13; FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 | Independent coherent whole-scope scan/raw source and actual scoped consumer/read-failure/no-write observations; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | H unchanged by current actions, R complete active sum, own line quantities/source/event/evidence agree; errors no repair/zero fabrication | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T006-VERIFY-003 — Lookup/remaining ownership honest | P06-S02-T006-AC-003; NFR-003/014/017; D30 section 13; FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 | Actual protected lookup/history/current source/foreign/security/DTO/error plus exact later producer/assertion map; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Real source-bound current-authorized majority accepted/unresolved behavior without key/digest/private leak, no fake P07/count/report proof | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T020

**Qualify full candidate, last-unit, source, identity and rollback races**

- [ ] P14-S07-T020 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T007](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t007) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T020/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 | P06-VERIFY-001/003–013; D34 sections 4/7–11; D31 sections 4/6/7/10/14–17; D35/D36 | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | P06-S02-T007-AC-001, P06-S02-T007-AC-002, P06-S02-T007-AC-003, P06-S02-T007-AC-004 | T008/T009 consume real server safety before action enablement. T010 broadens actual form/storage/recovery, T011 current AT/browser matrix; no future P07 normal state is fabricated. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual sales API/policy/source/reservation/event tests and owned barrier/fault/network/process/clock resources | PLANNED; reuse qualified harness | Independent complete candidates/rows/revisions/source/effects/accepted/control/late work oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual affected source/master/inventory/runner/lookup code | PLANNED canonical owners | Fix introduced defects without patching fixtures or relaxing contracts | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify full candidate, last-unit, source, identity and rollback races | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 |
| P07/global consumer boundary | T008/T009 consume real server safety before action enablement. T010 broadens actual form/storage/recovery, T011 current AT/browser matrix; no future P07 normal state is fabricated. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

1. Create positive stock through guarded opening or actual receipts and positive sales states only through normal Draft/preview/confirm/cancel. No raw H/R/reservation/confirmed/Picked/shipped/accepted operation fixtures.
2. Prove A5/B1 request3/2 whole shortage and independent B2 success, literal greedy3/2, missing shipping, inactive/foreign/wrong warehouse/source/line/balance, zero/overflow/duplicate/1–100/200/201 and read limits.
3. Read true candidate universe beyond first 200; test available stock only after 200 bins, required200 versus201 computed plan separate from invalid201 request, no truncation/manual shortcut.
4. After real preview vary selected bin metadata/revision, new earlier stocked bin/new tuple, sufficient plan, normal reserve/cancel away-back freshness and reserved-only change; current insufficient shortage versus sufficient stale/limit is exact.
5. Two distinct SOs contend last real unit; same SO confirm/confirm, Draft edit/confirm/cancel, new source/master/unit/archive/current legal currency and relevant available producer writers use genuine common control.
6. Run A-first/B-first/simultaneous before shared serialized fence and ten fresh-fixture overlaps per critical initial race; one last-unit winner H1/R1/A0, loser Draft/no allocations/reservations/confirmed event/acceptance/new movement.
7. Inject definite first/later balance/reservation/source/event/use/lock/accepted write and precommit faults; whole source/stock/rows/controls/evidence baseline preserved, existing Draft events/prior lock unchanged.
8. Prove actual normal H10/O1R4/O2R2 own cancellation, missing/mismatched identity/status/sum fails safe, original accepted confirm replay after cancel, same key changed plan/source/revision/order/ack conflicts and protected fresh-key duplicate denied.
9. Exercise mandatory in-transaction accepted hit after preflight gap ->abort provisional fences->fresh current-authorized primary-majority reconfirm; missing/unavailable not success, no replay controls/events.
10. Use actual normal-source majority commit/response loss/driver labels/network/visibility outage/restart/late settlement; no fresh body after unresolved commit. Reuse unchanged qualified runner budget evidence, rerun affected branches.
11. Test current security/CSRF/origin/workspace/source-family/secondary IDs/direct demo owner cookie and both private plans; no external provider or full sample setup.
12. Retain real source/revision/target/layer/procedure/expected/actual/failures/limits, quiesce/reconcile unknown work before independently owned cleanup. Later actual transfer/count/receipt/pick/ship combinations remain named owners.
13. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T007-AC-001 | Actual full policy/bounds | True ready/shortage/stale/complexity/foreign/shipping/limit/candidate/away-back behavior matches independent complete oracle | AS-003-C01–C04 current scope; V31-03/15 | [P06-S02-T007-VERIFY-001](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t007) |
| P06-S02-T007-AC-002 | Real contention no partial loser | One last-unit winner H1/R1/A0 and legal same-source/master/current writer ordering with no losing effect or orphan dependency | AS-004-C01/C02/C03; AS-009-C06; V34-21 | [P06-S02-T007-VERIFY-002](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t007) |
| P06-S02-T007-AC-003 | Definite failure rollback complete | No tentative reserve/release/source/event/lock/control/evidence partial result after applicable first/later write/precommit fault | BR-021; V31-01 | [P06-S02-T007-VERIFY-003](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t007) |
| P06-S02-T007-AC-004 | Real replay/commit outcomes safe | Original accepted key once, changed intent/fresh source protections, current majority/reconfirmation/commit-only/unknown/late resources correct | AS-005-C02/C03/C04/C07/C08 support; V31-05/06 | [P06-S02-T007-VERIFY-004](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t007) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T007-VERIFY-001 — Actual full policy/bounds | P06-S02-T007-AC-001; AS-003-C01–C04 current scope; V31-03/15; FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 | Actual normal sources/API/replica/complete candidate/literal plan/revision and safe no-effect corpus; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | True ready/shortage/stale/complexity/foreign/shipping/limit/candidate/away-back behavior matches independent complete oracle | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T007-VERIFY-002 — Real contention no partial loser | P06-S02-T007-AC-002; AS-004-C01/C02/C03; AS-009-C06; V34-21; FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 | Separate real sessions/pre-fence ordered/simultaneous/ten fresh critical repeats and complete raw source/control/identity oracles; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | One last-unit winner H1/R1/A0 and legal same-source/master/current writer ordering with no losing effect or orphan dependency | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T007-VERIFY-003 — Definite failure rollback complete | P06-S02-T007-AC-003; BR-021; V31-01; FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 | Real owned replica faults/full coherent baseline including pre-existing events/lock/other order, no mock/cleanup repair; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | No tentative reserve/release/source/event/lock/control/evidence partial result after applicable first/later write/precommit fault | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T007-VERIFY-004 — Real replay/commit outcomes safe | P06-S02-T007-AC-004; AS-005-C02/C03/C04/C07/C08 support; V31-05/06; FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 | Actual source/API/evidence/driver/response/restart/clock/resource and original-versus-current-attempt observations; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Original accepted key once, changed intent/fresh source protections, current majority/reconfirmation/commit-only/unknown/late resources correct | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T021

**Qualify Wire and qualify actual full server confirmation review before dispatch**

- [ ] P14-S07-T021 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T008](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t008) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T021/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 | P06-GATE-004/005; D19 sections 5/6/11; D07/D13/D27/D28; D30 section 10/13/14; D31 section 16 | Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission. | P06-S02-T008-AC-001, P06-S02-T008-AC-002, P06-S02-T008-AC-003 | T009 current cancellation uses same owner; T010 actual recovery permutations and T011 full current matrix. No current safety failure permits dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ confirmation-entry/review/typed real preview and confirm adapters plus existing route | PLANNED; extend actual S01 components | /app/sales-orders/:salesOrderId/confirm, actual saved source/preview/no client allocator | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing scoped operation/query/provider/marker/outcome owners | PLANNED/reuse qualified P04/P02 | Real source key/frozen plan/epoch/storage-before-Fetch/result/current refresh | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual normal API-backed confirmation browser/contract/recovery tests | PLANNED | Independent source/plan/revision/request/storage/result/reservation oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

6. Qualify actual normal source/API/accepted public lookup/original-key replay/marker/storage/unknown/access/result flow before enabling Confirm; S01 component fixture is not real business proof.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T008-VERIFY-001 — Real complete preview/review | P06-S02-T008-AC-001; AS-003 current scope; AS-017-C05; FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 | Actual API-backed normal stock/Draft preview/browser with independent DOM/request/complete plan/revision oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual normal source/server policy/line/plan/shipping/error states and complete bounded review match owning DTO, no client allocation/partial/manual fallback | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T008-VERIFY-002 — Real first K consumer qualified | P06-S02-T008-AC-002; SG-04; AS-005-C02–C08 support; FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 | Owned real browser/API/majority/source/reservation/evidence/storage/request/result observations; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual confirmation source/API/accepted lookup/replay/marker-before-send/outcome proven before enablement, original plan/epoch preserved | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T008-VERIFY-003 — Dirty/result/unknown feedback truthful | P06-S02-T008-AC-003; AS-017-C07/C08; AS-010-C05; BR-023; FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 | Actual concurrent stock/review/refetch/response loss/error/unmount/epoch/query/toast/navigation cases; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | No review rebase/auto-trim/optimistic reserve, accepted-refresh warning distinct, route/access lifetime cannot lose original intent or leak old callback | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T022

**Qualify Deliver actual Draft/Confirmed cancellation review and guarded P07 return interface**

- [ ] P14-S07-T022 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T009](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t009) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T022/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 | D19 section 8/11; D20 section 8; D28 section 11; D30 section 10/13; D31 section 10.4/16 | Implement exact full cancellation page on actual current source/own commitments with real K recovery, preserving P07's mandatory original-bin return and same service ownership. | P06-S02-T009-AC-001, P06-S02-T009-AC-002, P06-S02-T009-AC-003 | T010/T011 qualify current real cancel states/lifetimes. T013 hands actual same-owner picked-return integration/qualification to P07 before enabling its Mark picked workflow. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ cancellation page/typed adapter/source/own plan/current result bindings | PLANNED; existing sales owner | /app/sales-orders/:salesOrderId/cancel with exact current full source/returnAcknowledgements=[] | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing operation/marker/provider/query/outcome/shared review components | PLANNED/reuse qualified owners | Same original source/body/key/epoch, marker-before-send/no queue/current safe result | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual normal current cancellation API/browser tests and separate Picked contract fixtures | PLANNED | Independent own/other-order/review/storage/result/no-physical oracle; future state proof labeled | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Qualify actual normal Draft and own Confirmed cancel, current source/revision/keys/foreign/safe feedback/access faults; actual Picked/Shipped service/races/UI remain P07 before first pick enablement.
9. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T009-VERIFY-001 — Whole current review/release correct | P06-S02-T009-AC-001; AS-006-C01; FR-SAL-003 contribution; FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 | Normal actual browser/API/stock/two orders/cancel and complete independent source/own-other rows/DOM/request oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual Draft or full own Confirmed review/body[]/source/result/other orders preserved, H unchanged/no movement or mandatory reason | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T009-VERIFY-002 — Real K cancellation safe | P06-S02-T009-AC-002; SG-04; AS-005 current support; V34-19; FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 | Actual current cancel browser/API/evidence/response/refetch/storage/lifetime observations; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual source/API/lookup/replay/marker/storage/outcome/epoch qualify before dispatch, no queue/rebase/private body persistence or accepted-refresh false failure | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T009-VERIFY-003 — P07 return/state gate preserved | P06-S02-T009-AC-003; P06-GATE-007; D20 section 8; FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 | Actual route/contract/state dispatch/component layers and precise P07 receiving gate, no fake future accepted source; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | No Picked-as-Confirmed fallback/fake physical acknowledgement/new release service; exact original-bin full-set interface and first-pick integration owner | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T023

**Qualify actual confirmation/cancellation lookup, marker and recovery lifetimes**

- [ ] P14-S07-T023 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T010](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t010) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T023/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | P06-VERIFY-013/014; D07/D13; D30 sections 13/14; D31 sections 4/7/15/16; D34 section 10; D35/D36 | Prove actual normal K source/client behavior through real accepted lookup/replay/response loss/storage limits/bounded inspection/payload loss/access epochs, without duplicate reserve/release or guessed no effect. | P06-S02-T010-AC-001, P06-S02-T010-AC-002, P06-S02-T010-AC-003, P06-S02-T010-AC-004 | T011/T012 consume actual current K/browser/evidence; full AS-005-C01 needs actual receipt+shipment and P13 actual host/restore/lost-tail remains unqualified. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual current confirm/cancel/source/lookup/operation client/provider/query owners | PLANNED prior outputs | Normal accepted source/API not controlled fixture, historical result/current source/original intent state | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual isolated browser/network/clock/fault/process/storage/resource tests | PLANNED/reuse harness | Independent request/delay/frozen body/marker/epoch/raw source/stock/event/operation oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Prove actual normal K source/client behavior through real accepted lookup/replay/response loss/storage limits/bounded inspection/payload loss/access epochs, without duplicate reserve/release or guessed no effect.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify actual confirmation/cancellation lookup, marker and recovery lifetimes | Prove actual normal K source/client behavior through real accepted lookup/replay/response loss/storage limits/bounded inspection/payload loss/access epochs, without duplicate reserve/release or guessed no effect. | BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 |
| P07/global consumer boundary | T011/T012 consume actual current K/browser/evidence; full AS-005-C01 needs actual receipt+shipment and P13 actual host/restore/lost-tail remains unqualified. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

1. Use actual normal confirmation/cancellation/accepted evidence and suppress browser response after real majority commit; lookup/explicit permitted same-intent replay finds one effect, no new key.
2. Replay original accepted confirm after actual cancellation with its old source/bin/balance reviews; return historical Confirmed summary and current Cancelled source separately, no re-reserve/event/control.
3. Change source/plan/quantity/review/array order/return input under accepted key, test foreign scope and safe KEY_REUSE/denial; no private stored body/digest/key in projection/log/URL.
4. Inspect exact closed marker fields/20 unresolved/tab/2KiB UTF-8/19-20-21/Unicode/blocked/quota/corrupt/version/forged scope/action and storage-before-Fetch; failure blocks new required dispatch, safe existing read available, no silent eviction or payload backup.
5. Verify retry:false/networkMode:always/pre-dispatch offline/local duplicate guard/no persisted/resumed/reconnect/background/serialization mutation queue. Known local not-sent differs from post-dispatch unknown.
6. Measure four read-only inspections after 1/2/4/8 seconds/Retry-After/stop/exhaustion/deliberate recheck without hidden Query retries. Inconclusive remains unresolved.
7. Explicit same-key replay only exact surviving original in-memory body/source/key/current security. Reload/lost payload means authorized lookup/source/history/operator guidance with replay disabled/explanation, no reconstruction/rebase.
8. Later401/403/422/stale/rolledBack/notAdmitted/GET404/absence/outage cannot alone settle prior unknown; acceptance survives decode/log/refetch/diagnostic failure, current attempt versus original intent separate.
9. Exercise close/Escape/unmount/logout/demo/reauth/principal/workspace/epoch and delayed lookup/result/cache/toast/navigation; hide original unresolved marker while clearing ordinary private state, exact matching minimal late resolution only.
10. Capture real source/revision/target/driver/browser/layer/expected/actual/failures/limits, tracked late work settlement before owned cleanup; no force-unlock/repeat physical handling/operator repair or absent-result no-effect oracle.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T010-AC-001 | Actual recovery/replay once | Real response-lost accepted confirm/cancel and old review replay after later source progress yields one source/reservation/release/event/result, no new controls | AS-005-C02/C03/C04; V31-05/06 | [P06-S02-T010-VERIFY-001](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t010) |
| P06-S02-T010-AC-002 | Marker privacy/current access safe | Exact minimal bounded storage before send/fail-closed new dispatch/current scope/retirement with no private payload/token/digest/old callback leak | AS-005-C06; AS-010-C05/C06; NFR-014 | [P06-S02-T010-VERIFY-002](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t010) |
| P06-S02-T010-AC-003 | Bounded explicit no-queue recovery | Four read-only inspections/Retry-After/recheck, explicit exact-memory replay only; payload loss read-only, no automatic/reconnect mutation | AS-005-C06/C08; V31-16 | [P06-S02-T010-VERIFY-003](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t010) |
| P06-S02-T010-AC-004 | Original outcome/resource honesty | Later attempt/error/absence/timeout never original no-effect, known accepted-refresh separate, settled resource ownership no cleanup proof | AS-005-C05/C07; D31 sections 15/16 | [P06-S02-T010-VERIFY-004](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t010) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T010-VERIFY-001 — Actual recovery/replay once | P06-S02-T010-AC-001; AS-005-C02/C03/C04; V31-05/06; BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual normal browser/API/majority/evidence/raw source/event/stock and historical/current result oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Real response-lost accepted confirm/cancel and old review replay after later source progress yields one source/reservation/release/event/result, no new controls | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T010-VERIFY-002 — Marker privacy/current access safe | P06-S02-T010-AC-002; AS-005-C06; AS-010-C05/C06; NFR-014; BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual raw sessionStorage/Unicode/quota/corruption/forgery/epoch/provider/request/cache/toast assertions; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Exact minimal bounded storage before send/fail-closed new dispatch/current scope/retirement with no private payload/token/digest/old callback leak | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T010-VERIFY-003 — Bounded explicit no-queue recovery | P06-S02-T010-AC-003; AS-005-C06/C08; V31-16; BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual clock/request method/count/frozen original body/storage/reload/offline/explicit-click oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Four read-only inspections/Retry-After/recheck, explicit exact-memory replay only; payload loss read-only, no automatic/reconnect mutation | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T010-VERIFY-004 — Original outcome/resource honesty | P06-S02-T010-AC-004; AS-005-C05/C07; D31 sections 15/16; BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual ordered original-unknown/later-failure/current lookup/refetch/late-command/oracle and cleanup context; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Later attempt/error/absence/timeout never original no-effect, known accepted-refresh separate, settled resource ownership no cleanup proof | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T024

**Qualify complete current sales/reservation/cancellation browser and AT states**

- [ ] P14-S07-T024 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T011](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t011) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T024/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | P06-VERIFY-015; D08/D26/D27/D28; D34 section 13; actual current source/query/outcome contracts | Verify actual full current P06 source/forms/real preview/ready-shortage-stale-limit/confirm/current cancel/events across required browser/input/keyboard/assistive/style and access-lifetime matrix. | P06-S02-T011-AC-001, P06-S02-T011-AC-002, P06-S02-T011-AC-003 | T012/T014 consume required current lane results and exact gaps. P07 real Picked/return/ship screens must qualify separately on actual producers. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual sales list/new/edit/detail/events/real confirm/cancel/review/shared feedback components | PLANNED prior outputs | Fix current full source/plan/error/lifetime/accessibility defects, no fake P07 states | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual supported browser/keyboard/NVDA/style and tests/e2e owner | PLANNED; actual binaries/resources inspected | Real current per-screen/state/input/environment evidence, no DOM/native/host inference | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Verify actual full current P06 source/forms/real preview/ready-shortage-stale-limit/confirm/current cancel/events across required browser/input/keyboard/assistive/style and access-lifetime matrix.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify complete current sales/reservation/cancellation browser and AT states | Verify actual full current P06 source/forms/real preview/ready-shortage-stale-limit/confirm/current cancel/events across required browser/input/keyboard/assistive/style and access-lifetime matrix. | FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 |
| P07/global consumer boundary | T012/T014 consume required current lane results and exact gaps. P07 real Picked/return/ship screens must qualify separately on actual producers. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

1. Inspect actual OS/browser/channel/binary/version/DPR/viewport/input/AT/source/app/owned fixture; identify required current lanes, not installed assumptions.
2. Exercise real normal source/read/Draft/history/preview/confirmation/cancel with saved-null/complete/retained destination, long text/many bounded allocations/zero prices and loading/empty/offline/error/not-found/stale/shortage/limit/accepted/unknown/reconciling/refresh-failed states.
3. Qualify stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit, applicable 320x800/390x844/768x1024/1024x768/1440x900, every evaluated screen at least 390/1440; touch Chromium/WebKit390 portrait/landscape labeled emulation.
4. Use actual keyboard/NVDA+Edge for selectors/line/plan/source/bin/revision/error/summary/full-review/focus/navigation/live announcements; no hidden unreviewed rows/header-only attestation.
5. Verify safe Close view/Escape/back-to-edit during pending/unknown and truthful no-physical confirm/release context, no focus/network prison or duplicate polling announcements/toast-only feedback.
6. Check contrast/200% text+zoom/320 CSS-pixel reflow/user spacing/forced colors/reduced motion and responsive full source/plan/history.
7. Record actual current access/dirty/revision/filter/route/late-result/private cache states, preserve required current missing NOT RUN/FAIL as open, no wholesale P12 deferral or inferred native/host proof.
8. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T011-AC-001 | Current full matrix verified | Required current real source/preview/confirm/cancel screens/states/engines/viewports/input pass or precise required missing lane open | V34-18/19; D34 section 13 | [P06-S02-T011-VERIFY-001](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t011) |
| P06-S02-T011-AC-002 | Accessible complete review/feedback | Real keyboard/NVDA labels/errors/focus/one announcement/reflow/contrast/motion/spacing/full plan and safe close usable | AS-017-C09/C10; NFR-006 | [P06-S02-T011-VERIFY-002](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t011) |
| P06-S02-T011-AC-003 | State/lifetime/proof truthful | Dirty/review/current scope/accepted-refresh/unknown safe, no fake P07/DOM/emulation/global/native/host overclaim | AS-017-C07/C08; AS-010-C05; NFR-014/018 | [P06-S02-T011-VERIFY-003](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t011) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T011-VERIFY-001 — Current full matrix verified | P06-S02-T011-AC-001; V34-18/19; D34 section 13; FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual API-backed normal source/browser/OS/version/DPR/viewport/input/AT evidence; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Required current real source/preview/confirm/cancel screens/states/engines/viewports/input pass or precise required missing lane open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T011-VERIFY-002 — Accessible complete review/feedback | P06-S02-T011-AC-002; AS-017-C09/C10; NFR-006; FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual keyboard/NVDA+Edge/manual/computed style/independent expected interaction assertions; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Real keyboard/NVDA labels/errors/focus/one announcement/reflow/contrast/motion/spacing/full plan and safe close usable | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T011-VERIFY-003 — State/lifetime/proof truthful | P06-S02-T011-AC-003; AS-017-C07/C08; AS-010-C05; NFR-014/018; FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual navigation/provider/source/error/result/request/artifact/layer/privacy/remaining owner review; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Dirty/review/current scope/accepted-refresh/unknown safe, no fake P07/DOM/emulation/global/native/host overclaim | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T025

**Run affected full P06 integration and independent evidence checks**

- [ ] P14-S07-T025 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T012](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t012) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T025/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24 | P06 sections 8/9/12; D34/D35/Evidence; D37 section 14; actual S01 and current outputs | Verify complete actual S01/S02 source/API/UI/stock/event/lookup/recovery and current quality gates, fixing introduced integration regressions without redundant unrelated suites or global proof inflation. | P06-S02-T012-AC-001, P06-S02-T012-AC-002, P06-S02-T012-AC-003 | T013 validates actual frozen P07 interface without creating future source; T014 reconciles actual full phase records only when current required exits pass. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual affected contracts/source/inventory/API/frontend/query/provider/index/script/test graph | PLANNED outputs; reuse actual base scaffolds | Relevant nonempty format/lint/type/build/export/unit/API/replica/browser/AT and current consumer integration | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual sanitized source/target/layer/artifacts and independent current physical/commitment/source oracle | NONE RECORDED for P06 | Scoped result/limitations/failure history/resource/evidence review | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Verify complete actual S01/S02 source/API/UI/stock/event/lookup/recovery and current quality gates, fixing introduced integration regressions without redundant unrelated suites or global proof inflation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Run affected full P06 integration and independent evidence checks | Verify complete actual S01/S02 source/API/UI/stock/event/lookup/recovery and current quality gates, fixing introduced integration regressions without redundant unrelated suites or global proof inflation. | FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24 |
| P07/global consumer boundary | T013 validates actual frozen P07 interface without creating future source; T014 reconciles actual full phase records only when current required exits pass. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

1. Inspect actual diff/manifests/lockfile/scripts/nonempty selectors/constraints and unchanged valid producer evidence; reuse qualified unchanged proof, rerun affected/failed checks.
2. Run relevant actual format/lint/typecheck/build/runtime export graph/unit/component/API/replica/browser/AT checks, not an invented command from references.
3. Trace normal Draft->saved shipping->actual preview->confirm->source/commitment/event/lookup and independent own cancellation through real UI/API, plus whole shortage/stale/limit/foreign/current error branches.
4. Compare complete independent raw stock/active reservation/source/line/event/use/control/accepted facts, no current-page sum or production allocator/filter as expected value.
5. Verify S01 old ordinary create/edit/no-op/snapshot/revision/source events remain correct and S01 entry now bound only to real actual server policy/K flow.
6. Review all required current source/race/fault/driver/security/plan/demo/recovery/browser/AT/privacy/resource results and accepted-current/history separation; no required gap hidden by phase/sprint label.
7. Qualify available actual normal receipt/stock/metadata writers when present; retain genuine future transfer/count/clearance/pick/ship combinations with P07–P09/P12 owners, not fake positive rows.
8. Revalidate independent owned target/resource/late work settlement before cleanup; preserve failures/private evidence boundaries and exact next handoff.
9. This task earns current integration verification; it does not require T013/T014 or phase DONE before starting its procedures.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T012-AC-001 | Relevant actual checks agree | Required current source/contract/API/replica/UI/recovery/browser/AT assertions pass or exact current gap remains open | P06 section 9; V34-09/18/19/21/24 | [P06-S02-T012-VERIFY-001](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t012) |
| P06-S02-T012-AC-002 | Actual full current source coherent | Normal complete reserve/shortage/own release/history/lookup/client matches independent stock/source/event/operation invariants | AS-003; AS-004; AS-006-C01; V34-13 | [P06-S02-T012-VERIFY-002](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t012) |
| P06-S02-T012-AC-003 | Safety/remaining proof honest | No unsafe cleanup/repair/private payload leak/fake future state/global/native/host acceptance; current gates and later owners exact | NFR-012/014/018; P06 section 12 | [P06-S02-T012-VERIFY-003](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t012) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T012-VERIFY-001 — Relevant actual checks agree | P06-S02-T012-AC-001; P06 section 9; V34-09/18/19/21/24; FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24 | Inspect actual nonempty selectors/results/revision/target/layer with unchanged evidence reuse and fixed failures; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Required current source/contract/API/replica/UI/recovery/browser/AT assertions pass or exact current gap remains open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T012-VERIFY-002 — Actual full current source coherent | P06-S02-T012-AC-002; AS-003; AS-004; AS-006-C01; V34-13; FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24 | Real API-backed normal source/browser plus coherent complete independent DB/context oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Normal complete reserve/shortage/own release/history/lookup/client matches independent stock/source/event/operation invariants | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T012-VERIFY-003 — Safety/remaining proof honest | P06-S02-T012-AC-003; NFR-012/014/018; P06 section 12; FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24 | Actual source/write-set/resources/settlement/artifacts/privacy/current-versus-later assertion map; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | No unsafe cleanup/repair/private payload leak/fake future state/global/native/host acceptance; current gates and later owners exact | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T026

**Validate frozen commitment and same-owner cancellation handoff to P07**

- [ ] P14-S07-T026 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T013](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t013) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T026/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07 | D19 sections 7/8/12; D20 sections 3–10/12; D29 sections 7.2/9; D30 section 10; D31 sections 10.2–10.4; master P07-S01 entry | Deliver and verify the actual typed frozen full plan/current own active set/read-history/source-cancellation interface P07 needs, while keeping its real Picked/ship/physical-return safety gate explicit. | P06-S02-T013-AC-001, P06-S02-T013-AC-002, P06-S02-T013-AC-003 | T014 records earned current P06 capability and exact P07 next task/missing association; P07 completes actual full workflow before enabling its first physical preparation action. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual sales.public.ts frozen source/plan/current own-set/history/cancellation interfaces and inventory public contract | PLANNED/reuse canonical owners | Exact source/line/allocation/reservation/bin/quantity/destination/price/revision/active versus historical facts | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Typed P07 consumer contract assertions and actual confirmed/current cancelled reader fixtures | PLANNED; P07 atomic association UNBOUND | Real current source interface readiness, no actual future pick/ship/return proof or new release owner | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Deliver and verify the actual typed frozen full plan/current own active set/read-history/source-cancellation interface P07 needs, while keeping its real Picked/ship/physical-return safety gate explicit.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Validate frozen commitment and same-owner cancellation handoff to P07 | Deliver and verify the actual typed frozen full plan/current own active set/read-history/source-cancellation interface P07 needs, while keeping its real Picked/ship/physical-return safety gate explicit. | FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07 |
| P07/global consumer boundary | T014 records earned current P06 capability and exact P07 next task/missing association; P07 completes actual full workflow before enabling its first physical preparation action. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

1. Inspect actual full accepted source/line/destination/cost/warehouse/bin/allocation/reservation IDs/quantity and event/operation lineage; exact frozen plan is fulfilled later, never a fresh greedy allocation.
2. Provide narrow typed trusted current-source/own-active-set read/check/cancellation entry within same sales owner and caller session; no sibling raw model/controller imports or second release/picklist stock model.
3. Test genuine normal Confirmed order with all its stock reserved/A0 and independent other-order commitments; own current reader remains valid, no demand freeA>=its already-owned q.
4. Preserve current versus historical plan distinction: cancelled owns frozen history but no active releasable set; future consumed/shipped records must not masquerade active. No old preview balance revision revalidation for unrelated later own fulfillment.
5. Verify exact Picked full original-bin/quantity acknowledgement schema/state boundary and same cancellation contract; no header-only/partial/foreign/missing/duplicate acknowledgement or empty-ack Picked fallback.
6. Assign P07-S01 actual pick-list/pick/Picked return/cancel service+UI/race qualification before enabling Mark picked. Actual normal P07 service can be tested while UI gated; no reverse prerequisite requiring its future PASS before constructing it.
7. Assign P07-S02 full own-reservation consumption/shipment/source negative movements/ship-cancel and P09/P12 actual count-floor/receipt/transfer/physical-clearance assertions; preserve unqualified normal producer IDs as UNBOUND.
8. Record precise actual interface/evidence/receiving capability/missing dependency and next authorized action during implementation, no P07 source/phase/sprint generated here.
9. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T013-AC-001 | Actual frozen own handoff usable | Normal Confirmed/current cancellation source/line/bin/reservation/history/current active set identities safely available even when freeA0 | FR-SAL-004 contribution; BR-024; D20 | [P06-S02-T013-VERIFY-001](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t013) |
| P06-S02-T013-AC-002 | Single cancellation/return gate exact | Same sales owner and typed full original-bin acknowledgement/source-status rules; actual P07 integration before first pick, no second release path/fake Picked proof | P06-GATE-007; D20 section 8 | [P06-S02-T013-VERIFY-002](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t013) |
| P06-S02-T013-AC-003 | Later source assertions bound honestly | Actual P07/P09/P12 consumers/remaining assertions/next action concrete or precise UNBOUND/missing context; no S02-only M3/global pass | P06-GATE-009; D37 section 14 | [P06-S02-T013-VERIFY-003](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t013) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T013-VERIFY-001 — Actual frozen own handoff usable | P06-S02-T013-AC-001; FR-SAL-004 contribution; BR-024; D20; FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07 | Actual normal current source/read/contract/API and independent complete own/other-order/frozen plan oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Normal Confirmed/current cancellation source/line/bin/reservation/history/current active set identities safely available even when freeA0 | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T013-VERIFY-002 — Single cancellation/return gate exact | P06-S02-T013-AC-002; P06-GATE-007; D20 section 8; FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07 | Actual public import/state/schema/consumer gate review and separately labeled contract vectors, normal future proof unqualified; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Same sales owner and typed full original-bin acknowledgement/source-status rules; actual P07 integration before first pick, no second release path/fake Picked proof | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T013-VERIFY-003 — Later source assertions bound honestly | P06-S02-T013-AC-003; P06-GATE-009; D37 section 14; FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07 | Actual receiving interface/procedure/evidence/map review, no invented external atomic task; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual P07/P09/P12 consumers/remaining assertions/next action concrete or precise UNBOUND/missing context; no S02-only M3/global pass | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T027

**Reconcile both P06 sprints, current phase exits and downstream records**

- [ ] P14-S07-T027 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P06-S02-T014](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t014) |
| Source phase / sprint | P06 / P06-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S07-T027/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 | Protocol; P06 sections 5/8/9/12; master/schedule; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | Bind actual S01/S02 implementation/independent assertions/evidence to P06 completion and exact P07 handoff, preserving concurrent foundation/user records and all unearned full/global/recovery scope. | P06-S02-T014-AC-001, P06-S02-T014-AC-002, P06-S02-T014-AC-003, P06-S02-T014-AC-004 | Actual next authorized dependency-ready P07/current consumer task or exact missing capability/context; unauthored atomic association remains UNBOUND. Only requested S02 document is created now. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint/S01/parent P06/D37 and existing Implementation control/spec/evidence references | Existing docs; only update under authorized implementation | Exact task/index/phase/progress/traceability/decision/blocker/handoff state/evidence agreement | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual P07/current consumer interfaces and sanitized scoped artifacts | PLANNED runtime outputs; no P06 evidence at authoring | Precise earned capability/current limits/next ready task or missing/UNBOUND context | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Bind actual S01/S02 implementation/independent assertions/evidence to P06 completion and exact P07 handoff, preserving concurrent foundation/user records and all unearned full/global/recovery scope.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile both P06 sprints, current phase exits and downstream records | Bind actual S01/S02 implementation/independent assertions/evidence to P06 completion and exact P07 handoff, preserving concurrent foundation/user records and all unearned full/global/recovery scope. | NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 |
| P07/global consumer boundary | Actual next authorized dependency-ready P07/current consumer task or exact missing capability/context; unauthored atomic association remains UNBOUND. Only requested S02 document is created now. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

1. Review actual both-sprint task/AC/VERIFY/results and all P06-EXIT-001–021; do not require this task's own future DONE or phase DONE to start review.
2. Resolve genuine source/storage/wire/stock/policy/event/control/recovery/UX discrepancy in owning specs and existing DEC/BLK during authorized implementation, never waive required proof or create duplicate contracts.
3. Bind exact requirement/AS/task/local AC/VERIFY/V/source/revision-or-worktree/target/layer/result/safe artifact forward/reverse in D37 section 14, preserving initial FAIL/NOT RUN and current-versus-later limits.
4. Only check real canonical tasks/DONE when implementation/verification/evidence/records agree; derive index/phase/PROGRESS and preserve unrelated P00/foundation/user state. P06 DONE only if both actual sprint scopes/current phase gates pass.
5. Update existing HANDOFF with actual branch/worktree/task/completed/pending procedures/exact blocker/resource/original unknown and next authorized dependency-ready P07 task or UNBOUND/missing capability.
6. Keep FR-SAL-003 Picked return/ship terminal and FR-SAL-004 actual pick-list/shipment remainder open with P07, full AS-003-C04 branch scope explicit, no family-only PASS.
7. Retain full proposal no-opening +60/-30/-1 and final H29, D32 full 34/30 sample, actual report/workload/native/host/topology/quiescence/custody/coherent restore/security/old-prefix lost-tail/release obligations.
8. This authoring writes only requested S02, no existing record/source/spec/test/evidence/index update, P00/P01 resume, commit/branch/merge/push/deploy/provider/subagent or next file follows.
9. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T014-AC-001 | Actual phase records agree | Both-sprint source/task/assertion/check/index/phase/progress/evidence and next action consistent, required current exits pass before P06 DONE | AS-018-C07; completion rule | [P06-S02-T014-VERIFY-001](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t014) |
| P06-S02-T014-AC-002 | Traceability real/scoped | Exact current requirement/AS/task/AC/VERIFY/V/source/context/result/artifact and privacy/limits binding, later physical/global proof not promoted | D37 section 14; Evidence guide | [P06-S02-T014-VERIFY-002](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t014) |
| P06-S02-T014-AC-003 | P07 next action safe | Earned exact frozen/current own plan and shared cancellation interface with first-pick return gate and precise next task or missing/UNBOUND context | P06-GATE-007/009; P06-EXIT-021 | [P06-S02-T014-VERIFY-003](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t014) |
| P06-S02-T014-AC-004 | Global remainder retained | No S02-only M3/full AS/Picked/ship/sample/report/native/host/restore/release claim or unrelated record reset | P06 section 12; NFR-018 | [P06-S02-T014-VERIFY-004](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md#p06-s02-t014) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T014-VERIFY-001 — Actual phase records agree | P06-S02-T014-AC-001; AS-018-C07; completion rule; NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 | Independent actual source/check/artifact/record comparison with retained failure history, no document count/forecast pass; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Both-sprint source/task/assertion/check/index/phase/progress/evidence and next action consistent, required current exits pass before P06 DONE | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T014-VERIFY-002 — Traceability real/scoped | P06-S02-T014-AC-002; D37 section 14; Evidence guide; NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 | Actual forward-reverse source/revision/target/layer/result/artifact/privacy review; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Exact current requirement/AS/task/AC/VERIFY/V/source/context/result/artifact and privacy/limits binding, later physical/global proof not promoted | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T014-VERIFY-003 — P07 next action safe | P06-S02-T014-AC-003; P06-GATE-007/009; P06-EXIT-021; NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 | Actual receiving record/interface/producer proof/remaining assertion map, no unsafe hidden prerequisite; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Earned exact frozen/current own plan and shared cancellation interface with first-pick return gate and precise next task or missing/UNBOUND context | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T014-VERIFY-004 — Global remainder retained | P06-S02-T014-AC-004; P06 section 12; NFR-018; NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 | Exact current versus P07–P13 normal-source/operational assertion/owner map; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | No S02-only M3/full AS/Picked/ship/sample/report/native/host/restore/release claim or unrelated record reset | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S07-T028

**Qualify P06-S02 integration and legacy sprint exits**

- [ ] P14-S07-T028 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source sprint | [P06-S02](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md) |

#### Required procedures

Execute inherited integration/exit procedures after the source qualification tasks. Legacy dependency and future-owner wording is contextual; P14 owns all qualification. Validate source capabilities and action-specific target permissions before running. Preserve each independent row and result.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P06-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P06-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P06-S02-ENTRY-003 | Actual valid normal S01 source/line/shipping/price/event/read/entry handoff usable | [S01 T012](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t012) and actual T002–T011 consumed producers; P06-GATE-003 | NONE RECORDED for P06 | NOT RUN | T001 inspects real source/evidence; labeled component preview/S01 document not accepted source |
| P06-S02-ENTRY-004 | Same safe P04 stock/own reservation/accepted coordinator/Core/lookup/client and current master/session/currency guards usable | Actual P04/P03/P02 consumed interfaces; D29/D30/D31; SG-04 | NONE RECORDED for P06 | NOT RUN | No alternate engine/fake rows/foundation singleton treated as qualified private access |
| P06-S02-ENTRY-005 | Independently owned app/DB/replica/run/worker/ports/constraints/fault/resource/cleanup context before writes | D34 section 4/D35; actual harness/target descriptors | NONE RECORDED for P06 | NOT RUN | Establish exact authority before mutable procedure; no private/deployed/sample fallback |

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P06-S02-INTEGRATION-001 — exact current domain contracts/identity | T002–T006; P06-VERIFY-001; V34-01/02/09; V31-15 | Independent raw codec/model/constraint/index/scalar/source/reservation/event/DTO/strict input/query/context/result/canonical array corpus; actual positives from normal producers | Exact selected schema/identity/bounds/null/Long/provenance and safe public exports; no second reservation model/TTL/private data/preview token/source action shortcut | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-002 — actual coherent read-only preview | T003/T008; P06-VERIFY-003; V31-03; AS-003 current scope | Normal saved shipping/current source + guarded stock, missing shipping/foreign/inactive/wrong parent/read outage; independent raw source/control/candidate before-after | Exact ready or shortage/allocation[]/safe errors and observation; no holds/materialization/business controls/source/stock write | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-003 — whole shortage/sufficient/nonphysical confirmation | T004/T007/T008; P06-VERIFY-004/008; AS-003-C01/C02 | Independent A5/B1 requestA3/B2 versus separate B2 normal source, complete source/reservation/balance/event/operation/lock baseline | Whole Draft rollback/B short1 or complete A3/B2 reserve; H unchanged, no losing confirmation event/operation/physical movement | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-004 — full greedy/200 boundary/candidate freshness | T003/T004/T007; P06-VERIFY-005/006; V31-03 | Literal bins A-01 A3/A-02 A4 demand5=>3/2, stock beyond first 200 candidates, computed 200/201 and input 201 separate, new earlier stocked tuple/bin metadata/normal reserve-cancel away-back | Full eligible policy/current observation, no truncation/manual/fallback; insufficient shortage, sufficient changed review stale, computed limit distinct, no rebase/substitution | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-005 — actual last-unit/source/master predicate races | T004/T005/T007; P06-VERIFY-007; AS-004-C01/C02/C03; V34-21 | Normal real last unit/two Drafts, same source/action/edit/cancel/current eligibility/unit/archive/legal settings writers; separate sessions/pre-fence A-first/B-first/simultaneous+ten fresh critical overlaps | One last-unit winner H1/R1/A0, no losing row/source/event/evidence/movement or orphan active dependency; no sequential/mock/no-op predicate substitute | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-006 — complete definite write rollback | T004/T005/T007; P06-VERIFY-008; V31-01 | Real replica faults after each applicable first/later balance/reservation/source/event/use/lock/accepted write/precommit with independent coherent baseline | No partial current reserve/release/source/event/control/accepted/lock effect; prior Draft event/stock origin/other order/lock preserved | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-007 — exact own cancellation/history | T005/T006/T009; P06-VERIFY-009/010; AS-006-C01; V31-07; V34-13 | Normal H10/O1 confirms4/O2 confirms2, cancelO1 ->H10/R2/A8; independent Draft cancel, identity/status/quantity/parent/revision mismatch and complete source/history oracle | Only full own active set released, correct terminal source/reservation/event/accepted stamps, no approximate clamp/other order release/H or physical movement/TTL/reallocation | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-008 — current source/lookup/key/commit outcomes | T004–T007/T010; P06-VERIFY-013; V31-05/06/17 | Real accepted confirm/cancel, original old plan replay after cancel, changed semantic source/order/quantity/ack/review, preflight gap/recheck/abort/fresh-majority reconfirm, network/response loss/restart/late work | One historical accepted result/reserve/release/event, no replay controls; current authority/KEY_REUSE safe, no fresh body after unresolved commit/absence no-effect or timer-cleanup proof | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-009 — private scope/master/currency/plans/demo | T003–T007/T010; P06-VERIFY-011/012; V31-11/12/13 | Independent foreign source/customer/supplier/address/product/bin/balance/reservation/line/event/result/filter, current/expired session/CSRF/origin/method/header/body, both plans/demo with owner cookie and legal current master writers | No wrong family/parent/client authority/foreign leak/private result demo mutation, no Pro sales gate. Preserve actual stock-origin currency lock/unit/history, no unlocked-stock fixture | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-010 — actual UI/marker/outcome/recovery lifetimes | T008–T010; P06-VERIFY-014; SG-04; V34-19 | Normal confirm/cancel API-backed browser/lookup/source, raw minimal storage20/2KiB/quota/parse/forged scope/UTF-8, frozen plan/request counts/Retry-After/four read-only inspections/reload/explicit replay/epochs/refetch | Real K form qualified before enablement; no payload/auto queue/reconstruction/new key/old scope leak, original unknown survives later rejection/absence, accepted-refresh separate | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-011 — actual current complete screen/AT matrix | T008–T011; P06-VERIFY-015; V34-18/19 | Real current source/Draft/events/preview/shortage/stale/limit/confirm/cancel/error/unknown/accepted states in D34 supported engine/input/viewport/keyboard/NVDA+Edge/style matrix, context recorded | Current required lanes pass or precise NOT RUN/open; full review/labels/errors/one announcement/focus/safe close/reflow/contrast, no DOM/emulation/native/host inference | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-012 — actual current reconciliation and frozen P07 gate | T006/T012/T013; P06-VERIFY-010/016; V34-13 | Independent coherent complete H/physical sum/R active sum/source/event/result/current readers, actual full own set even freeA0 and same-owner cancellation/current-versus-history contract | No repair/page sum/fake committed history; exact actual P07 read/interface and full Picked-return/cancel before first pick, actual later producers unqualified | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-013 — both-sprint checks/records/privacy/receiving | T012–T014; P06-VERIFY-016; AS-018-C07; V34-24 | Actual nonempty scripts/source/export graph/assertions/revision/target/layer/artifacts, failures/resources/cleanup/private boundary and forward-reverse D37/phase/record/receiver review | All current required gates and both actual sprints agree; no document-count/family-only/P06-only M3/sample/report/native/host/restore/release PASS | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P06-S02-EXIT-001 | Actual complete server preview/review/whole-order reserve or shortage, exact own Draft/Confirmed cancellation/history and real source-specific API/UI/lookup/recovery qualify at required current layers, ready for both-sprint P06 completion and gated P07 consumption. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P06-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P06-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P06-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P06-S02-EXIT-005 | Exact selected preview/confirm/cancel/source/reservation/event/scalar/identity/index/DTO/problem contracts implemented in canonical owners | T002–T006; P06-EXIT-007; INTEGRATION-001 | NONE RECORDED for P06 | NOT RUN | No duplicate ledger/TTL/new state/pending claim/preview token/receipt-like physical effect |
| P06-S02-EXIT-006 | Actual coherent read-only full eligible server preview validates saved shipping/scope and exact greedy plan/shortage/limit with no business hold/write | T003/T008; P06-EXIT-009; INTEGRATION-002/004 | NONE RECORDED for P06 | NOT RUN | No missing-source fake readiness/client allocator/first 200 scan/truncated plan/FIFO/manual/warehouse fallback |
| P06-S02-EXIT-007 | Actual full confirmation reserves every line or entire rejected attempt stays Draft at baseline, complete source/reservation/event/use/control/accepted facts atomically linked with no H change | T004/T007; P06-EXIT-010; INTEGRATION-003/006 | NONE RECORDED for P06 | NOT RUN | Real A5/B1 shortage and B2 sufficient, required first/later write rollback, prior events/lock preserved; no physical movement |
| P06-S02-EXIT-008 | Exact current reviewed source/bin/balance/full candidate policy enforces stale-versus-shortage/complexity and actual last-unit/away-back/phantom/current writer ordering | T003/T004/T007; P06-EXIT-011/012; INTEGRATION-004/005 | NONE RECORDED for P06 | NOT RUN | Required real separate-session overlap/order/repetitions, one H1/R1/A0 winner/no losing facts; no silent review rebase/substitution/no-op fence |
| P06-S02-EXIT-009 | Actual Draft/Confirmed cancellation releases only exact full own active commitments, preserves other orders and original source/history, no physical effect | T005/T006/T009; P06-EXIT-013; INTEGRATION-007 | NONE RECORDED for P06 | NOT RUN | H10/O1R4/O2R2 ->H10/R2/A8, complete exact identity/CAS/stamps/event/accepted; no approximate clamp/TTL/reallocation |
| P06-S02-EXIT-010 | Populated source/own reservation/event/result/lookup/current history/read consumers and complete coherent no-repair conservation faithful | T006/T012; P06-EXIT-014; INTEGRATION-007/012 | NONE RECORDED for P06 | NOT RUN | No page-summed R/production self-oracle/unbounded events/snapshot rewrite/failed-read zero or repair |
| P06-S02-EXIT-011 | Current authority/master/unit/currency/linked source/HTTP/API/UI/lookup scope/security/demo/both-plan checks qualify on actual current sources | T003–T007/T010; P06-EXIT-015/016; INTEGRATION-009 | NONE RECORDED for P06 | NOT RUN | No foreign leak/client ID authority/Pro sales restriction/private demo result; stock-origin lock provenance retained, no fiction |
| P06-S02-EXIT-012 | Real accepted original-key lookup/replay/semantic conflict/mandatory gated recheck/fresh-majority reconfirm/commit uncertainty/bounds/late ownership safe | T004–T007/T010; P06-EXIT-017; INTEGRATION-008 | NONE RECORDED for P06 | NOT RUN | No replay source/control/event writes, fresh body/new key after unknown commit or absent/later error no-effect guess |
| P06-S02-EXIT-013 | Actual normal confirm/cancel source/API/accepted lookup/marker/frozen input/outcome/epoch qualified before action enablement, full current recovery fault/lifetime cases pass | T008–T010; P06-EXIT-018; SG-04; INTEGRATION-010 | NONE RECORDED for P06 | NOT RUN | No shared fixture-only business proof/private plan persistence/automatic queued mutation/reconstructed replay/old scope callback |
| P06-S02-EXIT-014 | Required current schema/API/real replica/predicate/race/fault/driver/read/browser/keyboard/NVDA/style/privacy/resource checks pass with independent evidence | T007/T010–T012; P06-EXIT-019; INTEGRATION-011/013 | NONE RECORDED for P06 | NOT RUN | Required current FAIL/NOT RUN stays open, no wholesale P12 or DOM/static/emulation/native/host substitute |
| P06-S02-EXIT-015 | Actual frozen full source/own active set/current-historical/shared cancellation contract handed to P07 with exact Picked return/pick/ship qualification gate before Mark picked | T013; P06-EXIT-020; P06-GATE-007; INTEGRATION-012 | NONE RECORDED for P06 | NOT RUN | No second release path/Picked-as-Confirmed/fake future source/greedy reallocation/free-A test on own committed stock |
| P06-S02-EXIT-016 | Both actual P06 sprint/task/phase/progress/traceability/evidence/DEC/BLK/HANDOFF agree and exact next ready action/remaining global/source/operational branch recorded | T014; P06-EXIT-001–021; INTEGRATION-013 | NONE RECORDED for P06 | NOT RUN | Only actual current phase exits permit P06 DONE, external atomic bindings UNBOUND until authored, P07/M3/global/sample/report/native/host/restore/release remain separate |

Create per-task P14 evidence for new assertions. DONE requires all required result-bearing checks PASS and their evidence, including review of every linked source task.


### P14-S07-T029

**Qualify P06 phase procedures and legacy exits**

- [ ] P14-S07-T029 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source phase | [P06](../Phase_06_Sales_Orders_and_Reservations/00_Phase_Plan.md) |

#### Required procedures

These inherited phase criteria are qualification procedures. Their original IDs, results and scope are retained. Read the linked source implementation and exact specifications; apply staged external-action guards before target procedures. P14 owns all qualification formerly assigned to P00–P13.

| Gate ID | Required entry capability/condition | Producer task/contract/target reference | Actual evidence / context | Result | Unmet condition / next action |
| --- | --- | --- | --- | --- | --- |
| P06-ENTRY-001 | Authorized execution scope, relevant real task/context and applicable instructions are established | Owning sprint/protocol context; actual task binding UNBOUND until authored | NONE RECORDED | NOT RUN | Establish before application execution; phase-plan authoring alone is not task assignment |
| P06-ENTRY-002 | Required owning contracts and consumed producer capabilities are usable and verified for this phase's entry | Sections 2-3 and the master/schedule prerequisite references | NONE RECORDED | NOT RUN | Resolve only the missing dependency affecting the selected work; do not invent it |
| P06-ENTRY-003 | Usable verified actual shared stock/accepted coordinator/constraints/current source lookup/recovery and safe stock-origin services | Actual P04-S02 handoff and consumed P04/P02 capabilities; master/schedule P06-S01; SG-04 | NONE RECORDED for P06 | NOT RUN | Inspect actual safe source/code/evidence, not authored predecessor; no temporary confirmation engine |
| P06-ENTRY-004 | Usable scoped customer/address and product/warehouse/bin/user/currency/source/query/provider controls | Actual P03-S02 plus consumed P02/P03/P04 capabilities; D14–D16/D29–D31 | NONE RECORDED for P06 | NOT RUN | Customer not supplier/user; verify only consumed readiness, no future fulfillment producer prerequisite |
| P06-ENTRY-005 | Independent owned run/app/DB/replica/worker/ports/constraints/cleanup capability before mutable verification | D34 section 4/D35; actual harness and exact independent target descriptors | NONE RECORDED for P06 | NOT RUN | Establish owned capability before writes; no private/deployed/sample fallback or cleanup-as-rollback proof |

| Exit ID | Required observable outcome | Applicable criteria/check/procedure or record | Actual evidence / revision / environment | Result | Blocking gap / exact next action |
| --- | --- | --- | --- | --- | --- |
| P06-EXIT-001 | Both real P06 sprints deliver valid sales Draft/source/history and actual complete reviewed server allocation/reservations or no-partial shortage, eligible own Draft/Confirmed cancellation, safe source-specific recovery/API/UI and required independent current verification, ready for gated P07 consumption. | Exact phase-specific criteria/checks in sections 3/8; actual task references required | NONE RECORDED | NOT RUN | Complete the defined observable phase outcome and its independent assertions |
| P06-EXIT-002 | Every required in-scope sprint/task association exists and its implementation/required verification is complete; no task is hidden by an unbound or omitted acceptance | Owning sprint records and phase contribution mapping | NONE RECORDED | NOT RUN | Author/bind actual tasks when authorized and close their required scope |
| P06-EXIT-003 | All applicable phase-scope child clauses, failure/negative/race/UI/operational branches pass at their required layer; explicitly later checks remain assigned and open | Verification register and owning source procedures; no family-only substitute | NONE RECORDED | NOT RUN | Execute/fix/rerun required assertions; do not waive FAIL/NOT RUN |
| P06-EXIT-004 | Contracts, implemented interfaces and affected consumers agree, with no unapplied phase-blocking reconciliation or speculative bypass | Owning specifications/decisions and actual implementation diff | NONE RECORDED | NOT RUN | Resolve the exact discrepancy in its owner before dependent acceptance |
| P06-EXIT-005 | Required evidence and traceability are real, sanitized and scoped; dependent handoff states earned capability and every unqualified remaining branch honestly | Document 37, sections 8/12 and existing evidence references | NONE RECORDED | NOT RUN | Bind actual assertions/results and preserve global requirement limits |
| P06-EXIT-006 | Phase/sprint/progress/traceability and existing handoff/blocker/decision records reconcile; no unresolved phase-scope stock/security/outcome condition is concealed | Existing owning records and agent protocol completion rules | NONE RECORDED | NOT RUN | Synchronize actual records and settle or explicitly block the affected handoff |
| P06-EXIT-007 | Exact SO/reservation/event/source/identity/scalar/index/query/DTO/problem/action contracts implemented under canonical owners | P06-VERIFY-001; D29 sections 7.2/9/15; D30 sections 6/10/13/14 | NONE RECORDED for P06 | NOT RUN | No duplicate sales reservation model/TTL/raw input/alternate enum/action/source shortcut |
| P06-EXIT-008 | Actual complete ordinary Draft/API/UI preserves stable select/retain/line/destination/price/assignment/use/data-guard behavior and material event/no-op rules without stock/commitment/posting effect | FR-SAL-001; P06-VERIFY-002; AS-017-C05 | NONE RECORDED for P06 | NOT RUN | Required nullable Draft shipping and historical1250/default 1500/address removal/replacement/stale/uncertain create branches |
| P06-EXIT-009 | Real preview validates shipping/current scope and computes complete eligible canonical bin-code/ID greedy observation without business writes/holds or fake missing stock | P06-VERIFY-003/005; V31-03; FR-SAL-002 contribution | NONE RECORDED for P06 | NOT RUN | No first 200 candidate cap/manual/cross-warehouse/FIFO/preview token/GET materialization |
| P06-EXIT-010 | Actual matching reviewed full confirmation reserves every line or rejected attempt leaves Draft and all source/stock/reservation/event/lock/accepted facts at baseline | P06-VERIFY-004/008; AS-003-C01/C02; BR-009/021 | NONE RECORDED for P06 | NOT RUN | Actual normal A5/B1 shortage vs B2 sufficient and required whole-source faults, no partial commitment or physical movement |
| P06-EXIT-011 | Sufficient changed plan/bin/balance/freshness/candidate universe yields explicit stale review; >200 required plan is distinct complexity failure; actual full candidate predicate is serialized | P06-VERIFY-005/006; AS-003-C04 policy; V31-03 | NONE RECORDED for P06 | NOT RUN | No silent substituted bin/rebased revision/policy truncation or false shortage for limit; required actual new-candidate/away-back proof |
| P06-EXIT-012 | Real last-unit and current source/master/control races have one legal ordering with exact scope/conservation/loser rollback | P06-VERIFY-007; AS-004-C01/C02/C03; V31-02/11/12 | NONE RECORDED for P06 | NOT RUN | Real separate sessions/pre-fence overlap/order/repetition; H1/R1/A0 with no losing confirmation records/movement or snapshot-only/no-op guard |
| P06-EXIT-013 | Actual Draft/Confirmed cancellation preserves source facts, releases exactly its own complete active set, records terminal source/reservation/event/evidence and leaves H/others unchanged | P06-VERIFY-009; AS-006-C01; FR-SAL-003 contribution | NONE RECORDED for P06 | NOT RUN | H10/O1R4/O2R2 ->H10/R2/A8, no clamp/approximate release/expiry/reallocation/positive movement |
| P06-EXIT-014 | Committed SO/line/bin/allocation/reservation/event/result identities and current full-scope H/R/conservation/history/snapshots/current read consumers reconcile | P06-VERIFY-010; FR-SAL-004 contribution; V34-13 | NONE RECORDED for P06 | NOT RUN | No page-sum/production-helper self-oracle/unbounded timeline/fake event/repair; actual pick-list/shipment route qualification remains P07 |
| P06-EXIT-015 | Current unit/currency/master/source admission and cancellation cleanup preserve genuine controls, first-use/history/lock provenance and old+new dependencies | P06-VERIFY-011; AS-009-C06; AS-015 current contribution | NONE RECORDED for P06 | NOT RUN | No unlocked physical-stock fiction/old-currency relabeling/self-stale grouped product/stranded allowed cleanup/active orphan |
| P06-EXIT-016 | Current protected source/preview/commitment/timeline/lookup/API/UI enforces workspace/family/linked parents/session/CSRF/origin/demo with both private plans | P06-VERIFY-012; AS-003-C03; AS-010 current scope; V31-13 | NONE RECORDED for P06 | NOT RUN | No foreign canary leak/client authority/demo private result/accidental Pro restriction |
| P06-EXIT-017 | Real accepted source lookup/key conflict/original old-revision replay/mandatory recheck/fresh-majority reconfirmation/commit ambiguity/late ownership qualify on normal confirm/cancel | P06-VERIFY-013; BR-023/025; V31-05/06 | NONE RECORDED for P06 | NOT RUN | No replay control/event writes/aborted-snapshot-only success/new body after unresolved commit/absence or later rejection no-effect inference |
| P06-EXIT-018 | Actual confirm/cancel forms safely consume source/API/lookup/marker/frozen intent/outcome/epoch/recovery before enablement and preserve accepted-versus-refresh/unknown semantics | P06-VERIFY-014; SG-04; V34-19 | NONE RECORDED for P06 | NOT RUN | No controlled fixture-only business acceptance/persisted private plan-address/queued mutation/reconstructed replay/new key/old-scope callback leak |
| P06-EXIT-019 | Required current actual schema/API/replica/control/fault/browser/keyboard/NVDA/style/resource/privacy checks pass with independent scoped evidence | P06-VERIFY-001–016; V34-18/19/21/24 | NONE RECORDED for P06 | NOT RUN | Required current FAIL/NOT RUN remains open; no blanket P12/DOM/emulation/native/host substitution |
| P06-EXIT-020 | Actual P07 consumes frozen full accepted plan/own active commitments/shared cancellation interface, with explicit Picked return/cancel and first pick safety gate plus exact remaining integration owner | P06-GATE-007/009; P06-VERIFY-016; section 12 | NONE RECORDED for P06 | NOT RUN | No fake Picked/Shipped source/service acceptance, second release path or unsafe deferred prerequisite before enabling picking |
| P06-EXIT-021 | Both actual P06 sprint/task/phase/progress/traceability/evidence/DEC/BLK/HANDOFF records agree with exact next ready action and later global/sample/report/native/host/restore/release limits | AS-018-C07; P06-VERIFY-016; D37 section 14 | NONE RECORDED for P06 | NOT RUN | No authoring count/forecast/family-only PASS; P06 alone does not complete M3 or release |

Review every required source/sprint qualification outcome before DONE. Use actual P14 task evidence for new results; preserve historical source evidence and FAIL/NOT RUN.

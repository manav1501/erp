# P14-S08 - P07 qualification

> Implementation status: NOT STARTED
> Work mode: QUALIFICATION
> Source phase: [P07](../Phase_07_Picking_and_Shipments/00_Phase_Plan.md)

## Execution boundary

Ordinary entry requires P00–P13 implementation DONE. Earlier targeted qualification requires an explicit user request. Existing recorded results remain historical observations at their original revision/scope, not new runs. Read source tasks and current implementation before extending tests or executing procedures. Production behavior is owned by its original phase; qualification is owned here.

## Task index

| Task | Qualification outcome | Status |
| --- | --- | --- |
| [P14-S08-T001](#p14-s08-t001) | Qualify Establish actual P06 and stock-platform readiness | NOT STARTED |
| [P14-S08-T002](#p14-s08-t002) | Qualify Integrate exact pick and return contracts in canonical owners | NOT STARTED |
| [P14-S08-T003](#p14-s08-t003) | Qualify Deliver scoped fulfillment queues and complete pick-list reads | NOT STARTED |
| [P14-S08-T004](#p14-s08-t004) | Qualify Implement atomic full preparation on the existing sales coordinator | NOT STARTED |
| [P14-S08-T005](#p14-s08-t005) | Qualify Complete same-owner Picked return cancellation and real review UI | NOT STARTED |
| [P14-S08-T006](#p14-s08-t006) | Qualify Deliver full preparation review and safe Mark picked consumer | NOT STARTED |
| [P14-S08-T007](#p14-s08-t007) | Qualify Integrate real Picked and returned source history consumers | NOT STARTED |
| [P14-S08-T008](#p14-s08-t008) | Qualify preparation and return atomic faults and legal races | NOT STARTED |
| [P14-S08-T009](#p14-s08-t009) | Qualify original-intent recovery and action lifetimes | NOT STARTED |
| [P14-S08-T010](#p14-s08-t010) | Verify current scope, admission and cleanup constraints | NOT STARTED |
| [P14-S08-T011](#p14-s08-t011) | Qualify current screens across required browser and assistive matrix | NOT STARTED |
| [P14-S08-T012](#p14-s08-t012) | Verify coherent stock/history reads and bounded workload | NOT STARTED |
| [P14-S08-T013](#p14-s08-t013) | Validate preparation and cancellation handoff to shipment sprint | NOT STARTED |
| [P14-S08-T014](#p14-s08-t014) | Reconcile sprint acceptance and resumable records | NOT STARTED |
| [P14-S08-T015](#p14-s08-t015) | Qualify P07-S01 integration and legacy sprint exits | NOT STARTED |
| [P14-S08-T016](#p14-s08-t016) | Qualify Establish actual Picked-source and posting-platform readiness | NOT STARTED |
| [P14-S08-T017](#p14-s08-t017) | Qualify Integrate exact shipment, tracking and history contracts | NOT STARTED |
| [P14-S08-T018](#p14-s08-t018) | Qualify Implement atomic full own-reservation shipment posting | NOT STARTED |
| [P14-S08-T019](#p14-s08-t019) | Qualify Deliver immutable shipment history and linked record screens | NOT STARTED |
| [P14-S08-T020](#p14-s08-t020) | Qualify Deliver full shipment review, tracking and safe dispatch consumer | NOT STARTED |
| [P14-S08-T021](#p14-s08-t021) | Qualify Integrate consumed commitments and historical source consumers | NOT STARTED |
| [P14-S08-T022](#p14-s08-t022) | Prove atomic shipment faults and terminal race outcomes | NOT STARTED |
| [P14-S08-T023](#p14-s08-t023) | Qualify shipment accepted identity and uncertain-outcome recovery | NOT STARTED |
| [P14-S08-T024](#p14-s08-t024) | Qualify shipment scope, current eligibility and historical access | NOT STARTED |
| [P14-S08-T025](#p14-s08-t025) | Verify shipment screens across current browser and assistive matrix | NOT STARTED |
| [P14-S08-T026](#p14-s08-t026) | Prove zero identity, legal archive and retained shipment history | NOT STARTED |
| [P14-S08-T027](#p14-s08-t027) | Verify conservation, receive-to-ship prefix and bounded reads | NOT STARTED |
| [P14-S08-T028](#p14-s08-t028) | Validate P07 and M3 contribution with downstream interfaces | NOT STARTED |
| [P14-S08-T029](#p14-s08-t029) | Reconcile both P07 sprints, phase exits and resumable records | NOT STARTED |
| [P14-S08-T030](#p14-s08-t030) | Qualify P07-S02 integration and legacy sprint exits | NOT STARTED |
| [P14-S08-T031](#p14-s08-t031) | Qualify P07 phase procedures and legacy exits | NOT STARTED |

## Atomic tasks

### P14-S08-T001

**Qualify Establish actual P06 and stock-platform readiness**

- [ ] P14-S08-T001 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T001](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t001) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T001/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001/002; FR-SAL-003/004 supporting; NFR-005/012/018; AS-018-C07 | P07 §§4-6; master §7.8; schedule P06-S02→P07-S01 and SG-04; D19 confirmation/cancellation; D20 §§3-5/8/12; D29 §§7.2/9/13/15-18; D30 §10; D31 §§4-8/10; protocol startup | Establish the exact actual confirmed-order/own-reservation/cancellation interface, safe targets and existing implementation ownership before changing preparation. Readiness is this task's output; no pick or return effect is performed to manufacture missing producers. | P07-S01-T001-AC-001, P07-S01-T001-AC-002, P07-S01-T001-AC-003 | Named next/remaining owner: T002 consumes verified source/contract readiness; independent authorized contract review can proceed while an exact runtime producer gap remains recorded. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T001-AC-001, P07-S01-T001-AC-002, P07-S01-T001-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

5. Record an explicit ready or missing-capability map tied to actual revision/source/evidence; bind the next dependency-ready task and remaining qualification in existing records during authorized execution.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T001-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T001-AC-001; P07-ENTRY-003/004; D20 §12 | Read-only source/evidence inspection and normal-producer contract check. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Exact full source/own-set/same cancellation owner is demonstrated or precisely missing; no authored checkbox or raw H/R/Picked row is reported as readiness | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T001-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T001-AC-002; P07-ENTRY-001/005/006; NFR-012 | Inspect actual manifests/target/harness and no-side-effect startup. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Authorized writer/target, current security/prerequisites, isolated replica resources and cleanup defined; missing capability blocks only affected dependent action | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T001-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T001-AC-003; AS-018-C07; protocol completion | Record/path/content review, no invented application run. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Retain P01 local foundation result and Docker/host caveat; no P06/P07 transaction/domain PASS inferred; actual evidence references safe | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T002

**Qualify Integrate exact pick and return contracts in canonical owners**

- [ ] P14-S08-T002 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T002](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t002) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T002/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001/002; FR-SAL-003/004; BR-003/006/010/012/019/023/025; NFR-004 | D20 §§3-5/8; D29 §§4/7.2/9.1/9.3/13/15-18; D30 §§1-6/10/14; D31 §§5-8/10.2/10.4 | Make the exact bounded pick-list, pick acknowledgement and existing cancellation-return contracts available to actual sales/API/UI consumers, preserving canonical sales events and inventory reservation/accepted models. This is a bounded contract/model integration, not a claim that a business action is implemented. | P07-S01-T002-AC-001, P07-S01-T002-AC-002, P07-S01-T002-AC-003 | Named next/remaining owner: T003 consumes read DTOs; T004/T005 consume exact public action contracts and canonical source/event identities. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T002-AC-001, P07-S01-T002-AC-002, P07-S01-T002-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/sales/; packages/contracts/src/index.ts | Sales area planned; common scalars/exports already exist | Export exact PickList, InAck, Expected pick/cancel inputs, finite event/query/result DTO contracts using selected scalars | Backend route and frontend feature consumers |
| backend/src/modules/sales/models/salesOrder.model.ts; salesOrderEvent.model.ts | Existing P01 models; verify completeness against D29 | Preserve status/stamps/returns, event full acknowledgement and source revision/operation constraints | Canonical sales coordinator |
| backend/src/modules/inventory/models/reservation.model.ts; postingOperation.model.ts | Existing canonical models; inspect don't duplicate | Preserve active/terminal exact own row, immutable identity, key/source uniqueness and bounded result contract | P04 and sales action services |
| packages/contracts/tests/; backend/tests/integration/schema.validators.test.ts | Existing test roots; new targeted checks planned | Assert meaningful strict input/output/BSON/index boundaries and exports without duplicating all foundation tests | T003-T006 normal consumers |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T002-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T002-AC-001; D30 §§2-6/10/14; BR-003; NFR-004 | Contract unit/serialization and export checks. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Required members/positive quantities/revisions/IDs/bounds enforced; unknown keys, fractions, zero, malformed/duplicate identity rejected per owner; no invented reason/bin/header boolean | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T002-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T002-AC-002; D29 §§7.2/9/13/15-18; BR-025 | Inspect actual named DB indexes/validators; isolated negative writes where needed. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | One sales source/event owner; correct stamp/returns and event sourceRevision/operation uniqueness; active/terminal whole-row and action-key/single-source-action constraints retained | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T002-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T002-AC-003; D04 §7; D20 §12 | Build/export checks only if actual code changes, targeted inspection. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Runtime exports/types agree; schema pass does not claim pick/return/stock/API/UI completion and no new posting engine exists | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T003

**Qualify Deliver scoped fulfillment queues and complete pick-list reads**

- [ ] P14-S08-T003 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T003](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t003) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T003/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001; FR-SAL-004 contribution; BR-006/019/024; NFR-003/006/009/017; AS-003-C04; AS-017-C01/C05 | D20 §§3-4/10-12; D29 §9/read indexes; D30 §§4-5/10/14-15; D28 route register; D07 scoped query state | Provide actual protected To pick/Ready to ship read projections and usable read-only queue/pick-list screens from the frozen source plan. Qualify current normal Confirmed/Cancelled branches now, and hand actual Picked membership integration to T007 after its normal producer exists. | P07-S01-T003-AC-001, P07-S01-T003-AC-002, P07-S01-T003-AC-003 | Named next/remaining owner: T004 derives preparation only from these exact saved facts; T005/T006 use complete current review; T007 qualifies actual Picked/Cancelled queue and history integration. Posted shipments/history remain P07-S02. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T003-AC-001, P07-S01-T003-AC-002, P07-S01-T003-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.routes.ts; sales.controller.ts; sales.queries.ts; sales.mapper.ts | Planned representative sales-layer files, reuse actual equivalents | Protected GET /shipments queue views and /sales-orders/:id/pick-list, source-bound finite snapshots/joins | Canonical sales reads, no shipment stub |
| frontend/src/pages/sales/ShipmentsPage.tsx; SalesOrderPickListPage.tsx | Planned route wrappers in selected layout | Actual /app/shipments queue tabs and /app/sales-orders/:salesOrderId/pick-list read screens | Shared sales feature/table/checklist components |
| frontend/src/features/sales/; frontend/src/app/router/AppRouter.tsx | Feature planned; foundation router exists | Scoped queries, URL filters/pagination, loading/empty/error/current-vs-recorded context and source links | Actual current private scope, finite demo compatibility |
| backend/tests/integration/; tests/e2e/; frontend/tests/ | Existing test roots or planned domain cases | Independent membership/full-plan/filter/scope/empty/error and usable read checks | T007 closes later actual Picked state branch |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T003-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T003-AC-001; FR-FUL-001; D20 §§4/10; D30 §5 | Supertest/real read projection plus actual read UI. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Only exact scoped fixed-state records appear; normalized literal SO search, customer/warehouse/planned-date filters, allowed stable sort and full metadata work; read has no stock/event/key effect | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T003-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T003-AC-002; AS-003-C04; BR-006; D20 §4.2 | Independent source/DTO/browser comparison. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Every accepted allocation/ID/SKU/unit/bin/full quantity and recorded destination shown in exact walking order; visual grouping preserves identities; no allocator/current-default rewrite | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T003-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T003-AC-003; D30 §§10/14; AS-010; NFR-017 | API negative cases and real loading/empty/unavailable browser states. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Exact 30 state/non-disclosure/error envelope; retained accepted list where eligible, no foreign join detail, false empty/no commitments or missing-row repair; later normal Picked branch remains explicit T007 | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T004

**Qualify Implement atomic full preparation on the existing sales coordinator**

- [ ] P14-S08-T004 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T004](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t004) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T004/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-002; BR-010/019/021/022/023/024/025; NFR-005; AS-006-C02 | D20 §§3/5/9/12; D29 §§7.2/9.1/9.3/13/15-18; D30 §10; D31 §§4-8/10.2/14-18 | Implement the actual normal protected sales.pick server producer and source/event/accepted identity integration while general Mark picked UI remains gated. Real confirmed producers and current own commitments qualify preparation without any physical deduction or release. | P07-S01-T004-AC-001, P07-S01-T004-AC-002, P07-S01-T004-AC-003, P07-S01-T004-AC-004 | Named next/remaining owner: T005 uses this real normal Picked producer only in the isolated owned integration lane before broad UI exposure; T006 composes actual preparation review; T008/T009 finish current fault/race/recovery proof. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T004-AC-001, P07-S01-T004-AC-002, P07-S01-T004-AC-003, P07-S01-T004-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.routes.ts; sales.controller.ts; sales.service.ts | Planned representative owned coordinator/HTTP files | POST /sales-orders/:id/pick with strict Expected+complete InAck and sales.pick key | Actual normal producer for T005 harness and T006 UI |
| backend/src/modules/inventory/; backend/src/infrastructure/database/transactionRunner.ts; checkedPrimitives.ts | Canonical models/foundation Core present; consumed P04 protocols must be verified | Reuse current authority/master/balance/source controls, exact own-set check and bounded accepted runner | No second transaction/session/reservation engine |
| backend/src/modules/sales/models/salesOrder.model.ts; salesOrderEvent.model.ts | Present canonical persisted owners | Single source CAS/stamp/revision and immutable full acknowledgement event plus accepted result | No new mutable checkbox array or physical movement |
| backend/tests/integration/sales.pick.test.ts; backend/tests/unit/ | Planned targeted test paths, inspect actual equivalents | Normal confirm→pick, full acknowledgements, independent H/R/source/freshness/event/result assertions and negatives | No raw positive Picked/accepted fixture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Run targeted meaningful service/API/real replica assertions and record exact producer interface/evidence for T005-T009; broad race/fault branches stay explicitly T008/T009.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T004-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T004-AC-001; AS-006-C02; BR-010/019; V31-07 | Independent real replica post-snapshot plus direct API. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | H10/R6/A4 and active own rows unchanged, balance stock revision unchanged, required control use advances correctly; SO Picked/stamp/revision plus one full ack event/accepted identity, no movement/shipment | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T004-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T004-AC-002; D20 §5.2; D31 §10.2 | Real normal producers and independent revision/stock comparison. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Full pick accepts without new free availability/pre-confirmation review gate/reallocation; H/R/freshness preserved and own relations remain exact | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T004-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T004-AC-003; D20 §5; D30 §§10/14; BR-024 | Unit/API + real replica failed-attempt snapshot. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Exact typed rejection and no business effect for that attempt; no dropped rows, hidden repair, overwrite, partial pick or other-order change | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T004-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T004-AC-004; BR-021/023/025; V31-01/05 | Targeted real transaction/fault/replay cases; T008/T009 expand matrix. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Required failure aborts tentative source/event/control/accepted facts; matching replay preserves original stable result without another event/revision; changed ordered intent/revision/source conflicts | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T005

**Qualify Complete same-owner Picked return cancellation and real review UI**

- [ ] P14-S08-T005 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T005](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t005) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T005/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003/004 contribution; BR-010/012/019/021/022/023/024; AS-006-C01/C03; NFR-003/006/007/008 | D19 cancellation/cleanup; D20 §8; D29 §§7.2/9/13; D30 §§10/13-14; D31 §§4-8/10.4; D07/13/27/28; P06-GATE-007 and P07-GATE-003 | Extend the existing sales cancellation service and shared cancel page to require every original-bin/full-quantity return acknowledgement for a normal Picked order. Complete this real API/UI/operation-recovery branch before allowing Mark picked admission; Draft/Confirmed cancellation retains its selected empty-return contract. | P07-S01-T005-AC-001, P07-S01-T005-AC-002, P07-S01-T005-AC-003, P07-S01-T005-AC-004 | Named next/remaining owner: T006 may qualify/enable actual Mark picked only after this normal return path and shared per-action safety are usable. T008-T012 close required integrated qualifications; S02 ship/cancel remains unqualified. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T005-AC-001, P07-S01-T005-AC-002, P07-S01-T005-AC-003, P07-S01-T005-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.service.ts; sales.routes.ts; sales.controller.ts | Existing P06 cancellation owner must be reused; file representatives planned | Existing POST /sales-orders/:id/cancel admits exact Picked full return on same owner | No shipment-controller release path or new cancel endpoint |
| backend/src/modules/inventory/ canonical reservation/balance primitives | Existing model owners; actual P04/P06 services required | Exact whole own release CAS, R decrement/freshness/current controls, H preserved | Other orders untouched; no returned-stock intake |
| frontend/src/pages/sales/ shared cancellation wrapper; frontend/src/features/sales/ | P06 cancel entry planned/actual inspect; no competing return app | Extend /app/sales-orders/:salesOrderId/cancel for complete original-bin return checklist | Shared mutation coordinator, forms, safe status and operation lookup |
| backend/tests/integration/sales.cancel.test.ts; tests/e2e/ | Planned reuse/extend actual cancellation cases | Normal confirm→pick via T004→physical-return attestation→cancel API/UI plus invalid ack/security/recovery checks | Attestation is operator claim, not measured physical proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T005-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T005-AC-001; AS-006-C03; D20 §8; V31-07 | Actual API/real replica and normal-source browser return procedure. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Cancelled retains confirmed/picked stamps/frozen plan and full return provenance; H10/R2/A8, O1 whole rows released/O2 active; release event/accepted result coherent; no movement/shipment/extra owner | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T005-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T005-AC-002; AS-006-C01/C03; D30 §10; D31 §10.4 | Unit/API/real replica invalid attempt and regression assertions. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Picked invalid attempts reject with no release/new event; Draft/Confirmed require[] and keep existing behavior; no mandatory reason or new endpoint, no Shipped cancellation admission | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T005-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T005-AC-003; SG-04; AS-005; AS-017-C07-C10; D07/13/28/31 | Browser/network/storage/API evidence, T009 later complete matrix. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Complete accessible explicit review, original memory intent/minimal predispatch marker, truthful accepted/unknown and safe close; no persisted private checklist/body or old-epoch result; original reconciliation avoids repeated handling | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T005-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T005-AC-004; P06-GATE-007; P07-GATE-003; FR-SAL-003 | Source/route evidence plus actual normal end-to-end return check. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | One canonical sales cancellation/own-release path; actual API/UI/provenance qualified; test producer development not mistaken for general action admission; no temporary no-ack Picked release | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T006

**Qualify Deliver full preparation review and safe Mark picked consumer**

- [ ] P14-S08-T006 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T006](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t006) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T006/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-002; FR-SAL-004 contribution; BR-010/023; NFR-006/007/008; AS-006-C02; AS-005; AS-017-C07-C10 | D20 §§4-5/8-9/11; D07/08/13/26/27/28; D30 §§10/13-14; D31 §§8/10.2/16; SG-04; P07-GATE-003/004/006/007 | Integrate actual complete pick-list preparation review with the normal sales.pick API and shared accepted-operation coordinator. Enable the documented Mark picked action only after the real Picked-return path exists and this consumer's security/marker/outcome behavior qualifies. | P07-S01-T006-AC-001, P07-S01-T006-AC-002, P07-S01-T006-AC-003, P07-S01-T006-AC-004 | Named next/remaining owner: T007 consumes real Picked queues/source/events; T008/T009/T010/T011 qualify broader races/recovery/security/UI before sprint exit; no shipment consumer is enabled by this task. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T006-AC-001, P07-S01-T006-AC-002, P07-S01-T006-AC-003, P07-S01-T006-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/sales/SalesOrderPickListPage.tsx; frontend/src/features/sales/ | Read-only producer T003; action behavior planned | Explicit per-allocation full preparation checklist/review/submit, original revision and accepted/current separation | No /pick browser route or partial state |
| frontend/src/ shared operation coordinator/query/access owners | Inspect actual P04/P06 coordinator; directory/file locators follow D04/D07 | Reuse marker, freeze/original key, bounded lookup/explicit replay, current access/epoch and status/close behavior | No second store/engine or local payload persistence |
| backend/src/modules/sales/; packages/contracts/src/sales/ | Actual producer T004 and exact shared contracts T002 | Bind exact protected pick action/error/result transport to actual normal source | T005 actual return gate remains mandatory |
| frontend/tests/; tests/e2e/ | Planned targeted normal-source consumer checks | Real form/API/lookup/storage/state/focus checks and full checklist reachability | T009/T011 expand recovery/browser matrix |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

5. Qualify actual normal source/API/result/lookup/storage/accepted/definitive/unknown/refresh-failed cases using isolated same application routes, then expose Mark picked only after T005's real return UI/API qualifies. Do not add public test bypass or flag-based alternate business writer.
7. Run appropriate meaningful consumer assertions, record current actual API/browser evidence and hand complete normal Picked source to T007/T008; T011 owns full required browser/AT matrix before sprint exit.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T006-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T006-AC-001; AS-006-C02; D20 §5; D28 form behavior | Actual browser/network/API and independent stock/event read. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Incomplete form cannot send a partial pick; actual complete action yields Picked source/event once, unchanged stock/commitments and queue transition; no default tick/header-only completion | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T006-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T006-AC-002; AS-017-C07/C08; D07/31 | Browser controlled refetch/network/lifetime cases. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | No silent rebase/auto-ack/payload overwrite/queued mutation; exact original revision/key/body dispatched only explicitly, duplicate blocked and stale typed review feedback preserves intent | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T006-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T006-AC-003; AS-005; AS-017-C07-C10; V34-19 | Actual browser and shared source lookup/marker integration. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Known acceptance kept before refresh; historical summary separate from current status; unknown remains until current-authorized lookup/allowed exact replay; no replacement key/reconstruction/false rollback/repeated physical pick | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T006-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T006-AC-004; P07-GATE-003/004/006/007; SG-04 | Normal source API/UI evidence and gate review. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | T005 normal complete return cancellation available, required minimal marker/current security qualified for pick, full review keyboard reachable; partial handling warning and safe source/return links usable | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T007

**Qualify Integrate real Picked and returned source history consumers**

- [ ] P14-S08-T007 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T007](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t007) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T007/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001/002; FR-SAL-003/004; BR-006/018/019; NFR-009/017; AS-003-C04; AS-009-C01/C02/C05; AS-017-C01/C05 | D15 customer history; D17 source/physical separation; D19 history; D20 §§4/8/10-12; D29 §§7.2/9.3/13; D30 finite source/event/result reads; D07 invalidation | Finish the real Picked/Cancelled read and cache/history integration that could not be qualified by T003's Confirmed producer alone. Show retained plan, pick/return provenance, own active/released commitments and current versus recorded accepted facts across queue/source/customer/inventory consumers. | P07-S01-T007-AC-001, P07-S01-T007-AC-002, P07-S01-T007-AC-003 | Named next/remaining owner: T008-T012 qualify integrated invariants/queries/lifetimes; T013 hands accepted Picked and same cancellation interfaces to P07-S02, which owns actual Shipped/consumed/shipment history. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T007-AC-001, P07-S01-T007-AC-002, P07-S01-T007-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.queries.ts; sales.mapper.ts; source event read owner | Actual T003 projection and T004/T005 producers required | Complete current/historical plan/events/own commitment composition and bounded event paging | No unbounded source timeline or pseudo physical rows |
| frontend/src/pages/sales/; frontend/src/features/sales/; existing customer/inventory consumers | Planned/reused actual source/detail/customer/reservation views | Normal Confirmed→Picked→Cancelled status/list/link/release invalidation and provenance presentation | Shipment detail/history deferred S02, not a fake record |
| backend/tests/integration/; tests/e2e/ | Planned real source/read/cache cases | Normal typed-independent retained snapshots/lineage and no stale accepted DTO overwrite | Customer/master current labels supplemental only |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

2. Qualify exact queue transition Confirmed To pick→Picked Ready to ship→Cancelled absent from active queues, with accepted pick-list retained on historically confirmed terminal order and no shipment stub/history row.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T007-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T007-AC-001; FR-FUL-001; AS-003-C04; D20 §§3/4/8 | Real API/browser normal producer sequence. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Exact queue membership each state, immutable retained list/picked/return facts and bounded source events; no shipment record/physical pick or return contribution invented | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T007-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T007-AC-002; AS-009-C01/C02/C05; AS-017-C05; NFR-009/017 | Independent stored source/event/snapshot + actual browser consumers. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Recorded source/unit/price/destination/bin and actor/time remain; source/customer/commitment/context links correctly scoped; pick stock unchanged, cancel own R/A refreshed without client arithmetic | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T007-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T007-AC-003; BR-023; AS-005; D29 §13/D30/D31 | API original-key replay/current read and real browser cache checks. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | One historical accepted summary, no second event/change or old Picked overwrite; current Cancelled source remains canonical, acceptance and freshness failure distinct | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T008

**Qualify preparation and return atomic faults and legal races**

- [ ] P14-S08-T008 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T008](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t008) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T008/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-010/012/019/021/022/023/025; NFR-005/012; AS-005; AS-006-C01/C02/C03; V31-01/05/07; V34-10/21 | D31 §§4-8/10.2/10.4/14-18; D34 §§8-10 and fault/overlap procedures; P07-V05/V11 | Prove actual current pick and full Picked cancellation boundaries on a real replica set, including all applicable write failures, duplicate preparation and pick-versus-Confirmed-cancel orderings. Preserve precise current source/effect/accepted evidence and defer ship-versus-cancel to S02. | P07-S01-T008-AC-001, P07-S01-T008-AC-002, P07-S01-T008-AC-003 | Named next/remaining owner: T009 extends driver/commit/response ambiguity; T013 handoff retains real ship/cancel/duplicate-shipment/source effects for S02 and no claim of completed AS-006-C06. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T008-AC-001, P07-S01-T008-AC-002, P07-S01-T008-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/sales.pick.test.ts; sales.cancel.test.ts; backend/tests/support/ | Planned domain tests over existing real replica harness | Constructor-injected isolated failpoints/barriers and independent coherent before/after reads | No production fail header/route or fake raw positive lifecycle |
| backend/src/modules/sales/; backend/src/infrastructure/database/; backend/src/modules/inventory/ | Actual consumed service/runner/control owners | Fix discovered actual conditional/session/control/effect defects in owner only | No substitute test-only transaction or cleanup repair |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Prove actual current pick and full Picked cancellation boundaries on a real replica set, including all applicable write failures, duplicate preparation and pick-versus-Confirmed-cancel orderings. Preserve precise current source/effect/accepted evidence and defer ship-versus-cancel to S02.

1. Build each branch through legal guarded stock, normal source confirmation, T004 pick and T005 cancellation. Capture coherent independent H/R/active reservations/source/events/movements/operations/control/use before and after.
2. Inject real failures after each applicable admission/master/use/balance-control, reservation, source, event and accepted-operation write and before commit. Pick has no reservation quantity/physical movement write; do not invent one merely for fault coverage. Cancellation includes actual R/own terminal updates.
3. Assert definite-abort all-or-nothing including earlier line/row/control/source facts and original currency/use provenance. No deleting tentative artifacts or manually balancing stock to imitate transaction abort.
4. Race same-key and different-key preparation and Confirmed pick-versus-cancel with controlled A-first, B-first and true overlap before genuine exclusive controls. Run D34's repeated critical overlaps on fresh owned fixtures; do not force both contenders past an exclusive gate.
5. On cancel-first, pick cannot accept; on pick-first, stale Confirmed cancellation with original revision/empty acknowledgements must not release Picked stock and requires the real full return procedure. Verify exact counts/source/event/active-or-released whole sets with O2 preserved.
6. Fix introduced owner defects, rerun affected checks and retain failed evidence history. Quiesce all actual driver work before cleanup; record ship/cancel, shipped terminal and physical dispatch branches as S02 remaining.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T008-AC-001 | Every applicable definite-abort boundary: Inject failure after each actual required write/control and before commit for pick and Picked release | No partial source/stamp/event/operation/control or reservation/R effect remains for the failed attempt; H/physical history unchanged; earlier accepted facts not removed | V31-01; BR-021; P07-V11 | P07-S01-T008-VERIFY-001 |
| P07-S01-T008-AC-002 | Duplicate preparation winner: Same-key and fresh-key normal pick requests overlap | At most one preparation transition/event/accepted source-action; matching replay only original result, fresh repeat exact typed denial/no alias; no stock/freshness change | V31-05/07; BR-023/025 | P07-S01-T008-VERIFY-002 |
| P07-S01-T008-AC-003 | Legal pick/cancel orderings: Current Confirmed order, valid original pick and empty-return Confirmed cancel intents | One legal source outcome; cancellation winner releases own only and blocks pick; pick winner preserves commitments and makes stale empty-return cancel reject rather than releasing Picked; never mixed source/history | D20 §9; AS-006; V31-07; V34-21 | P07-S01-T008-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T008-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T008-AC-001; V31-01; BR-021; P07-V11 | Real replica fault matrix with independent coherent snapshots. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | No partial source/stamp/event/operation/control or reservation/R effect remains for the failed attempt; H/physical history unchanged; earlier accepted facts not removed | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T008-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T008-AC-002; V31-05/07; BR-023/025 | Real separate-session duplicate race and counts/index inspection. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | At most one preparation transition/event/accepted source-action; matching replay only original result, fresh repeat exact typed denial/no alias; no stock/freshness change | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T008-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T008-AC-003; D20 §9; AS-006; V31-07; V34-21 | Controlled both legal orderings plus true overlap, minimum ten fresh-fixture critical overlaps under D34. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | One legal source outcome; cancellation winner releases own only and blocks pick; pick winner preserves commitments and makes stale empty-return cancel reject rather than releasing Picked; never mixed source/history | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T009

**Qualify original-intent recovery and action lifetimes**

- [ ] P14-S08-T009 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T009](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t009) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T009/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023/025; NFR-007/008/014; AS-005 applicable children; AS-010; AS-017-C07-C10; V31-05; V34-19/21 | D07/13; D29 §13; D30 §§3/10/13-14; D31 §§5-8/14-18; D34 §10; SG-04 | Exercise actual sales.pick and Picked sales.cancel accepted identity, driver/commit ambiguity and normal client recovery. Shared fixture-level coordinator tests alone are insufficient; qualify real source/API/result/journal/error/epoch consumers without reconstructing lost commands or repeating physical handling. | P07-S01-T009-AC-001, P07-S01-T009-AC-002, P07-S01-T009-AC-003, P07-S01-T009-AC-004 | Named next/remaining owner: T010/T011 qualify current security and supported UI matrix; S02 must repeat actual source-specific shipping tracking/consume/single-shipment recovery, not inherit a blanket PASS. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T009-AC-001, P07-S01-T009-AC-002, P07-S01-T009-AC-003, P07-S01-T009-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/; backend/tests/support/ | Planned source-specific driver/transport/commit faults over real runner | Actual accepted-key/source/digest/result/majority/abort/commit/late-work checks | No fake success/absence as original rollback proof |
| frontend/src/ shared operation coordinator/access/query owners; frontend/src/features/sales/ | Reuse actual shared coordinator and T005/T006 consumers | Close/reload/lookup/marker/original memory/epoch handling fixes in owning code | No second payload store, automatic mutation retry or new operations browser route |
| tests/e2e/; frontend/tests/ | Planned normal-source recovery/lifetime checks | Actual pick and full return forms/API/lookup/storage and status assertions | Safe synthetic actors/context; no raw keys/digests/CSRF in evidence |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Exercise actual sales.pick and Picked sales.cancel accepted identity, driver/commit ambiguity and normal client recovery. Shared fixture-level coordinator tests alone are insufficient; qualify real source/API/result/journal/error/epoch consumers without reconstructing lost commands or repeating physical handling.

1. Run actual normal pick and return operations with response loss, decoding/transport failure, accepted-but-refresh-failed, driver transient body errors, ambiguous commit and late work. Preserve exact original reviewed body/key/source/IDs and current security.
2. Prove selected Core one-session sequential transaction and retry budgets: at most3 body attempts/shared8s work, at most3 commit calls/transaction, max2s server commit, remaining-time condition and 15s response limit under D31. No fresh body after commit may have been sent; track late work/quiesce before teardown.
3. Exercise matching accepted preflight before new-state/master/revision checks and mandatory gated current recheck/abort-provisional-control/fresh-majority reconfirm behavior. Same key changed source/revision/acknowledgement quantity/order conflicts; fresh-key protected repeat cannot alias acceptance.
4. Inspect minimal stockroom.operations.v1 predispatch marker closed schema/20 unresolved per tab/2KiB UTF-8 each. Full/corrupt/unavailable storage blocks new required dispatch without discarding aged/foreign unresolved identity; read inspection remains usable, no private full body/checklist/address/token/digest persists.
5. Exercise frozen memory/body survives route/dialog closure, exact explicit original replay, body loss on reload, four read-only lookups at1/2/4/8s respecting Retry-After and stop rules, explicit bounded recheck and unresolved persistence. Missing/404/denied/unavailable/later failed attempt cannot establish original no-effect.
6. Exercise access retirement/logout/relogin/demo/history/pageshow/focus/reconnect and delayed old callbacks against actual private consumers; no old DTO/cache/toast/navigation or queued mutation appears. Close/Escape/Fetch abort never claims business cancel/rollback.
7. Keep owner physical handling attestation and reconciliation honest: no re-pick/re-return/new key instruction on unknown. Record source-specific actual outcomes, timings/resources and limitations; retain unqualified actual-host/proxy/election/restore branches.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T009-AC-001 | Persisted accepted identity and historical replay: Actual normal pick then cancel/replay with original old source revision; same-key conflicts and response loss | Original stable bounded accepted summary returned under current authority with no duplicate event/control/material effect; current source separately read; changed semantic body/source conflicts | AS-005; V31-05; D29 §13/D31 preflight | P07-S01-T009-VERIFY-001 |
| P07-S01-T009-AC-002 | Driver/commit ambiguity remains honest: Inject genuine permitted body/commit/response failure and time-budget exhaustion | Only permitted definite body retry or same-session commit recovery; unknown not guessed rollback, no fresh body/replacement key; accepted effect/event/source stays coherent and late work owned | V34-21; D31 selected retry profile | P07-S01-T009-VERIFY-002 |
| P07-S01-T009-AC-003 | Minimal journal and original body lifetime: Storage quota/corrupt/unavailable/capacity; close/reload loses body; pending lookup unavailable/absent | Required marker before dispatch/no private payload, safe new-action blocking; current-authorized bounded read-only recovery and explicit original-memory replay only; lost body not rebuilt from marker/current source | D07/13/30/31; V34-19 | P07-S01-T009-VERIFY-003 |
| P07-S01-T009-AC-004 | Current acceptance versus access/view freshness: Acceptance with failed refresh, retired epoch delayed result/error, offline/reconnect/history restoration | Accepted recorded before invalidation, current source not overwritten by old result; no retired disclosure/toast/nav/automatic queued posting/physical repetition; later denial not original no-effect proof | AS-010; AS-017-C07-C10; V34-19 | P07-S01-T009-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T009-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T009-AC-001; AS-005; V31-05; D29 §13/D31 preflight | Real API/replica persisted evidence and current browser source. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Original stable bounded accepted summary returned under current authority with no duplicate event/control/material effect; current source separately read; changed semantic body/source conflicts | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T009-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T009-AC-002; V34-21; D31 selected retry profile | Real driver/session/fault/timing and independent accepted/source lookup. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Only permitted definite body retry or same-session commit recovery; unknown not guessed rollback, no fresh body/replacement key; accepted effect/event/source stays coherent and late work owned | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T009-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T009-AC-003; D07/13/30/31; V34-19 | Actual storage/network/browser normal pick and return consumers. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Required marker before dispatch/no private payload, safe new-action blocking; current-authorized bounded read-only recovery and explicit original-memory replay only; lost body not rebuilt from marker/current source | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T009-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T009-AC-004; AS-010; AS-017-C07-C10; V34-19 | Actual browser current/retired scope and late response matrix. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Accepted recorded before invalidation, current source not overwritten by old result; no retired disclosure/toast/nav/automatic queued posting/physical repetition; later denial not original no-effect proof | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T010

**Verify current scope, admission and cleanup constraints**

- [ ] P14-S08-T010 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T010](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t010) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T010/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-003/004/005; BR-020/022/024; AS-010-C01-C06; AS-009-C06; V34-19/21 | D12/13/14-16/19/20/24/25; D29 controls; D30 §§3/10/13-15; D31 genuine current boundary and §10.4 cleanup | Qualify actual preparation/return read, write, source/operation lookup and linked-resource consumers under current private authority, both subscription plans and fixed demo denial. Test only legally possible master/archive/admission races and preserve the selected safe same-scope cancellation cleanup exception. | P07-S01-T010-AC-001, P07-S01-T010-AC-002, P07-S01-T010-AC-003, P07-S01-T010-AC-004 | Named next/remaining owner: T011/T012 consume verified actual source/security for current matrix/read integrity; S02 must qualify its distinct shipment/history/consume/result consumers and later real host security remains NOT RUN. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T010-AC-001, P07-S01-T010-AC-002, P07-S01-T010-AC-003, P07-S01-T010-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/; protected auth/workspace/master/operation public interfaces | Actual current source/read/action consumers required | Verify workspace/parent/current membership/security/control relationships and no foreign result/joins | No client-selected workspace or key-as-authority |
| backend/tests/integration/; tests/e2e/ | Planned direct API/current browser and genuine overlap cases | Two synthetic private contexts plus explicit finite fixed demo; Starter/Pro core actions | No public mutable seed/test route or actual private evidence |
| frontend/src/ access/query/coordinator owners; sales feature | Existing private-demo epoch owners consumed | Scope cache/forms/result/status and retire old consumer responses | No owner-cookie elevation of demo |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Qualify actual preparation/return read, write, source/operation lookup and linked-resource consumers under current private authority, both subscription plans and fixed demo denial. Test only legally possible master/archive/admission races and preserve the selected safe same-scope cancellation cleanup exception.

1. Create isolated synthetic authenticated contexts through actual owner/session/provisioning contract where authorized. Test current authorization on parent source, own allocation/reservation/bin/customer/product/event/operation projections and aggregate reads, including guessed foreign identifiers.
2. Exercise exact missing/expired/session/current membership denial, origin/CSRF/strict methods and malformed/foreign relationship error policies without leaking values. Protected body lookup remains current-authorized and source-bound.
3. Exercise both Starter and Pro normal full pick/return/history; no Pro gate is added for core fulfillment. Fixed demo GET/HEAD projections follow explicit D30 surface; recognized writes deny even with valid owner cookie/CSRF and may not expose private source/result data.
4. Inspect and contend genuine mutable user/workspace/master/bin/product/unit/source/balance controls in canonical order. For active committed sources, normal archive may itself be blocked: assert the lawful blocker and no orphan acceptance, not two impossible successful orderings.
5. Use actual eligible competing writers for legal before/after/overlap cases. Preserve D19/D31 narrow same-scope safe cancellation cleanup; label impossible archive-with-active-commitment anomaly vectors as pure policy/integrity negatives, not normal workflow evidence.
6. Verify logout/principal/workspace/demo retirement and source/key spoofing at API plus actual UI/cache/result lifetimes. Record local cookie/session target limits; actual production HTTPS proxy/native host security remains separately owned.
7. Fix relevant current consumer defects, rerun affected evidence and bind exact negative/plan/admission branches without claiming full future demo/public/plan UI qualification.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T010-AC-001 | Private source/result/linked scope: Two workspaces, foreign parent/child/own-row/customer/bin/event/result and current security denial inputs | Exact non-disclosure/status/problem contract with no foreign detail or effect; client IDs/key never grant authority, current security required on protected lookup | AS-010-C01-C06; D13/30 | P07-S01-T010-VERIFY-001 |
| P07-S01-T010-AC-002 | Both plans and fixed read-only demo: Normal Starter/Pro pick/return and recognized demo mutation with valid owner cookie/CSRF | Core private actions allowed on both plans; demo writes always rejected and fixed finite reads cannot expose private data/result or allocate mutation authority | D24/25/30; NFR-003 | P07-S01-T010-VERIFY-002 |
| P07-S01-T010-AC-003 | Genuine eligibility and cleanup: Legally possible current admission/metadata/stock conflicts and active-commitment archive attempts | Real controls serialize lawful outcomes, no stale/foreign/orphan accepted source; legal archive blocker enforced; same-scope safe cleanup retained without admitting new stock/action into invalid master | BR-020/024; AS-009-C06; D19/D31 | P07-S01-T010-VERIFY-003 |
| P07-S01-T010-AC-004 | Access retirement safety: Logout/relogin/demo transition with delayed normal pick/return read/result/error | No old-scope DTO/form/checklist/token/cache/toast/nav/queued action leaks; unknown original outcome not erased or inferred from new denial | D07/13; V34-19 | P07-S01-T010-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T010-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T010-AC-001; AS-010-C01-C06; D13/30 | Direct API + actual current browser/private cache tests. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Exact non-disclosure/status/problem contract with no foreign detail or effect; client IDs/key never grant authority, current security required on protected lookup | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T010-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T010-AC-002; D24/25/30; NFR-003 | Normal plan fixtures and direct API/demo consumer checks. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Core private actions allowed on both plans; demo writes always rejected and fixed finite reads cannot expose private data/result or allocate mutation authority | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T010-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T010-AC-003; BR-020/024; AS-009-C06; D19/D31 | Real replica/control inspection and valid overlap; anomaly vectors separately labeled. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Real controls serialize lawful outcomes, no stale/foreign/orphan accepted source; legal archive blocker enforced; same-scope safe cleanup retained without admitting new stock/action into invalid master | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T010-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T010-AC-004; D07/13; V34-19 | Actual browser epoch/network/storage cases. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | No old-scope DTO/form/checklist/token/cache/toast/nav/queued action leaks; unknown original outcome not erased or inferred from new denial | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T011

**Qualify current screens across required browser and assistive matrix**

- [ ] P14-S08-T011 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T011](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t011) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T011/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/008/018; AS-017-C01/C05/C07-C10; AS-006-C02/C03; V34-10/19 | D08/26/27/28; D34 supported browser/AT/viewport/style matrix; P07-V17 | Verify actual To pick/Ready to ship/pick-list/full preparation/full return cancellation and affected source/history consumers with the required current responsive, keyboard, browser and assistive checks. Static review or component snapshots cannot stand in for actual visual/AT behavior. | P07-S01-T011-AC-001, P07-S01-T011-AC-002, P07-S01-T011-AC-003 | Named next/remaining owner: T012/T013 consume current UI evidence; P07-S02 shipment review/tracking/history requires its own actual matrix, while later release-native/host/restore remain separate. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T011-AC-001, P07-S01-T011-AC-002, P07-S01-T011-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/sales/; frontend/src/features/sales/; shared tokens/components/status/dialog owners | Actual normal-source screens required | Fix full checklist reachability/focus/form errors/status/close/dirty state/responsive integration in owners | No copied design gallery or new state engine |
| tests/e2e/; frontend/tests/; existing Evidence policy | Planned actual journeys/assertions and sanitized captures | Automation plus native keyboard/AT/manual observations at specified current matrix | Label actual/manual/emulated layers and limitations |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Verify actual To pick/Ready to ship/pick-list/full preparation/full return cancellation and affected source/history consumers with the required current responsive, keyboard, browser and assistive checks. Static review or component snapshots cannot stand in for actual visual/AT behavior.

1. Inspect selected D34 current stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit matrix. Confirm actual target revisions and safe fixtures before executing; missing required current target remains NOT RUN.
2. Run normal full pick/return/queue/source journeys with loading, successful empty, filtered out-of-range, unavailable/error/stale, incomplete handling, rejected, accepted, accepted-refresh-failed and unknown states. Dirty checklist/refetch never silently changes review; complete original bin/full quantity return accessible.
3. Exercise keyboard-only complete traversal, headings/title/route focus, dialog focus/trap/return/Escape/Close, field and summary errors, one live status announcement, contextual disabled reasons, source/result recovery links and no focus theft on refetch.
4. Verify applicable 320×800,390×844,768×1024,1024×768,1440×900; every changed screen at390/1440. Test touch Chromium/WebKit390 portrait/landscape labeled emulation. Bounded200-allocation scrolling must keep every row reviewable, never acknowledge just a table page.
5. Run actual NVDA+Edge, required contrast,200% text zoom,320CSS-pixel reflow,text spacing,forced-colors/reduced-motion checks under D34. Record genuine native/manual observations, not DOM assumptions or emulation claimed as a physical device.
6. Verify physical-attestation/incomplete preparation/return wording and no blind repeat handling after conflict/unknown. Fix regressions and rerun affected checks, recording safe current screenshots or traces only as supporting visual evidence.
7. Bind actual per-screen/layer evidence and exact outstanding target/check; do not defer required current browser/AT acceptance wholesale to P12 or claim P07-S02 shipment screen qualified.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T011-AC-001 | Actual meaningful normal flows and statuses: Use real normal prepared/returned sources and controlled read/action outcomes | All current screen/form/queue/source states actionable, full bounded checklist reachable, no prechecked/header-only completion or stale/unknown false success; physical procedure accurately described | AS-017 relevant children; D20 §§5/8/11 | P07-S01-T011-VERIFY-001 |
| P07-S01-T011-AC-002 | Keyboard and assistive behavior: Keyboard-only plus actual NVDA+Edge normal review/error/close/accepted/unknown flow | Accessible names/order/focus/dialog return/error summaries/one status announcement and actionable source recovery pass; close not business cancellation | NFR-006; D08/27/28/34 | P07-S01-T011-VERIFY-002 |
| P07-S01-T011-AC-003 | Responsive/style/current target matrix: Applicable specified viewports/touch emulation and contrast/text/reflow/spacing/forced-colors/reduced-motion | Required controls/quantities/context readable and reachable without loss; actual target/layer recorded; missing current required branch remains open | AS-017-C07-C10; D34 matrix | P07-S01-T011-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T011-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T011-AC-001; AS-017 relevant children; D20 §§5/8/11 | Normal-source browser journeys at required matrix. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | All current screen/form/queue/source states actionable, full bounded checklist reachable, no prechecked/header-only completion or stale/unknown false success; physical procedure accurately described | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T011-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T011-AC-002; NFR-006; D08/27/28/34 | Actual keyboard and AT observations, automation supporting. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Accessible names/order/focus/dialog return/error summaries/one status announcement and actionable source recovery pass; close not business cancellation | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T011-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T011-AC-003; AS-017-C07-C10; D34 matrix | Actual browser/native/manual style checks and labeled emulation. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Required controls/quantities/context readable and reachable without loss; actual target/layer recorded; missing current required branch remains open | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T012

**Verify coherent stock/history reads and bounded workload**

- [ ] P14-S08-T012 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T012](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t012) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T012/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-001/006/010/012/018/019/025; FR-SAL-004; NFR-009/012/017; AS-006-C01-C03; AS-009; V34-13; V31-09 supporting | D17/19/20/29/30; D31 own-row/control/first-use semantics; D34 coherent independent oracles/query workload; P07-V02/V04/V07/V15/V18 | Independently reconcile current preparation and return source facts against complete physical history and active own commitments, including fully owned zero-free stock, durable identity/freshness preservation and bounded queue/list/event queries. Do not claim physical return-to-zero or count posting without later real producers. | P07-S01-T012-AC-001, P07-S01-T012-AC-002, P07-S01-T012-AC-003, P07-S01-T012-AC-004 | Named next/remaining owner: T013 receives actual current source/control/read/evidence boundary; P07-S02 supplies physical consumption/zero/history and real shipment oracles, P09/P12 complete count/full conservation. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T012-AC-001, P07-S01-T012-AC-002, P07-S01-T012-AC-003, P07-S01-T012-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/; tests/fixtures/ | Planned independent synthetic expected results, existing real harness | Complete coherent physical/active own/source/accepted-event snapshots, not production total helper | Normal producers only for positive evidence |
| backend/src/modules/sales/sales.queries.ts; sales.mapper.ts; database index/query owners | Actual T003/T007 read consumers | Measure selected bounded query/projection/index contract and fix justified task-related read defects | No unlimited scan promise or new search service |
| backend/src/modules/inventory/ canonical reads; customer/source consumers | Actual active/released and immutable history interfaces | Preserve H/R/A, firstUse/unit/currency locks and stock freshness on pick/release | Physical clearance/count consumer remains later |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Independently reconcile current preparation and return source facts against complete physical history and active own commitments, including fully owned zero-free stock, durable identity/freshness preservation and bounded queue/list/event queries. Do not claim physical return-to-zero or count posting without later real producers.

1. Build independent H10/O1R4/O2R2 fixtures through legal normal services; compare complete coherent post-snapshots with literal expected values, not UI totals/application reducer.
2. Assert full pick H10/R6/A4, independent Confirmed cancellation H10/R2/A8 and Picked full return cancellation H10/R2/A8; own4 released/O2 kept, no new physical movement for either pick or release. Check H equals complete signed physical contributions and R equals complete active own rows under one consistent observation.
3. Run fully owned H4/R4/A0 preparation/cancellation and intact-own case after unrelated legal receipt or other-order release revision change. Preserve canonical balance identity/firstUse/unit lock/currency lock; stock revision unchanged on pick and advanced by reservation release. No lock reset or obsolete review fence.
4. Measure queue/full list/event/result reads against selected D29/D30 query bounds, real representative dataset and D34 deadlines; inspect actual query/index plans and finite pages/metadata. No page-summed commitments or unbounded embedded event history; empty/error/unknown observations distinct.
5. Verify normal active commitments still block incompatible archive and history stays scoped. Reserve physical zero after full ship, valid eventual empty-location archive, actual stale count/floor and receive-to-ship/no-opening full proposal for named later producers.
6. Record exact current independent assertions/query workload/resources and immutable context, fix owner defects and bind no-repair evidence. No seed/reset, source deletion or balance patch to make conservation pass.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T012-AC-001 | Independent current conservation: Normal O1/O2 independent pick and cancellation branches | Pick10/6/4; release10/2/8, O2 preserved; H equals complete physical sum and R active own sum; source/events/accepted identities coherent and no physical preparation/return rows | AS-006-C01/C02/C03; V34-13 | P07-S01-T012-VERIFY-001 |
| P07-S01-T012-AC-002 | Durable identity/freshness and own eligibility: All-own4 A0 and actual unrelated legal revision changes | Full pick legal; active set/current invariants respected; firstUse/unit/currency lock/identity unchanged, pick stock freshness unchanged and release freshness advances; no reallocation/reset | D20 §5.2/D31; V31-09 supporting only | P07-S01-T012-VERIFY-002 |
| P07-S01-T012-AC-003 | Bounded truthful query results: Documented representative queue/list/event/history-source read workload and filters | Selected finite projection/limits/index/query observations measured, complete matching meta and not page-derived commitments; failures not false zero; evidence doesn't claim global production/host scale | D29 read indexes; D30 queries; D34 workload | P07-S01-T012-VERIFY-003 |
| P07-S01-T012-AC-004 | Later physical/count limits stay explicit: Review source facts and downstream remaining branches | No S01 claim of ship-to-zero/reopening rejection/legal post-ship archive/count freshness/floor/full AS-001/D32 dataset/report/restore PASS; current P07 producer proof separate | P07 §12; AS-001/008/016 remaining | P07-S01-T012-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T012-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T012-AC-001; AS-006-C01/C02/C03; V34-13 | Real coherent independent DB snapshots plus API read comparison. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Pick10/6/4; release10/2/8, O2 preserved; H equals complete physical sum and R active own sum; source/events/accepted identities coherent and no physical preparation/return rows | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T012-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T012-AC-002; D20 §5.2/D31; V31-09 supporting only | Normal real producers/current controls, independent revision facts. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Full pick legal; active set/current invariants respected; firstUse/unit/currency lock/identity unchanged, pick stock freshness unchanged and release freshness advances; no reallocation/reset | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T012-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T012-AC-003; D29 read indexes; D30 queries; D34 workload | Actual isolated measured reads/plan inspection at recorded workload. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Selected finite projection/limits/index/query observations measured, complete matching meta and not page-derived commitments; failures not false zero; evidence doesn't claim global production/host scale | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T012-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T012-AC-004; P07 §12; AS-001/008/016 remaining | Traceability/evidence review with exact remaining owners. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | No S01 claim of ship-to-zero/reopening rejection/legal post-ship archive/count freshness/floor/full AS-001/D32 dataset/report/restore PASS; current P07 producer proof separate | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T013

**Validate preparation and cancellation handoff to shipment sprint**

- [ ] P14-S08-T013 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T013](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t013) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T013/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001/002 completed current contribution; FR-SAL-003/004 partial; BR-010/011/012/019/023; AS-006-C02/C03 and remaining C04-C06; NFR-018 | P07 §§5-9/12; master §7.8; schedule P07-S01→P07-S02; D19/20/29-31; D37 actual bindings | Validate the actual earned normal Picked producer and complete same-owner return cancellation interfaces for P07-S02. Preserve frozen own full-plan semantics and precise remaining ship/history/recovery/physical race assertions rather than fabricating Shipped fixtures to close the handoff. | P07-S01-T013-AC-001, P07-S01-T013-AC-002, P07-S01-T013-AC-003 | Named next/remaining owner: T014 reconciles current sprint/partial phase records; P07-S02 planned exact file remains uncreated here and must implement its actual source-specific behavior/checks. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T013-AC-001, P07-S01-T013-AC-002, P07-S01-T013-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/; inventory public interfaces; packages/contracts/src/sales/ | Actual current accepted source/own-set/cancel/action/lookup/read producers required | Verify normal Picked read, original identities/revision and safe exact whole return/terminal interfaces | S02 shipment coordinator must reuse same owner/primitives |
| Documents/Implementation/Phase_07_Picking_and_Shipments/00_Phase_Plan.md; existing Evidence/HANDOFF records | Existing phase/control owners; future implementation updates only | Bind actual current evidence, exact remaining phase exits and next S02 capability | No P07-S02 file authored by this request |
| backend/tests/integration/; tests/e2e/ | Existing/planned qualification procedures | Validate normal producer/consumer contract without actual future ship side effect | No raw Shipped/consumed/operation fixture presented as proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Validate the actual earned normal Picked producer and complete same-owner return cancellation interfaces for P07-S02. Preserve frozen own full-plan semantics and precise remaining ship/history/recovery/physical race assertions rather than fabricating Shipped fixtures to close the handoff.

1. Verify actual normal Confirmed→Picked complete source/allocation/reservation/destination/product/unit/price/currency/warehouse/bin identities and current source revision, distinct business/control revisions and immutable accepted/event facts.
2. Verify full Picked return through same cancellation owner/API/UI and exact current lookup/replay/history contract. Reconcile first-pick return gate and actual per-consumer marker/outcome/security qualification with earned T005/T006/T008-T012 evidence.
3. Document shipment consumer boundary: current Picked full own active set, original revision, no free-A gate/obsolete confirm revision/new allocator; Expected+required nullable tracking under D30, full H/R consumption and source-derived one shipment/effect/event/accepted identity under D31.
4. Keep S02 actual full ship/single-shipment/negative per-allocation movement/optional tracking/history/customer links/ship-versus-cancel races and replay/response-loss/physical-zero/assertions open. No current-source projection or typed future DTO counts as shipped business proof.
5. Validate actual compatibility and residual exact contracts with source/test/interface review, fixing only owned actual mismatch when authorized. Supply current earned evidence and next consumer task; unauthored S02 task association remains UNBOUND.
6. Bind current handoff and remaining global/sample/report/native/host/restore branches in existing records during implementation; don't mark phase or M3 complete from S01 alone.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T013-AC-001 | Actual earned normal producer interface: Inspect normal accepted Picked source/current own set/events/result and actual full return path evidence | S02 can consume exact frozen full plan, current source/whole own commitments, safe same-owner cancel and selected recovery/control semantics; no raw future source or guessed external task | P07-GATE-003/008/010; D20 §12 | P07-S01-T013-VERIFY-001 |
| P07-S01-T013-AC-002 | Exact unqualified shipment boundary: Compare current interfaces with D29/D30/D31 shipment contract | S02 owns full H/R consume once, nullable tracking/single shipment/negative effects/history/ship-cancel and its real recovery/UI tests; no new allocator/free-A test/release path, no S01 shipment PASS | FR-FUL-003/004; AS-006-C04-C06; P07 §§5/12 | P07-S01-T013-VERIFY-002 |
| P07-S01-T013-AC-003 | Handoff state and current evidence: Review all current required results and next consumer | Real revision/target/evidence/limits recorded; unresolved current required gap blocks claimed handoff, actual downstream task remains UNBOUND until authored; S01/phase/M3/release statuses distinct | AS-018-C07; protocol/D37 | P07-S01-T013-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T013-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T013-AC-001; P07-GATE-003/008/010; D20 §12 | Actual normal API/browser/replica evidence plus interface review. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | S02 can consume exact frozen full plan, current source/whole own commitments, safe same-owner cancel and selected recovery/control semantics; no raw future source or guessed external task | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T013-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T013-AC-002; FR-FUL-003/004; AS-006-C04-C06; P07 §§5/12 | Contract/remaining assertion review, no future side-effect fabrication. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | S02 owns full H/R consume once, nullable tracking/single shipment/negative effects/history/ship-cancel and its real recovery/UI tests; no new allocator/free-A test/release path, no S01 shipment PASS | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T013-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T013-AC-003; AS-018-C07; protocol/D37 | Current required task/phase/evidence/traceability reconciliation. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Real revision/target/evidence/limits recorded; unresolved current required gap blocks claimed handoff, actual downstream task remains UNBOUND until authored; S01/phase/M3/release statuses distinct | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T014

**Reconcile sprint acceptance and resumable records**

- [ ] P14-S08-T014 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S01-T014](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md#p07-s01-t014) |
| Source phase / sprint | P07 / P07-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T014/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-FUL-001/002 and FR-SAL-003/004 current contributions; P07-EXIT-002-006 | Agent protocol; D37 §14; Evidence README; P07 §§8-12; sprint template completion/record ownership | Reconcile every authored current task, independent assertion, actual evidence, P07 partial-phase contribution and precise P07-S02 handoff. Authoring this file creates the task definitions only; actual record updates and completion require future authorized implementation and passing current sprint exits. | P07-S01-T014-AC-001, P07-S01-T014-AC-002, P07-S01-T014-AC-003 | Named next/remaining owner: Next is the actually authorized dependency-ready P07-S02 work after its sprint/task authoring and source readiness; this one-file documentation request executes no task or sibling record update. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T014-AC-001, P07-S01-T014-AC-002, P07-S01-T014-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This P07-S01 sprint and parent 00_Phase_Plan.md | This file authored now; parent exists; no runtime record changed now | During implementation synchronize canonical task state/checkbox/index and earned current phase contribution | Do not mark S02 or entire phase/M3 DONE |
| Documents/Implementation/PROGRESS.md; HANDOFF.md; BLOCKERS_AND_OPEN_QUESTIONS.md; DECISIONS_LOG.md | Existing records may be concurrently updated; inspect/preserve | Bind actual revision/scope/producer/gaps/next action without competing trackers | Implementation-session updates only |
| Documents/37_Requirements_Traceability_Matrix.md; Documents/Implementation/Evidence/ | Existing owning mapping/policy; P07 runtime artifact absent | Actual task/AC/VERIFY/AS/V/source/result/evidence bindings and exact remaining branches | No invented evidence path/run ID or reset of valid P01 results |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Reconcile every authored current task, independent assertion, actual evidence, P07 partial-phase contribution and precise P07-S02 handoff. Authoring this file creates the task definitions only; actual record updates and completion require future authorized implementation and passing current sprint exits.

1. Inspect actual current task state/checkboxes and per-assertion results, retained FAIL history and required current replica/API/browser/AT/read/outcome branches. Required FAIL/NOT RUN stays open; don't complete a task from the planned action or source-file existence.
2. Bind every current requirement/AS contribution/task/AC/procedure/V/source artifact/result and revision/environment/date/limitations to actual sanitized evidence under existing guide. No private payload/tracking/address/session/token/key/digest in ordinary evidence.
3. Reconcile current S01 task/index/sprint exits and partial P07 phase gates, consolidated PROGRESS and document37. Existing P07 parent UNBOUND text was its authoring snapshot; update actual associations only during authorized implementation, not as current extra authoring.
4. Update existing decisions/blockers only for actual resolved/new discrepancy or resource gap, preserving unrelated P01/user activity and precise later native/host/recovery scope. Already resolved C32-01 incoming source is not a new correction blocker.
5. Write actual HANDOFF with active/completed task, branch/worktree/revision/change context, checks/evidence, blockers/unknown intent and exact next authorized S02 capability/task or missing association.
6. Mark S01 DONE only after every current required exit passes and all records agree. Keep P07-S02, full P07/M3, complete FR-SAL-003/004, sample/report/system/native/host/restore/release obligations open as applicable.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T014-AC-001 | Actual task/assertion/evidence agreement: Reconcile all current task and sprint required checks | Each required implementation/consumer/assertion verified with real safe evidence; canonical checkbox/index/state agree; unresolved current check/gap not concealed | Sprint EXIT-001-004; P07-EXIT-002-006 | P07-S01-T014-VERIFY-001 |
| P07-S01-T014-AC-002 | Traceability and phase boundary: Bind current S01 requirements/children/tasks/AC/checks/results | Real bindings exist in owners, source contracts agree and valid unrelated P01 results preserved; partial phase/requirement versus full S02/M3/release distinction remains exact | NFR-018; D37 §14; P07 §§3/9/12 | P07-S01-T014-VERIFY-002 |
| P07-S01-T014-AC-003 | Resumable precise next action: End actual implementation session | Existing HANDOFF records current task/context/checks/evidence/unknown/blockers and exact S02 next dependency-ready capability or UNBOUND association; no fabricated future task/acceptance/deployment claim | AS-018-C07; protocol handoff | P07-S01-T014-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T014-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T014-AC-001; Sprint EXIT-001-004; P07-EXIT-002-006 | Content/source/evidence review over actual implementation results. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Each required implementation/consumer/assertion verified with real safe evidence; canonical checkbox/index/state agree; unresolved current check/gap not concealed | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T014-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T014-AC-002; NFR-018; D37 §14; P07 §§3/9/12 | Actual cross-record consistency review. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Real bindings exist in owners, source contracts agree and valid unrelated P01 results preserved; partial phase/requirement versus full S02/M3/release distinction remains exact | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T014-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T014-AC-003; AS-018-C07; protocol handoff | Read back existing owning records, no operational command required. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Existing HANDOFF records current task/context/checks/evidence/unknown/blockers and exact S02 next dependency-ready capability or UNBOUND association; no fabricated future task/acceptance/deployment claim | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T015

**Qualify P07-S01 integration and legacy sprint exits**

- [ ] P14-S08-T015 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source sprint | [P07-S01](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md) |

#### Required procedures

Execute inherited integration/exit procedures after the source qualification tasks. Legacy dependency and future-owner wording is contextual; P14 owns all qualification. Validate source capabilities and action-specific target permissions before running. Preserve each independent row and result.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P07-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P07-S01-ENTRY-003 | Actual normal Confirmed full source/own active set and same cancellation owner usable for runtime consumers | P06-S02 actual producer and T013/T014 handoff; D19/20/29-31 | Authored producer records exist, normal operational evidence not established here | NOT RUN | T001 assesses exact gap; T003+ runtime consumers require actual source, not planned checkbox |
| P07-S01-ENTRY-004 | Real accepted/control/current authority/master primitives consumed by pick/return ready | P04/P02/P03 actual services; P01 local foundation records supporting only | Foundation records present, source-specific current boundary qualification not established | NOT RUN | Verify actual normal runner/accepted identity/lookup/security/control/stock capability before runtime mutation; no second engine |
| P07-S01-ENTRY-005 | Safe owned replica/browser/test resources and normal stock fixture ready | P01 actual harness, documents34/35 and actual manifests; normal opening or actual P05 receipt | P01 local evidence recorded; no P07 run/target claim | NOT RUN | Verify owned isolation/quiescence/budget and required current browser/AT availability; P05 not universal hard entry |

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P07-S01-INTEGRATION-001 — actual current read plan | T003/T007; FR-FUL-001; AS-003-C04; P07-V01 | Normal current confirmed→picked→returned cancelled producers; protected API/actual browser; multiple bins/lines and documented query bounds | Correct To pick/Ready to ship membership, retained full ordered plan/context and complete matching filters/meta; no stub/allocator/read effect | NOT RUN | NONE RECORDED; actual producers/screens required |
| P07-S01-INTEGRATION-002 — independent preparation and return | T004-T007/T012; AS-006-C01-C03; P07-V02/V04 | Independent H10/O1R4/O2R2 branches on real replica + actual UI | Pick H10/R6/A4/no movement or stock freshness change; full return cancel H10/R2/A8/O2 preserved/no positive movement; exact source/event/accepted provenance | NOT RUN | NONE RECORDED; alternatives are independent fixtures, not ship-after-cancel sequence |
| P07-S01-INTEGRATION-003 — owned zero-free stock and revisions | T004/T012; D20 §5.2/D31 §10.2; P07-V07 | Normal opening4→confirm4→pick at H4/R4/A0; separate intact own set after legal other-order release/receipt revision change | Pick legal without free-A/old confirm revision/new allocator, exact source/whole own set/current invariants; firstUse/locks preserved | NOT RUN | NONE RECORDED; actual ship-to-zero/reopening/physical-clearance branch remains S02 |
| P07-S01-INTEGRATION-004 — first pick/return/current form gates | T005/T006/T009/T013; SG-04; P07-GATE-003/006/007 | Actual normal same cancel owner/full return/API/UI/marker/lookup/outcome before general Mark picked admission; isolated constructor-injected producer harness | Complete return path exists before pick exposure; per-action original reviewed body/key/current security/marker qualified, no temporary no-ack release/public bypass/fake future state | NOT RUN | NONE RECORDED; readiness output is not a prerequisite to begin writing that producer |
| P07-S01-INTEGRATION-005 — real atomic faults and legal races | T008; V31-01/05/07; V34-21; P07-V05/V11 | Real replica all applicable write faults; same/fresh-key pick and Confirmed pick/cancel both legal orderings/true overlap,≥10 critical fresh overlaps; barriers before exclusive control | Definite abort leaves no partial control/use/business/evidence; one coherent source winner, stale empty-return cancel cannot release newly Picked order; O2 intact | NOT RUN | NONE RECORDED; ship/cancel and duplicate shipment remain S02 |
| P07-S01-INTEGRATION-006 — accepted and unknown lifetime | T009; AS-005; V34-19/21; P07-V12/V13 | Actual normal pick/return persisted-key/source lookup, driver/commit/response/refresh/storage/close/reload/access fault cases | Exact historical replay/conflict/source uniqueness; bounded body-versus-commit handling and read-only lookup, no reconstruction/new-key guess/false rollback/physical repeat; late work quiescent | NOT RUN | NONE RECORDED; local source-specific layer only, actual host/restore later |
| P07-S01-INTEGRATION-007 — current scope and plan/demo | T010; AS-010-C01-C06; AS-009-C06; P07-V14/V15 | Two synthetic private contexts/both plans/fixed demo; direct API/current browser and legally valid admission/metadata/archive attempts | Current source/child/result auth/origin/CSRF enforced, finite demo reads/mutation denial even owner cookie, no Pro fulfillment gate; genuine controls/cleanup and archive blockers, no foreign leak | NOT RUN | NONE RECORDED; impossible successful active-commitment archive is not a legal race fixture |
| P07-S01-INTEGRATION-008 — current browser/AT/accessibility | T011; applicable AS-017; P07-V17 | D34 actual Windows Chrome/Edge/Firefox, Playwright3 engines and required viewport/touch-emulation/keyboard/NVDA+Edge/style matrix on real normal sources | Complete reviews, source/context/status/close/focus/errors/announcements and all allocation reachability work; missing required current layer stays open | NOT RUN | NONE RECORDED; label automation/native/manual/emulation, not static visual verification |
| P07-S01-INTEGRATION-009 — complete coherent reads and workload | T007/T012; V34-13; NFR-009/017; P07-V18 | Independent real coherent H/R/source/physical/event/result snapshot and selected bounded query/index workload | Full physical sums and active own sums explain stock/source history, no page-derived totals/failed-read zero/direct repair; actual finite query/DTO/metadata/deadline assertions | NOT RUN | NONE RECORDED; no S01 full seed/report/count/physical zero or actual-host scale claim |
| P07-S01-INTEGRATION-010 — exact current handoff/records | T013/T014; AS-018-C07; P07-EXIT-002-006/020 | Actual current task/AC/check/evidence and phase/progress/traceability/HANDOFF records, source compatibility review | Current S01 earned full-plan/own-set/same-cancel interface bound; S02 full shipment/history/races and later count/report/seed/native-host/restore remain open; no phase/M3 completion from S01 | NOT RUN | NONE RECORDED; no sibling update or task execution from authoring |

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-EXIT-001 | Actual source-bound queues/full pick lists and complete preparation/return review work with normal protected producers: pick changes only preparation, full Picked cancellation returns to original bins by explicit attestation and releases own reservations only, with real current safety/qualification and frozen S02 handoff | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P07-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P07-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P07-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P07-S01-EXIT-005 | Strict exact query/DTO/input/state/projection/identity contracts work through actual canonical source consumers; no duplicate model/engine/allocator/stub | T002/T003/T007; INTEGRATION-001 | NONE RECORDED | NOT RUN | Complete exact bounded source/read contracts and bind actual independent evidence |
| P07-S01-EXIT-006 | Normal full pick one source/event/accepted outcome, full explicit acknowledgement and own active set, unchanged H/R/lifecycle/stock freshness; genuine control-only use retained | T004/T006/T012; INTEGRATION-002/003 | NONE RECORDED | NOT RUN | Complete actual explicit preparation only and bind actual independent evidence |
| P07-S01-EXIT-007 | Actual original-bin/full-quantity Picked return UI/API/provenance and own release usable before Mark picked; no positive movement/prechecked/header-only/partial return or duplicate release owner | T005/T006; INTEGRATION-004 | NONE RECORDED | NOT RUN | Complete complete same-owner full return before pick exposure and bind actual independent evidence |
| P07-S01-EXIT-008 | Real replica all applicable faults and repeated valid overlap have coherent winner/rollback; pick-first stale empty-return cancel cannot release Picked; no mixed own rows/events | T008; INTEGRATION-005; V31-01/05/07 | NONE RECORDED | NOT RUN | Complete legal duplicate/pick-cancel and atomic failure outcomes and bind actual independent evidence |
| P07-S01-EXIT-009 | Normal pick/cancel form/API/lookup/marker/epoch/driver lifetimes safe; no automatic queue/retry/rebuilt payload/new key/false rollback/physical repeat; accepted before refresh | T005/T006/T009; INTEGRATION-006 | NONE RECORDED | NOT RUN | Complete actual original-intent/result/uncertain consumer safety and bind actual independent evidence |
| P07-S01-EXIT-010 | Actual current source/child/result/security/cleanup/legally possible eligibility races pass; core both plans, fixed demo writes deny, no foreign or old-epoch disclosure | T010; INTEGRATION-007 | NONE RECORDED | NOT RUN | Complete current authority, master, both-plan and demo protection and bind actual independent evidence |
| P07-S01-EXIT-011 | Current versus recorded source/destination/unit/price/bin/actor/time/events/result links retained and actual caches truthful; complete H/R/source/physical/own-set oracle no repair/page sums | T007/T012; INTEGRATION-001/002/009 | NONE RECORDED | NOT RUN | Complete retained full plan/history and independent stock coherence and bind actual independent evidence |
| P07-S01-EXIT-012 | All required current real form/list/review/status/close/focus/keyboard/responsive/AT/style branches pass, complete bounded checklist reachable; missing layer remains open | T011; INTEGRATION-008 | NONE RECORDED | NOT RUN | Complete required current usable browser/at matrix and bind actual independent evidence |
| P07-S01-EXIT-013 | Actual query/projection/index/workload scope qualifies; pick/return identity/freshness/locks conserved; ship-to-zero/count/full seed/report/host branches explicitly later | T012; INTEGRATION-009 | NONE RECORDED | NOT RUN | Complete measured bounded reads and honest physical/count limits and bind actual independent evidence |
| P07-S01-EXIT-014 | All current tasks/checks/evidence/phase partial contribution/traceability/progress/HANDOFF agree; real S02 source/own/cancel interface and exact remaining qualification, no global PASS | T013/T014; INTEGRATION-010 | NONE RECORDED | NOT RUN | Complete earned s02 interface and reconciled actual records and bind actual independent evidence |

Create per-task P14 evidence for new assertions. DONE requires all required result-bearing checks PASS and their evidence, including review of every linked source task.


### P14-S08-T016

**Qualify Establish actual Picked-source and posting-platform readiness**

- [ ] P14-S08-T016 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T001](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t001) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T016/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003/004 supporting; FR-SAL-003/004; NFR-005/012/018; AS-018-C07 | P07 §§4-6/12; master §7.8; schedule P07-S01→P07-S02/SG-04; S01-T013/T014; D19/20/29-31; protocol startup | Assess the actual S01 normal Picked/full own-reservation/same return-cancellation handoff and the consumed P04/P02/P03 safety platform before shipment work. Produce a precise readiness map; no missing runtime capability is inferred from authored plans or foundation models. | P07-S02-T001-AC-001, P07-S02-T001-AC-002, P07-S02-T001-AC-003 | T002 contracts can proceed within actual safe readiness; normal runtime consumers require verified S01/P04/P02/P03 capabilities, not an assumed task status. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/Implementation/Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md | Existing14 planned tasks, all NOT STARTED at inspection | Inspect actual normal Picked/return interface and real T013/T014 evidence before runtime consumer | S01 remains actual prerequisite, not schema-only future state |
| backend/src/modules/sales/models/; backend/src/modules/inventory/models/; backend/src/infrastructure/database/ | Present foundation models/Core primitives; operational services not observed | Inspect actual source/own-set/accepted identity/genuine control/current security producer | P04/P06/S01 owners; no duplicate engine |
| backend/tests/support/replicaSet.ts; Documents/Implementation/Evidence/README.md | Existing foundation harness/policy | Verify safe owned synthetic targets/manifests/budgets/quiescent cleanup and browser/AT resources | No DB/operator/seed/reset executed by readiness review |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T001-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T001-AC-001; P07-ENTRY-003/004; S01-T013/T014 | Read-only source/contract/evidence inspection. Run-owned isolated synthetic context at required actual layer. | Normal Picked/full own set/same complete return-cancel owner and original source/result interface established or precisely missing; no plan/model/raw future-state counts as proof | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T001-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T001-AC-002; NFR-012; P07 §§4/6; SG-04 | Inspect actual targets/scripts/harness, no mutation implied. Run-owned isolated synthetic context at required actual layer. | Current authorized scope/writer/security/control/effect/fixture/resource readiness mapped; missing producer blocks only affected runtime consumer | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T001-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T001-AC-003; AS-018-C07; protocol | Record/content/path review. Run-owned isolated synthetic context at required actual layer. | Preserve recorded local PASS/DEC-021 caveat; no reset or blanket P06/P07 qualification; future source/native-host/restore branches remain explicit | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T017

**Qualify Integrate exact shipment, tracking and history contracts**

- [ ] P14-S08-T017 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T002](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t002) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T017/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003/004; FR-SAL-004; BR-003/004/006/018/019/023/025; NFR-004/009 | D20 §§6-7/10-12; D29 §§4/7.2/9.1-9.3/13/15-18; D30 §§1-6/10/13-14; D31 §§5-8/10.3/14-18 | Integrate the exact shipment input/output, nullable tracking, immutable persisted model and named source/effect constraints in canonical sales/inventory/shared owners. This bounded contract outcome supplies actual posting/history/form consumers without redefining schemas or claiming shipment success. | P07-S02-T002-AC-001, P07-S02-T002-AC-002, P07-S02-T002-AC-003 | T003 consumes persisted/wire identity; T004 history and T005 form consume exact read/nullable tracking contracts. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/sales/; packages/contracts/src/index.ts | Common package present; sales contracts planned/reuse actual S01 | Strict Expected+trackingReference nullable ship input; finite Shipment/PostedShipmentRow/history/result contracts | Express/controller, read mappers and React consumers |
| backend/src/modules/sales/models/shipment.model.ts; salesOrder.model.ts; salesOrderEvent.model.ts | Present P01 models, inspect actual completeness | Exact immutable shipment, terminal source/stamps/event and bounded links/arrays | One canonical sales owner; no top-level fulfillment model |
| backend/src/modules/inventory/models/reservation.model.ts; stockMovement.model.ts; postingOperation.model.ts | Present canonical owners | Exact whole terminal own rows and independent movement/action/key/source uniqueness | No new ledger/reservation schema/TTL/pending claim |
| packages/contracts/tests/; backend/tests/integration/ schema/index checks | Existing/planned targeted layers | Meaningful exact input/BSON/response bounds/runtime exports/index assertions | Actual positive shipping producer remains T003 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T002-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T002-AC-001; D30 §§1-6/10; D20 §6 | Shared schema/serialization/golden boundary assertions. Run-owned isolated synthetic context at required actual layer. | Explicit null and normalized1-120-code-point text valid; missing key/nonnull blank/invalid Unicode/control/line break/extra overrides reject; required revision/scalars exact | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T002-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T002-AC-002; D29 §§7.2/9/13/15-18; BR-025 | Real isolated index/validator inspection and targeted invalid writes. Run-owned isolated synthetic context at required actual layer. | Single canonical shipment/source/own-row/effect/event/accepted ownership, exact named keys/options and100/200 bounds; no TTL/pending claim/partial reservation counter | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T002-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T002-AC-003; BR-003/004/006; D04 §7; D29/D30 | Targeted contract/export/numeric tests on actual changed code. Run-owned isolated synthetic context at required actual layer. | Selected integer quantities/minor amounts/revisions/nulls/BSON conversion and required snapshots retained; runtime/type exports work, contract pass not business shipment evidence | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T018

**Qualify Implement atomic full own-reservation shipment posting**

- [ ] P14-S08-T018 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T003](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t003) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T018/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003; BR-011/018/019/021/022/023/024/025; NFR-005/009; AS-006-C04 | D20 §§6-7/9/12; D29 §§7.2/9/13/15-18; D30 §10; D31 §§4-8/10.3/14-18 | Implement actual normal sales.ship in the existing sales coordinator. Commit complete own reservation consumption, corresponding H/R deductions, one immutable shipment, negative physical contributions, source/event and accepted identity as one guarded outcome. | P07-S02-T003-AC-001, P07-S02-T003-AC-002, P07-S02-T003-AC-003, P07-S02-T003-AC-004 | T004 consumes actual accepted source/shipment/history; T005 integrates actual safe review consumer only after full transaction/result/read capability exists. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.routes.ts; sales.controller.ts; sales.service.ts | Planned representative files, reuse actual S01/P06 equivalents | POST /sales-orders/:id/shipments normal protected sales.ship coordinator | One source owner and same cancellation boundary |
| backend/src/modules/inventory/ canonical stock/reservation/movement/accepted primitives | Models present, actual P04 protocols prerequisite | Group exact own quantities, checked current H/R/whole row/source transitions/effect insert | No direct balance patch or second engine |
| backend/src/modules/sales/models/shipment.model.ts; salesOrder.model.ts; salesOrderEvent.model.ts | Existing canonical models | Complete stable shipment/line/alloc/source/event/operation linkage in same caller transaction | Immutable posted facts; no draft shipment stub |
| backend/tests/integration/sales.shipment.test.ts; backend/tests/unit/ | Planned actual normal producer cases | Normal opening/receipt→confirm→pick→ship, independent own/O2 H/R/effects/replay/failure | No raw positive Shipped/consumed/accepted fixture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T003-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T003-AC-001; AS-006-C04; BR-011; V31-07 | Real replica/API independent coherent snapshot. Run-owned isolated synthetic context at required actual layer. | H6/R2/A4, O1 consumed/O2 active; one shipment/SO Shipped/stamp/revision/event/accepted result and exact per-allocation negative4; all source/IDs/snapshots agree | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T003-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T003-AC-002; D20 §7.2; D31 §10.3 | Actual normal producer positive and isolated negative layer cases. Run-owned isolated synthetic context at required actual layer. | Full ship4 accepts→H0/R0/A0 without free-A/old confirm-review gate/new allocator; wrong/missing/other-order/terminal set rejects fully even if H sufficient | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T003-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T003-AC-003; BR-021/023/025; V31-01/05 | Targeted real transaction/fault/replay, T007/T008 full matrix. Run-owned isolated synthetic context at required actual layer. | Definite abort no partial stock/row/source/shipment/effect/event/identity; original stable replay no extra deduction/event/control/material write, fresh source repeat cannot alias | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T003-VERIFY-004 — PLANNED; inspect actual test/script/target before execution | P07-S02-T003-AC-004; AS-006-C05; D20 §7.3; D30 §10 | Direct strict API/state cases; normal terminal fixture through service. Run-owned isolated synthetic context at required actual layer. | Exact typed rejection and no effect for that attempt; full valid normal Picked only; shipped history immutable, no reverse/returns/delivery/partial state | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T019

**Qualify Deliver immutable shipment history and linked record screens**

- [ ] P14-S08-T019 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T004](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t004) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T019/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-004; FR-SAL-004; BR-006/018/019; NFR-003/006/009/017; AS-009-C01/C02/C05; AS-017-C05 | D15 history; D20 §§6/10-12; D29 §§9/13/15.2; D30 §§4-5/10/14-15; D28 route register; D31 §16.1 | Deliver actual protected posted-shipment list/detail and source/customer navigation, extending the existing fulfillment history view. Read immutable posted snapshots and exact finite projections; Ready to ship queues remain source-state reads and do not create shipment stubs. | P07-S02-T004-AC-001, P07-S02-T004-AC-002, P07-S02-T004-AC-003 | T005 can link actual accepted detail/source/history; T006 integrates consumed commitments/current caches and T011 verifies normal legal post-ship archive snapshots. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.queries.ts; sales.mapper.ts; sales.routes.ts; sales.controller.ts | Planned/reuse S01 queues and current source/event readers | GET /shipments?view=history and /shipments/:id, exact finite scope/snapshot/date/query behavior | Canonical shipment read owner |
| frontend/src/pages/sales/ShipmentsPage.tsx; ShipmentDetailPage.tsx; frontend/src/features/sales/ | Planned/reuse S01 wrapper and shared sales feature | Actual /app/shipments History and /app/shipments/:shipmentId, safe source/customer/movement links | No tracking edit/delete/delivery controls |
| Existing customer/order/history/context consumers; frontend/src/app/router/AppRouter.tsx | Inspect current wrappers/routes before new file | Readable recorded context and linked current scoped facts, route/filter state and all read states | No private projection in demo caches |
| backend/tests/integration/; tests/e2e/; frontend/tests/ | Planned normal accepted history/read/navigation checks | Exact filters/search/sort/date/page/full metadata/snapshots/immutability/empty/unavailable | T010/T011 broaden actual UI/query workload |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Record source and current UI/read evidence; later legal zero/archived-history roundtrip T011 and full browser/AT/workload T010/T012 remain explicit.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T004-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T004-AC-001; FR-FUL-004; D20 §10; D30 §5 | Direct API + real normal browser History filtering. Run-owned isolated synthetic context at required actual layer. | Only authorized actual posted records, stable posted-at order and full finite meta/defaults/empty-page semantics; no queue stubs/tracking query/foreign joins | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T004-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T004-AC-002; AS-009-C01/C02/C05; AS-017-C05 | Independent original snapshot/API/browser comparison. Run-owned isolated synthetic context at required actual layer. | Immutable recorded facts/nullable tracking/actor/time and SO/customer/movement/operation lineage remain readable, current labels separate; required success links resolve | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T004-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T004-AC-003; BR-018; NFR-003/009/017; D30 | API methods/scope negative and actual read-state/UI checks. Run-owned isolated synthetic context at required actual layer. | Exact30 safe denial/no business effect, no false empty/zero or raw private data; real read views accessible, tracking display inert | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T020

**Qualify Deliver full shipment review, tracking and safe dispatch consumer**

- [ ] P14-S08-T020 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T005](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t005) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T020/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003/004; BR-011/023; NFR-006/007/008; AS-006-C04; AS-005; AS-017-C07-C10 | D20 §§6/9/11; D07/08/13/26/27/28; D30 §§1-6/10/13-14; D31 §16; P07-GATE-005/006; SG-04 | Integrate the normal Picked full-shipment review and optional business tracking with actual protected posting/history/accepted lookup and shared operation coordinator. Qualify current per-consumer safety before enabling Confirm shipment. | P07-S02-T005-AC-001, P07-S02-T005-AC-002, P07-S02-T005-AC-003 | T006 completes all affected current read/cache/history consumers; T007-T012 qualify actual shipping-specific races/recovery/security/browser/conservation before sprint/phase exit. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/sales/SalesOrderShipPage.tsx; frontend/src/features/sales/ | Planned documented /app/sales-orders/:salesOrderId/ship wrapper/feature; reuse actual equivalent | Complete source-derived read-only quantity/bin/destination/price review and temporary tracking form | No partial/alternate-bin/edit snapshot fields |
| frontend/src/ shared operation coordinator/access/query owners | Actual P04/P06/S01 consumer foundation required | Frozen original revision/key/tracking body in memory; minimal journal/lookup/epoch/accepted-vs-current feedback | No second coordinator/store/persistent private body |
| backend/src/modules/sales/; packages/contracts/src/sales/ | T002-T004 actual strict action/result/read owners | Bind real201/Location/Problem Details/current source/history to normal review | No mocked ready source or fixture accepted response in production |
| tests/e2e/; frontend/tests/ | Planned normal source/form/API/storage/lifetime cases | Tracking null/supplied/dirty/refetch, full review and safe accepted/unknown before admission | T008/T010 complete broad recovery/current browser matrix |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Record per-consumer gate evidence, actual link/call/state behavior and remaining T007/T008/T009/T010 required qualification; no separate physical/carrier side effect in retry callback.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T005-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T005-AC-001; AS-006-C04; D20 §6; D30 §10 | Actual normal browser/network/API and independent source/effect read. Run-owned isolated synthetic context at required actual layer. | Exact full source read-only, null/supplied wire correct; accepted one201 result/actual detail/source links and full stock effect once; no partial input/repricing/resnapshot/carrier behavior | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T005-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T005-AC-002; P07-GATE-005/006; SG-04; AS-017-C07/C08 | Actual browser controlled network/refetch/storage cases. Run-owned isolated synthetic context at required actual layer. | No silent overwrite/rebase/auto dispatch; original reviewed revision/key/body preserved, current actual source/API/marker/security/lookup/outcome qualified before enabled submit | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T005-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T005-AC-003; AS-005; AS-017-C07-C10; V34-19 | Actual normal browser/result/journal/source integration; T008 full matrix. Run-owned isolated synthetic context at required actual layer. | Known acceptance before refresh, correct historical summary/current source; uncertainty survives and rechecks safely, lost body not reconstructed/new-key guessed; no repeat physical dispatch/return or false rollback | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T021

**Qualify Integrate consumed commitments and historical source consumers**

- [ ] P14-S08-T021 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T006](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t006) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T021/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003/004 completion contribution; FR-FUL-004; BR-006/018/019; NFR-009/017; AS-009-C01/C02/C05; AS-017-C05 | D15/17/19/20 §§10-12; D29 §§7.2/9/13; D30 finite source/event/result/movement queries; D07 invalidation | Complete actual Shipped source, consumed reservation, shipment/physical history and customer/order/context readers with the correct cache invalidation. Preserve accepted pick/ship historical meaning separately from current terminal source and immutable snapshots. | P07-S02-T006-AC-001, P07-S02-T006-AC-002, P07-S02-T006-AC-003 | T007/T008 consume actual terminal source for fault/race/recovery; T011 current zero/archive/history and T012 full phase/M3 contribution remain required. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.queries.ts; sales.mapper.ts; canonical inventory read public interface | Existing/planned source/event/current shipment readers | Whole active/consumed rows, terminal source, full shipped event/negative movement/accepted result lineage | No event-as-movement or deletion/recycling |
| frontend/src/pages/sales/; frontend/src/features/sales/; current customer/inventory/context consumers | Actual current S01/T004/T005 consumers required | Source/customer/history links, queue removal, current stock/reservation/movement/cache refresh | No optimistic stock math or old result overwriting terminal status |
| backend/tests/integration/; tests/e2e/ | Planned normal terminal read/cache/history regressions | Normal prior pick replay after ship, null/supplied tracking and refresh/read faults | No raw Shipped/consumed fixture proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T006-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T006-AC-001; FR-SAL-004; FR-FUL-004; AS-009-C02; D29 | Independent real source/row/event/effect read plus actual queue/history browser. Run-owned isolated synthetic context at required actual layer. | Shipped source/full original plan/stamps, own consumed rows, shipped event/shipment/physical contributions/accepted links coherent; no active queue membership or stub, retained historical pick list readable | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T006-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T006-AC-002; D07; NFR-017; AS-017-C05 | Actual browser/network/cache and independent canonical reader checks. Run-owned isolated synthetic context at required actual layer. | Actual source/customer/stock/commitment/movement/history contexts refresh; acceptance survives read failure and failed read not zero; no optimistic decrement or incomplete page sum | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T006-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T006-AC-003; BR-006/023; AS-005; AS-009-C01/C05 | Original-key API replay plus actual source/cache/snapshot comparison. Run-owned isolated synthetic context at required actual layer. | Original accepted summary stable/no duplicate effects or material controls; current source remains Shipped, recorded snapshots unchanged, linked history authorized and current labels supplemental | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T022

**Prove atomic shipment faults and terminal race outcomes**

- [ ] P14-S08-T022 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T007](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t007) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T022/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-011/012/018/019/021/022/023/025; NFR-005/012; AS-006-C05/C06; AS-005; V31-01/05/07; V34-21 | D20 §§7-9; D31 §§4-8/10.3/10.4/14-18; D34 fault/overlap procedures; P07-V08/V10/V11 | Qualify every applicable shipment write boundary and real full-ship versus full-return cancellation/duplicate-shipment contention on an isolated replica set. Assert one coherent consume-or-release winner and rollback without stock/history repair. | P07-S02-T007-AC-001, P07-S02-T007-AC-002, P07-S02-T007-AC-003 | T008 extends real driver/commit/response uncertainty and original-key recovery; T009 qualifies current access/master/plan/demo consumers without assuming these tests cover future transfer/count producers. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/sales.shipment.test.ts; sales.cancel.test.ts; backend/tests/support/ | Planned targeted actual race/fault cases over existing safe real harness | Constructor-injected failpoints/barriers and coherent independent pre/post reads | No public fail header/route or fabricated state |
| backend/src/modules/sales/; inventory/Core/current control owners | Actual normal posting/cancel/action services required | Fix genuine guard/session/CAS/constraint/order/effect defects in owner | No alternate test writer or partial duplicate skip |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Qualify every applicable shipment write boundary and real full-ship versus full-return cancellation/duplicate-shipment contention on an isolated replica set. Assert one coherent consume-or-release winner and rollback without stock/history repair.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Prove atomic shipment faults and terminal race outcomes | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | BR-011/012/018/019/021/022/023/025; NFR-005/012; AS-006-C05/C06; AS-005; V31-01/05/07; V34-21 |
| Outside/current-to-later boundary | T008 extends real driver/commit/response uncertainty and original-key recovery; T009 qualifies current access/master/plan/demo consumers without assuming these tests cover future transfer/count producers. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

1. Build every positive fixture through normal legal stock/confirmation/S01 pick. Use full valid Picked return intent through same cancellation owner; no physically impossible source state or fake active row.
2. Inject actual failures after each applicable genuine user/workspace/master/use/balance control, first/later H/R row, reservation terminal, shipment, source, movement, event and accepted-operation write and before commit. Definite abort must restore all tentative facts, not merely H/R.
3. Exercise same-key and different-key concurrent ship and real ship-versus-Picked-return cancellation A-first/B-first and true overlap; barriers before serialized genuine gate. Repeat critical true-overlap tests at least10 fresh fixtures under D34.
4. Assert ship winner H6/R2/A4/O1 consumed/O2 active/one shipment-negative4; cancel winner H10/R2/A8/O1 released/O2 active/no shipment-negative contribution. Source/event/identity/status/stamps agree with exactly one accepted terminal outcome.
5. Verify no mixed released/consumed rows, duplicate movement/shipments/events/accepted alias, orphan identity or shipped-order cancellation/new-key repeated terminal effect. Existing own protected stock cannot be spent by another current action.
6. Run legally possible current master/admission/other-stock contenders at required scope with T009, and preserve software-versus-human physical handling limitation. Fix actual defects, rerun affected checks and retain FAIL history.
7. Quiesce tracked real session/driver work before cleanup, record independent full source/effect/control evidence and leave ambiguous-commit/response-loss handling to T008 rather than inferring noncommit.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T007-AC-001 | All required definite-abort boundaries: Inject fault after each actual required write/control and before commit | No partial H/R/reservation/source/shipment/movement/event/accepted/use/control from failed attempt; earlier accepted locks/history unchanged, no cleanup repair | V31-01; BR-021; P07-V11 | P07-S02-T007-VERIFY-001 |
| P07-S02-T007-AC-002 | Duplicate single shipment: Same-key/fresh-key full shipment overlap on same normal Picked source | At most one shipment/full effect/source-event/accepted source-action; same-key replay original result, fresh key exact typed denial/no alias; own/O2 stock coherent | V31-05/07; AS-006-C05 | P07-S02-T007-VERIFY-002 |
| P07-S02-T007-AC-003 | Ship versus full-return cancellation winner: Same Picked source/current original revision, both valid intents, controlled both legal orderings and true overlap | Only full consume+Shipped or full release+Cancelled; literal independent H/R outcomes and O2 preserved; loser no new effect, no mixed terminal row or fake positive return movement | AS-006-C06; V31-07; V34-21 | P07-S02-T007-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T007-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T007-AC-001; V31-01; BR-021; P07-V11 | Real replica fault matrix and independent coherent snapshots. Run-owned isolated synthetic context at required actual layer. | No partial H/R/reservation/source/shipment/movement/event/accepted/use/control from failed attempt; earlier accepted locks/history unchanged, no cleanup repair | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T007-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T007-AC-002; V31-05/07; AS-006-C05 | Real separate-session duplicate race/index/effect counts. Run-owned isolated synthetic context at required actual layer. | At most one shipment/full effect/source-event/accepted source-action; same-key replay original result, fresh key exact typed denial/no alias; own/O2 stock coherent | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T007-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T007-AC-003; AS-006-C06; V31-07; V34-21 | Both legal orderings and≥10 critical fresh-fixture overlap runs under D34. Run-owned isolated synthetic context at required actual layer. | Only full consume+Shipped or full release+Cancelled; literal independent H/R outcomes and O2 preserved; loser no new effect, no mixed terminal row or fake positive return movement | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T023

**Qualify shipment accepted identity and uncertain-outcome recovery**

- [ ] P14-S08-T023 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T008](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t008) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T023/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023/025; NFR-007/008/014/016; AS-005; AS-010; AS-017-C07-C10; V31-05/06/16; V34-19/21 | D07/13; D29 §13; D30 §§3/10/13-14; D31 §§5-8/14-18; D34 §10; SG-04 | Exercise actual normal sales.ship key/source/digest/accepted lookup, driver/commit/response loss and full shipment client lifetimes. Qualify the real shipping consumer; inherited pick/cancel fixture checks are supporting, not a substitute for this action's actual evidence. | P07-S02-T008-AC-001, P07-S02-T008-AC-002, P07-S02-T008-AC-003, P07-S02-T008-AC-004 | T009/T010 qualify current security and required native browser/AT consumers; actual later host/proxy/election/restore qualification stays P13. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/sales.shipment.test.ts; backend/tests/support/ | Planned source-specific driver/session/response faults | Actual persisted ship key/digest/source/effect/current lookup and retry budget evidence | No fake accepted summary or absent-result rollback inference |
| frontend/src/ shared coordinator/access/query owners; frontend/src/features/sales/ | Reuse actual T005/source action consumer | Original memory tracking/body, minimal marker/no queue/lookup/epoch/close/accepted-refresh integration | No private tracking/address/body storage or replacement key |
| tests/e2e/; frontend/tests/ | Planned actual shipping lifetime/unknown cases | Normal source/API/result/lookup/storage/network/context scenarios | No physical/carrier side effect inside repeated callbacks |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Exercise actual normal sales.ship key/source/digest/accepted lookup, driver/commit/response loss and full shipment client lifetimes. Qualify the real shipping consumer; inherited pick/cancel fixture checks are supporting, not a substitute for this action's actual evidence.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify shipment accepted identity and uncertain-outcome recovery | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | BR-023/025; NFR-007/008/014/016; AS-005; AS-010; AS-017-C07-C10; V31-05/06/16; V34-19/21 |
| Outside/current-to-later boundary | T009/T010 qualify current security and required native browser/AT consumers; actual later host/proxy/election/restore qualification stays P13. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

1. Use actual normal full shipment for accepted old-revision replay, same-key overlap/restart/response loss and changed source/revision/tracking conflicts. Semantic body/source digest exact per31; recorded accepted summary stable and distinct from current source DTO.
2. Exercise matching accepted preflight before new state/master/revision checks, mandatory current gated recheck and abort-provisional-control/fresh-authorized-primary-majority reconfirm behavior. Replay creates no new control/material/effect writes.
3. Exercise genuine transient definite-abort body retry, UnknownTransactionCommitResult/network/response ambiguity, delay/evidence outage/budget exhaustion/late work. Respect shared8s/at most3 bodies and3 commit calls per transaction,2s server commit cap,15s response limit/commit-start remaining time and exact jitter/driver contracts. After commit may be sent, no fresh speculative body.
4. Qualify actual minimal stockroom.operations.v1 marker before dispatch, exact closed fields/20 unresolved per tab/2KiB UTF-8 each. No tracking/address/quantities/body/response DTO/token/digest persists; corrupt/full/unavailable storage blocks new required dispatch without silent aged/foreign eviction, safe reads remain.
5. Exercise freeze above route/dialog, explicit same-key replay only surviving exact memory body/current security, reload losing it, bounded read-only lookups1/2/4/8 respecting Retry-After/stops and explicit bounded recheck. Missing/404/later401/403/422/stale/rolledBack/notAdmitted cannot prove original no-effect.
6. Exercise accepted-before-refresh, close/Escape/Fetch abort/unmount, logout/relogin/private-demo-private/pageshow/focus/reconnect and late old-epoch result/error. No source overwrite/toast/nav/cache leak/automatic queued posting or blind repeat physical shipment/return.
7. Track actual driver work through quiescence before cleanup and record unknown intent honestly; local process restart not native host/election/backup/restore/lost-tail proof. Fix/retest actual owner defects and bind exact current action evidence.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T008-AC-001 | Source-bound accepted replay/conflict: Actual accepted normal ship, original old revision/key replay and changed source/revision/tracking intent | Original bounded accepted result/Location/source IDs stable with no second deduction/shipment/event/control; semantic conflict exact safe response, no stored payload/digest disclosure | AS-005; V31-05; D29 §13/D31 | P07-S02-T008-VERIFY-001 |
| P07-S02-T008-AC-002 | Driver/commit uncertainty: Genuine permitted body/commit/response failure and budget/evidence outage | Only allowed definite body retry or same-session commit recovery; no new body/key after ambiguity, missing evidence unresolved terminal=false; accepted facts conserved and late resources owned | V31-06; V34-21; D31 selected profile | P07-S02-T008-VERIFY-002 |
| P07-S02-T008-AC-003 | Journal/body loss and bounded recovery: Quota/corrupt/unavailable/capacity, close/reload loses original tracking body, absent/unavailable lookup | Required closed safe marker before network/new-action blocking; exact read-only bounded lookup/stop/recheck and original-memory explicit replay only; no reconstruct/private payload store/queue | D07/13/30/31; V31-16; V34-19 | P07-S02-T008-VERIFY-003 |
| P07-S02-T008-AC-004 | Acceptance, current epoch and physical handling: Accepted with refresh loss, access retirement/delayed callback/offline reconnect | Accepted recorded first/current source separate; no retired disclosure/toast/nav/queued dispatch, no false rollback/physical resend/return/new-key instruction; later denial not original outcome proof | AS-010; AS-017-C07-C10; V34-19 | P07-S02-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T008-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T008-AC-001; AS-005; V31-05; D29 §13/D31 | Real persisted API/replica and current source/history browser. Run-owned isolated synthetic context at required actual layer. | Original bounded accepted result/Location/source IDs stable with no second deduction/shipment/event/control; semantic conflict exact safe response, no stored payload/digest disclosure | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T008-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T008-AC-002; V31-06; V34-21; D31 selected profile | Real driver/session/fault/timing and primary-majority accepted/source evidence. Run-owned isolated synthetic context at required actual layer. | Only allowed definite body retry or same-session commit recovery; no new body/key after ambiguity, missing evidence unresolved terminal=false; accepted facts conserved and late resources owned | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T008-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T008-AC-003; D07/13/30/31; V31-16; V34-19 | Actual normal shipping browser/storage/network/result cases. Run-owned isolated synthetic context at required actual layer. | Required closed safe marker before network/new-action blocking; exact read-only bounded lookup/stop/recheck and original-memory explicit replay only; no reconstruct/private payload store/queue | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T008-VERIFY-004 — PLANNED; inspect actual test/script/target before execution | P07-S02-T008-AC-004; AS-010; AS-017-C07-C10; V34-19 | Actual browser late response/current-retired scope and safe-close matrix. Run-owned isolated synthetic context at required actual layer. | Accepted recorded first/current source separate; no retired disclosure/toast/nav/queued dispatch, no false rollback/physical resend/return/new-key instruction; later denial not original outcome proof | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T024

**Qualify shipment scope, current eligibility and historical access**

- [ ] P14-S08-T024 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T009](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t009) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T024/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-003/004/005; BR-020/022/024; AS-010-C01-C06; AS-009-C06; V31-11/13; V34-19/21 | D12/13/14-16/19/20/24/25; D29 controls; D30 §§3/10/13-15; D31 genuine current boundary and §10.3/10.4 | Verify actual shipment reads/writes/source/effect/result joins under current private authority, genuine master/stock/admission controls, both core plans and fixed demo denial. Preserve authorized immutable historical access after legitimate archive/plan changes without admitting new stock through stale masters. | P07-S02-T009-AC-001, P07-S02-T009-AC-002, P07-S02-T009-AC-003, P07-S02-T009-AC-004 | T010/T011 qualify current full matrix/history and actual legal post-ship archive; future public sample/plan UI/production host remain their owners. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/; current auth/workspace/master/inventory/operation public interfaces | Actual source/action/read/lookup consumers required | Trusted workspace/parent/own-set/current security and genuine eligibility/stock controls | Key/ID/client workspace never authority |
| backend/tests/integration/; tests/e2e/ | Planned two-workspace/plan/demo/control/lifetime cases | Direct protected API, fixed finite demo reads and actual browser/cache/context | No live private data/CSRF/session payload in evidence |
| frontend/src/ current access/query/coordinator owners; sales/history feature | Actual private/demo epoch consumers | Current source/result/read/cache/form visibility and retired response suppression | No owner cookie elevating demo |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Verify actual shipment reads/writes/source/effect/result joins under current private authority, genuine master/stock/admission controls, both core plans and fixed demo denial. Preserve authorized immutable historical access after legitimate archive/plan changes without admitting new stock through stale masters.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify shipment scope, current eligibility and historical access | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | NFR-003/004/005; BR-020/022/024; AS-010-C01-C06; AS-009-C06; V31-11/13; V34-19/21 |
| Outside/current-to-later boundary | T010/T011 qualify current full matrix/history and actual legal post-ship archive; future public sample/plan UI/production host remain their owners. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

1. Use isolated synthetic private sessions/workspaces through actual owner/provisioning contract. Exercise foreign SO/shipment/allocation/reservation/customer/bin/product/movement/event/result lookups and same-workspace wrong-parent cases under exact30 classification without echoing values.
2. Test current missing/expired/rotated/disabled access, origin/CSRF, strict method/body/schema boundaries and protected source-bound operation lookup; current key possession cannot disclose private result.
3. Verify actual normal ship/history on Starter and Pro, no core fulfillment Pro gate. Fixed demo projection only explicit GET/HEAD surface; recognized ship/cancel/edit/export/result mutations deny even with owner cookie/CSRF and guessed private selectors.
4. Contend actual genuine user/workspace/customer/product/unit/location/source/balance controls in canonical order with legally possible current writers. Active commitments/stock may themselves block archive: assert lawful blocker, not impossible archive-first success.
5. Coordinate with T011 normal post-ship clearance/archive proof. New ship requires eligible same-scope masters; original accepted replay remains historical/current-authorized before new-state/archive gates; historical labels/snapshots and links retained after legitimate archive/plan change.
6. Preserve S01 same-scope cancellation cleanup exception but do not apply it to a new shipment. Test lifecycle consistency including no new Shipped cancel and no foreign/approximate own-set consumption.
7. Exercise actual private/demo/access epoch transition, current result denial/late response/cache/toast/navigation. Record local security scope; actual release HTTPS proxy/cookie/multi-member target remains separately qualified.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T009-AC-001 | Current scoped source/effect/result security: Two private workspaces and expired/disabled/foreign/wrong-parent/current CSRF/origin inputs | Exact safe denial/status/context without foreign values or effect; every linked join/result scoped, current key/ID not authorization | AS-010-C01-C06; D13/30 | P07-S02-T009-VERIFY-001 |
| P07-S02-T009-AC-002 | Both-plan and fixed demo boundary: Normal Starter/Pro full shipment/history; demo ship/cancel/result attempt with owner cookie/CSRF | Core private fulfillment works both; demo mutation denied and finite fixed reads disclose no private source/result/raw tracking/address/contact projection | D24/25/30; V31-13 | P07-S02-T009-VERIFY-002 |
| P07-S02-T009-AC-003 | Genuine admission and legal archive ordering: Legally possible current admission/master/stock overlap; incompatible active-stock archive attempt | Real controls/current own-state checks prevent stale/orphan effect, archive lawful blocker enforced; no free-stock substitute/cleanup exception for new ship; T011 closes valid post-ship archive branch | BR-020/024; AS-009-C06; V31-11 | P07-S02-T009-VERIFY-003 |
| P07-S02-T009-AC-004 | Historical acceptance versus current access epoch: Original accepted ship replay after legal master/plan change; retired scope delayed result | Historical immutable result read under current authorized session without new effect, new ship still lifecycle-gated; retired DTO/form/cache/toast/nav blocked and later denial not original rollback proof | BR-023; D07/13/31; V34-19 | P07-S02-T009-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T009-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T009-AC-001; AS-010-C01-C06; D13/30 | Direct API and actual private browser/cache/lookup checks. Run-owned isolated synthetic context at required actual layer. | Exact safe denial/status/context without foreign values or effect; every linked join/result scoped, current key/ID not authorization | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T009-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T009-AC-002; D24/25/30; V31-13 | Real normal plan/API/finite demo consumer matrix. Run-owned isolated synthetic context at required actual layer. | Core private fulfillment works both; demo mutation denied and finite fixed reads disclose no private source/result/raw tracking/address/contact projection | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T009-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T009-AC-003; BR-020/024; AS-009-C06; V31-11 | Real replica/guard/control inspection and valid overlap, anomaly vectors labeled separately. Run-owned isolated synthetic context at required actual layer. | Real controls/current own-state checks prevent stale/orphan effect, archive lawful blocker enforced; no free-stock substitute/cleanup exception for new ship; T011 closes valid post-ship archive branch | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T009-VERIFY-004 — PLANNED; inspect actual test/script/target before execution | P07-S02-T009-AC-004; BR-023; D07/13/31; V34-19 | Actual normal API/history/epoch/browser and T011 archive integration. Run-owned isolated synthetic context at required actual layer. | Historical immutable result read under current authorized session without new effect, new ship still lifecycle-gated; retired DTO/form/cache/toast/nav blocked and later denial not original rollback proof | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T025

**Verify shipment screens across current browser and assistive matrix**

- [ ] P14-S08-T025 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T010](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t010) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T025/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/008/018; AS-017-C01/C05/C07-C10; AS-006-C04; V34-10/19 | D08/26/27/28; D20 §§6/9-11; D34 current browser/AT/viewport/style matrix; P07-V17 | Qualify actual full shipment review/tracking/accepted-or-unknown feedback, posted history/detail and affected source/customer/return navigation under the required current browser, responsive, keyboard and assistive settings. | P07-S02-T010-AC-001, P07-S02-T010-AC-002, P07-S02-T010-AC-003 | T011/T012 use current actual UI/read evidence; later system/production-native/host/restore acceptance remains separate. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/sales/; frontend/src/features/sales/; shared tokens/components/form/status/dialog owners | Actual normal source/history/review and S01 cancel links required | Fix complete review/form/error/status/focus/close/dirty/refetch/responsive behavior in owners | No copied palette/gallery or new state store |
| tests/e2e/; frontend/tests/; existing Evidence policy | Planned actual browser journeys and native/manual observations | Automation plus keyboard/NVDA/contrast/reflow/touch-emulation evidence | Each layer and actual target labeled, no static visual claim |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Qualify actual full shipment review/tracking/accepted-or-unknown feedback, posted history/detail and affected source/customer/return navigation under the required current browser, responsive, keyboard and assistive settings.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify shipment screens across current browser and assistive matrix | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | NFR-006/007/008/018; AS-017-C01/C05/C07-C10; AS-006-C04; V34-10/19 |
| Outside/current-to-later boundary | T011/T012 use current actual UI/read evidence; later system/production-native/host/restore acceptance remains separate. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

1. Verify actual current stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit access per34. Use run-owned normal sources and actual target revisions; unavailable required current branch remains NOT RUN.
2. Run real complete null/supplied/invalid tracking review, dirty refetch/stale original revision, duplicate guard, full acceptance with detail/source/history, rejected/unavailable/unknown/accepted-refresh-failed/close/reload and safe return-cancel/current terminal links.
3. Exercise keyboard-only full bounded100-line/200-allocation review and history tables, route/title/heading focus, dialog trap/return/Escape/Close, error-summary/field links, disabled reasons, one live status announcement and no refetch focus theft.
4. Verify applicable320×800,390×844,768×1024,1024×768,1440×900; every changed screen390/1440. Touch Chromium/WebKit390 portrait/landscape labeled emulation, all quantities/destination context/history links reachable.
5. Perform actual NVDA+Edge and selected contrast,200% text zoom,320CSS-pixel reflow,text spacing,forced-colors/reduced-motion checks. Tracking remains inert plain text; success says accepted dispatch, not delivery/carrier result.
6. Confirm physical handling warning and safe uncertain outcome never direct resend/return/new key; Close not business cancel. Record actual safe observations/visual support and fix/rerun affected failures.
7. Bind exact current per-screen/layer results and missing target limitations, no wholesale P12 deferral or DOM/screenshot-only/native/emulation conflation.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T010-AC-001 | Actual normal meaningful states: Real full review/tracking/history/source/customer flows with controlled read/action faults | Complete exact source context/review and actionable loading/empty/error/stale/accepted/unknown/refresh-failed; dirty input preserved and tracking inert; actual success links usable | AS-017 relevant children; D20 §§6/9-11 | P07-S02-T010-VERIFY-001 |
| P07-S02-T010-AC-002 | Keyboard/assistive review and recovery: Keyboard-only plus actual NVDA+Edge error/dialog/accepted/unknown/history flow | Names/order/focus/route/dialog return/error summaries/one status announcement and safe source recovery pass; full bounded review reachable, no false delivery/rollback/physical resend | NFR-006; D08/27/28/34 | P07-S02-T010-VERIFY-002 |
| P07-S02-T010-AC-003 | Responsive/style/current target scope: Required applicable viewports, touch emulation and contrast/text/reflow/spacing/forced-colors/reduced-motion | No lost quantity/context/control/status/link, recorded actual target/layer; missing current required check remains open, native manual distinguished from emulation | AS-017-C07-C10; D34 matrix | P07-S02-T010-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T010-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T010-AC-001; AS-017 relevant children; D20 §§6/9-11 | Actual normal browser matrix and network/source assertions. Run-owned isolated synthetic context at required actual layer. | Complete exact source context/review and actionable loading/empty/error/stale/accepted/unknown/refresh-failed; dirty input preserved and tracking inert; actual success links usable | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T010-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T010-AC-002; NFR-006; D08/27/28/34 | Actual keyboard and AT observations, automation supporting. Run-owned isolated synthetic context at required actual layer. | Names/order/focus/route/dialog return/error summaries/one status announcement and safe source recovery pass; full bounded review reachable, no false delivery/rollback/physical resend | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T010-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T010-AC-003; AS-017-C07-C10; D34 matrix | Actual browser/native/manual checks plus labeled emulation. Run-owned isolated synthetic context at required actual layer. | No lost quantity/context/control/status/link, recorded actual target/layer; missing current required check remains open, native manual distinguished from emulation | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T026

**Prove zero identity, legal archive and retained shipment history**

- [ ] P14-S08-T026 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T011](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t011) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T026/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-004 supporting; FR-FUL-004; BR-006/018/020/025; AS-009-C01/C02/C05/C06; AS-016 supporting; V31-09/11; V34-13 | D14-17/19/20/29/31 firstUse/zero/archive/history; normal internal opening contract; P07-V15; S01-T012 remaining branches | Use actual complete shipping to establish durable zero balance/first-use behavior, fresh-key opening exclusion and legitimate post-ship master/location archive history. This closes branches S01 could not qualify without a physical shipment producer. | P07-S02-T011-AC-001, P07-S02-T011-AC-002, P07-S02-T011-AC-003 | T012 aggregates independent stock/read/proposal scope; P09 actual count freshness/floor and P12 complete seed/system remain separate. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ stock/opening/sales/archive cases; tests/fixtures/ | Planned actual normal cross-owner producer checks | Guarded opening→normal confirm/pick/ship→zero→reopening exclusion and lawful archive/history | No raw H/R/firstUse reset or public opening route |
| backend/src/modules/inventory/ canonical balance/opening/operation public interfaces | Models present, actual P04 guarded internal opening required | Preserve canonical zero/firstUse/unit/currency/history and original accepted identity | No deletion/recreate/repair as test or application workflow |
| backend/src/modules/products/; customers/; warehouses/; sales/ current guarded services/readers | Actual normal owners prerequisite when exercising archival branch | Real archive predicates and retained source/shipment/product/bin/customer links | One owner each; no direct archive status patch |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Use actual complete shipping to establish durable zero balance/first-use behavior, fresh-key opening exclusion and legitimate post-ship master/location archive history. This closes branches S01 could not qualify without a physical shipment producer.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Prove zero identity, legal archive and retained shipment history | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-INV-004 supporting; FR-FUL-004; BR-006/018/020/025; AS-009-C01/C02/C05/C06; AS-016 supporting; V31-09/11; V34-13 |
| Outside/current-to-later boundary | T012 aggregates independent stock/read/proposal scope; P09 actual count freshness/floor and P12 complete seed/system remain separate. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

1. Produce normal guarded opening4/confirm4/pick4/ship4 at a legal single balance. Independently assert H0/R0/A0, same durable canonical balance/firstUse/unit lock/currency lock and retained source/consumed reservations/movements/accepted history.
2. Before legitimate archive, invoke normal guarded internal fresh-key opening on same used zero tuple; require rejection/no stock effect. Replay original accepted opening under its current-authorized internal contract returns original accepted result and never replenishes4.
3. Show active stock/own commitments correctly block incompatible archive before shipping. After normal full shipment and no other stock/commitments/open operations/child blockers, archive bin then parent warehouse/product/customer only in lawful domain order and conditions.
4. Read authorized historical source/shipment/pick-list/customer/product/bin/movement/accepted links after legitimate archive and plan changes. Retain recorded names/unit/prices/address/bin/tracking/actor/time, no live-default resnapshot or history deletion.
5. Exercise permitted archive/use/current mutation ordering under actual owner controls; impossible successful active-commitment archive remains labeled negative, no raw row clearing or impossible normal workflow.
6. Verify affected API/browser historical navigation and source readers; fix actual owner predicate/history defects within authorized scope and record exact normal fixture/evidence.
7. Keep full seed idempotency/count-floor/review/generation/restore and all other durable-first-row branches open with P09/P12/P13; this check proves selected actual zero/shipment branches only.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T011-AC-001 | Normal full shipment to durable zero: Guarded opening4→confirm4→pick4→ship4 | H0/R0/A0, same balance identity/firstUse/unit/currency locks and consumed/source/physical/event/accepted history retained; no row deletion/recreation or lock reset | V31-09 applicable branch; P07-V15 | P07-S02-T011-VERIFY-001 |
| P07-S02-T011-AC-002 | No fresh opening at previously used zero: Fresh internal opening key after normal zero, then original accepted opening replay | New reopening rejected without effects; original accepted result stable with no replenishment/extra operation/movement; no public opening endpoint | FR-INV-004; BR-018/025; D31 opening | P07-S02-T011-VERIFY-002 |
| P07-S02-T011-AC-003 | Legitimate archive and retained lineage: Normal active commitment archive attempt then zero/no other blockers and lawful bin/warehouse/master archive | Correct blocker before eligibility, legal guarded archive afterward; immutable shipment/source/customer/product/bin/movement/accepted history remains readable without active substitution | AS-009-C01/C02/C05/C06; V31-11 | P07-S02-T011-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T011-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T011-AC-001; V31-09 applicable branch; P07-V15 | Real normal producer/coherent independent identity/stock snapshot. Run-owned isolated synthetic context at required actual layer. | H0/R0/A0, same balance identity/firstUse/unit/currency locks and consumed/source/physical/event/accepted history retained; no row deletion/recreation or lock reset | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T011-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T011-AC-002; FR-INV-004; BR-018/025; D31 opening | Actual guarded internal operator/service harness in isolated owned target. Run-owned isolated synthetic context at required actual layer. | New reopening rejected without effects; original accepted result stable with no replenishment/extra operation/movement; no public opening endpoint | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T011-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T011-AC-003; AS-009-C01/C02/C05/C06; V31-11 | Normal owner APIs/real replica plus actual history/browser links. Run-owned isolated synthetic context at required actual layer. | Correct blocker before eligibility, legal guarded archive afterward; immutable shipment/source/customer/product/bin/movement/accepted history remains readable without active substitution | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T027

**Verify conservation, receive-to-ship prefix and bounded reads**

- [ ] P14-S08-T027 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T012](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t012) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T027/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003/004; FR-SAL-004; BR-001/006/011/018/019; NFR-009/012/017; AS-001-C03/C04/C07; AS-006-C04; V34-13 | D17/18/19/20/23/29/30/31 coherent observations; D34 independent oracles/workload; P07-V06/V07/V16/V18 | Independently reconcile complete physical/own reservation/source/shipment/event/result facts and required bounded query workloads. Exercise the no-opening receive-to-ship prefix when the actual P05 producer is ready, retaining exact later count/full-seed/global obligations. | P07-S02-T012-AC-001, P07-S02-T012-AC-002, P07-S02-T012-AC-003, P07-S02-T012-AC-004 | T013 validates actual phase/M3 contribution and downstream interfaces; P09/P10/P11/P12/P13 complete their exact integration/seed/report/host/recovery branches. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/; tests/fixtures/; backend/tests/support/ | Planned independent literal expected fixtures and actual normal services | Full coherent H/R/active/consumed/physical/source/event/operation and no-opening prefix | Production helper/current table page not oracle |
| backend/src/modules/sales/sales.queries.ts; sales.mapper.ts; canonical inventory/customer readers | Actual normal posted histories/current data required | Measured finite projection/full matching meta/query/index/date/filter coherence | No unbounded timeline or missing-read false zero |
| P05 normal receipt/remainder services; later P09 count services | Actual P05 needed only for specific integrated prefix, not universal P07 entry; P09 later owner | PO100/receive60/confirm30/pick/ship30, optional normal remainder closure; no duplicate opening | Full count29/-1 and exact full three contributions P09/P12 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Independently reconcile complete physical/own reservation/source/shipment/event/result facts and required bounded query workloads. Exercise the no-opening receive-to-ship prefix when the actual P05 producer is ready, retaining exact later count/full-seed/global obligations.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify conservation, receive-to-ship prefix and bounded reads | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-003/004; FR-SAL-004; BR-001/006/011/018/019; NFR-009/012/017; AS-001-C03/C04/C07; AS-006-C04; V34-13 |
| Outside/current-to-later boundary | T013 validates actual phase/M3 contribution and downstream interfaces; P09/P10/P11/P12/P13 complete their exact integration/seed/report/host/recovery branches. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

1. Use independent coherent snapshot, not production totals, to compare all physical contributions per canonical balance and complete active own set against H/R. Include O1/O2/multi-bin/multi-product/null/supplied tracking and zero durable identity cases; R is not sum of visible page.
2. Assert O1 ship fromH10/R6/A4→H6/R2/A4 with only O1 consumed and negative4 once; original replay no change. Alternative full return branch remainsH10/R2/A8 and no physical movement. Historical snapshot/line/actor/time links explain every effect.
3. Where actual P05 is ready, construct independent no-opening PO100→receive60→confirm30→pick→ship30; assertH30/R0/A30/POopen40 and exactly+60/-30 contributions so far. Close remainder40 normally leavesH30/open0/no movement. Opening fixture cannot stand in for this no-opening prefix.
4. Record actual producer limitation if P05 prefix cannot run; keep independent P07 tests moving and map exact unqualified integrated branch to P07 phase gate/P12 owner without calling full AS-001 passed. No new blanket P05 hard entry; required current exits cannot be silently waived.
5. Measure required actual shipment history/detail/source/event/result/queue queries at documented representative data/limits/deadlines with index plans, exact literal reference/date/timezone/warehouse/customer/SO predicates and finite100/200 detail bounds. One composite response coherent snapshot, separate pages new observations.
6. Inject allowed changes between internal reads to prove coherent row/count/context/meta, not mixed snapshot; error/unavailable not zero, partial success or safe-to-archive evidence. Keep all scoped joins and checked numeric response limits.
7. Bind actual evidence/recorded workload and no-repair history; full count29/-1/three physical contributions, full D32 34accepted/30movements, report/CSV/native-host/restore remain separately unqualified until their owners run.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T012-AC-001 | Independent complete conservation: Normal own/O2/multi-bin/full shipment, alternative return and original replay | H=complete physical sum, R=complete active own sum and0<=R<=H; full source/consumed/shipment/event/result lineage stable, no pseudo pick/return movement/repair | AS-006-C04; V34-13; BR-001/011 | P07-S02-T012-VERIFY-001 |
| P07-S02-T012-AC-002 | No-opening proposal prefix: Actual P05 normal PO100/receive60→confirm/pick/ship30 and close40 where producer ready | H30/R0/A30/open40 thenopen0; exact+60/-30 only so far, pick/closure no movements; no opening double stock; missing producer precise NOT RUN not full AS-001 PASS | AS-001-C03/C04/C07; P07-V16 | P07-S02-T012-VERIFY-002 |
| P07-S02-T012-AC-003 | Bounded coherent shipment/history reads: Documented representative filters/pages/detail/event/result workload and concurrent changes between reads | Finite exact DTO/defaults/full matching meta/index/query/deadline scope measured, composite observation coherent; separate pages new observations and failed required read unavailable | D29 read indexes; D30 queries; D31 §16.1; D34 | P07-S02-T012-VERIFY-003 |
| P07-S02-T012-AC-004 | Remaining global/count/seed scope: Review current phase/conservation evidence and remaining producer map | No claim of count29/-1/full three-contribution history/34accepted30movements/report/export/native-host/restore from local shipment checks; required current gaps explicitly retained | AS-001/008/016 remaining; P07 §12 | P07-S02-T012-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T012-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T012-AC-001; AS-006-C04; V34-13; BR-001/011 | Independent coherent real DB snapshots plus API/browser authoritative readers. Run-owned isolated synthetic context at required actual layer. | H=complete physical sum, R=complete active own sum and0<=R<=H; full source/consumed/shipment/event/result lineage stable, no pseudo pick/return movement/repair | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T012-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T012-AC-002; AS-001-C03/C04/C07; P07-V16 | Actual normal P05/P06/S01/S02 isolated integration. Run-owned isolated synthetic context at required actual layer. | H30/R0/A30/open40 thenopen0; exact+60/-30 only so far, pick/closure no movements; no opening double stock; missing producer precise NOT RUN not full AS-001 PASS | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T012-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T012-AC-003; D29 read indexes; D30 queries; D31 §16.1; D34 | Actual isolated measured query/plan/observation assertions. Run-owned isolated synthetic context at required actual layer. | Finite exact DTO/defaults/full matching meta/index/query/deadline scope measured, composite observation coherent; separate pages new observations and failed required read unavailable | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T012-VERIFY-004 — PLANNED; inspect actual test/script/target before execution | P07-S02-T012-AC-004; AS-001/008/016 remaining; P07 §12 | Source/traceability/evidence boundary review. Run-owned isolated synthetic context at required actual layer. | No claim of count29/-1/full three-contribution history/34accepted30movements/report/export/native-host/restore from local shipment checks; required current gaps explicitly retained | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T028

**Validate P07 and M3 contribution with downstream interfaces**

- [ ] P14-S08-T028 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T013](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t013) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T028/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001-004; FR-SAL-003/004; BR-010-012/018/019/021-023; NFR-009/018; AS-006; AS-018-C07 | P07 §§8-12; master §7.8; central M3/P10-S01 dependencies; D19/20/29-32/34/37; actual S01-T013/T014 | Validate the actual two-sprint P07 capability and consumed P06 contribution before reporting a phase/M3 handoff. Supply real shipment/consumed/history/freshness/accepted identity to later counts/dashboard/sample/system/operations consumers without requiring future consumer PASS before this producer can be implemented. | P07-S02-T013-AC-001, P07-S02-T013-AC-002, P07-S02-T013-AC-003 | T014 reconciles both sprints/phase/progress/traceability/HANDOFF; actual downstream task associations remain UNBOUND until authored, no later execution/publication implied. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P07-S01 and this sprint source/API/UI/test owners | Both actual sprint outcomes/evidence required | Reconcile full preparation/return/full ship/history, no separate stock/cancel engine | S01 authored task is not readiness/phase completion evidence |
| Documents/Implementation/Phase_07_Picking_and_Shipments/00_Phase_Plan.md; existing Evidence/HANDOFF/traceability owners | Existing owners; future implementation updates only | Map current phase exits, exact actual P06/M3 contribution and remaining branches | No other file written by current authoring |
| Canonical sales/inventory source/read/result public interfaces | Actual normal source/effects/current readers required | Frozen lineage/whole consumed-release rows/freshness/zero/accepted identity for later consumers | P10-S01 also needs actual P05/P08/P09, no new dependency cycle |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Validate the actual two-sprint P07 capability and consumed P06 contribution before reporting a phase/M3 handoff. Supply real shipment/consumed/history/freshness/accepted identity to later counts/dashboard/sample/system/operations consumers without requiring future consumer PASS before this producer can be implemented.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Validate P07 and M3 contribution with downstream interfaces | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-001-004; FR-SAL-003/004; BR-010-012/018/019/021-023; NFR-009/018; AS-006; AS-018-C07 |
| Outside/current-to-later boundary | T014 reconciles both sprints/phase/progress/traceability/HANDOFF; actual downstream task associations remain UNBOUND until authored, no later execution/publication implied. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

1. Review actual S01 preparation/no-HR-change/full-return/current marker/history evidence and S02 full-own ship/single shipment/terminal race/recovery/current screens/history/zero/query results. Each applicable P07 phase exit has actual assertion/evidence, no task count shortcut.
2. Verify actual P06 complete confirmation/shortage/own cancellation prerequisite contribution before claiming M3. M3 includes P06+P07; actual P07 alone cannot pass all sales/fulfillment requirements or milestone.
3. Validate exact normal source/destination/unit/price/warehouse/bin/allocation/reservation/shipment/movement/event/accepted identity and current-vs-recorded interfaces, including ownA0/legal archive/result replay. Fix owned actual mismatches before dependent handoff.
4. Supply actual shipment/source facts to P10-S01 with central receipt/transfer/count prerequisites; to P09 real freshness/own floors; to P11/P12 canonical seed/read-only projection/full conservation; to P13 current identity/reconciliation/late work scope.
5. Preserve explicit later full no-opening count/seed/report/export/global/provider/proxy/election/native-host/custody/coherent restore/accepted lost-tail qualification and UNBOUND unauthored external atomic tasks. A local restart/replay/zero stock is not restored-tail physical no-effect proof.
6. Record actual current capability/evidence/next consumer or precise missing dependency, no future-source fabrication, seed/publication or hidden acceptance waiver. T014 closes actual records only after current required gates agree.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T013-AC-001 | Both actual P07 sprint outcomes: Review actual S01+S02 code/consumer/results against every current phase exit | Required preparation/full return/full own ship/history/race/recovery/current UI/read/zero/source interfaces agree with real evidence; current required FAIL/NOT RUN prevents phase handoff | P07-EXIT-001-020; FR-FUL-001-004 | P07-S02-T013-VERIFY-001 |
| P07-S02-T013-AC-002 | M3 and sales requirement boundary: Review actual consumed P06 contribution and two-sprint P07 results | M3 completion only with actual P06+P07 required contribution; FR-SAL-003/004 and full AS children retain remaining exact owners/checks, not a phase-label inference | Central M3; D02/10/37; AS-018-C07 | P07-S02-T013-VERIFY-002 |
| P07-S02-T013-AC-003 | Earned downstream producer interfaces: Inspect actual normal source/effect/current/history/result API and remaining dependency map | Canonical stable facts usable by exact later owner, no competing engine/new universal dependency or future PASS self-cycle; unqualified count/report/sample/host/restore/global branches explicit | P07-GATE-009/010; P07 §12; central P10-S01 | P07-S02-T013-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T013-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T013-AC-001; P07-EXIT-001-020; FR-FUL-001-004 | Actual task/phase/source/API/UI/replica evidence consistency review. Run-owned isolated synthetic context at required actual layer. | Required preparation/full return/full own ship/history/race/recovery/current UI/read/zero/source interfaces agree with real evidence; current required FAIL/NOT RUN prevents phase handoff | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T013-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T013-AC-002; Central M3; D02/10/37; AS-018-C07 | Actual cross-phase traceability/evidence review. Run-owned isolated synthetic context at required actual layer. | M3 completion only with actual P06+P07 required contribution; FR-SAL-003/004 and full AS children retain remaining exact owners/checks, not a phase-label inference | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T013-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T013-AC-003; P07-GATE-009/010; P07 §12; central P10-S01 | Actual interface/source/evidence and precise remaining-owner review. Run-owned isolated synthetic context at required actual layer. | Canonical stable facts usable by exact later owner, no competing engine/new universal dependency or future PASS self-cycle; unqualified count/report/sample/host/restore/global branches explicit | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T029

**Reconcile both P07 sprints, phase exits and resumable records**

- [ ] P14-S08-T029 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P07-S02-T014](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md#p07-s02-t014) |
| Source phase / sprint | P07 / P07-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S08-T029/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Both P07 sprint files and parent00_Phase_Plan.md | Existing S01/phase; this requested S02 authored now | During implementation reconcile canonical task state/check/index and actual phase exits | No checkbox/completion from documentation alone |
| Documents/Implementation/PROGRESS.md; HANDOFF.md; BLOCKERS_AND_OPEN_QUESTIONS.md; DECISIONS_LOG.md | Existing owners, preserve unrelated current changes | Actual scope/revision/evidence/gaps/unknown and exact next authorized task | Implementation-session updates only, no duplicate tracker |
| Documents/37_Requirements_Traceability_Matrix.md; Documents/Implementation/Evidence/ | Existing mapping/policy, P07 runtime evidence absent at authoring | Real requirement/AS/task/AC/VERIFY/V/source/result/environment/date/artifact links | No invented evidence/run/date/task or private payload/key/digest |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Reconcile actual S01/S02 tasks, required current phase exits, independent evidence, P06/M3 contribution and precise downstream handoff in existing owners. This document request defines tasks only and updates no sibling or runtime record.

1. Inspect all actual S01/S02 task states/checkboxes and required per-assertion results, failure history/current required layers. Missing required source/consumer/replica/browser/AT/query/uncertainty result stays open.
2. Bind actual source/requirement/child/task/AC/procedure/V/result/evidence with safe revision/environment/date/procedure/expected/observed/limits. Planned test path or authored acceptance is not PASS; redact credentials/private payload/session/tracking/address/key/digest per policy.
3. Reconcile both P07 sprint/index/exit records and current phase exits with document37 and consolidated PROGRESS. Preserve genuine prior P00/P01/P06 evidence and unrelated user/agent changes; older UNBOUND/absence wording is historical snapshot, not reset authority.
4. Record actual genuine new/resolved discrepancy/resource or material decision in existing owning logs; C32-01 source already reconciled, no new correction blocker. Preserve exact P09/P10/P11/P12/P13 remaining branch/task ownership.
5. Update existing HANDOFF with actual active/completed task, branch/worktree/revision/change context, code/check/evidence, unresolved business intent/blockers and precise next authorized dependency-ready task or missing association.
6. Mark S02/P07 DONE only with all required assigned outcomes/gates/results/records agreeing. M3 only with actual P06+P07 contributions; no report/sample/native-host/restore/release inference. This authoring performs none of those updates.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T014-AC-001 | Actual implementation/check/evidence agreement: Reconcile both P07 sprints and required current phase exits | Every required current task/consumer/assertion/check passes with real safe evidence and canonical state/check/index agree; current FAIL/NOT RUN/unknown gap not concealed | P07-EXIT-001-020; sprint EXIT-001-004 | P07-S02-T014-VERIFY-001 |
| P07-S02-T014-AC-002 | Cross-record and milestone boundary: Bind current requirement/AS/task/check/results to phase/progress/traceability | Owning contracts/records agree, unrelated prior results preserved; M3/P06/P07/full global requirement and release scopes distinguishable | NFR-018; D37 §14; central M3 | P07-S02-T014-VERIFY-002 |
| P07-S02-T014-AC-003 | Resumable current next action: End actual implementation session | Existing HANDOFF gives exact context/checks/evidence/unknown/blockers/next authorized ready task or UNBOUND association; no hidden future completion/publication/restore claim | AS-018-C07; protocol | P07-S02-T014-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T014-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T014-AC-001; P07-EXIT-001-020; sprint EXIT-001-004 | Actual source/evidence/task/phase review, no fabricated run. Run-owned isolated synthetic context at required actual layer. | Every required current task/consumer/assertion/check passes with real safe evidence and canonical state/check/index agree; current FAIL/NOT RUN/unknown gap not concealed | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T014-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T014-AC-002; NFR-018; D37 §14; central M3 | Actual cross-record consistency review. Run-owned isolated synthetic context at required actual layer. | Owning contracts/records agree, unrelated prior results preserved; M3/P06/P07/full global requirement and release scopes distinguishable | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T014-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T014-AC-003; AS-018-C07; protocol | Readback existing owning records and actual artifact references. Run-owned isolated synthetic context at required actual layer. | Existing HANDOFF gives exact context/checks/evidence/unknown/blockers/next authorized ready task or UNBOUND association; no hidden future completion/publication/restore claim | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S08-T030

**Qualify P07-S02 integration and legacy sprint exits**

- [ ] P14-S08-T030 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source sprint | [P07-S02](../Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md) |

#### Required procedures

Execute inherited integration/exit procedures after the source qualification tasks. Legacy dependency and future-owner wording is contextual; P14 owns all qualification. Validate source capabilities and action-specific target permissions before running. Preserve each independent row and result.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P07-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P07-S02-ENTRY-003 | Actual normal Picked/full own set and complete same-owner return cancel/API/UI handoff usable | P07-S01 actual tasks/outcomes, especially T013/T014 and consumed P06 | Authored S01 records, runtime evidence not established for P07 | NOT RUN | T001 assesses; runtime shipping requires verified actual producer, not raw positive future state or planned checkbox |
| P07-S02-ENTRY-004 | Consumed current security/controls/accepted/effect/stock primitives ready | Actual P04/P02/P03 services; canonical P01 foundation supporting | Local foundation evidence recorded, normal source-specific protocol not thereby qualified | NOT RUN | Verify actual source/control/lookup/own row and current owner/CSRF/workspace/master interfaces before action |
| P07-S02-ENTRY-005 | Safe normal stock fixture and required current replica/browser/AT targets ready | P01 harness, actual manifests, documents34/35; guarded opening or actual P05 receipt | No P07 run/target qualification performed here | NOT RUN | Verify isolated owned resources/quiescence/budgets; P05 specific prefix only, not new universal hard entry |

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P07-S02-INTEGRATION-001 — exact full own shipment | T002/T003/T005/T006; FR-FUL-003; AS-006-C04; P07-V06/V07 | Normal real stock/confirm/S01 pick, O1=4/O2=2 atH10/R6/A4 and separate all-ownH4/R4/A0, full multi-bin/product; API/replica/actual UI | O1 shipH6/R2/A4/O2 protected and negative4 once; ownA0 ship4→zero; full stable source/consumed/shipment/event/effect/accepted identity, no reallocation/free-A gate | NOT RUN | NONE RECORDED; raw future rows/helper totals not oracle |
| P07-S02-INTEGRATION-002 — tracking and frozen history | T002/T004/T005/T006/T011; AS-009-C01/C02/C05; P07-V09 | Normal null/supplied tracking, invalid Unicode/bounds/required-null/schema; source default/address/price/unit/location edits and later lawful archive; API/browser | Optional business value maps required null member, immutable plain text/snapshots/source/customer/movement links and exact posted history filters/meta, no edit/delivery/provider | NOT RUN | NONE RECORDED; compare independently recorded originals/current facts separately |
| P07-S02-INTEGRATION-003 — atomic faults | T003/T007; BR-021; V31-01; P07-V11 | Real isolated replica failure after each applicable genuine control/use/balance/reservation/shipment/source/movement/event/operation write and before commit | Definite abort leaves no tentative stock/whole row/source/effect/history/accepted/control fact; earlier accepted locks/history retained, no repair cleanup | NOT RUN | NONE RECORDED; mocks not transaction proof |
| P07-S02-INTEGRATION-004 — one terminal winner | T007/T009; AS-006-C05/C06; V31-05/07; P07-V08/V10 | Normal Picked full ship/valid full original-bin cancel: A-first/B-first/true overlap, same/fresh-key duplicate ship,≥10 fresh critical overlap fixtures; barriers before genuine serial gate | Ship winsH6/R2/A4/consumed/one negative4 or cancel winsH10/R2/A8/released/no shipment; coherent source/events/accepted facts, O2 kept, no Shipped cancel/new-key terminal effect | NOT RUN | NONE RECORDED; human physical coordination limitation explicit |
| P07-S02-INTEGRATION-005 — actual source recovery/lifetimes | T005/T008; AS-005; V31-05/06/16; V34-19/21; P07-V12/V13 | Real accepted ship/preflight/current recheck/driver commit/response/refresh loss; actual marker/storage/close/reload/body-loss/epoch/offline cases | Stable source-bound original replay/conflict, exact body-versus-commit budgets, primary-majority bounded lookup or honest unknown; acceptance before refresh/no new key/rebuilt body/queue/physical resend | NOT RUN | NONE RECORDED; local source tests not actual host/election/restore |
| P07-S02-INTEGRATION-006 — private/current/both-plan/demo | T009; AS-010-C01-C06; AS-009-C06; V31-11/13; P07-V14 | Two synthetic private contexts/current session/origin/CSRF/linked source/result/child, Starter/Pro, fixed demo owner-cookie mutation and legally valid master/admission conflicts | Actual scope/finite DTO/security/current controls, both core plans, demo writes deny, no foreign/old epoch disclosure or cleanup exception for new ship | NOT RUN | NONE RECORDED; actual release proxy/cookie/native host qualification later |
| P07-S02-INTEGRATION-007 — durable zero and legal archived history | T011; V31-09/11 relevant; P07-V15 | Guarded opening4/normal confirm/pick/ship4→zero, new opening key/original accepted replay, legal child/master archive after all blockers removed normally | Canonical balance/firstUse/unit/currency/history retained; fresh opening rejects/original replay not replenish; lawful archive/history readable, no raw state/stock repair | NOT RUN | NONE RECORDED; other first-row/count/seed/restore branches distinct |
| P07-S02-INTEGRATION-008 — no-opening prefix and conservation | T006/T012; AS-001-C03/C04/C07; V34-13; P07-V16 | Where actual P05 ready:PO100/receive60/confirm30/pick/ship30/close40, no opening; independent coherent H/R/source/effects/own rows; compare alternative return separately | H30/R0/A30/open40 thenopen0; exactly+60/-30 so far and no pick/closure movement. Full count29/-1/third contribution needs P09/P12; complete active/physical/source identity explains stock | NOT RUN | NONE RECORDED; P05-specific gap exact/open, no new universal entry or false full AS-001 PASS |
| P07-S02-INTEGRATION-009 — current UI and bounded queries | T004/T005/T010/T012; applicable AS-017; P07-V17/V18 | D34 actual current Windows3 browsers/Playwright3 engines/keyboard/NVDA+Edge/required viewport/touch emulation/style; documented representative query/index/read observation workload | Full read-only source review/tracking/status/close/error/focus/links usable, no missing allocated rows; finite exact history/read/meta/filter/date/deadline coherent, failed required read unavailable | NOT RUN | NONE RECORDED; label actual native/manual/automation/emulation, no static or page-total substitute |
| P07-S02-INTEGRATION-010 — actual full phase and M3 boundary | T013/T014; AS-018-C07; P07-EXIT-001-020 | Actual S01/S02 and consumed P06 code/source/API/UI/required results/evidence plus existing phase/progress/traceability/handoff | Current P07 exits earned and consistent; M3 only with actual P06+P07; exact later count/report/seed/global/native-host/restore branches and UNBOUND unauthored tasks preserved | NOT RUN | NONE RECORDED; no task execution/control update from authoring |

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-EXIT-001 | Actual full own-reservation shipment, nullable/supplied tracking and immutable source/customer/history work through normal protected API/UI with one atomic stock/effect/accepted outcome, safe terminal races/recovery and required current qualification; actual S01/P06 contributions delimit P07/M3 claims | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P07-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P07-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P07-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P07-S02-EXIT-005 | Strict required nullable tracking/scalars/finite DTOs and exact model/index/source/effect/event/accepted ownership implemented; no parallel engine/state/ledger | T002; INTEGRATION-001/002 | NONE RECORDED | NOT RUN | Complete exact canonical input/storage/identity contracts and bind actual independent evidence |
| P07-S02-EXIT-006 | Normal full exact own consumption/H-R deduction with all-ownA0 valid, other orders protected, complete source/shipment/negative per-allocation/event/accepted identity once and every required definite-abort boundary coherent | T003/T006/T007/T012; INTEGRATION-001/003 | NONE RECORDED | NOT RUN | Complete atomic complete own shipment and bind actual independent evidence |
| P07-S02-EXIT-007 | Normal full immutable source review/null/supplied tracking/API/result/history/lookup/minimal marker/current security/outcome qualify before dispatch, dirty original review and safe close/no queue | T005/T008; INTEGRATION-001/002/005 | NONE RECORDED | NOT RUN | Complete actual safe complete review and tracking consumer and bind actual independent evidence |
| P07-S02-EXIT-008 | Exact posted list/detail/search/filter/date/page/meta, retained product/unit/price/address/bin/actor/time/tracking and scoped source/customer/movement links; no editable/deletable posted facts | T004/T006/T011; INTEGRATION-002 | NONE RECORDED | NOT RUN | Complete immutable full source and shipment history and bind actual independent evidence |
| P07-S02-EXIT-009 | Same/fresh-key ship and ship/full-return cancel real ordering/overlap/repetition produce one coherent source/consume-or-release/effect/accepted outcome; no Shipped cancel/partial/split/new-key repeat effect | T007; INTEGRATION-004 | NONE RECORDED | NOT RUN | Complete real one terminal winner and bind actual independent evidence |
| P07-S02-EXIT-010 | Original source/body/key replay/current majority lookup, budgets/ambiguity/late work and marker/reload/epoch lifetimes safe; accepted before refresh, no false rollback/new key/reconstruction/physical resend | T008; INTEGRATION-005 | NONE RECORDED | NOT RUN | Complete actual accepted/unknown driver and browser recovery and bind actual independent evidence |
| P07-S02-EXIT-011 | Actual parent/child/source/effect/result/current session/origin/CSRF and genuine master/stock controls qualify, core both plans/demo write denial, no foreign/retired disclosure | T009; INTEGRATION-006 | NONE RECORDED | NOT RUN | Complete current authorization/admission/both-plan/demo scope and bind actual independent evidence |
| P07-S02-EXIT-012 | Normal full shipment keeps canonical zero/firstUse/locks/history, fresh opening rejected and old accepted opening not replenish; genuine legal archive/readability, no repair/reset | T011; INTEGRATION-007 | NONE RECORDED | NOT RUN | Complete durable zero and lawful archived history and bind actual independent evidence |
| P07-S02-EXIT-013 | Actual current browser/AT/keyboard/style/viewport/state matrix plus finite coherent query/index/bounded workload and independent stock/source oracles pass; exact no-opening and later count/seed/host gaps retained | T010/T012; INTEGRATION-008/009 | NONE RECORDED | NOT RUN | Complete required current ui/read/workload evidence and bind actual independent evidence |
| P07-S02-EXIT-014 | Required current tasks/phase exits/evidence/contracts/traceability/progress/HANDOFF agree; M3 actual P06+P07 only, exact downstream interface/remaining qualification and no unbound hidden acceptance | T013/T014; INTEGRATION-010 | NONE RECORDED | NOT RUN | Complete actual two-sprint phase/m3 and records agreement and bind actual independent evidence |

Create per-task P14 evidence for new assertions. DONE requires all required result-bearing checks PASS and their evidence, including review of every linked source task.


### P14-S08-T031

**Qualify P07 phase procedures and legacy exits**

- [ ] P14-S08-T031 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source phase | [P07](../Phase_07_Picking_and_Shipments/00_Phase_Plan.md) |

#### Required procedures

These inherited phase criteria are qualification procedures. Their original IDs, results and scope are retained. Read the linked source implementation and exact specifications; apply staged external-action guards before target procedures. P14 owns all qualification formerly assigned to P00–P13.

| Gate ID | Required entry capability/condition | Producer task/contract/target reference | Actual evidence / context | Result | Unmet condition / next action |
| --- | --- | --- | --- | --- | --- |
| P07-ENTRY-001 | Authorized execution scope, relevant real task/context and applicable instructions are established | Owning sprint/protocol context; actual task binding UNBOUND until authored | NONE RECORDED | NOT RUN | Establish before application execution; phase-plan authoring alone is not task assignment |
| P07-ENTRY-002 | Required owning contracts and consumed producer capabilities are usable and verified for this phase's entry | Sections 2-3 and the master/schedule prerequisite references | NONE RECORDED | NOT RUN | Resolve only the missing dependency affecting the selected work; do not invent it |
| P07-ENTRY-003 | Actual accepted Confirmed order/full allocation/reservation and cancellation producer contract is ready | P06-S02, especially actual handoff corresponding to planned T013/T014; P06 gate P06-GATE-007 | Plans exist; runtime producer evidence NONE RECORDED for P07 | NOT RUN | Verify actual normal confirmation, exact own set, source revisions/events and same sales cancellation owner; no raw positive fixture substitute |
| P07-ENTRY-004 | Consumed atomic/source/effect/control/recovery primitives are actually available | P04-S02; documents 29-31 and consumed P06 integration | No inventory module/real transaction evidence observed | NOT RUN | Verify shared transaction/client/session, genuine controls, CAS/unique constraints, accepted operation/lookup and definite-versus-unknown semantics before action integration |
| P07-ENTRY-005 | Current owner/workspace/CSRF/isolation, same-workspace masters and valid stock are ready | P02/P03/P04 consumed capabilities; normal opening or actual P05 receipt | Foundation presence only; affected runtime evidence NONE RECORDED | NOT RUN | Use isolated real owner/session/workspace and legally produced balances; do not add P05 as universal hard entry or use demo/private data for mutable tests |
| P07-ENTRY-006 | Safe real replica-set/test and browser targets can exercise the selected work | P01-S02 and document 34/35 setup; actual manifests/scripts | Foundation records do not qualify transaction infrastructure | NOT RUN | Verify isolated replica-set setup, teardown/quiescence, fault controls, target/browser/AT access and bounded scripts; missing required layer remains open |

| Planned assertion / procedure | Exact criterion / V / contract reference | Independent fixture/oracle and required layer | Safe environment/target/budget | Owning sprint / actual task | Actual result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-V01 — source/queue/list contract | FR-FUL-001; AS-003-C04; AS-017-C01; D20 §§4/10; D30 query/read rows | API + real browser: normal Draft, Confirmed, Picked, Shipped, Cancelled fixtures; assert exact view membership/full immutable plan, correct literal reference/date/customer/warehouse filters, stable sorting/page bounds and no omitted allocation | Isolated synthetic workspaces; bounded 100-line/200-allocation and exact allowed query limits | P07-S01 (history completes S02) | NOT RUN | NONE RECORDED; source producers and actual screens required |
| P07-V02 — complete preparation acknowledgement | FR-FUL-002; AS-006-C02; BR-010/019; V31-07; V34-10 | Unit/API + real replica: H10, O1=4/O2=2 own rows; normal full pick leaves H10/R6/A4 and active own rows/freshness unchanged; one picked source/event/operation, no movement; genuine control changes still observed | Normal legal stock and confirmation; current original SO revision/full list | P07-S01 | NOT RUN | NONE RECORDED; independently compare quantities/history/control and business revisions |
| P07-V03 — acknowledgement negative branches | D20 §§5/8; D29/30 exact InAck/source/enum bounds; AS-006-C02/C03 | Unit/API/browser: empty/incomplete/duplicate/wrong/foreign/extra allocation, partial/invalid quantity, stale revision, prechecked/header-only/hidden-page omission and unavailable commitment read reject without business effects; full list remains reachable | Isolated malformed/boundary input; no foreign-detail disclosure | P07-S01 | NOT RUN | NONE RECORDED; strict validation and actual review UI required |
| P07-V04 — same-owner Picked return cancellation | FR-SAL-003; AS-006-C01/C03; BR-010/012; P06-GATE-007; V34-10 | Normal API/browser confirmation→pick→full original-bin return acknowledgement→cancel yields H10/R2/A8; own rows released, O2 preserved, source return provenance/event/accepted identity, no physical movement. Confirmed independent cancel same final quantities; unfinished physical preparation instruction visible | Synthetic isolated workspace; explicit owner attestation, not sensor proof | P07-S01 | NOT RUN | NONE RECORDED; actual return path before enabling pick, no raw Picked fixture |
| P07-V05 — pick/cancel ordering and duplicate pick | BR-022/023; AS-005; V31-05/07; V34-21 | Real replica: same-key and fresh-key pick contenders; Confirmed pick versus cancel A-first/B-first and true overlap. Cancel winner blocks pick; pick winner makes stale old Confirmed cancel reject, not silently release Picked without full reviewed return | D34 race harness; barriers before genuine serialized controls; at least 10 fresh-fixture overlaps for critical initial race, not both past exclusive gate | P07-S01 | NOT RUN | NONE RECORDED; record real ordering, counts, source/event/reservation quantities and absence of physical pick effects |
| P07-V06 — full own-reservation shipment | FR-FUL-003; AS-006-C04; BR-011; V31-07; V34-10/13 | Normal pick/ship O1=4 in H10/R6/A4 → H6/R2/A4, O1 consumed/O2 active; one shipment/full frozen lines/allocations, negative4 and complete source/event/operation linkage. Multi-product/bin case checks every exact own contribution, not totals alone | Real replica/API + actual browser; use canonical accepted producers | P07-S02 | NOT RUN | NONE RECORDED; quantities and effects independently expected |
| P07-V07 — no free-stock gate or stale review fence | D20 §7.2; D31 own-reservation consumption; AS-006-C04 | Real replica: normal opening4/confirm4/pick/ship at H4/R4/A0 → H0/R0/A0. Separate intact-own case after another order's legal release or receipt changes balance revision still qualifies; no reallocation/pre-confirmation revision/free-A gate. H without exact own rows fails | Isolated normal stock producers and controlled source-corruption negative harness only where expressly safe; never raw positive proof | Both, final consumption S02 | NOT RUN | NONE RECORDED; compare own identity, full invariant and current controls |
| P07-V08 — lifecycle/single-shipment/invalid commitments | AS-006-C05; BR-011/012/022; D29 unique indexes/D30 errors | Unit/API/real replica: ship Draft/Confirmed/Cancelled, ship twice with fresh key, cancel Shipped, partial/split/alternate-bin/client override, missing/wrong/terminal/other-order reservation set or invalid master reject atomically. Same accepted key returns original historical result even after later state change | Current-authorized isolated contexts; inspect persisted constraints and error codes/safe detail | P07-S02 with S01 negatives | NOT RUN | NONE RECORDED; no manual shipment row or direct stock repair |
| P07-V09 — tracking, frozen snapshots and retained links | FR-FUL-004; FR-SAL-004; NFR-009; BR-006/018/019; AS-009-C01/C02/C05; AS-017-C05; D20 §§6/10; D30 strict nullable text | Unit/API/browser: null and supplied valid normalized tracking, exact Unicode/bounds/control/blank/missing-member errors; same-key changed tracking conflict; safe literal display. Normal master/address/default/price changes retain confirmed shipment facts and source/customer/movement links; no postedit/delete | Synthetic tracking/destination only; compare independently recorded original price/unit/address/location, not current joins | P07-S02 | NOT RUN | NONE RECORDED; optional business value maps to required null member when absent |
| P07-V10 — ship/cancel/ship contention | AS-006-C06; V31-05/07; V34-21 | Real replica A-first/B-first/true overlap of Picked ship versus full return cancel, duplicate ship same/different keys and relevant stock/commitment contenders: exactly one complete consume-or-release winner; coherent H/R/source/whole rows/shipments/movements/events/accepted identity, never mixed effects | D34 critical overlap fresh fixtures; barriers before genuine exclusive controls, finite deadlines and quiescent cleanup | P07-S02 | NOT RUN | NONE RECORDED; physical owner coordination limitation remains explicit |
| P07-V11 — atomic faults and genuine controls | BR-021/022; V31-01; V34-21; D31 selected boundary | Real replica failure after each applicable genuine use/control/lock, balance, reservation, source, shipment, movement/event and accepted-operation write and before commit; definite abort leaves none of that attempt's effects. Verify conditional matched+modified checks, canonical control order and genuine archive/admission overlap | Isolated transaction harness, all work one session sequentially; bounded fault lifetime, no private DB | Both | NOT RUN | NONE RECORDED; mocks cannot prove abort/serialization/commit behavior |
| P07-V12 — accepted identity/replay/response loss | BR-023; AS-005; V31-05; V34-19/21; D31 retry/commit profile | Real driver/session/fault + API/browser: same-key overlap/restart, lost response, commit ambiguity/timeouts/late work, accepted preflight after terminal state, changed payload/source conflict, source/effect uniqueness. Respect body-versus-commit budgets; no fresh body after ambiguous commit; accepted lookup or honest unknown | Real isolated replica, D31 bounds and cleanup; later target election/proxy claims only when actually qualified | Both | NOT RUN | NONE RECORDED; missing/denied/later-failed attempt never original rollback proof |
| P07-V13 — journal and client lifetime | AS-005; AS-010; AS-017-C07-C10; V34-19; D07/13/30/31 | Actual browser: frozen reviewed intent, no automatic retry/offline queue, marker before request and closed safe fields; quota/corrupt/unavailable/capacity prevents new dispatch; route/dialog close/reload/body loss, 1/2/4/8 lookup stop rules and explicit original-memory replay. Acceptance recorded before refresh failure; no duplicate physical instructions | Synthetic actions; inspect storage/network safely, no secrets/body/tracking/address in evidence | Both | NOT RUN | NONE RECORDED; lookups read-only, new key/reconstruction not a recovery substitute |
| P07-V14 — security/access/demo/plan | NFR-003; AS-010-C01-C06; D12/13/24/25/30; V34-19 | API/browser two workspaces: foreign source/allocation/reservation/shipment/customer/result joins and aggregates; current session/origin/CSRF denial; demo mutation with owner cookie denies. Starter and Pro fulfillment works. Logout/principal/workspace/demo retirement and delayed callbacks cannot disclose old DTOs/toasts/cache/navigation | Isolated synthetic private/demo contexts, finite demo projections; no live data/tokens in evidence | Both | NOT RUN | NONE RECORDED; inherited guard code alone is not consumer integration PASS |
| P07-V15 — archive, freshness and durable zero | AS-008-C02-C04; AS-009-C06; V31-09 relevant branch; V34-13/21 | Normal stock4→confirm4→pick→ship4 preserves canonical zero row/first use/history; fresh-key reopening rejects, old accepted opening replay adds nothing under its internal contract. Verify normal eligible archive after no stock/commitments/open work and historical readability; actual archive/admission contention; pick unchanged stock freshness, ship/release advances applicable freshness | Isolated normal APIs and guarded internal opening harness; P09 stale-count posting stays separately open until real producer exists | Both; zero/history S02 | NOT RUN | NONE RECORDED; do not delete zero rows, clear stock or reset controls to make archive pass |
| P07-V16 — receive-to-ship integration prefix | AS-001-C03/C04/C07; V34-13; master §7.8 | Where actual P05 is ready, independent no-opening prefix PO100→receive60→confirm30→pick→ship30 leaves H30/R0/A30/openPO40, exactly +60 and -30 physical contributions so far. Closure40 leaves H30/open0/no new movement. Full count29/-1/three-contribution scenario awaits P09/P12 | Isolated normal P05/P06/P07 producers; do not treat opening+receipt double stock as this fixture | P07-S02; P05/P09/P12 own remaining producers | NOT RUN | NONE RECORDED; valid opening fixture can qualify P07-specific checks without pretending full AS-001 passed |
| P07-V17 — actual UI, browser and accessibility matrix | NFR-006-NFR-008; applicable AS-017; D08/26-28/34 | Actual queue/list/pick/return/ship/history plus source/customer links: loading/empty/error/stale/accepted/unknown; dirty tracking/checklist vs refetch; complete keyboard/focus/error/status and safe close. Required stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit; applicable responsive, touch emulation, NVDA+Edge, contrast/text/reflow/spacing/forced-colors/reduced-motion assertions | D34 matrix: every changed screen at 390/1440 widths; applicable 320×800,390×844,768×1024,1024×768,1440×900; touch portrait/landscape labeled emulation. Record actual browser/AT/revision | Both | NOT RUN | NONE RECORDED; static code review or screenshot alone is not visual/keyboard/AT PASS; missing current required target blocks affected exit |
| P07-V18 — bounded reads and safe evidence/handoff | D29 indexes/D30 finite projections; D34 workload; NFR-012/014/015/018; AS-018-C07 | Inspect index/query plans and measure required queue/detail/history/lookup bounds at documented isolated workload; no unbounded source events or regex. Reconcile real task/requirement/assertion/evidence records; redact synthetic destinations/actors as required. P07 component evidence separate from full D32 seed and actual host/restore qualification | Actual manifests/scripts/recorded safe environment; no invented run IDs or assumed production latency | Both | NOT RUN | NONE RECORDED; preserve unqualified workload/native/provider/restore branches with exact later owner |

| Exit ID | Required observable outcome | Applicable criteria/check/procedure or record | Actual evidence / revision / environment | Result | Blocking gap / exact next action |
| --- | --- | --- | --- | --- | --- |
| P07-EXIT-001 | Actual preparation, complete Picked return cancellation and single full own-reservation shipment/history work through their normal protected API and usable UI consumers, with conserved stock, immutable source/effect identity and safe original-intent recovery | Exact phase-specific criteria/checks in sections 3/8; actual task references required | NONE RECORDED | NOT RUN | Complete the defined observable phase outcome and its independent assertions |
| P07-EXIT-002 | Every required in-scope sprint/task association exists and its implementation/required verification is complete; no task is hidden by an unbound or omitted acceptance | Owning sprint records and phase contribution mapping | NONE RECORDED | NOT RUN | Author/bind actual tasks when authorized and close their required scope |
| P07-EXIT-003 | All applicable phase-scope child clauses, failure/negative/race/UI/operational branches pass at their required layer; explicitly later checks remain assigned and open | Verification register and owning source procedures; no family-only substitute | NONE RECORDED | NOT RUN | Execute/fix/rerun required assertions; do not waive FAIL/NOT RUN |
| P07-EXIT-004 | Contracts, implemented interfaces and affected consumers agree, with no unapplied phase-blocking reconciliation or speculative bypass | Owning specifications/decisions and actual implementation diff | NONE RECORDED | NOT RUN | Resolve the exact discrepancy in its owner before dependent acceptance |
| P07-EXIT-005 | Required evidence and traceability are real, sanitized and scoped; dependent handoff states earned capability and every unqualified remaining branch honestly | Document 37, sections 8/12 and existing evidence references | NONE RECORDED | NOT RUN | Bind actual assertions/results and preserve global requirement limits |
| P07-EXIT-006 | Phase/sprint/progress/traceability and existing handoff/blocker/decision records reconcile; no unresolved phase-scope stock/security/outcome condition is concealed | Existing owning records and agent protocol completion rules | NONE RECORDED | NOT RUN | Synchronize actual records and settle or explicitly block the affected handoff |
| P07-EXIT-007 | Normal Confirmed/Picked sources appear in exact queues; all saved allocations/units/bins are accessible and frozen; failed reads not empty work | P07-V01/V03; FR-FUL-001; AS-003-C04/017-C01 | NONE RECORDED | NOT RUN | Complete and record complete scoped queue/list; preserve any explicitly later owner/branch |
| P07-EXIT-008 | Full per-allocation pick acknowledgement; source/event/accepted identity coherent; H/R/reservation state/stock freshness unchanged with genuine required control use | P07-V02/V03; FR-FUL-002; AS-006-C02 | NONE RECORDED | NOT RUN | Complete and record explicit preparation only; preserve any explicitly later owner/branch |
| P07-EXIT-009 | Actual same sales cancel owner/UI/full original-bin return attestation is usable before Mark picked admission; own release only, H unchanged and no positive movement | P07-GATE-003; P07-V04; FR-SAL-003; AS-006-C01/C03 | NONE RECORDED | NOT RUN | Complete and record safe first-pick promotion and return; preserve any explicitly later owner/branch |
| P07-EXIT-010 | Normal fully Picked order consumes exact own whole rows and H/R once; other-order rows protected; own H4/R4/A0 works without free-stock gate or obsolete review fence | P07-V06/V07; FR-FUL-003; AS-006-C04 | NONE RECORDED | NOT RUN | Complete and record complete own shipment; preserve any explicitly later owner/branch |
| P07-EXIT-011 | Single shipment/source-action/effect constraints and real pick/cancel plus ship/cancel/ship races have coherent legal winners; no shipped cancel, partial/split or new-key duplicate | P07-V05/V08/V10; AS-006-C05/C06; V31-05/07 | NONE RECORDED | NOT RUN | Complete and record one terminal outcome; preserve any explicitly later owner/branch |
| P07-EXIT-012 | Every applicable fault boundary rolls back all provisional business/control/use effects on definite abort; real caller-session sequential guarded transaction | P07-V11; BR-021/022; V31-01/V34-21 | NONE RECORDED | NOT RUN | Complete and record all-or-nothing actual posting; preserve any explicitly later owner/branch |
| P07-EXIT-013 | Original-key/source/digest replay and accepted historical context work; changed body conflicts; ambiguous commit/response loss never causes guessed rollback or fresh posting/physical repeat | P07-V12; AS-005; V34-19/21 | NONE RECORDED | NOT RUN | Complete and record safe accepted/unknown recovery; preserve any explicitly later owner/branch |
| P07-EXIT-014 | All required PublicAction consumers honor minimal predispatch marker, frozen memory intent, no queue/retry, bounded lookup/reload/body-loss rules and accepted-before-refresh handling | P07-V13; D07/13/30/31 | NONE RECORDED | NOT RUN | Complete and record actual journal/lifetime consumer; preserve any explicitly later owner/branch |
| P07-EXIT-015 | Nullable/supplied tracking obeys exact closed schema; retained confirmed address/product/unit/price/currency/bin facts and authorized source/customer/movement links remain readable; no editing/deleting posted facts | P07-V09; FR-FUL-004/FR-SAL-004; AS-009-C01/C02/C05 | NONE RECORDED | NOT RUN | Complete and record immutable tracking/source/history; preserve any explicitly later owner/branch |
| P07-EXIT-016 | Actual read/mutation/result/linked consumers are scoped, current session/origin/CSRF guarded; owner-cookie demo writes denied and retired callbacks cannot disclose; both plans support core fulfillment | P07-V14; AS-010-C01-C06; NFR-003 | NONE RECORDED | NOT RUN | Complete and record current access and demo protection; preserve any explicitly later owner/branch |
| P07-EXIT-017 | Pick preserves stock freshness; physical consumption/release follows selected revision contract; canonical zero/first-use/history retained; legal archive and admission races preserve source relationships | P07-V15; AS-008-C02-C04/009-C06; V31-09 applicable branch | NONE RECORDED | NOT RUN | Complete and record stock-freshness/zero/archive integrity; preserve any explicitly later owner/branch |
| P07-EXIT-018 | Complete review/return, actionable conflicts, incomplete handling and accepted/unknown feedback pass actual required browser/keyboard/AT/responsive matrix; no blind physical repeat instruction | P07-V17; applicable AS-017; D34 matrix | NONE RECORDED | NOT RUN | Complete and record usable real screen states; preserve any explicitly later owner/branch |
| P07-EXIT-019 | Required query/projection/index/workload scope measured and safe real evidence bound, with missing later host/seed/restore scope explicit | P07-V18; D29/30/34; AS-018-C07 | NONE RECORDED | NOT RUN | Complete and record bounded read/evidence integrity; preserve any explicitly later owner/branch |
| P07-EXIT-020 | P06 actual contribution + all P07 exits support M3; normal receive-to-ship prefix exercised when producer-ready without claiming P09 count/full D32 seed/report/host completion | P07-V16; master §7.8; central M3/P10-S01 dependencies | NONE RECORDED | NOT RUN | Complete and record m3 and downstream contribution honestly delimited; preserve any explicitly later owner/branch |

Review every required source/sprint qualification outcome before DONE. Use actual P14 task evidence for new results; preserve historical source evidence and FAIL/NOT RUN.

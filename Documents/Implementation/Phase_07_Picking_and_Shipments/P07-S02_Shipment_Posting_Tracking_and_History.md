# P07-S02 - Shipment posting, tracking and history

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-07 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md\
> Phase: P07\
> Milestone(s): M3 - Order to shipment\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Complete P07 with actual full shipment from the accepted Picked allocation plan, exact own reservation consumption, optional business tracking and linked immutable shipment/customer/order/physical history. Use the same sales coordinator, cancellation owner and canonical inventory/control/accepted-operation platform as P06/S01.

The central allowance is **3 / 4 / 4 effort days (low/base/high), D055-D058**. P07 overall is 5 / 7 / 7, D052-D058; S01 is 2 / 3 / 3, D052-D054. M3 spans P06+P07, 10 / 14 / 15, D045-D058. These are relative scheduling assumptions, not dates, measured velocity, fixed task durations, added agents or permission to reduce acceptance. Reforecast centrally when justified.

Only this requested sprint is authored. The 14 tasks and 46 local acceptance assertions below are planned definitions, all NOT STARTED/Unassigned; P07 runtime checks NOT RUN/evidence NONE RECORDED. No sibling, application source/configuration, test/evidence file or operational record is generated or executed. Actual P01 foundation results remain recorded in their owners; they are not shipment qualification.

Required observable sprint outcomes:

1. Normal Picked sources ship completely once using their exact full active own reservation plan. Grouped H/R deductions, whole reservation consumption, single immutable shipment, negative movement per allocation, SO/event and accepted identity commit together.
2. Own H4/R4/A0 ships4 toH0/R0/A0 without a free-stock or obsolete pre-confirmation review fence. H without matching own commitments is insufficient; another order's reservations remain protected.
3. The full review form uses immutable source quantities/destination/locations and optional tracking. Business absence maps explicit null under the required wire member; supplied text is bounded normalized plain text, never a carrier call/editable delivery status.
4. Actual posted history/detail and source/customer/movement links retain accepted product/unit/price/address/location/actor/time facts after lawful master changes/archive. Queue state and accepted history are distinct.
5. Real atomic faults, duplicate same/fresh-key shipments and ship-versus-full-return cancellation yield one coherent consume-or-release outcome; uncertain commit/response loss reconciles original intent without a replacement key or repeated physical handling.
6. Actual source/API/lookup/minimal journal/current-security/outcome consumer qualifies before Confirm shipment is enabled. Required current browser/AT/read/query/isolation/both-plan/demo tests and independent conservation support earned acceptance.
7. Both actual P07 sprints and actual P06 contribution are reconciled before phase/M3 claims. Counts/reports/full sample/global/native-host/restore/release retain their exact later owners and unqualified branches.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Full own-reservation shipment | Normal full source-driven stock transaction, whole consumed rows and one immutable physical/source/result set | FR-FUL-003; BR-011/018/019/021-025 applicable; T002/T003/T007/T008 |
| Tracking and shipment review | Required nullable wire member and complete original source review; actual safe explicit dispatch | D20 §6; D30 §10; NFR-006/007/008; T002/T005 |
| Immutable history and actual consumers | Posted history/detail, order/customer/own commitment/event/movement links and truthful invalidation | FR-FUL-004; FR-SAL-004; NFR-009/017; T004/T006 |
| Terminal and retry boundaries | Single ship/full-return cancel winner; old-key stable historical replay, new-key terminal repeat rejected; actual commit/response/epoch safety | FR-SAL-003 completion contribution; AS-006-C05/C06; T007-T009 |
| Actual zero/archive/conservation/workload | Normal ship-to-zero/firstUse/opening exclusion/legal archive plus scoped historical reads; no-opening receipt prefix where producer ready | V31-09/11 applicable; V34-13; P07-V15/V16/V18; T011/T012 |
| Current full phase qualification/handoff | Required browser/AT/query/security/evidence and real two-sprint/P06 contribution/records | AS-017/018 applicable; T010/T013/T014; no runtime pass from authoring |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| New pick/return/confirmation/stock engine | Consume actual existing owners and verified services | [S01](P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md), P06/P04/P02/P03; fix only task-related consumed defects, no duplicate implementation |
| Partial shipment/split fulfillment/reallocation/substitution/unpick/reopen/returns | Unselected/deferred first-release scope | Documents11/19/20/30; source-derived one full shipment, no new partial state/quantity overrides |
| Carrier/label/PDF/tracking URL execution or later tracking edits/delivery status | Unselected/deferred scope | Tracking is immutable plain text/null only; no external message/provider/service |
| Actual transfer/count/report/CSV/full sample/publication | Included later; current authoritative facts/normal receipt prefix supply interfaces | P08/P09/P10/P11/P12; actual P05 only for specific prefix, no new universal hard entry |
| Actual host/proxy/election/native/backup/custody/restore/lost-tail/release | Included later under actual authorized target/procedure | P13 and documents35/36; local evidence/restart not restored-tail/no-effect proof |
| Sibling authoring, implementation execution or tracker synchronization in this request | Outside current one-file authorization | Only this S02 file written; existing phase/S01/control/source/evidence records preserved |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| P07 §§3-9/12; master §7.8; central P07-S02/M3/P10-S01 and SG-04 rows | Hard S01 entry, current source-driven ship/history/race scope and downstream dependencies | All tasks/gates; no future consumer PASS before producer work |
| D19 cancellation/own history; D20 §§3/6-12 | Full Picked plan/own active set, one complete shipment, full return-cancel race and physical limitation | T003-T009/T011-T013 |
| D29 §§4/7.2/9/13/15-18 | Exact source/reservation/shipment/event/movement/accepted fields, snapshots, bounds and independent constraints | T002/T003/T004/T006-T009/T011/T012 |
| D30 §§1-6/10/13-15 | Required nullable tracking, strict ship/lookup/input/result/Problem Details/query/finite projection/demo surface | T002-T010/T012; actual API/UI consumers |
| D31 §§4-8/10.3/10.4/14-18 | Genuine current controls, same-session sequential stock/whole-row/source effects and bounded accepted/retry/recovery/read observations | T003/T007-T009/T011-T013 |
| D07/08/12/13/26/27/28 | Current authority/CSRF/epoch/cache/journal/frozen intent and accessible actual full review/history/outcome/close | T004-T006/T008-T010 |
| D14-17/24/25 | Master/unit/location archive and durable balance/H/R/physical history, core both plans/fixed demo denial | T003/T006/T009/T011/T012 |
| D04/33/34 and Evidence README | Canonical sales/inventory/layout, actual manifests/normal fixtures/independent real replica/browser/AT/query qualification | All implementation/check tasks; no speculative dependency/provider choice |
| D18/23/32/35/36/37; actual S01-T013/T014 and existing decisions/blockers | Normal receipt prefix/report interfaces/full seed distinct from current oracles, actual foundation caveat/current traceability/target/recovery scope | T001/T011-T014; exact remaining later branches |

Use the central P07-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-FUL-003; BR-011; AS-006-C04; AS-001-C04 shipment contribution | Full own consume/H-R decrease once, zero-free eligibility and strict full source integrity | T002; T003-AC-001-004; T005; T007; T012-AC-001/002 | Actual S01 preparation/P06 reservations required; count29/-1 and full scenario P09/P12 |
| FR-FUL-004; FR-SAL-004; BR-006/018/019; NFR-009/017 | Immutable posted shipment/history and retained source/customer/product/unit/price/address/bin/physical/result lineage, current facts separate | T004-AC-001-003; T006-AC-001-003; T011-AC-003; T012 | P06/S01 earlier source/commitment/pick/return branches; D36/V36-08 actual operational/native-host logs remain later |
| FR-SAL-003; BR-010/012; AS-006-C05/C06 | New Shipped cancellation denied; real normal Picked ship/full-return cancel one terminal winner; no positive return movement | T003-AC-004; T007-AC-002/003; T009 | S01/P06 actual full return/Confirmed release proof also required; post-ship returns deferred |
| BR-021/022/023/025; NFR-005/012/014/016; AS-005 | Real full shipment fault/duplicate/driver/commit/response/source/key/lookup/body-loss outcomes, exact independent effects | T003-AC-003; T007-AC-001-003; T008-AC-001-004 | P04 shared guarantees; actual other-source/global/host/election/restore branches P12/P13 |
| NFR-003/004/007/008; BR-020/024; AS-010-C01-C06; AS-009-C06 | Strict current source/child/result/master/security/plan/demo/lifetime scope without key/ID authority | T002; T008/T009-AC-001-004; T011 | P02 canonical authority; full P11 public sample/plan UI and actual P13 proxy/cookie/native host qualification |
| FR-INV-004 supporting; BR-018/020/025; AS-009; AS-016 supporting | Normal full ship-to-zero retains firstUse/canonical row/locks; fresh opening rejects, original opening replay not replenish; lawful archive/history | T011-AC-001-003; T012 | Other V31-09 first-row/count/intake/seed branches remain P04/P09/P12; no full seed PASS |
| NFR-006/018; AS-017-C01/C05/C07-C10; AS-018-C07 | Actual full current browser/AT/styles/state/links and true both-sprint/phase/P06-M3 records | T005/T010-AC-001-003; T013/T014-AC-001-003 | Current required layers cannot defer wholesale; later global/release/native-host/restore distinct |
| FR-FUL-001/002; BR-010/019 supporting current integration | Retain actual S01 unchanged-H/R pick/full plan/return and queues when terminal ship added | T006/T007/T012/T013 plus actual S01 task assertions | S01 remains primary producer, no guessed completion from authored tasks or source models |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Current authoring context | 2026-12-07 Asia/Calcutta; D:\POC\ERP; branch codex/p01-foundation-tooling, inspected HEAD4700413; S01 file pre-existing untracked | No branch/commit/application task started by this request; preserve S01 and all unrelated current changes |
| Actual foundation availability | Current PROGRESS/HANDOFF record P00/P01 DONE local scope. P01-S02-T010 evidence records 9 integration PASS, 18 models/session adapter/Core runner/harness; DEC-021 pinned Docker local replica | Read-only source/evidence inspection here, no rerun. P13 Linux/native-host/failover/backup remain NOT RUN; P01 PASS not domain stock/owner/private/security qualification |
| Present canonical files versus missing operational consumers | Sales shipment/SO/event and inventory balance/reservation/movement/operation model files and database client/runner/checked primitives present; frontend sales pages/features absent at inspection | Reuse models/actual equivalents. Actual source/own-set/action/API/UI/accepted coordinator behavior remains to establish, not inferred from presence |
| P07 producer records | P07 phase and S01 exist; S01 defines 14 tasks/48 AC, all NOT STARTED and no P07 runtime evidence recorded | S01-T013/T014 actual authored dependency locators, not completed/assigned tasks. New S02 definitions do not qualify that hard runtime entry |
| Requested file and cross-file bindings | S02 absent before authoring; master/schedule exact locator exists; root/scoped instructions, proposal/index/protocol/template/domain/data/API/consistency/UX/testing/traceability read | Create only this S02. Parent/S01 older UNBOUND association text was their snapshot; real task definitions now local, cross-file bindings UNBOUND until authorized actual update |
| Current records and resolved report source | Existing controls contain current foundation results alongside historical authoring prose. DEC-019 reconciled C32-01 incoming open7+open2=9 | Use actual source/evidence for availability; no sibling cleanup/new report blocker. Report runtime P10/P12, no P07 app check run |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P07-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P07-S02-ENTRY-003 | Actual normal Picked/full own set and complete same-owner return cancel/API/UI handoff usable | P07-S01 actual tasks/outcomes, especially T013/T014 and consumed P06 | Authored S01 records, runtime evidence not established for P07 | NOT RUN | T001 assesses; runtime shipping requires verified actual producer, not raw positive future state or planned checkbox |
| P07-S02-ENTRY-004 | Consumed current security/controls/accepted/effect/stock primitives ready | Actual P04/P02/P03 services; canonical P01 foundation supporting | Local foundation evidence recorded, normal source-specific protocol not thereby qualified | NOT RUN | Verify actual source/control/lookup/own row and current owner/CSRF/workspace/master interfaces before action |
| P07-S02-ENTRY-005 | Safe normal stock fixture and required current replica/browser/AT targets ready | P01 harness, actual manifests, documents34/35; guarded opening or actual P05 receipt | No P07 run/target qualification performed here | NOT RUN | Verify isolated owned resources/quiescence/budgets; P05 specific prefix only, not new universal hard entry |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-GATE-001 | entry | Actual S01 normal source→T003-T013 runtime consumers | Hard S01 entry: normal fully Picked/source own-active-set/same full-return cancellation and exact current read/result interfaces | NOT RUN | T001 safe assessment/contracts may proceed; no actual runtime consumption from authored/fake state |
| P07-S02-GATE-002 | before action | T003 full transaction +T004 reads +T005 actual consumer→first Confirm shipment admission | P07-GATE-005/006 and SG-04: full source-derived atomic/effect/accepted path, actual detail/history/lookup/minimal journal/current-security/outcome ready before form dispatch | NOT RUN | Normal service producer may develop in isolated owned composition; no future-PASS self-cycle, public bypass/placeholder shipment or partial quantity deduction |
| P07-S02-GATE-003 | before action | Current source/security/review→new ship or original replay | New Picked original revision/intact own set/current eligibility; accepted preflight/current authorization before new-state gates; frozen original key/body/epoch | NOT RUN | No free-A/obsolete confirm revision/greedy reallocation/key-as-authority/new-key recovery; no replay control/material effect |
| P07-S02-GATE-004 | before action | Actual owner handling and competing cancel intent→physical procedure | S01 full return attestation on same cancel owner, no incompatible local action; source serializes software but cannot certify concurrent human handling | NOT RUN | Conflict/unknown directs original operation/source/history investigation, never repeated dispatch/return or invented reversal |
| P07-S02-GATE-005 | exit | T007-T014 current proof→S02/P07/M3 contribution | Required real faults/races/recovery/security/UI/AT/query/zero/records and S01 evidence pass; M3 also requires actual P06 contribution | NOT RUN | Current required FAIL/NOT RUN blocks handoff; estimates/task count no substitute |
| P07-S02-GATE-006 | downstream | P07-S02+P05-S02/P08-S02/P09-S02→P10-S01 and other consumers | Actual source/consumed/history/freshness/accepted facts; exact later seed/count/report/global/host/restore tests remain owned | NOT RUN; unauthored external task associations UNBOUND | Supply earned interface without demanding future aggregate/restore PASS before this producer implementation |
| P07-S02-GATE-007 | before action | Actual P05 producer→T012 no-opening receipt prefix only | Use normal PO100/receive60→confirm/pick/ship30 fixture when producer ready; opening is different fixture | NOT RUN | Do not add universal P05 entry or fake prefix/full AS-001 PASS; retain exact current integration gap/phase gate and later P09/P12 branch |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P07-S02-T001](#p07-s02-t001) | Establish actual Picked-source and posting-platform readiness | Readiness assessment; actual external proof assessed, not presumed | Unassigned; NOT STARTED | FR-FUL-003/004 supporting; FR-SAL-003/004; NFR-005/012/018; AS-018-C07 |
| [P07-S02-T002](#p07-s02-t002) | Integrate exact shipment, tracking and history contracts | T001; actual external services per task | Unassigned; NOT STARTED | FR-FUL-003/004; FR-SAL-004; BR-003/004/006/018/019/023/025; NFR-004/009 |
| [P07-S02-T003](#p07-s02-t003) | Implement atomic full own-reservation shipment posting | T002; actual external services per task | Unassigned; NOT STARTED | FR-FUL-003; BR-011/018/019/021/022/023/024/025; NFR-005/009; AS-006-C04 |
| [P07-S02-T004](#p07-s02-t004) | Deliver immutable shipment history and linked record screens | T002, T003; actual external services per task | Unassigned; NOT STARTED | FR-FUL-004; FR-SAL-004; BR-006/018/019; NFR-003/006/009/017; AS-009-C01/C02/C05; AS-017-C05 |
| [P07-S02-T005](#p07-s02-t005) | Deliver full shipment review, tracking and safe dispatch consumer | T003, T004; actual external services per task | Unassigned; NOT STARTED | FR-FUL-003/004; BR-011/023; NFR-006/007/008; AS-006-C04; AS-005; AS-017-C07-C10 |
| [P07-S02-T006](#p07-s02-t006) | Integrate consumed commitments and historical source consumers | T003, T004, T005; actual external services per task | Unassigned; NOT STARTED | FR-SAL-003/004 completion contribution; FR-FUL-004; BR-006/018/019; NFR-009/017; AS-009-C01/C02/C05; AS-017-C05 |
| [P07-S02-T007](#p07-s02-t007) | Prove atomic shipment faults and terminal race outcomes | T003, T005, T006; actual external services per task | Unassigned; NOT STARTED | BR-011/012/018/019/021/022/023/025; NFR-005/012; AS-006-C05/C06; AS-005; V31-01/05/07; V34-21 |
| [P07-S02-T008](#p07-s02-t008) | Qualify shipment accepted identity and uncertain-outcome recovery | T003, T005, T006, T007; actual external services per task | Unassigned; NOT STARTED | BR-023/025; NFR-007/008/014/016; AS-005; AS-010; AS-017-C07-C10; V31-05/06/16; V34-19/21 |
| [P07-S02-T009](#p07-s02-t009) | Qualify shipment scope, current eligibility and historical access | T003, T004, T005, T006; actual external services per task | Unassigned; NOT STARTED | NFR-003/004/005; BR-020/022/024; AS-010-C01-C06; AS-009-C06; V31-11/13; V34-19/21 |
| [P07-S02-T010](#p07-s02-t010) | Verify shipment screens across current browser and assistive matrix | T004, T005, T006, T008, T009; actual external services per task | Unassigned; NOT STARTED | NFR-006/007/008/018; AS-017-C01/C05/C07-C10; AS-006-C04; V34-10/19 |
| [P07-S02-T011](#p07-s02-t011) | Prove zero identity, legal archive and retained shipment history | T003, T004, T006, T009; actual external services per task | Unassigned; NOT STARTED | FR-INV-004 supporting; FR-FUL-004; BR-006/018/020/025; AS-009-C01/C02/C05/C06; AS-016 supporting; V31-09/11; V34-13 |
| [P07-S02-T012](#p07-s02-t012) | Verify conservation, receive-to-ship prefix and bounded reads | T006, T007, T008, T009, T011; actual external services per task | Unassigned; NOT STARTED | FR-FUL-003/004; FR-SAL-004; BR-001/006/011/018/019; NFR-009/012/017; AS-001-C03/C04/C07; AS-006-C04; V34-13 |
| [P07-S02-T013](#p07-s02-t013) | Validate P07 and M3 contribution with downstream interfaces | T007, T008, T009, T010, T011, T012; actual external services per task | Unassigned; NOT STARTED | Earned P07/M3/downstream boundary |
| [P07-S02-T014](#p07-s02-t014) | Reconcile both P07 sprints, phase exits and resumable records | T013; actual external services per task | Unassigned; NOT STARTED | Both-sprint/phase/milestone record agreement |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P07-S02-T001

**Establish actual Picked-source and posting-platform readiness**

- [ ] P07-S02-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Assess the actual S01 normal Picked/full own-reservation/same return-cancellation handoff and the consumed P04/P02/P03 safety platform before shipment work. Produce a precise readiness map; no missing runtime capability is inferred from authored plans or foundation models.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Establish actual Picked-source and posting-platform readiness | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-003/004 supporting; FR-SAL-003/004; NFR-005/012/018; AS-018-C07 |
| Outside/current-to-later boundary | T002 contracts can proceed within actual safe readiness; normal runtime consumers require verified S01/P04/P02/P03 capabilities, not an assumed task status. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003/004 supporting; FR-SAL-003/004; NFR-005/012/018; AS-018-C07 | P07 §§4-6/12; master §7.8; schedule P07-S01→P07-S02/SG-04; S01-T013/T014; D19/20/29-31; protocol startup | Assess the actual S01 normal Picked/full own-reservation/same return-cancellation handoff and the consumed P04/P02/P03 safety platform before shipment work. Produce a precise readiness map; no missing runtime capability is inferred from authored plans or foundation models. | P07-S02-T001-AC-001, P07-S02-T001-AC-002, P07-S02-T001-AC-003 | T002 contracts can proceed within actual safe readiness; normal runtime consumers require verified S01/P04/P02/P03 capabilities, not an assumed task status. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| S01-T013/T014/P04/P02/P03 actual capability and P01 foundation records | before action | Readiness/contract review may assess a producer gap; dependent runtime domain actions require actual normal Picked/full own set/same return-cancel/current security/control/accepted platform | P01 local foundation recorded; normal P07 runtime proof absent | Assess precise missing dependency, not an assumed requirement to pass before starting its own readiness review | Continue safe assessment/contracts; gate affected runtime consumer, no raw positive state/engine |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T001-AC-001 | Producer readiness distinguished from authoring: Inspect actual S01 handoff/source and qualifying evidence | Normal Picked/full own set/same complete return-cancel owner and original source/result interface established or precisely missing; no plan/model/raw future-state counts as proof | P07-ENTRY-003/004; S01-T013/T014 | P07-S02-T001-VERIFY-001 |
| P07-S02-T001-AC-002 | Safe execution context: Assess actual manifests, isolated target and consumed shared services | Current authorized scope/writer/security/control/effect/fixture/resource readiness mapped; missing producer blocks only affected runtime consumer | NFR-012; P07 §§4/6; SG-04 | P07-S02-T001-VERIFY-002 |
| P07-S02-T001-AC-003 | Honest existing foundation result: Review P01 local evidence and current records | Preserve recorded local PASS/DEC-021 caveat; no reset or blanket P06/P07 qualification; future source/native-host/restore branches remain explicit | AS-018-C07; protocol | P07-S02-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T001-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T001-AC-001; P07-ENTRY-003/004; S01-T013/T014 | Read-only source/contract/evidence inspection. Run-owned isolated synthetic context at required actual layer. | Normal Picked/full own set/same complete return-cancel owner and original source/result interface established or precisely missing; no plan/model/raw future-state counts as proof | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T001-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T001-AC-002; NFR-012; P07 §§4/6; SG-04 | Inspect actual targets/scripts/harness, no mutation implied. Run-owned isolated synthetic context at required actual layer. | Current authorized scope/writer/security/control/effect/fixture/resource readiness mapped; missing producer blocks only affected runtime consumer | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T001-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T001-AC-003; AS-018-C07; protocol | Record/content/path review. Run-owned isolated synthetic context at required actual layer. | Preserve recorded local PASS/DEC-021 caveat; no reset or blanket P06/P07 qualification; future source/native-host/restore branches remain explicit | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T001; P07-S02-T001-AC-001, P07-S02-T001-AC-002, P07-S02-T001-AC-003; P07-S02-T001-VERIFY-001, P07-S02-T001-VERIFY-002, P07-S02-T001-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | FR-FUL-003/004 supporting; FR-SAL-003/004; NFR-005/012/018; AS-018-C07; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned establish actual picked-source and posting-platform readiness | P07-S02-T001-AC-001, P07-S02-T001-AC-002, P07-S02-T001-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002 contracts can proceed within actual safe readiness; normal runtime consumers require verified S01/P04/P02/P03 capabilities, not an assumed task status. | NOT STARTED; no earned P07 runtime capability | P07-S02-T001; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T002

**Integrate exact shipment, tracking and history contracts**

- [ ] P07-S02-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate the exact shipment input/output, nullable tracking, immutable persisted model and named source/effect constraints in canonical sales/inventory/shared owners. This bounded contract outcome supplies actual posting/history/form consumers without redefining schemas or claiming shipment success.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate exact shipment, tracking and history contracts | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-003/004; FR-SAL-004; BR-003/004/006/018/019/023/025; NFR-004/009 |
| Outside/current-to-later boundary | T003 consumes persisted/wire identity; T004 history and T005 form consume exact read/nullable tracking contracts. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003/004; FR-SAL-004; BR-003/004/006/018/019/023/025; NFR-004/009 | D20 §§6-7/10-12; D29 §§4/7.2/9.1-9.3/13/15-18; D30 §§1-6/10/13-14; D31 §§5-8/10.3/14-18 | Integrate the exact shipment input/output, nullable tracking, immutable persisted model and named source/effect constraints in canonical sales/inventory/shared owners. This bounded contract outcome supplies actual posting/history/form consumers without redefining schemas or claiming shipment success. | P07-S02-T002-AC-001, P07-S02-T002-AC-002, P07-S02-T002-AC-003 | T003 consumes persisted/wire identity; T004 history and T005 form consume exact read/nullable tracking contracts. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T001 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| S01-T013/T014/P04/P02/P03 actual capability and P01 foundation records | before action | Readiness/contract review may assess a producer gap; dependent runtime domain actions require actual normal Picked/full own set/same return-cancel/current security/control/accepted platform | P01 local foundation recorded; normal P07 runtime proof absent | Assess precise missing dependency, not an assumed requirement to pass before starting its own readiness review | Continue safe assessment/contracts; gate affected runtime consumer, no raw positive state/engine |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T002-AC-001 | Strict nullable tracking input: Validate absent business tracking, valid supplied text and invalid wire variants | Explicit null and normalized1-120-code-point text valid; missing key/nonnull blank/invalid Unicode/control/line break/extra overrides reject; required revision/scalars exact | D30 §§1-6/10; D20 §6 | P07-S02-T002-VERIFY-001 |
| P07-S02-T002-AC-002 | Canonical immutable identity and constraints: Inspect actual validators/indexes and bounded record/result examples | Single canonical shipment/source/own-row/effect/event/accepted ownership, exact named keys/options and100/200 bounds; no TTL/pending claim/partial reservation counter | D29 §§7.2/9/13/15-18; BR-025 | P07-S02-T002-VERIFY-002 |
| P07-S02-T002-AC-003 | Exact snapshots, numeric types and exports: Use finite source-derived shipment/row DTO across API/web package boundary | Selected integer quantities/minor amounts/revisions/nulls/BSON conversion and required snapshots retained; runtime/type exports work, contract pass not business shipment evidence | BR-003/004/006; D04 §7; D29/D30 | P07-S02-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T002-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T002-AC-001; D30 §§1-6/10; D20 §6 | Shared schema/serialization/golden boundary assertions. Run-owned isolated synthetic context at required actual layer. | Explicit null and normalized1-120-code-point text valid; missing key/nonnull blank/invalid Unicode/control/line break/extra overrides reject; required revision/scalars exact | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T002-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T002-AC-002; D29 §§7.2/9/13/15-18; BR-025 | Real isolated index/validator inspection and targeted invalid writes. Run-owned isolated synthetic context at required actual layer. | Single canonical shipment/source/own-row/effect/event/accepted ownership, exact named keys/options and100/200 bounds; no TTL/pending claim/partial reservation counter | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T002-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T002-AC-003; BR-003/004/006; D04 §7; D29/D30 | Targeted contract/export/numeric tests on actual changed code. Run-owned isolated synthetic context at required actual layer. | Selected integer quantities/minor amounts/revisions/nulls/BSON conversion and required snapshots retained; runtime/type exports work, contract pass not business shipment evidence | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T002; P07-S02-T002-AC-001, P07-S02-T002-AC-002, P07-S02-T002-AC-003; P07-S02-T002-VERIFY-001, P07-S02-T002-VERIFY-002, P07-S02-T002-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | FR-FUL-003/004; FR-SAL-004; BR-003/004/006/018/019/023/025; NFR-004/009; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned integrate exact shipment, tracking and history contracts | P07-S02-T002-AC-001, P07-S02-T002-AC-002, P07-S02-T002-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T003 consumes persisted/wire identity; T004 history and T005 form consume exact read/nullable tracking contracts. | NOT STARTED; no earned P07 runtime capability | P07-S02-T002; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T003

**Implement atomic full own-reservation shipment posting**

- [ ] P07-S02-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement actual normal sales.ship in the existing sales coordinator. Commit complete own reservation consumption, corresponding H/R deductions, one immutable shipment, negative physical contributions, source/event and accepted identity as one guarded outcome.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement atomic full own-reservation shipment posting | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-003; BR-011/018/019/021/022/023/024/025; NFR-005/009; AS-006-C04 |
| Outside/current-to-later boundary | T004 consumes actual accepted source/shipment/history; T005 integrates actual safe review consumer only after full transaction/result/read capability exists. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003; BR-011/018/019/021/022/023/024/025; NFR-005/009; AS-006-C04 | D20 §§6-7/9/12; D29 §§7.2/9/13/15-18; D30 §10; D31 §§4-8/10.3/14-18 | Implement actual normal sales.ship in the existing sales coordinator. Commit complete own reservation consumption, corresponding H/R deductions, one immutable shipment, negative physical contributions, source/event and accepted identity as one guarded outcome. | P07-S02-T003-AC-001, P07-S02-T003-AC-002, P07-S02-T003-AC-003, P07-S02-T003-AC-004 | T004 consumes actual accepted source/shipment/history; T005 integrates actual safe review consumer only after full transaction/result/read capability exists. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T002 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| T004 actual history/read and T005 safe review | before action | Normal producer service may develop/test in isolated owned composition, but general Confirm shipment admission waits for complete result/read/lookup/journal/current-security/outcome consumer | NOT RUN | Earn producer and later consumer without requiring their future PASS before producer implementation | No public test bypass/stub/temporary partial stock writer; full source/effect contract from first action |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T003-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T003-AC-001; AS-006-C04; BR-011; V31-07 | Real replica/API independent coherent snapshot. Run-owned isolated synthetic context at required actual layer. | H6/R2/A4, O1 consumed/O2 active; one shipment/SO Shipped/stamp/revision/event/accepted result and exact per-allocation negative4; all source/IDs/snapshots agree | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T003-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T003-AC-002; D20 §7.2; D31 §10.3 | Actual normal producer positive and isolated negative layer cases. Run-owned isolated synthetic context at required actual layer. | Full ship4 accepts→H0/R0/A0 without free-A/old confirm-review gate/new allocator; wrong/missing/other-order/terminal set rejects fully even if H sufficient | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T003-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T003-AC-003; BR-021/023/025; V31-01/05 | Targeted real transaction/fault/replay, T007/T008 full matrix. Run-owned isolated synthetic context at required actual layer. | Definite abort no partial stock/row/source/shipment/effect/event/identity; original stable replay no extra deduction/event/control/material write, fresh source repeat cannot alias | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T003-VERIFY-004 — PLANNED; inspect actual test/script/target before execution | P07-S02-T003-AC-004; AS-006-C05; D20 §7.3; D30 §10 | Direct strict API/state cases; normal terminal fixture through service. Run-owned isolated synthetic context at required actual layer. | Exact typed rejection and no effect for that attempt; full valid normal Picked only; shipped history immutable, no reverse/returns/delivery/partial state | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T003; P07-S02-T003-AC-001, P07-S02-T003-AC-002, P07-S02-T003-AC-003, P07-S02-T003-AC-004; P07-S02-T003-VERIFY-001, P07-S02-T003-VERIFY-002, P07-S02-T003-VERIFY-003, P07-S02-T003-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | FR-FUL-003; BR-011/018/019/021/022/023/024/025; NFR-005/009; AS-006-C04; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned implement atomic full own-reservation shipment posting | P07-S02-T003-AC-001, P07-S02-T003-AC-002, P07-S02-T003-AC-003, P07-S02-T003-AC-004 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004 consumes actual accepted source/shipment/history; T005 integrates actual safe review consumer only after full transaction/result/read capability exists. | NOT STARTED; no earned P07 runtime capability | P07-S02-T003; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T004

**Deliver immutable shipment history and linked record screens**

- [ ] P07-S02-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver actual protected posted-shipment list/detail and source/customer navigation, extending the existing fulfillment history view. Read immutable posted snapshots and exact finite projections; Ready to ship queues remain source-state reads and do not create shipment stubs.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver immutable shipment history and linked record screens | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-004; FR-SAL-004; BR-006/018/019; NFR-003/006/009/017; AS-009-C01/C02/C05; AS-017-C05 |
| Outside/current-to-later boundary | T005 can link actual accepted detail/source/history; T006 integrates consumed commitments/current caches and T011 verifies normal legal post-ship archive snapshots. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-004; FR-SAL-004; BR-006/018/019; NFR-003/006/009/017; AS-009-C01/C02/C05; AS-017-C05 | D15 history; D20 §§6/10-12; D29 §§9/13/15.2; D30 §§4-5/10/14-15; D28 route register; D31 §16.1 | Deliver actual protected posted-shipment list/detail and source/customer navigation, extending the existing fulfillment history view. Read immutable posted snapshots and exact finite projections; Ready to ship queues remain source-state reads and do not create shipment stubs. | P07-S02-T004-AC-001, P07-S02-T004-AC-002, P07-S02-T004-AC-003 | T005 can link actual accepted detail/source/history; T006 integrates consumed commitments/current caches and T011 verifies normal legal post-ship archive snapshots. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T002 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T003 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Record source and current UI/read evidence; later legal zero/archived-history roundtrip T011 and full browser/AT/workload T010/T012 remain explicit.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T004-AC-001 | Actual posted history/query semantics: Normal multiple posted shipments and exact reference/customer/warehouse/source-SO/date/page variants | Only authorized actual posted records, stable posted-at order and full finite meta/defaults/empty-page semantics; no queue stubs/tracking query/foreign joins | FR-FUL-004; D20 §10; D30 §5 | P07-S02-T004-VERIFY-001 |
| P07-S02-T004-AC-002 | Complete retained record and links: Normal shipment with recorded destination/price/unit/bin; lawful subsequent master/default/address changes | Immutable recorded facts/nullable tracking/actor/time and SO/customer/movement/operation lineage remain readable, current labels separate; required success links resolve | AS-009-C01/C02/C05; AS-017-C05 | P07-S02-T004-VERIFY-002 |
| P07-S02-T004-AC-003 | Immutable readable safe surface: Attempt shipment edit/delete/cancel/tracking edit/unsupported method; failed read/foreign ID | Exact30 safe denial/no business effect, no false empty/zero or raw private data; real read views accessible, tracking display inert | BR-018; NFR-003/009/017; D30 | P07-S02-T004-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T004-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T004-AC-001; FR-FUL-004; D20 §10; D30 §5 | Direct API + real normal browser History filtering. Run-owned isolated synthetic context at required actual layer. | Only authorized actual posted records, stable posted-at order and full finite meta/defaults/empty-page semantics; no queue stubs/tracking query/foreign joins | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T004-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T004-AC-002; AS-009-C01/C02/C05; AS-017-C05 | Independent original snapshot/API/browser comparison. Run-owned isolated synthetic context at required actual layer. | Immutable recorded facts/nullable tracking/actor/time and SO/customer/movement/operation lineage remain readable, current labels separate; required success links resolve | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T004-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T004-AC-003; BR-018; NFR-003/009/017; D30 | API methods/scope negative and actual read-state/UI checks. Run-owned isolated synthetic context at required actual layer. | Exact30 safe denial/no business effect, no false empty/zero or raw private data; real read views accessible, tracking display inert | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T004; P07-S02-T004-AC-001, P07-S02-T004-AC-002, P07-S02-T004-AC-003; P07-S02-T004-VERIFY-001, P07-S02-T004-VERIFY-002, P07-S02-T004-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | FR-FUL-004; FR-SAL-004; BR-006/018/019; NFR-003/006/009/017; AS-009-C01/C02/C05; AS-017-C05; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned deliver immutable shipment history and linked record screens | P07-S02-T004-AC-001, P07-S02-T004-AC-002, P07-S02-T004-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T005 can link actual accepted detail/source/history; T006 integrates consumed commitments/current caches and T011 verifies normal legal post-ship archive snapshots. | NOT STARTED; no earned P07 runtime capability | P07-S02-T004; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T005

**Deliver full shipment review, tracking and safe dispatch consumer**

- [ ] P07-S02-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate the normal Picked full-shipment review and optional business tracking with actual protected posting/history/accepted lookup and shared operation coordinator. Qualify current per-consumer safety before enabling Confirm shipment.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver full shipment review, tracking and safe dispatch consumer | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-003/004; BR-011/023; NFR-006/007/008; AS-006-C04; AS-005; AS-017-C07-C10 |
| Outside/current-to-later boundary | T006 completes all affected current read/cache/history consumers; T007-T012 qualify actual shipping-specific races/recovery/security/browser/conservation before sprint/phase exit. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003/004; BR-011/023; NFR-006/007/008; AS-006-C04; AS-005; AS-017-C07-C10 | D20 §§6/9/11; D07/08/13/26/27/28; D30 §§1-6/10/13-14; D31 §16; P07-GATE-005/006; SG-04 | Integrate the normal Picked full-shipment review and optional business tracking with actual protected posting/history/accepted lookup and shared operation coordinator. Qualify current per-consumer safety before enabling Confirm shipment. | P07-S02-T005-AC-001, P07-S02-T005-AC-002, P07-S02-T005-AC-003 | T006 completes all affected current read/cache/history consumers; T007-T012 qualify actual shipping-specific races/recovery/security/browser/conservation before sprint/phase exit. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T003 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T004 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| SG-04; P07-GATE-005/006; this normal action consumer | before action | Actual source/API/accepted result/detail/history/lookup/minimal marker/frozen original tracking/current security/outcome qualifies before enabled form dispatch | NOT RUN | Consumer qualification earned while developing in isolated normal composition; T008 broader tests still required for exit | No fake success/new key/automatic queue/persistent private body/unsafe temporary admission |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
8. Record per-consumer gate evidence, actual link/call/state behavior and remaining T007/T008/T009/T010 required qualification; no separate physical/carrier side effect in retry callback.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T005-AC-001 | Complete normal full review and optional tracking: Normal Picked source with absent business tracking or valid supplied text, explicit review/submit | Exact full source read-only, null/supplied wire correct; accepted one201 result/actual detail/source links and full stock effect once; no partial input/repricing/resnapshot/carrier behavior | AS-006-C04; D20 §6; D30 §10 | P07-S02-T005-VERIFY-001 |
| P07-S02-T005-AC-002 | Original revision/body and safe admission: Dirty tracking plus background refetch/stale source/duplicate click/offline/reconnect | No silent overwrite/rebase/auto dispatch; original reviewed revision/key/body preserved, current actual source/API/marker/security/lookup/outcome qualified before enabled submit | P07-GATE-005/006; SG-04; AS-017-C07/C08 | P07-S02-T005-VERIFY-002 |
| P07-S02-T005-AC-003 | Accepted, uncertain and close outcomes: Actual acceptance with refresh failure, lost response, close/unmount/reload/body loss | Known acceptance before refresh, correct historical summary/current source; uncertainty survives and rechecks safely, lost body not reconstructed/new-key guessed; no repeat physical dispatch/return or false rollback | AS-005; AS-017-C07-C10; V34-19 | P07-S02-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T005-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T005-AC-001; AS-006-C04; D20 §6; D30 §10 | Actual normal browser/network/API and independent source/effect read. Run-owned isolated synthetic context at required actual layer. | Exact full source read-only, null/supplied wire correct; accepted one201 result/actual detail/source links and full stock effect once; no partial input/repricing/resnapshot/carrier behavior | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T005-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T005-AC-002; P07-GATE-005/006; SG-04; AS-017-C07/C08 | Actual browser controlled network/refetch/storage cases. Run-owned isolated synthetic context at required actual layer. | No silent overwrite/rebase/auto dispatch; original reviewed revision/key/body preserved, current actual source/API/marker/security/lookup/outcome qualified before enabled submit | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T005-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T005-AC-003; AS-005; AS-017-C07-C10; V34-19 | Actual normal browser/result/journal/source integration; T008 full matrix. Run-owned isolated synthetic context at required actual layer. | Known acceptance before refresh, correct historical summary/current source; uncertainty survives and rechecks safely, lost body not reconstructed/new-key guessed; no repeat physical dispatch/return or false rollback | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T005; P07-S02-T005-AC-001, P07-S02-T005-AC-002, P07-S02-T005-AC-003; P07-S02-T005-VERIFY-001, P07-S02-T005-VERIFY-002, P07-S02-T005-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | FR-FUL-003/004; BR-011/023; NFR-006/007/008; AS-006-C04; AS-005; AS-017-C07-C10; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned deliver full shipment review, tracking and safe dispatch consumer | P07-S02-T005-AC-001, P07-S02-T005-AC-002, P07-S02-T005-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006 completes all affected current read/cache/history consumers; T007-T012 qualify actual shipping-specific races/recovery/security/browser/conservation before sprint/phase exit. | NOT STARTED; no earned P07 runtime capability | P07-S02-T005; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T006

**Integrate consumed commitments and historical source consumers**

- [ ] P07-S02-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Complete actual Shipped source, consumed reservation, shipment/physical history and customer/order/context readers with the correct cache invalidation. Preserve accepted pick/ship historical meaning separately from current terminal source and immutable snapshots.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate consumed commitments and historical source consumers | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-SAL-003/004 completion contribution; FR-FUL-004; BR-006/018/019; NFR-009/017; AS-009-C01/C02/C05; AS-017-C05 |
| Outside/current-to-later boundary | T007/T008 consume actual terminal source for fault/race/recovery; T011 current zero/archive/history and T012 full phase/M3 contribution remain required. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003/004 completion contribution; FR-FUL-004; BR-006/018/019; NFR-009/017; AS-009-C01/C02/C05; AS-017-C05 | D15/17/19/20 §§10-12; D29 §§7.2/9/13; D30 finite source/event/result/movement queries; D07 invalidation | Complete actual Shipped source, consumed reservation, shipment/physical history and customer/order/context readers with the correct cache invalidation. Preserve accepted pick/ship historical meaning separately from current terminal source and immutable snapshots. | P07-S02-T006-AC-001, P07-S02-T006-AC-002, P07-S02-T006-AC-003 | T007/T008 consume actual terminal source for fault/race/recovery; T011 current zero/archive/history and T012 full phase/M3 contribution remain required. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T003 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T004 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T005 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T006-AC-001 | Actual terminal lineage and queue membership: Normal Picked full shipment | Shipped source/full original plan/stamps, own consumed rows, shipped event/shipment/physical contributions/accepted links coherent; no active queue membership or stub, retained historical pick list readable | FR-SAL-004; FR-FUL-004; AS-009-C02; D29 | P07-S02-T006-VERIFY-001 |
| P07-S02-T006-AC-002 | Truthful affected cache invalidation: Known accepted shipment then normal refresh or injected read failure | Actual source/customer/stock/commitment/movement/history contexts refresh; acceptance survives read failure and failed read not zero; no optimistic decrement or incomplete page sum | D07; NFR-017; AS-017-C05 | P07-S02-T006-VERIFY-002 |
| P07-S02-T006-AC-003 | Historical result versus current state: Original accepted pick/ship replay after source Shipped and metadata/default changes | Original accepted summary stable/no duplicate effects or material controls; current source remains Shipped, recorded snapshots unchanged, linked history authorized and current labels supplemental | BR-006/023; AS-005; AS-009-C01/C05 | P07-S02-T006-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T006-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T006-AC-001; FR-SAL-004; FR-FUL-004; AS-009-C02; D29 | Independent real source/row/event/effect read plus actual queue/history browser. Run-owned isolated synthetic context at required actual layer. | Shipped source/full original plan/stamps, own consumed rows, shipped event/shipment/physical contributions/accepted links coherent; no active queue membership or stub, retained historical pick list readable | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T006-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T006-AC-002; D07; NFR-017; AS-017-C05 | Actual browser/network/cache and independent canonical reader checks. Run-owned isolated synthetic context at required actual layer. | Actual source/customer/stock/commitment/movement/history contexts refresh; acceptance survives read failure and failed read not zero; no optimistic decrement or incomplete page sum | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T006-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T006-AC-003; BR-006/023; AS-005; AS-009-C01/C05 | Original-key API replay plus actual source/cache/snapshot comparison. Run-owned isolated synthetic context at required actual layer. | Original accepted summary stable/no duplicate effects or material controls; current source remains Shipped, recorded snapshots unchanged, linked history authorized and current labels supplemental | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T006; P07-S02-T006-AC-001, P07-S02-T006-AC-002, P07-S02-T006-AC-003; P07-S02-T006-VERIFY-001, P07-S02-T006-VERIFY-002, P07-S02-T006-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | FR-SAL-003/004 completion contribution; FR-FUL-004; BR-006/018/019; NFR-009/017; AS-009-C01/C02/C05; AS-017-C05; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned integrate consumed commitments and historical source consumers | P07-S02-T006-AC-001, P07-S02-T006-AC-002, P07-S02-T006-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T007/T008 consume actual terminal source for fault/race/recovery; T011 current zero/archive/history and T012 full phase/M3 contribution remain required. | NOT STARTED; no earned P07 runtime capability | P07-S02-T006; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T007

**Prove atomic shipment faults and terminal race outcomes**

- [ ] P07-S02-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify every applicable shipment write boundary and real full-ship versus full-return cancellation/duplicate-shipment contention on an isolated replica set. Assert one coherent consume-or-release winner and rollback without stock/history repair.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Prove atomic shipment faults and terminal race outcomes | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | BR-011/012/018/019/021/022/023/025; NFR-005/012; AS-006-C05/C06; AS-005; V31-01/05/07; V34-21 |
| Outside/current-to-later boundary | T008 extends real driver/commit/response uncertainty and original-key recovery; T009 qualifies current access/master/plan/demo consumers without assuming these tests cover future transfer/count producers. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-011/012/018/019/021/022/023/025; NFR-005/012; AS-006-C05/C06; AS-005; V31-01/05/07; V34-21 | D20 §§7-9; D31 §§4-8/10.3/10.4/14-18; D34 fault/overlap procedures; P07-V08/V10/V11 | Qualify every applicable shipment write boundary and real full-ship versus full-return cancellation/duplicate-shipment contention on an isolated replica set. Assert one coherent consume-or-release winner and rollback without stock/history repair. | P07-S02-T007-AC-001, P07-S02-T007-AC-002, P07-S02-T007-AC-003 | T008 extends real driver/commit/response uncertainty and original-key recovery; T009 qualifies current access/master/plan/demo consumers without assuming these tests cover future transfer/count producers. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T003 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T005 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T006 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/sales.shipment.test.ts; sales.cancel.test.ts; backend/tests/support/ | Planned targeted actual race/fault cases over existing safe real harness | Constructor-injected failpoints/barriers and coherent independent pre/post reads | No public fail header/route or fabricated state |
| backend/src/modules/sales/; inventory/Core/current control owners | Actual normal posting/cancel/action services required | Fix genuine guard/session/CAS/constraint/order/effect defects in owner | No alternate test writer or partial duplicate skip |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Build every positive fixture through normal legal stock/confirmation/S01 pick. Use full valid Picked return intent through same cancellation owner; no physically impossible source state or fake active row.
2. Inject actual failures after each applicable genuine user/workspace/master/use/balance control, first/later H/R row, reservation terminal, shipment, source, movement, event and accepted-operation write and before commit. Definite abort must restore all tentative facts, not merely H/R.
3. Exercise same-key and different-key concurrent ship and real ship-versus-Picked-return cancellation A-first/B-first and true overlap; barriers before serialized genuine gate. Repeat critical true-overlap tests at least10 fresh fixtures under D34.
4. Assert ship winner H6/R2/A4/O1 consumed/O2 active/one shipment-negative4; cancel winner H10/R2/A8/O1 released/O2 active/no shipment-negative contribution. Source/event/identity/status/stamps agree with exactly one accepted terminal outcome.
5. Verify no mixed released/consumed rows, duplicate movement/shipments/events/accepted alias, orphan identity or shipped-order cancellation/new-key repeated terminal effect. Existing own protected stock cannot be spent by another current action.
6. Run legally possible current master/admission/other-stock contenders at required scope with T009, and preserve software-versus-human physical handling limitation. Fix actual defects, rerun affected checks and retain FAIL history.
7. Quiesce tracked real session/driver work before cleanup, record independent full source/effect/control evidence and leave ambiguous-commit/response-loss handling to T008 rather than inferring noncommit.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T007-AC-001 | All required definite-abort boundaries: Inject fault after each actual required write/control and before commit | No partial H/R/reservation/source/shipment/movement/event/accepted/use/control from failed attempt; earlier accepted locks/history unchanged, no cleanup repair | V31-01; BR-021; P07-V11 | P07-S02-T007-VERIFY-001 |
| P07-S02-T007-AC-002 | Duplicate single shipment: Same-key/fresh-key full shipment overlap on same normal Picked source | At most one shipment/full effect/source-event/accepted source-action; same-key replay original result, fresh key exact typed denial/no alias; own/O2 stock coherent | V31-05/07; AS-006-C05 | P07-S02-T007-VERIFY-002 |
| P07-S02-T007-AC-003 | Ship versus full-return cancellation winner: Same Picked source/current original revision, both valid intents, controlled both legal orderings and true overlap | Only full consume+Shipped or full release+Cancelled; literal independent H/R outcomes and O2 preserved; loser no new effect, no mixed terminal row or fake positive return movement | AS-006-C06; V31-07; V34-21 | P07-S02-T007-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T007-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T007-AC-001; V31-01; BR-021; P07-V11 | Real replica fault matrix and independent coherent snapshots. Run-owned isolated synthetic context at required actual layer. | No partial H/R/reservation/source/shipment/movement/event/accepted/use/control from failed attempt; earlier accepted locks/history unchanged, no cleanup repair | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T007-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T007-AC-002; V31-05/07; AS-006-C05 | Real separate-session duplicate race/index/effect counts. Run-owned isolated synthetic context at required actual layer. | At most one shipment/full effect/source-event/accepted source-action; same-key replay original result, fresh key exact typed denial/no alias; own/O2 stock coherent | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T007-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T007-AC-003; AS-006-C06; V31-07; V34-21 | Both legal orderings and≥10 critical fresh-fixture overlap runs under D34. Run-owned isolated synthetic context at required actual layer. | Only full consume+Shipped or full release+Cancelled; literal independent H/R outcomes and O2 preserved; loser no new effect, no mixed terminal row or fake positive return movement | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T007; P07-S02-T007-AC-001, P07-S02-T007-AC-002, P07-S02-T007-AC-003; P07-S02-T007-VERIFY-001, P07-S02-T007-VERIFY-002, P07-S02-T007-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | BR-011/012/018/019/021/022/023/025; NFR-005/012; AS-006-C05/C06; AS-005; V31-01/05/07; V34-21; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned prove atomic shipment faults and terminal race outcomes | P07-S02-T007-AC-001, P07-S02-T007-AC-002, P07-S02-T007-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T008 extends real driver/commit/response uncertainty and original-key recovery; T009 qualifies current access/master/plan/demo consumers without assuming these tests cover future transfer/count producers. | NOT STARTED; no earned P07 runtime capability | P07-S02-T007; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T008

**Qualify shipment accepted identity and uncertain-outcome recovery**

- [ ] P07-S02-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Exercise actual normal sales.ship key/source/digest/accepted lookup, driver/commit/response loss and full shipment client lifetimes. Qualify the real shipping consumer; inherited pick/cancel fixture checks are supporting, not a substitute for this action's actual evidence.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify shipment accepted identity and uncertain-outcome recovery | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | BR-023/025; NFR-007/008/014/016; AS-005; AS-010; AS-017-C07-C10; V31-05/06/16; V34-19/21 |
| Outside/current-to-later boundary | T009/T010 qualify current security and required native browser/AT consumers; actual later host/proxy/election/restore qualification stays P13. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023/025; NFR-007/008/014/016; AS-005; AS-010; AS-017-C07-C10; V31-05/06/16; V34-19/21 | D07/13; D29 §13; D30 §§3/10/13-14; D31 §§5-8/14-18; D34 §10; SG-04 | Exercise actual normal sales.ship key/source/digest/accepted lookup, driver/commit/response loss and full shipment client lifetimes. Qualify the real shipping consumer; inherited pick/cancel fixture checks are supporting, not a substitute for this action's actual evidence. | P07-S02-T008-AC-001, P07-S02-T008-AC-002, P07-S02-T008-AC-003, P07-S02-T008-AC-004 | T009/T010 qualify current security and required native browser/AT consumers; actual later host/proxy/election/restore qualification stays P13. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T003 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T005 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T006 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T007 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/sales.shipment.test.ts; backend/tests/support/ | Planned source-specific driver/session/response faults | Actual persisted ship key/digest/source/effect/current lookup and retry budget evidence | No fake accepted summary or absent-result rollback inference |
| frontend/src/ shared coordinator/access/query owners; frontend/src/features/sales/ | Reuse actual T005/source action consumer | Original memory tracking/body, minimal marker/no queue/lookup/epoch/close/accepted-refresh integration | No private tracking/address/body storage or replacement key |
| tests/e2e/; frontend/tests/ | Planned actual shipping lifetime/unknown cases | Normal source/API/result/lookup/storage/network/context scenarios | No physical/carrier side effect inside repeated callbacks |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use actual normal full shipment for accepted old-revision replay, same-key overlap/restart/response loss and changed source/revision/tracking conflicts. Semantic body/source digest exact per31; recorded accepted summary stable and distinct from current source DTO.
2. Exercise matching accepted preflight before new state/master/revision checks, mandatory current gated recheck and abort-provisional-control/fresh-authorized-primary-majority reconfirm behavior. Replay creates no new control/material/effect writes.
3. Exercise genuine transient definite-abort body retry, UnknownTransactionCommitResult/network/response ambiguity, delay/evidence outage/budget exhaustion/late work. Respect shared8s/at most3 bodies and3 commit calls per transaction,2s server commit cap,15s response limit/commit-start remaining time and exact jitter/driver contracts. After commit may be sent, no fresh speculative body.
4. Qualify actual minimal stockroom.operations.v1 marker before dispatch, exact closed fields/20 unresolved per tab/2KiB UTF-8 each. No tracking/address/quantities/body/response DTO/token/digest persists; corrupt/full/unavailable storage blocks new required dispatch without silent aged/foreign eviction, safe reads remain.
5. Exercise freeze above route/dialog, explicit same-key replay only surviving exact memory body/current security, reload losing it, bounded read-only lookups1/2/4/8 respecting Retry-After/stops and explicit bounded recheck. Missing/404/later401/403/422/stale/rolledBack/notAdmitted cannot prove original no-effect.
6. Exercise accepted-before-refresh, close/Escape/Fetch abort/unmount, logout/relogin/private-demo-private/pageshow/focus/reconnect and late old-epoch result/error. No source overwrite/toast/nav/cache leak/automatic queued posting or blind repeat physical shipment/return.
7. Track actual driver work through quiescence before cleanup and record unknown intent honestly; local process restart not native host/election/backup/restore/lost-tail proof. Fix/retest actual owner defects and bind exact current action evidence.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T008-AC-001 | Source-bound accepted replay/conflict: Actual accepted normal ship, original old revision/key replay and changed source/revision/tracking intent | Original bounded accepted result/Location/source IDs stable with no second deduction/shipment/event/control; semantic conflict exact safe response, no stored payload/digest disclosure | AS-005; V31-05; D29 §13/D31 | P07-S02-T008-VERIFY-001 |
| P07-S02-T008-AC-002 | Driver/commit uncertainty: Genuine permitted body/commit/response failure and budget/evidence outage | Only allowed definite body retry or same-session commit recovery; no new body/key after ambiguity, missing evidence unresolved terminal=false; accepted facts conserved and late resources owned | V31-06; V34-21; D31 selected profile | P07-S02-T008-VERIFY-002 |
| P07-S02-T008-AC-003 | Journal/body loss and bounded recovery: Quota/corrupt/unavailable/capacity, close/reload loses original tracking body, absent/unavailable lookup | Required closed safe marker before network/new-action blocking; exact read-only bounded lookup/stop/recheck and original-memory explicit replay only; no reconstruct/private payload store/queue | D07/13/30/31; V31-16; V34-19 | P07-S02-T008-VERIFY-003 |
| P07-S02-T008-AC-004 | Acceptance, current epoch and physical handling: Accepted with refresh loss, access retirement/delayed callback/offline reconnect | Accepted recorded first/current source separate; no retired disclosure/toast/nav/queued dispatch, no false rollback/physical resend/return/new-key instruction; later denial not original outcome proof | AS-010; AS-017-C07-C10; V34-19 | P07-S02-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T008-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T008-AC-001; AS-005; V31-05; D29 §13/D31 | Real persisted API/replica and current source/history browser. Run-owned isolated synthetic context at required actual layer. | Original bounded accepted result/Location/source IDs stable with no second deduction/shipment/event/control; semantic conflict exact safe response, no stored payload/digest disclosure | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T008-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T008-AC-002; V31-06; V34-21; D31 selected profile | Real driver/session/fault/timing and primary-majority accepted/source evidence. Run-owned isolated synthetic context at required actual layer. | Only allowed definite body retry or same-session commit recovery; no new body/key after ambiguity, missing evidence unresolved terminal=false; accepted facts conserved and late resources owned | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T008-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T008-AC-003; D07/13/30/31; V31-16; V34-19 | Actual normal shipping browser/storage/network/result cases. Run-owned isolated synthetic context at required actual layer. | Required closed safe marker before network/new-action blocking; exact read-only bounded lookup/stop/recheck and original-memory explicit replay only; no reconstruct/private payload store/queue | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T008-VERIFY-004 — PLANNED; inspect actual test/script/target before execution | P07-S02-T008-AC-004; AS-010; AS-017-C07-C10; V34-19 | Actual browser late response/current-retired scope and safe-close matrix. Run-owned isolated synthetic context at required actual layer. | Accepted recorded first/current source separate; no retired disclosure/toast/nav/queued dispatch, no false rollback/physical resend/return/new-key instruction; later denial not original outcome proof | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T008; P07-S02-T008-AC-001, P07-S02-T008-AC-002, P07-S02-T008-AC-003, P07-S02-T008-AC-004; P07-S02-T008-VERIFY-001, P07-S02-T008-VERIFY-002, P07-S02-T008-VERIFY-003, P07-S02-T008-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | BR-023/025; NFR-007/008/014/016; AS-005; AS-010; AS-017-C07-C10; V31-05/06/16; V34-19/21; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned qualify shipment accepted identity and uncertain-outcome recovery | P07-S02-T008-AC-001, P07-S02-T008-AC-002, P07-S02-T008-AC-003, P07-S02-T008-AC-004 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T009/T010 qualify current security and required native browser/AT consumers; actual later host/proxy/election/restore qualification stays P13. | NOT STARTED; no earned P07 runtime capability | P07-S02-T008; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T009

**Qualify shipment scope, current eligibility and historical access**

- [ ] P07-S02-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify actual shipment reads/writes/source/effect/result joins under current private authority, genuine master/stock/admission controls, both core plans and fixed demo denial. Preserve authorized immutable historical access after legitimate archive/plan changes without admitting new stock through stale masters.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify shipment scope, current eligibility and historical access | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | NFR-003/004/005; BR-020/022/024; AS-010-C01-C06; AS-009-C06; V31-11/13; V34-19/21 |
| Outside/current-to-later boundary | T010/T011 qualify current full matrix/history and actual legal post-ship archive; future public sample/plan UI/production host remain their owners. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-003/004/005; BR-020/022/024; AS-010-C01-C06; AS-009-C06; V31-11/13; V34-19/21 | D12/13/14-16/19/20/24/25; D29 controls; D30 §§3/10/13-15; D31 genuine current boundary and §10.3/10.4 | Verify actual shipment reads/writes/source/effect/result joins under current private authority, genuine master/stock/admission controls, both core plans and fixed demo denial. Preserve authorized immutable historical access after legitimate archive/plan changes without admitting new stock through stale masters. | P07-S02-T009-AC-001, P07-S02-T009-AC-002, P07-S02-T009-AC-003, P07-S02-T009-AC-004 | T010/T011 qualify current full matrix/history and actual legal post-ship archive; future public sample/plan UI/production host remain their owners. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T003 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T004 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T005 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T006 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/; current auth/workspace/master/inventory/operation public interfaces | Actual source/action/read/lookup consumers required | Trusted workspace/parent/own-set/current security and genuine eligibility/stock controls | Key/ID/client workspace never authority |
| backend/tests/integration/; tests/e2e/ | Planned two-workspace/plan/demo/control/lifetime cases | Direct protected API, fixed finite demo reads and actual browser/cache/context | No live private data/CSRF/session payload in evidence |
| frontend/src/ current access/query/coordinator owners; sales/history feature | Actual private/demo epoch consumers | Current source/result/read/cache/form visibility and retired response suppression | No owner cookie elevating demo |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use isolated synthetic private sessions/workspaces through actual owner/provisioning contract. Exercise foreign SO/shipment/allocation/reservation/customer/bin/product/movement/event/result lookups and same-workspace wrong-parent cases under exact30 classification without echoing values.
2. Test current missing/expired/rotated/disabled access, origin/CSRF, strict method/body/schema boundaries and protected source-bound operation lookup; current key possession cannot disclose private result.
3. Verify actual normal ship/history on Starter and Pro, no core fulfillment Pro gate. Fixed demo projection only explicit GET/HEAD surface; recognized ship/cancel/edit/export/result mutations deny even with owner cookie/CSRF and guessed private selectors.
4. Contend actual genuine user/workspace/customer/product/unit/location/source/balance controls in canonical order with legally possible current writers. Active commitments/stock may themselves block archive: assert lawful blocker, not impossible archive-first success.
5. Coordinate with T011 normal post-ship clearance/archive proof. New ship requires eligible same-scope masters; original accepted replay remains historical/current-authorized before new-state/archive gates; historical labels/snapshots and links retained after legitimate archive/plan change.
6. Preserve S01 same-scope cancellation cleanup exception but do not apply it to a new shipment. Test lifecycle consistency including no new Shipped cancel and no foreign/approximate own-set consumption.
7. Exercise actual private/demo/access epoch transition, current result denial/late response/cache/toast/navigation. Record local security scope; actual release HTTPS proxy/cookie/multi-member target remains separately qualified.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T009-AC-001 | Current scoped source/effect/result security: Two private workspaces and expired/disabled/foreign/wrong-parent/current CSRF/origin inputs | Exact safe denial/status/context without foreign values or effect; every linked join/result scoped, current key/ID not authorization | AS-010-C01-C06; D13/30 | P07-S02-T009-VERIFY-001 |
| P07-S02-T009-AC-002 | Both-plan and fixed demo boundary: Normal Starter/Pro full shipment/history; demo ship/cancel/result attempt with owner cookie/CSRF | Core private fulfillment works both; demo mutation denied and finite fixed reads disclose no private source/result/raw tracking/address/contact projection | D24/25/30; V31-13 | P07-S02-T009-VERIFY-002 |
| P07-S02-T009-AC-003 | Genuine admission and legal archive ordering: Legally possible current admission/master/stock overlap; incompatible active-stock archive attempt | Real controls/current own-state checks prevent stale/orphan effect, archive lawful blocker enforced; no free-stock substitute/cleanup exception for new ship; T011 closes valid post-ship archive branch | BR-020/024; AS-009-C06; V31-11 | P07-S02-T009-VERIFY-003 |
| P07-S02-T009-AC-004 | Historical acceptance versus current access epoch: Original accepted ship replay after legal master/plan change; retired scope delayed result | Historical immutable result read under current authorized session without new effect, new ship still lifecycle-gated; retired DTO/form/cache/toast/nav blocked and later denial not original rollback proof | BR-023; D07/13/31; V34-19 | P07-S02-T009-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T009-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T009-AC-001; AS-010-C01-C06; D13/30 | Direct API and actual private browser/cache/lookup checks. Run-owned isolated synthetic context at required actual layer. | Exact safe denial/status/context without foreign values or effect; every linked join/result scoped, current key/ID not authorization | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T009-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T009-AC-002; D24/25/30; V31-13 | Real normal plan/API/finite demo consumer matrix. Run-owned isolated synthetic context at required actual layer. | Core private fulfillment works both; demo mutation denied and finite fixed reads disclose no private source/result/raw tracking/address/contact projection | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T009-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T009-AC-003; BR-020/024; AS-009-C06; V31-11 | Real replica/guard/control inspection and valid overlap, anomaly vectors labeled separately. Run-owned isolated synthetic context at required actual layer. | Real controls/current own-state checks prevent stale/orphan effect, archive lawful blocker enforced; no free-stock substitute/cleanup exception for new ship; T011 closes valid post-ship archive branch | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T009-VERIFY-004 — PLANNED; inspect actual test/script/target before execution | P07-S02-T009-AC-004; BR-023; D07/13/31; V34-19 | Actual normal API/history/epoch/browser and T011 archive integration. Run-owned isolated synthetic context at required actual layer. | Historical immutable result read under current authorized session without new effect, new ship still lifecycle-gated; retired DTO/form/cache/toast/nav blocked and later denial not original rollback proof | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T009; P07-S02-T009-AC-001, P07-S02-T009-AC-002, P07-S02-T009-AC-003, P07-S02-T009-AC-004; P07-S02-T009-VERIFY-001, P07-S02-T009-VERIFY-002, P07-S02-T009-VERIFY-003, P07-S02-T009-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | NFR-003/004/005; BR-020/022/024; AS-010-C01-C06; AS-009-C06; V31-11/13; V34-19/21; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned qualify shipment scope, current eligibility and historical access | P07-S02-T009-AC-001, P07-S02-T009-AC-002, P07-S02-T009-AC-003, P07-S02-T009-AC-004 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T010/T011 qualify current full matrix/history and actual legal post-ship archive; future public sample/plan UI/production host remain their owners. | NOT STARTED; no earned P07 runtime capability | P07-S02-T009; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T010

**Verify shipment screens across current browser and assistive matrix**

- [ ] P07-S02-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify actual full shipment review/tracking/accepted-or-unknown feedback, posted history/detail and affected source/customer/return navigation under the required current browser, responsive, keyboard and assistive settings.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify shipment screens across current browser and assistive matrix | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | NFR-006/007/008/018; AS-017-C01/C05/C07-C10; AS-006-C04; V34-10/19 |
| Outside/current-to-later boundary | T011/T012 use current actual UI/read evidence; later system/production-native/host/restore acceptance remains separate. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/008/018; AS-017-C01/C05/C07-C10; AS-006-C04; V34-10/19 | D08/26/27/28; D20 §§6/9-11; D34 current browser/AT/viewport/style matrix; P07-V17 | Qualify actual full shipment review/tracking/accepted-or-unknown feedback, posted history/detail and affected source/customer/return navigation under the required current browser, responsive, keyboard and assistive settings. | P07-S02-T010-AC-001, P07-S02-T010-AC-002, P07-S02-T010-AC-003 | T011/T012 use current actual UI/read evidence; later system/production-native/host/restore acceptance remains separate. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T004 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T005 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T006 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T008 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T009 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/sales/; frontend/src/features/sales/; shared tokens/components/form/status/dialog owners | Actual normal source/history/review and S01 cancel links required | Fix complete review/form/error/status/focus/close/dirty/refetch/responsive behavior in owners | No copied palette/gallery or new state store |
| tests/e2e/; frontend/tests/; existing Evidence policy | Planned actual browser journeys and native/manual observations | Automation plus keyboard/NVDA/contrast/reflow/touch-emulation evidence | Each layer and actual target labeled, no static visual claim |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify actual current stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit access per34. Use run-owned normal sources and actual target revisions; unavailable required current branch remains NOT RUN.
2. Run real complete null/supplied/invalid tracking review, dirty refetch/stale original revision, duplicate guard, full acceptance with detail/source/history, rejected/unavailable/unknown/accepted-refresh-failed/close/reload and safe return-cancel/current terminal links.
3. Exercise keyboard-only full bounded100-line/200-allocation review and history tables, route/title/heading focus, dialog trap/return/Escape/Close, error-summary/field links, disabled reasons, one live status announcement and no refetch focus theft.
4. Verify applicable320×800,390×844,768×1024,1024×768,1440×900; every changed screen390/1440. Touch Chromium/WebKit390 portrait/landscape labeled emulation, all quantities/destination context/history links reachable.
5. Perform actual NVDA+Edge and selected contrast,200% text zoom,320CSS-pixel reflow,text spacing,forced-colors/reduced-motion checks. Tracking remains inert plain text; success says accepted dispatch, not delivery/carrier result.
6. Confirm physical handling warning and safe uncertain outcome never direct resend/return/new key; Close not business cancel. Record actual safe observations/visual support and fix/rerun affected failures.
7. Bind exact current per-screen/layer results and missing target limitations, no wholesale P12 deferral or DOM/screenshot-only/native/emulation conflation.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T010-AC-001 | Actual normal meaningful states: Real full review/tracking/history/source/customer flows with controlled read/action faults | Complete exact source context/review and actionable loading/empty/error/stale/accepted/unknown/refresh-failed; dirty input preserved and tracking inert; actual success links usable | AS-017 relevant children; D20 §§6/9-11 | P07-S02-T010-VERIFY-001 |
| P07-S02-T010-AC-002 | Keyboard/assistive review and recovery: Keyboard-only plus actual NVDA+Edge error/dialog/accepted/unknown/history flow | Names/order/focus/route/dialog return/error summaries/one status announcement and safe source recovery pass; full bounded review reachable, no false delivery/rollback/physical resend | NFR-006; D08/27/28/34 | P07-S02-T010-VERIFY-002 |
| P07-S02-T010-AC-003 | Responsive/style/current target scope: Required applicable viewports, touch emulation and contrast/text/reflow/spacing/forced-colors/reduced-motion | No lost quantity/context/control/status/link, recorded actual target/layer; missing current required check remains open, native manual distinguished from emulation | AS-017-C07-C10; D34 matrix | P07-S02-T010-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T010-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T010-AC-001; AS-017 relevant children; D20 §§6/9-11 | Actual normal browser matrix and network/source assertions. Run-owned isolated synthetic context at required actual layer. | Complete exact source context/review and actionable loading/empty/error/stale/accepted/unknown/refresh-failed; dirty input preserved and tracking inert; actual success links usable | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T010-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T010-AC-002; NFR-006; D08/27/28/34 | Actual keyboard and AT observations, automation supporting. Run-owned isolated synthetic context at required actual layer. | Names/order/focus/route/dialog return/error summaries/one status announcement and safe source recovery pass; full bounded review reachable, no false delivery/rollback/physical resend | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T010-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T010-AC-003; AS-017-C07-C10; D34 matrix | Actual browser/native/manual checks plus labeled emulation. Run-owned isolated synthetic context at required actual layer. | No lost quantity/context/control/status/link, recorded actual target/layer; missing current required check remains open, native manual distinguished from emulation | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T010; P07-S02-T010-AC-001, P07-S02-T010-AC-002, P07-S02-T010-AC-003; P07-S02-T010-VERIFY-001, P07-S02-T010-VERIFY-002, P07-S02-T010-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | NFR-006/007/008/018; AS-017-C01/C05/C07-C10; AS-006-C04; V34-10/19; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned verify shipment screens across current browser and assistive matrix | P07-S02-T010-AC-001, P07-S02-T010-AC-002, P07-S02-T010-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011/T012 use current actual UI/read evidence; later system/production-native/host/restore acceptance remains separate. | NOT STARTED; no earned P07 runtime capability | P07-S02-T010; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T011

**Prove zero identity, legal archive and retained shipment history**

- [ ] P07-S02-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Use actual complete shipping to establish durable zero balance/first-use behavior, fresh-key opening exclusion and legitimate post-ship master/location archive history. This closes branches S01 could not qualify without a physical shipment producer.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Prove zero identity, legal archive and retained shipment history | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-INV-004 supporting; FR-FUL-004; BR-006/018/020/025; AS-009-C01/C02/C05/C06; AS-016 supporting; V31-09/11; V34-13 |
| Outside/current-to-later boundary | T012 aggregates independent stock/read/proposal scope; P09 actual count freshness/floor and P12 complete seed/system remain separate. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-004 supporting; FR-FUL-004; BR-006/018/020/025; AS-009-C01/C02/C05/C06; AS-016 supporting; V31-09/11; V34-13 | D14-17/19/20/29/31 firstUse/zero/archive/history; normal internal opening contract; P07-V15; S01-T012 remaining branches | Use actual complete shipping to establish durable zero balance/first-use behavior, fresh-key opening exclusion and legitimate post-ship master/location archive history. This closes branches S01 could not qualify without a physical shipment producer. | P07-S02-T011-AC-001, P07-S02-T011-AC-002, P07-S02-T011-AC-003 | T012 aggregates independent stock/read/proposal scope; P09 actual count freshness/floor and P12 complete seed/system remain separate. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T003 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T004 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T006 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T009 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ stock/opening/sales/archive cases; tests/fixtures/ | Planned actual normal cross-owner producer checks | Guarded opening→normal confirm/pick/ship→zero→reopening exclusion and lawful archive/history | No raw H/R/firstUse reset or public opening route |
| backend/src/modules/inventory/ canonical balance/opening/operation public interfaces | Models present, actual P04 guarded internal opening required | Preserve canonical zero/firstUse/unit/currency/history and original accepted identity | No deletion/recreate/repair as test or application workflow |
| backend/src/modules/products/; customers/; warehouses/; sales/ current guarded services/readers | Actual normal owners prerequisite when exercising archival branch | Real archive predicates and retained source/shipment/product/bin/customer links | One owner each; no direct archive status patch |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Produce normal guarded opening4/confirm4/pick4/ship4 at a legal single balance. Independently assert H0/R0/A0, same durable canonical balance/firstUse/unit lock/currency lock and retained source/consumed reservations/movements/accepted history.
2. Before legitimate archive, invoke normal guarded internal fresh-key opening on same used zero tuple; require rejection/no stock effect. Replay original accepted opening under its current-authorized internal contract returns original accepted result and never replenishes4.
3. Show active stock/own commitments correctly block incompatible archive before shipping. After normal full shipment and no other stock/commitments/open operations/child blockers, archive bin then parent warehouse/product/customer only in lawful domain order and conditions.
4. Read authorized historical source/shipment/pick-list/customer/product/bin/movement/accepted links after legitimate archive and plan changes. Retain recorded names/unit/prices/address/bin/tracking/actor/time, no live-default resnapshot or history deletion.
5. Exercise permitted archive/use/current mutation ordering under actual owner controls; impossible successful active-commitment archive remains labeled negative, no raw row clearing or impossible normal workflow.
6. Verify affected API/browser historical navigation and source readers; fix actual owner predicate/history defects within authorized scope and record exact normal fixture/evidence.
7. Keep full seed idempotency/count-floor/review/generation/restore and all other durable-first-row branches open with P09/P12/P13; this check proves selected actual zero/shipment branches only.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T011-AC-001 | Normal full shipment to durable zero: Guarded opening4→confirm4→pick4→ship4 | H0/R0/A0, same balance identity/firstUse/unit/currency locks and consumed/source/physical/event/accepted history retained; no row deletion/recreation or lock reset | V31-09 applicable branch; P07-V15 | P07-S02-T011-VERIFY-001 |
| P07-S02-T011-AC-002 | No fresh opening at previously used zero: Fresh internal opening key after normal zero, then original accepted opening replay | New reopening rejected without effects; original accepted result stable with no replenishment/extra operation/movement; no public opening endpoint | FR-INV-004; BR-018/025; D31 opening | P07-S02-T011-VERIFY-002 |
| P07-S02-T011-AC-003 | Legitimate archive and retained lineage: Normal active commitment archive attempt then zero/no other blockers and lawful bin/warehouse/master archive | Correct blocker before eligibility, legal guarded archive afterward; immutable shipment/source/customer/product/bin/movement/accepted history remains readable without active substitution | AS-009-C01/C02/C05/C06; V31-11 | P07-S02-T011-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T011-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T011-AC-001; V31-09 applicable branch; P07-V15 | Real normal producer/coherent independent identity/stock snapshot. Run-owned isolated synthetic context at required actual layer. | H0/R0/A0, same balance identity/firstUse/unit/currency locks and consumed/source/physical/event/accepted history retained; no row deletion/recreation or lock reset | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T011-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T011-AC-002; FR-INV-004; BR-018/025; D31 opening | Actual guarded internal operator/service harness in isolated owned target. Run-owned isolated synthetic context at required actual layer. | New reopening rejected without effects; original accepted result stable with no replenishment/extra operation/movement; no public opening endpoint | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T011-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T011-AC-003; AS-009-C01/C02/C05/C06; V31-11 | Normal owner APIs/real replica plus actual history/browser links. Run-owned isolated synthetic context at required actual layer. | Correct blocker before eligibility, legal guarded archive afterward; immutable shipment/source/customer/product/bin/movement/accepted history remains readable without active substitution | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T011; P07-S02-T011-AC-001, P07-S02-T011-AC-002, P07-S02-T011-AC-003; P07-S02-T011-VERIFY-001, P07-S02-T011-VERIFY-002, P07-S02-T011-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | FR-INV-004 supporting; FR-FUL-004; BR-006/018/020/025; AS-009-C01/C02/C05/C06; AS-016 supporting; V31-09/11; V34-13; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned prove zero identity, legal archive and retained shipment history | P07-S02-T011-AC-001, P07-S02-T011-AC-002, P07-S02-T011-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T012 aggregates independent stock/read/proposal scope; P09 actual count freshness/floor and P12 complete seed/system remain separate. | NOT STARTED; no earned P07 runtime capability | P07-S02-T011; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T012

**Verify conservation, receive-to-ship prefix and bounded reads**

- [ ] P07-S02-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Independently reconcile complete physical/own reservation/source/shipment/event/result facts and required bounded query workloads. Exercise the no-opening receive-to-ship prefix when the actual P05 producer is ready, retaining exact later count/full-seed/global obligations.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify conservation, receive-to-ship prefix and bounded reads | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-003/004; FR-SAL-004; BR-001/006/011/018/019; NFR-009/012/017; AS-001-C03/C04/C07; AS-006-C04; V34-13 |
| Outside/current-to-later boundary | T013 validates actual phase/M3 contribution and downstream interfaces; P09/P10/P11/P12/P13 complete their exact integration/seed/report/host/recovery branches. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-003/004; FR-SAL-004; BR-001/006/011/018/019; NFR-009/012/017; AS-001-C03/C04/C07; AS-006-C04; V34-13 | D17/18/19/20/23/29/30/31 coherent observations; D34 independent oracles/workload; P07-V06/V07/V16/V18 | Independently reconcile complete physical/own reservation/source/shipment/event/result facts and required bounded query workloads. Exercise the no-opening receive-to-ship prefix when the actual P05 producer is ready, retaining exact later count/full-seed/global obligations. | P07-S02-T012-AC-001, P07-S02-T012-AC-002, P07-S02-T012-AC-003, P07-S02-T012-AC-004 | T013 validates actual phase/M3 contribution and downstream interfaces; P09/P10/P11/P12/P13 complete their exact integration/seed/report/host/recovery branches. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T006 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T007 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T008 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T009 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T011 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| Actual P05 normal receipt/remainder producer | before action | Specific no-opening prefix only: PO100/receive60/confirm/pick/ship30/close40 when producer ready; independent opening-based ship tests are different fixtures | NOT RUN for integrated prefix | Exact absent producer/integrated branch remains visible against phase gate/P12, not a new universal P05 prerequisite | Continue independent ready shipment checks, no opening double stock/full AS-001 completion claim |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/; tests/fixtures/; backend/tests/support/ | Planned independent literal expected fixtures and actual normal services | Full coherent H/R/active/consumed/physical/source/event/operation and no-opening prefix | Production helper/current table page not oracle |
| backend/src/modules/sales/sales.queries.ts; sales.mapper.ts; canonical inventory/customer readers | Actual normal posted histories/current data required | Measured finite projection/full matching meta/query/index/date/filter coherence | No unbounded timeline or missing-read false zero |
| P05 normal receipt/remainder services; later P09 count services | Actual P05 needed only for specific integrated prefix, not universal P07 entry; P09 later owner | PO100/receive60/confirm30/pick/ship30, optional normal remainder closure; no duplicate opening | Full count29/-1 and exact full three contributions P09/P12 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use independent coherent snapshot, not production totals, to compare all physical contributions per canonical balance and complete active own set against H/R. Include O1/O2/multi-bin/multi-product/null/supplied tracking and zero durable identity cases; R is not sum of visible page.
2. Assert O1 ship fromH10/R6/A4→H6/R2/A4 with only O1 consumed and negative4 once; original replay no change. Alternative full return branch remainsH10/R2/A8 and no physical movement. Historical snapshot/line/actor/time links explain every effect.
3. Where actual P05 is ready, construct independent no-opening PO100→receive60→confirm30→pick→ship30; assertH30/R0/A30/POopen40 and exactly+60/-30 contributions so far. Close remainder40 normally leavesH30/open0/no movement. Opening fixture cannot stand in for this no-opening prefix.
4. Record actual producer limitation if P05 prefix cannot run; keep independent P07 tests moving and map exact unqualified integrated branch to P07 phase gate/P12 owner without calling full AS-001 passed. No new blanket P05 hard entry; required current exits cannot be silently waived.
5. Measure required actual shipment history/detail/source/event/result/queue queries at documented representative data/limits/deadlines with index plans, exact literal reference/date/timezone/warehouse/customer/SO predicates and finite100/200 detail bounds. One composite response coherent snapshot, separate pages new observations.
6. Inject allowed changes between internal reads to prove coherent row/count/context/meta, not mixed snapshot; error/unavailable not zero, partial success or safe-to-archive evidence. Keep all scoped joins and checked numeric response limits.
7. Bind actual evidence/recorded workload and no-repair history; full count29/-1/three physical contributions, full D32 34accepted/30movements, report/CSV/native-host/restore remain separately unqualified until their owners run.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T012-AC-001 | Independent complete conservation: Normal own/O2/multi-bin/full shipment, alternative return and original replay | H=complete physical sum, R=complete active own sum and0<=R<=H; full source/consumed/shipment/event/result lineage stable, no pseudo pick/return movement/repair | AS-006-C04; V34-13; BR-001/011 | P07-S02-T012-VERIFY-001 |
| P07-S02-T012-AC-002 | No-opening proposal prefix: Actual P05 normal PO100/receive60→confirm/pick/ship30 and close40 where producer ready | H30/R0/A30/open40 thenopen0; exact+60/-30 only so far, pick/closure no movements; no opening double stock; missing producer precise NOT RUN not full AS-001 PASS | AS-001-C03/C04/C07; P07-V16 | P07-S02-T012-VERIFY-002 |
| P07-S02-T012-AC-003 | Bounded coherent shipment/history reads: Documented representative filters/pages/detail/event/result workload and concurrent changes between reads | Finite exact DTO/defaults/full matching meta/index/query/deadline scope measured, composite observation coherent; separate pages new observations and failed required read unavailable | D29 read indexes; D30 queries; D31 §16.1; D34 | P07-S02-T012-VERIFY-003 |
| P07-S02-T012-AC-004 | Remaining global/count/seed scope: Review current phase/conservation evidence and remaining producer map | No claim of count29/-1/full three-contribution history/34accepted30movements/report/export/native-host/restore from local shipment checks; required current gaps explicitly retained | AS-001/008/016 remaining; P07 §12 | P07-S02-T012-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T012-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T012-AC-001; AS-006-C04; V34-13; BR-001/011 | Independent coherent real DB snapshots plus API/browser authoritative readers. Run-owned isolated synthetic context at required actual layer. | H=complete physical sum, R=complete active own sum and0<=R<=H; full source/consumed/shipment/event/result lineage stable, no pseudo pick/return movement/repair | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T012-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T012-AC-002; AS-001-C03/C04/C07; P07-V16 | Actual normal P05/P06/S01/S02 isolated integration. Run-owned isolated synthetic context at required actual layer. | H30/R0/A30/open40 thenopen0; exact+60/-30 only so far, pick/closure no movements; no opening double stock; missing producer precise NOT RUN not full AS-001 PASS | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T012-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T012-AC-003; D29 read indexes; D30 queries; D31 §16.1; D34 | Actual isolated measured query/plan/observation assertions. Run-owned isolated synthetic context at required actual layer. | Finite exact DTO/defaults/full matching meta/index/query/deadline scope measured, composite observation coherent; separate pages new observations and failed required read unavailable | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T012-VERIFY-004 — PLANNED; inspect actual test/script/target before execution | P07-S02-T012-AC-004; AS-001/008/016 remaining; P07 §12 | Source/traceability/evidence boundary review. Run-owned isolated synthetic context at required actual layer. | No claim of count29/-1/full three-contribution history/34accepted30movements/report/export/native-host/restore from local shipment checks; required current gaps explicitly retained | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T012; P07-S02-T012-AC-001, P07-S02-T012-AC-002, P07-S02-T012-AC-003, P07-S02-T012-AC-004; P07-S02-T012-VERIFY-001, P07-S02-T012-VERIFY-002, P07-S02-T012-VERIFY-003, P07-S02-T012-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | FR-FUL-003/004; FR-SAL-004; BR-001/006/011/018/019; NFR-009/012/017; AS-001-C03/C04/C07; AS-006-C04; V34-13; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned verify conservation, receive-to-ship prefix and bounded reads | P07-S02-T012-AC-001, P07-S02-T012-AC-002, P07-S02-T012-AC-003, P07-S02-T012-AC-004 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T013 validates actual phase/M3 contribution and downstream interfaces; P09/P10/P11/P12/P13 complete their exact integration/seed/report/host/recovery branches. | NOT STARTED; no earned P07 runtime capability | P07-S02-T012; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T013

**Validate P07 and M3 contribution with downstream interfaces**

- [ ] P07-S02-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Validate the actual two-sprint P07 capability and consumed P06 contribution before reporting a phase/M3 handoff. Supply real shipment/consumed/history/freshness/accepted identity to later counts/dashboard/sample/system/operations consumers without requiring future consumer PASS before this producer can be implemented.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Validate P07 and M3 contribution with downstream interfaces | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | FR-FUL-001-004; FR-SAL-003/004; BR-010-012/018/019/021-023; NFR-009/018; AS-006; AS-018-C07 |
| Outside/current-to-later boundary | T014 reconciles both sprints/phase/progress/traceability/HANDOFF; actual downstream task associations remain UNBOUND until authored, no later execution/publication implied. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001-004; FR-SAL-003/004; BR-010-012/018/019/021-023; NFR-009/018; AS-006; AS-018-C07 | P07 §§8-12; master §7.8; central M3/P10-S01 dependencies; D19/20/29-32/34/37; actual S01-T013/T014 | Validate the actual two-sprint P07 capability and consumed P06 contribution before reporting a phase/M3 handoff. Supply real shipment/consumed/history/freshness/accepted identity to later counts/dashboard/sample/system/operations consumers without requiring future consumer PASS before this producer can be implemented. | P07-S02-T013-AC-001, P07-S02-T013-AC-002, P07-S02-T013-AC-003 | T014 reconciles both sprints/phase/progress/traceability/HANDOFF; actual downstream task associations remain UNBOUND until authored, no later execution/publication implied. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T007 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T008 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T009 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T010 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T011 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S02-T012 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P07-S01 and this sprint source/API/UI/test owners | Both actual sprint outcomes/evidence required | Reconcile full preparation/return/full ship/history, no separate stock/cancel engine | S01 authored task is not readiness/phase completion evidence |
| Documents/Implementation/Phase_07_Picking_and_Shipments/00_Phase_Plan.md; existing Evidence/HANDOFF/traceability owners | Existing owners; future implementation updates only | Map current phase exits, exact actual P06/M3 contribution and remaining branches | No other file written by current authoring |
| Canonical sales/inventory source/read/result public interfaces | Actual normal source/effects/current readers required | Frozen lineage/whole consumed-release rows/freshness/zero/accepted identity for later consumers | P10-S01 also needs actual P05/P08/P09, no new dependency cycle |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual S01 preparation/no-HR-change/full-return/current marker/history evidence and S02 full-own ship/single shipment/terminal race/recovery/current screens/history/zero/query results. Each applicable P07 phase exit has actual assertion/evidence, no task count shortcut.
2. Verify actual P06 complete confirmation/shortage/own cancellation prerequisite contribution before claiming M3. M3 includes P06+P07; actual P07 alone cannot pass all sales/fulfillment requirements or milestone.
3. Validate exact normal source/destination/unit/price/warehouse/bin/allocation/reservation/shipment/movement/event/accepted identity and current-vs-recorded interfaces, including ownA0/legal archive/result replay. Fix owned actual mismatches before dependent handoff.
4. Supply actual shipment/source facts to P10-S01 with central receipt/transfer/count prerequisites; to P09 real freshness/own floors; to P11/P12 canonical seed/read-only projection/full conservation; to P13 current identity/reconciliation/late work scope.
5. Preserve explicit later full no-opening count/seed/report/export/global/provider/proxy/election/native-host/custody/coherent restore/accepted lost-tail qualification and UNBOUND unauthored external atomic tasks. A local restart/replay/zero stock is not restored-tail physical no-effect proof.
6. Record actual current capability/evidence/next consumer or precise missing dependency, no future-source fabrication, seed/publication or hidden acceptance waiver. T014 closes actual records only after current required gates agree.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T013-AC-001 | Both actual P07 sprint outcomes: Review actual S01+S02 code/consumer/results against every current phase exit | Required preparation/full return/full own ship/history/race/recovery/current UI/read/zero/source interfaces agree with real evidence; current required FAIL/NOT RUN prevents phase handoff | P07-EXIT-001-020; FR-FUL-001-004 | P07-S02-T013-VERIFY-001 |
| P07-S02-T013-AC-002 | M3 and sales requirement boundary: Review actual consumed P06 contribution and two-sprint P07 results | M3 completion only with actual P06+P07 required contribution; FR-SAL-003/004 and full AS children retain remaining exact owners/checks, not a phase-label inference | Central M3; D02/10/37; AS-018-C07 | P07-S02-T013-VERIFY-002 |
| P07-S02-T013-AC-003 | Earned downstream producer interfaces: Inspect actual normal source/effect/current/history/result API and remaining dependency map | Canonical stable facts usable by exact later owner, no competing engine/new universal dependency or future PASS self-cycle; unqualified count/report/sample/host/restore/global branches explicit | P07-GATE-009/010; P07 §12; central P10-S01 | P07-S02-T013-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T013-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T013-AC-001; P07-EXIT-001-020; FR-FUL-001-004 | Actual task/phase/source/API/UI/replica evidence consistency review. Run-owned isolated synthetic context at required actual layer. | Required preparation/full return/full own ship/history/race/recovery/current UI/read/zero/source interfaces agree with real evidence; current required FAIL/NOT RUN prevents phase handoff | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T013-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T013-AC-002; Central M3; D02/10/37; AS-018-C07 | Actual cross-phase traceability/evidence review. Run-owned isolated synthetic context at required actual layer. | M3 completion only with actual P06+P07 required contribution; FR-SAL-003/004 and full AS children retain remaining exact owners/checks, not a phase-label inference | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T013-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T013-AC-003; P07-GATE-009/010; P07 §12; central P10-S01 | Actual interface/source/evidence and precise remaining-owner review. Run-owned isolated synthetic context at required actual layer. | Canonical stable facts usable by exact later owner, no competing engine/new universal dependency or future PASS self-cycle; unqualified count/report/sample/host/restore/global branches explicit | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T013; P07-S02-T013-AC-001, P07-S02-T013-AC-002, P07-S02-T013-AC-003; P07-S02-T013-VERIFY-001, P07-S02-T013-VERIFY-002, P07-S02-T013-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | FR-FUL-001-004; FR-SAL-003/004; BR-010-012/018/019/021-023; NFR-009/018; AS-006; AS-018-C07; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned validate p07 and m3 contribution with downstream interfaces | P07-S02-T013-AC-001, P07-S02-T013-AC-002, P07-S02-T013-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T014 reconciles both sprints/phase/progress/traceability/HANDOFF; actual downstream task associations remain UNBOUND until authored, no later execution/publication implied. | NOT STARTED; no earned P07 runtime capability | P07-S02-T013; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S02-T014

**Reconcile both P07 sprints, phase exits and resumable records**

- [ ] P07-S02-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile actual S01/S02 tasks, required current phase exits, independent evidence, P06/M3 contribution and precise downstream handoff in existing owners. This document request defines tasks only and updates no sibling or runtime record.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile both P07 sprints, phase exits and resumable records | Current bounded outcome and actual consumers described above; ordered steps and independent ACs below define the complete assigned unit. | NFR-018; AS-018-C07; FR-FUL-001-004/FR-SAL-003/004 current contribution; P07-EXIT-002-006 |
| Outside/current-to-later boundary | Continue only the actually authorized dependency-ready next phase/task with its real producer evidence; current one-file authoring performs no implementation/control/DB/test/external action. | P07 §§3/6/8/9/12; D19/20/29-31; no expansion from task title |
| This authoring request | Task definition only; no assignment, implementation/check run or sibling/evidence update | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-FUL-001-004/FR-SAL-003/004 current contribution; P07-EXIT-002-006 | Agent protocol; D37 §14; Evidence README; P07 §§8-12; sprint/task completion ownership | Reconcile actual S01/S02 tasks, required current phase exits, independent evidence, P06/M3 contribution and precise downstream handoff in existing owners. This document request defines tasks only and updates no sibling or runtime record. | P07-S02-T014-AC-001, P07-S02-T014-AC-002, P07-S02-T014-AC-003 | Continue only the actually authorized dependency-ready next phase/task with its real producer evidence; current one-file authoring performs no implementation/control/DB/test/external action. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S02-T013 | entry | Actual defined bounded producer/interface and applicable evidence, not checkbox alone | NONE RECORDED for P07; NOT RUN | Verify actual producer source/test/interface/result and declared remaining boundary | Start only authorized dependency-ready scoped outcome; one active task |
| P07-S01 actual normal source/return-cancel and consumed P04/P02/P03 services | entry | Central hard S01 capability: full frozen Picked plan/own active reservations/source revision/same complete return cancel; genuine current authority/stock/effect/accepted/lookup interface | NONE RECORDED for normal P07 runtime; S01 authored tasks NOT STARTED | Verify actual S01-T013/T014 handoff and exact safe consumed services/target; foundation models insufficient | No fake Picked/positive H/R/accepted fixture or duplicate engine; run only authorized ready outcome |
| This task's assigned assertions and actual records | exit | Entire scoped implementation/consumers/required independent checks/evidence and records agree; explicit later qualification remains open | NOT RUN | Required current FAIL/NOT RUN cannot be omitted; unknown original intent not guessed resolved | Record actual result/limits, no self-PASS prerequisite before starting its own ready procedure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Both P07 sprint files and parent00_Phase_Plan.md | Existing S01/phase; this requested S02 authored now | During implementation reconcile canonical task state/check/index and actual phase exits | No checkbox/completion from documentation alone |
| Documents/Implementation/PROGRESS.md; HANDOFF.md; BLOCKERS_AND_OPEN_QUESTIONS.md; DECISIONS_LOG.md | Existing owners, preserve unrelated current changes | Actual scope/revision/evidence/gaps/unknown and exact next authorized task | Implementation-session updates only, no duplicate tracker |
| Documents/37_Requirements_Traceability_Matrix.md; Documents/Implementation/Evidence/ | Existing mapping/policy, P07 runtime evidence absent at authoring | Real requirement/AS/task/AC/VERIFY/V/source/result/environment/date/artifact links | No invented evidence/run/date/task or private payload/key/digest |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect all actual S01/S02 task states/checkboxes and required per-assertion results, failure history/current required layers. Missing required source/consumer/replica/browser/AT/query/uncertainty result stays open.
2. Bind actual source/requirement/child/task/AC/procedure/V/result/evidence with safe revision/environment/date/procedure/expected/observed/limits. Planned test path or authored acceptance is not PASS; redact credentials/private payload/session/tracking/address/key/digest per policy.
3. Reconcile both P07 sprint/index/exit records and current phase exits with document37 and consolidated PROGRESS. Preserve genuine prior P00/P01/P06 evidence and unrelated user/agent changes; older UNBOUND/absence wording is historical snapshot, not reset authority.
4. Record actual genuine new/resolved discrepancy/resource or material decision in existing owning logs; C32-01 source already reconciled, no new correction blocker. Preserve exact P09/P10/P11/P12/P13 remaining branch/task ownership.
5. Update existing HANDOFF with actual active/completed task, branch/worktree/revision/change context, code/check/evidence, unresolved business intent/blockers and precise next authorized dependency-ready task or missing association.
6. Mark S02/P07 DONE only with all required assigned outcomes/gates/results/records agreeing. M3 only with actual P06+P07 contributions; no report/sample/native-host/restore/release inference. This authoring performs none of those updates.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S02-T014-AC-001 | Actual implementation/check/evidence agreement: Reconcile both P07 sprints and required current phase exits | Every required current task/consumer/assertion/check passes with real safe evidence and canonical state/check/index agree; current FAIL/NOT RUN/unknown gap not concealed | P07-EXIT-001-020; sprint EXIT-001-004 | P07-S02-T014-VERIFY-001 |
| P07-S02-T014-AC-002 | Cross-record and milestone boundary: Bind current requirement/AS/task/check/results to phase/progress/traceability | Owning contracts/records agree, unrelated prior results preserved; M3/P06/P07/full global requirement and release scopes distinguishable | NFR-018; D37 §14; central M3 | P07-S02-T014-VERIFY-002 |
| P07-S02-T014-AC-003 | Resumable current next action: End actual implementation session | Existing HANDOFF gives exact context/checks/evidence/unknown/blockers/next authorized ready task or UNBOUND association; no hidden future completion/publication/restore claim | AS-018-C07; protocol | P07-S02-T014-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S02-T014-VERIFY-001 — PLANNED; inspect actual test/script/target before execution | P07-S02-T014-AC-001; P07-EXIT-001-020; sprint EXIT-001-004 | Actual source/evidence/task/phase review, no fabricated run. Run-owned isolated synthetic context at required actual layer. | Every required current task/consumer/assertion/check passes with real safe evidence and canonical state/check/index agree; current FAIL/NOT RUN/unknown gap not concealed | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T014-VERIFY-002 — PLANNED; inspect actual test/script/target before execution | P07-S02-T014-AC-002; NFR-018; D37 §14; central M3 | Actual cross-record consistency review. Run-owned isolated synthetic context at required actual layer. | Owning contracts/records agree, unrelated prior results preserved; M3/P06/P07/full global requirement and release scopes distinguishable | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |
| P07-S02-T014-VERIFY-003 — PLANNED; inspect actual test/script/target before execution | P07-S02-T014-AC-003; AS-018-C07; protocol | Readback existing owning records and actual artifact references. Run-owned isolated synthetic context at required actual layer. | Existing HANDOFF gives exact context/checks/evidence/unknown/blockers/next authorized ready task or UNBOUND association; no hidden future completion/publication/restore claim | NOT RUN | NONE RECORDED for P07; no run/revision/target/date invented | Establish actual prerequisite and independent assertion; required layer missing stays open, later scope per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | During authorized execution claim/update actual context/state/sole checkbox only after full outcome | P07-S02-T014; P07-S02-T014-AC-001, P07-S02-T014-AC-002, P07-S02-T014-AC-003; P07-S02-T014-VERIFY-001, P07-S02-T014-VERIFY-002, P07-S02-T014-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P07 and existing PROGRESS.md | Update earned current scope/gates/checks preserving unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; both-sprint/phase distinction | Future actual execution only; authoring no sibling write |
| Document37/affected contract/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence; resolve genuine discrepancy in owner | NFR-018; AS-018-C07; FR-FUL-001-004/FR-SAL-003/004 current contribution; P07-EXIT-002-006; cross-file bindings UNBOUND until actually recorded | Retain FAIL/NOT RUN/limits, no invented association/decision |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual evidence and next/remaining owner below | NONE RECORDED; current authoring creates no artifact/control |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; branch/run/target not recorded for this task | Planned reconcile both p07 sprints, phase exits and resumable records | P07-S02-T014-AC-001, P07-S02-T014-AC-002, P07-S02-T014-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Continue only the actually authorized dependency-ready next phase/task with its real producer evidence; current one-file authoring performs no implementation/control/DB/test/external action. | NOT STARTED; no earned P07 runtime capability | P07-S02-T014; owning source contracts in §2 | Current required local assertions/checks remain NOT RUN; explicit later source/global/host/restore stays unqualified | Perform next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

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

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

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

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| This requested sprint: 14 task blocks/46 local ACs | Authored planned definitions only, NOT STARTED/Unassigned/NOT RUN | Stable IDs/acyclic staged dependencies/one checkbox each/current ownership and exact remaining branches | This file; no runtime evidence |
| Shared exact shipment/tracking/history contracts and canonical source/effect models | Planned integration/reuse of current foundation/S01 owners | T002; EXIT-005; D29/30/31 exact contract | NONE RECORDED for P07 |
| Normal source-driven full shipment and genuine current posting boundary | Planned actual existing sales/inventory owner implementation | T003/T007-T009; EXIT-006/009-011 | NONE RECORDED; present model/Core runner not full domain qualification |
| Real full review/tracking/posted history/detail/current consumer screens | Planned documented routes/features shared components/coordinator | T004-T006/T008/T010; EXIT-007/008/010/013 | NONE RECORDED; no fake shipment stub/source success |
| Real independent replica/API/race/fault/recovery/security/browser/AT/zero/read evidence | Planned current actual checks at selected safe target | T007-T012; every applicable current exit | NONE RECORDED; no invented test run/artifact/commit/URL |
| Both-sprint phase/P06-M3/downstream traceability and resumable records | Future actual implementation-session updates only | T013/T014; EXIT-014 and P07 current exits | UNBOUND cross-file bindings until actually recorded; no sibling update now |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| P07-S01/P06 same sales owner/current readers | Normal full source plan/stamps, own consumed/released identities, immutable shipment/source/event/physical/result/current facts and safe return race | Actual T003-T009/T011/T012 evidence; D19/20/29-31 | Actual S01/P06 prerequisite contributions required for full sales/fulfillment requirement; handoff not from authored checkboxes | Reconcile actual normal current consumers/requirements, no duplicate cancellation/stock model or old result overwriting current source |
| P09 count/adjustment owners; actual task association UNBOUND until authored | Real H/R/freshness/firstUse/unit/currency/zero identity and exact own commitments; pick unchanged, ship H-R decrease and whole consumed rows | T006/T011/T012 actual independent evidence; D17/20/29/31 | Actual count capture/review/generation/floor/post/zero variance and cross-source stale proof NOT RUN | Use actual normal source/control facts, independently qualify count producer; no fake count/source/repair |
| Planned P10-S01 and P10-S02; task associations UNBOUND | Actual shipment/source/customer/warehouse/posting time/negative movements and consistent scoped read facts | T004/T006/T012; central P10-S01 also actual P05-S02/P08-S02/P09-S02 | Final metrics/low stock/report/export/CSV bytes/query workload and Pro integration NOT RUN | Consume full authoritative matching predicates/facts; not page sums/failed-read zeros; resolve only actual remaining producer |
| P11 sample/demo/public and P12 system owners; task associations UNBOUND | Canonical normal ship/null-supplied tracking/frozen source/accepted key and finite read projection, both core plans/fixed demo denial | T003-T012 actual scoped proof; D13/20/24/25/29-32 | Full34accepted/30movement sample/rerun/private-preservation/public captures/full global scenarios NOT RUN | Build via all normal canonical services/manifest and verify before publication; no public writer/reset/mock captured evidence |
| P12 complete no-opening/count/global acceptance; task associations UNBOUND | Actual receive-to-ship prefix when produced, exact full own/alternative cancel/zero/history/recovery oracles | T007/T008/T011/T012 actual evidence; AS-001/005/006/009/010/017 branches | AS-001 count29/-1/full exact three contributions needs P09/P12; all other normal full-system branches independently open | Complete exact remaining normal producer/layer/assertion, no partial family PASS or opening-as-no-opening fixture |
| P13 native/deployment/operations/backup/restore/release; task associations UNBOUND | Recorded actual bounded current transaction/source/effect/key/lookup/late-resource semantics and sanitized context | T007-T014 actual evidence; D34/35/36 | Actual provider/proxy/multi-member election/native-host/custody/coherent restore/security/accepted omitted-tail/release NOT RUN | Qualify actual authorized target/procedure; local restart/absent key/replay into rewound history not original physical no-effect proof |
| Existing phase/progress/traceability/handoff owners | Real S01/S02 current task/AC/procedure/result/source context and precise phase/M3/next-ready boundary | T013/T014 actual source/evidence and protocol/D37 | Unauthored downstream task associations UNBOUND; current documentation defines tasks, executes/updates nothing | Synchronize actual owning records during authorized implementation; preserve unrelated current files/evidence |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| S01/P06 normal producer versus authored baseline | T001/ENTRY-003; runtime tasks | Actual normal Picked/full own set/same return-cancel/current lookup/control/source evidence needed; preserve foundation PASS | S01 authored all NOT STARTED; model/Core presence is not runtime readiness; no raw future state/extra engine |
| Partial deduction/exposure before complete normal transaction/read/recovery | T003-T005/GATE-002 | Full source-driven one-session atomic path and real result/history/current safe consumer before enabled Confirm shipment | Producer may develop in isolated owned normal composition; no future-PASS self-cycle/public bypass/stub/temporary unsafe writer |
| Free-A/old confirm revision/other-order reservation or snapshot substitution | T003/T006/T012 | Exact own active set/current invariants, frozen source fields, genuine controls/checked full set; all-ownA0 positive oracle | No greedy reallocation/clamp/current-default/address/price refresh or borrow others' reservation |
| Optional business tracking versus required nullable wire member | T002/T005/T008 | Exact D30 required trackingReference null/string and canonical semantic body, plain normalized bounded text | Blank UI maps null; omission/nonnull blank invalid, changed tracking under same key conflicts; no provider URL/edit/delivery scope |
| Ship/cancel terminal race and physical coordination | T007/GATE-004 | Full valid return attestations/same cancel owner, genuine shared source/commitment/control boundary and real legal orderings | Software terminal winner cannot certify incompatible human handling; original source/operation investigation, no guessed reversal/physical repeat |
| Ambiguous commit/replay/current epoch mistake | T005/T008/T009 | Exact accepted preflight/recheck/current-primary-majority/frozen intent/minimal marker/no queue/body-loss/late-work rules | No fresh body after ambiguous commit/new key/reconstructed lost command/404 or later denial no-effect; acceptance before refresh |
| Impossible zero/archive or no-opening integration fixture | T011/T012 | Actual guarded opening→normal ship for zero, lawful no-other-blocker archive, separate actual no-opening P05 prefix | No row/lock reset/repair/raw archive/fake future count; P05-specific gap explicit without universal entry |
| Required current browser/AT/replica/query/resource gap | T007-T012/exit | Actual source-specific current layers needed; record exact missing check/target in existing executing owners/forecast | Required current NOT RUN blocks assigned exit, no mock/static/emulation/native conflation or blanket P12 waiver |
| Phase/P06-M3/global/seed/host proof inflated | T013/T014 | Current phase exits and actual S01/P06 scope independently evidenced; later count/report/seed/global/native-host/restore owners explicit | Task count/sprint label/old controls are not full requirement or release PASS |
| Current snapshot/concurrent changes and resolved C32-01 | Baseline/T014/downstream | Preserve current existing S01/foundation/user changes; DEC-019 legal incoming source reconciled, actual reports later | Only this requested S02 written; no sibling report/phase/control correction or extra file/operational action |
| Schedule/feature expansion | All tasks/central forecast | 3/4/4 D055-D058 assumption; maintain all acceptance, serialized ownership and actual scope | No extra agent/provider/payment/carrier/partial shipment/reopen/returns feature to meet window |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

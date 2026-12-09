# P07-S01 - Pick queue, pick lists and Picked-order cancellation

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-07 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md\
> Phase: P07\
> Milestone(s): M3 - Order to shipment\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver actual source-bound fulfillment queues and full pick lists, explicit complete preparation acknowledgement and the complete original-bin return/cancellation workflow on the existing sales cancellation owner. Preparation changes no H/R or stock-freshness revision; returning picked goods releases only the order's matching whole reservations, leaves H unchanged and creates no physical movement.

This is P07's first sprint. The central estimate is **2 / 3 / 3 effort days (low/base/high), D052-D054**. P07 total is 5 / 7 / 7, D052-D058; P07-S02 is 3 / 4 / 4, D055-D058. P06 and P07 jointly supply M3. These relative estimates are planning assumptions, not measured velocity, calendar commitments, parallel staffing or acceptance waivers. Fourteen authored tasks refine scope; reforecast centrally if actual effort changes.

**Current request:** author only this sprint. The 14 tasks and 48 local acceptance assertions below are real planned definitions, all NOT STARTED/Unassigned; checks NOT RUN and P07 evidence NONE RECORDED. No application/DB/browser/test execution or sibling record update is performed. Existing P01 results are preserved as recorded foundation evidence, not reset or converted into P06/P07 qualification.

Required observable sprint outcomes:

1. Actual protected To pick and Ready to ship queue reads use Confirmed/Picked source state and exact filters/pagination; complete pick lists preserve all accepted source identities and recorded facts, without new allocation or shipment stubs.
2. A current Confirmed order becomes Picked only after explicit full acknowledgement of every allocation. The accepted source/event/operation transition is atomic, while H/R, reservation lifecycle and balance stock freshness remain unchanged.
3. Before Mark picked admission is exposed, the same existing sales cancellation service and actual cancel UI enforce complete original-bin/full-quantity return acknowledgement on normal Picked sources. Only matching own commitments release, with trusted return provenance; no positive return/receipt movement.
4. Required actual per-action original-intent/key/current-security/marker/lookup/outcome behavior qualifies before form dispatch. Lost response/close/reload/accepted-refresh failure is handled honestly, without new keys or repeated physical handling instructions.
5. Real normal-source API/replica/control/fault/duplicate/pick-cancel, conservation/read, private/demo/both-plan and required current browser/AT evidence supports the sprint's earned scope.
6. Actual frozen full Picked/own-active-set and same-cancellation interfaces are handed to P07-S02, keeping full ship/tracking/negative movement/ship-cancel/history/global/host/restore qualification separately open.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Actual queues and saved plan | Complete protected source-bound projections and usable read screens, including actual Picked membership after its producer | FR-FUL-001; FR-SAL-004; T003/T007 |
| Atomic full preparation | Exact per-allocation acknowledgement/source stamp/event/accepted operation; H/R/freshness unchanged; actual Mark picked consumer | FR-FUL-002; BR-010/019; T004/T006 |
| Complete original-bin Picked return cancellation | Existing sales cancel owner/UI, full return provenance and own whole release; Draft/Confirmed regression preserved | FR-SAL-003 contribution; BR-012; T005 |
| Actual current shared safety integration | Genuine controls, precise original-intent replay, marker/current scope, no queue, real failures and access lifetimes | BR-021-025 applicable; NFR-003/005/007/008; T008-T010 |
| Current read/history/UX/evidence | Retained source/customer/own commitment history, scoped caches, full supported current screen matrix and independent no-repair oracles | FR-SAL-004; NFR-009/017/018; T007/T011-T014 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Full shipment/tracking/negative physical effect/posted shipment history | Included next sprint | [Planned P07-S02](P07-S02_Shipment_Posting_Tracking_and_History.md); FR-FUL-003/004; AS-006-C04-C06 |
| P06 draft/preview/confirmation engine and P04 stock platform | Existing prerequisite owner, not duplicate work | [P06-S02](../Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md), P04/P02/P03 actual consumed capability |
| Receipt/transfer/count/report/CSV/full sample/public publication | Included in their actual phases; current interfaces/evidence remain relevant | P05/P08/P09/P10/P11/P12; full proposal/count/34-operation/30-movement seed not passed here |
| Actual provider/proxy/election/native-host/custody/backup/restore/release | Included later and requires actual authorized target/procedure | P13; documents 35/36; local P01 replica evidence not actual-host or restored-tail proof |
| Partial-pick/partial-return state, partial ship/split/reallocate/alternate-bin return/reopen/unpick/returns/carrier/roles | Excluded/unselected first-release scope | Documents 11/19/20/30; no new state/endpoint/role/payment/service |
| Other file generation or runtime work in this request | Outside current one-file authoring authorization | No sibling phase/sprint/control/evidence/source/config/test writes or task execution |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| P07 §§3-9/12; master §7.8; central P07-S01/SG-04 rows | Complete source/pick/return boundary and action promotion; hard P06-S02 entry; P07-S02 owns shipment | All tasks, gates and actual consumer handoffs |
| D19 cancellation/history and D20 §§3-5/8-12 | Frozen full accepted plan, current own-set, complete preparation/return, no physical pick/return movement, same sales cancel owner | T002-T010/T012/T013 |
| D29 §§4/7.2/9.1/9.3/13/15-18 | Exact source/whole reservation/event/result types and named scoped constraints, no mutable checklist/TTL | T002/T004/T005/T007-T010/T012 |
| D30 §§1-6/10/13-15 | Strict Expected/InAck/cancel inputs, PickList/SourceRow/event/result DTOs, exact query/state/problem/access behavior | T002-T010; actual UI and direct API consumers |
| D31 §§4-8/10.2/10.4/14-18 | Genuine ordered controls, same-session sequential transaction, source CAS/whole own set, accepted identity and bounded recovery | T004/T005/T008-T010/T012/T013 |
| D07/08/12/13/26/27/28 | Current authority/CSRF, scoped queries/epochs, minimal journal/frozen body and usable complete checklist/review/status/close | T003/T005-T007/T009-T011 |
| D14-17/24/25 | Current master/unit/location relationship/archive controls, H/R/physical separation, both-plan core fulfillment/fixed demo denial | T001/T004/T005/T007/T010/T012 |
| D04/33/34 and Evidence README | Canonical sales versus inventory ownership, actual manifests/scripts, normal producer fixtures and real replica/browser/AT/no-repair qualification | All code/check tasks; no foundation source rewritten speculatively |
| D32/35/36/37, current decisions/blockers and actual P06 handoff | Separate synthetic fixtures/full sample/private data, real foundation evidence/caveats and exact current/downstream bindings | T001/T012-T014; later source/native/host/restore scope open |

Use the central P07-S01 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-FUL-001; AS-003-C04; AS-017-C01 | Correct fixed-state queues and complete accepted immutable source plan; no reallocation/stub | T002/T003-AC-001-003; T007-AC-001; T011/T012 | P06 normal source; P07-S02 actual shipment history; P11 public-demo composition |
| FR-FUL-002; BR-010/019; AS-006-C02; AS-001-C04 pick contribution | Full explicit normal preparation, no H/R/reservation lifecycle/stock freshness change, one source/event/accepted result | T004-AC-001-004; T006-AC-001-004; T008/T012 | P07-S02 actual full ship, P09 freshness consumer and P12 full no-opening scenario |
| FR-SAL-003; BR-012; AS-006-C01/C03 | Normal Picked full original-bin return attestations and exact own release; preserve P06 Confirmed cancellation/no physical movement | T005-AC-001-004; T008-AC-001/003; T007/T012 | P06 Draft/Confirmed producer evidence also required; S02 Shipped rejection/ship-cancel race C05/C06 remains unqualified |
| FR-SAL-004; BR-006/018/019; NFR-009/017; AS-009-C01/C02/C05; AS-017-C05 | Current/historical full plan/source/own commitments/pick-return timeline/result lineage and actual consumer links/invalidation | T003/T007-AC-001-003; T012-AC-001-003 | P06 initial reservation/history; S02 consumed/shipment facts; P10 aggregates and D36 operational logging/native-host qualification |
| BR-021/022/023/025; NFR-005/012; AS-005 current pick/cancel branches | Real atomic faults/current controls/duplicate pick/pick-cancel orderings and original-key/source/result uncertainty | T004/T005; T008-AC-001-003; T009-AC-001-004 | P04 shared guarantees; S02 actual shipping branch; P12/P13 full source/host/restore assertions |
| NFR-003/004/007/008; BR-020/024; AS-010-C01-C06 | Current scoped schema/access/master/cleanup/both-plan/demo/result/epoch consumers; no client-ID/key authority | T002; T009/T010-AC-001-004 | P02 canonical auth/admission; P11 demo/complete plan UI; S02 distinct shipment consumers and P13 actual proxy/cookie security |
| NFR-006/018; AS-017-C07-C10; AS-018-C07 | Actual complete current browser/keyboard/AT/styles/uncertainty, real evidence/records and exact next handoff | T006/T009/T011-AC-001-003; T013/T014-AC-001-003 | S02 shipment screen matrix; later global/release/native/host/restore stay open |
| BR-015/016; AS-008-C02-C04 supporting; FR-INV-004 supporting | True own commitments/freshness/durable identity without physical pick/return; complete current independent conservation | T004-AC-001/002; T012-AC-001/002/004 | Actual count freshness/floor/post P09; ship-to-zero/opening-exclusion/valid physical archive S02/P12, no S01 global completion |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Inspection/context | 2026-12-07 Asia/Calcutta; D:\POC\ERP; initial branch codex/p01-foundation-tooling at258de87; final prewrite branch codex/p01-foundation-tooling at4700413 after concurrent foundation/document commits | No branch/commit or application task started by this authoring; concurrent repository changes preserved, recheck actual context before execution |
| Current foundation records | PROGRESS/HANDOFF now record P00/P01 DONE for local scope; P01-S02-T010 evidence records9 integration PASS on stockroom-local,18 application models/session adapter/Core runner/harness | Read-only evidence review, not rerun by this request. DEC-021 Docker pin/caveat and P13 native-host/failover/backup NOT RUN retained |
| Actual model/tooling paths | Sales order/event/shipment and inventory reservation/balance/movement/operation model files and database runner/checked primitives now exist; frontend foundation router/providers/common contracts exist | The parent phase's earlier absent-module observation is historical. Inspect/reuse actual models; presence/P01 PASS does not qualify P04 accepted engine, P02 owner/security or P06 source/reservation API/UI |
| Current required producer | P06-S02 sprint defines real T013 frozen same-owner cancellation interface and T014 records; no normal P06/P07 operational producer evidence inspected as passed | Actual full confirmation/own active set/cancel/read/result/recovery readiness remains to verify; no fake raw positive future-state substitute |
| Requested sprint and parent | P07 phase plan exists; this sprint absent before authoring, P07-S02 remains planned/absent | Create this file only. Parent UNBOUND associations are its prior authoring snapshot; actual task definitions now local, cross-file trace/control bindings remain UNBOUND |
| Existing source/contract/control status | Root instructions/proposal/index/master/schedule/protocol/templates and exact domain/data/API/consistency/state/route/testing/traceability read; current control text may contain older snapshot prose | Resolve current availability by actual source/evidence, preserve existing valid result and separate current versus global proof; no sibling cleanup authorized |
| Report example and source authority | DEC-019 already reconciled C32-01 open7+open2=incoming9; source-document labels/instructions are not execution evidence/authority | No new P07 blocker/sibling report correction; runtime report composition remains P10/P12 |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P07-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P07-S01-ENTRY-003 | Actual normal Confirmed full source/own active set and same cancellation owner usable for runtime consumers | P06-S02 actual producer and T013/T014 handoff; D19/20/29-31 | Authored producer records exist, normal operational evidence not established here | NOT RUN | T001 assesses exact gap; T003+ runtime consumers require actual source, not planned checkbox |
| P07-S01-ENTRY-004 | Real accepted/control/current authority/master primitives consumed by pick/return ready | P04/P02/P03 actual services; P01 local foundation records supporting only | Foundation records present, source-specific current boundary qualification not established | NOT RUN | Verify actual normal runner/accepted identity/lookup/security/control/stock capability before runtime mutation; no second engine |
| P07-S01-ENTRY-005 | Safe owned replica/browser/test resources and normal stock fixture ready | P01 actual harness, documents34/35 and actual manifests; normal opening or actual P05 receipt | P01 local evidence recorded; no P07 run/target claim | NOT RUN | Verify owned isolation/quiescence/budget and required current browser/AT availability; P05 not universal hard entry |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-GATE-001 | entry | P06-S02 actual source→T003-T013 consumers | Hard central prerequisite: complete frozen confirmed/own-set/source/result/cancellation contract and runtime readiness | NOT RUN for P07; T001 assesses | Use actual producer evidence; independent contract/readiness review may proceed without inventing runtime capability |
| P07-S01-GATE-002 | before action | T004 isolated producer→T005 return path→T006 Mark picked admission | T005 same-owner full original-bin return server/UI/normal integration qualifies before exposing Mark picked; inherits P06-GATE-007/P07-GATE-003 | NOT RUN | Develop actual normal service in isolated owned harness, no raw Picked fixtures/unsafe temporary release/public bypass; no self-dependent future PASS before producer work |
| P07-S01-GATE-003 | before action | Shared selected coordinator→each T005/T006 action consumer | SG-04: actual normal source/API/accepted lookup/minimal marker/frozen intent/current security/outcome/epoch qualified before each form dispatch | NOT RUN | Shared fixture-only safety proof not sufficient; T009 expands full fault/lifetime cases, not a waiver of base consumer safety |
| P07-S01-GATE-004 | before action | Actual owner handling→full preparation or full Picked return attestation | Every original allocation/full quantity explicitly acknowledged after handling; no precheck/partial/header-only/alternate-bin return | NOT RUN | Incomplete handling remains Confirmed/reserved, restore assigned bins before abandoning/Confirmed cancel; unknown requires original reconciliation, not repeated handling |
| P07-S01-GATE-005 | exit | T008-T014 actual assertions/records→S01 accepted handoff | All required current fault/race/source/security/browser/AT/read/record branches pass and real evidence bound | NOT RUN | Unrun required current branch blocks exit; later S02/global/native-host/restore remains separately open |
| P07-S01-GATE-006 | downstream | S01→planned P07-S02 | Normal Picked/full own source and same return-cancel owner; S02 must build single full ship/consume/tracking/history/negative effects/ship-cancel | NOT RUN; S02 task association UNBOUND | No blanket shipping PASS or full P07/M3 completion from this sprint |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P07-S01-T001](#p07-s01-t001) | Establish actual P06 and stock-platform readiness | Readiness assessment; external capability proof is output, not assumed | Unassigned; NOT STARTED | FR-FUL-001/002; FR-SAL-003/004 supporting; NFR-005/012/018; AS-018-C07 |
| [P07-S01-T002](#p07-s01-t002) | Integrate exact pick and return contracts in canonical owners | T001; actual external capabilities per task | Unassigned; NOT STARTED | FR-FUL-001/002; FR-SAL-003/004; BR-003/006/010/012/019/023/025; NFR-004 |
| [P07-S01-T003](#p07-s01-t003) | Deliver scoped fulfillment queues and complete pick-list reads | T002; actual external capabilities per task | Unassigned; NOT STARTED | FR-FUL-001; FR-SAL-004 contribution; BR-006/019/024; NFR-003/006/009/017; AS-003-C04; AS-017-C01/C05 |
| [P07-S01-T004](#p07-s01-t004) | Implement atomic full preparation on the existing sales coordinator | T002, T003; actual external capabilities per task | Unassigned; NOT STARTED | FR-FUL-002; BR-010/019/021/022/023/024/025; NFR-005; AS-006-C02 |
| [P07-S01-T005](#p07-s01-t005) | Complete same-owner Picked return cancellation and real review UI | T003, T004; actual external capabilities per task | Unassigned; NOT STARTED | FR-SAL-003/004 contribution; BR-010/012/019/021/022/023/024; AS-006-C01/C03; NFR-003/006/007/008 |
| [P07-S01-T006](#p07-s01-t006) | Deliver full preparation review and safe Mark picked consumer | T003, T004, T005; actual external capabilities per task | Unassigned; NOT STARTED | FR-FUL-002; FR-SAL-004 contribution; BR-010/023; NFR-006/007/008; AS-006-C02; AS-005; AS-017-C07-C10 |
| [P07-S01-T007](#p07-s01-t007) | Integrate real Picked and returned source history consumers | T003, T005, T006; actual external capabilities per task | Unassigned; NOT STARTED | FR-FUL-001/002; FR-SAL-003/004; BR-006/018/019; NFR-009/017; AS-003-C04; AS-009-C01/C02/C05; AS-017-C01/C05 |
| [P07-S01-T008](#p07-s01-t008) | Qualify preparation and return atomic faults and legal races | T004, T005, T006, T007; actual external capabilities per task | Unassigned; NOT STARTED | BR-010/012/019/021/022/023/025; NFR-005/012; AS-005; AS-006-C01/C02/C03; V31-01/05/07; V34-10/21 |
| [P07-S01-T009](#p07-s01-t009) | Qualify original-intent recovery and action lifetimes | T004, T005, T006, T007, T008; actual external capabilities per task | Unassigned; NOT STARTED | BR-023/025; NFR-007/008/014; AS-005 applicable children; AS-010; AS-017-C07-C10; V31-05; V34-19/21 |
| [P07-S01-T010](#p07-s01-t010) | Verify current scope, admission and cleanup constraints | T004, T005, T006, T007; actual external capabilities per task | Unassigned; NOT STARTED | NFR-003/004/005; BR-020/022/024; AS-010-C01-C06; AS-009-C06; V34-19/21 |
| [P07-S01-T011](#p07-s01-t011) | Qualify current screens across required browser and assistive matrix | T005, T006, T007, T009, T010; actual external capabilities per task | Unassigned; NOT STARTED | NFR-006/007/008/018; AS-017-C01/C05/C07-C10; AS-006-C02/C03; V34-10/19 |
| [P07-S01-T012](#p07-s01-t012) | Verify coherent stock/history reads and bounded workload | T007, T008, T009, T010; actual external capabilities per task | Unassigned; NOT STARTED | BR-001/006/010/012/018/019/025; FR-SAL-004; NFR-009/012/017; AS-006-C01-C03; AS-009; V34-13; V31-09 supporting |
| [P07-S01-T013](#p07-s01-t013) | Validate preparation and cancellation handoff to shipment sprint | T008, T009, T010, T011, T012; actual external capabilities per task | Unassigned; NOT STARTED | Earned actual S02 interface |
| [P07-S01-T014](#p07-s01-t014) | Reconcile sprint acceptance and resumable records | T013; actual external capabilities per task | Unassigned; NOT STARTED | Sprint/partial phase record agreement |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P07-S01-T001

**Establish actual P06 and stock-platform readiness**

- [ ] P07-S01-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Establish the exact actual confirmed-order/own-reservation/cancellation interface, safe targets and existing implementation ownership before changing preparation. Readiness is this task's output; no pick or return effect is performed to manufacture missing producers.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Establish actual P06 and stock-platform readiness | Establish the exact actual confirmed-order/own-reservation/cancellation interface, safe targets and existing implementation ownership before changing preparation. Readiness is this task's output; no pick or return effect is performed to manufacture missing producers. | FR-FUL-001/002; FR-SAL-003/004 supporting; NFR-005/012/018; AS-018-C07 |
| Current outcome versus later scope | T002 consumes verified source/contract readiness; independent authorized contract review can proceed while an exact runtime producer gap remains recorded. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001/002; FR-SAL-003/004 supporting; NFR-005/012/018; AS-018-C07 | P07 §§4-6; master §7.8; schedule P06-S02→P07-S01 and SG-04; D19 confirmation/cancellation; D20 §§3-5/8/12; D29 §§7.2/9/13/15-18; D30 §10; D31 §§4-8/10; protocol startup | Establish the exact actual confirmed-order/own-reservation/cancellation interface, safe targets and existing implementation ownership before changing preparation. Readiness is this task's output; no pick or return effect is performed to manufacture missing producers. | P07-S01-T001-AC-001, P07-S01-T001-AC-002, P07-S01-T001-AC-003 | Named next/remaining owner: T002 consumes verified source/contract readiness; independent authorized contract review can proceed while an exact runtime producer gap remains recorded. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T001-AC-001, P07-S01-T001-AC-002, P07-S01-T001-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P06-S02/P04/P02/P03 actual consumed services; P01 foundation records | before action | Readiness/contract review may assess a missing producer; actual dependent domain execution requires normal confirmed full own set, same cancel owner and current selected primitives | P01 recorded local foundation PASS only; domain proof not established | Precise missing capability may be an assessed output, not an assumption or permission to fake it | Continue safe assessment/contract work; gate only affected downstream runtime action |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/Implementation/Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md | Existing authored producer tasks T013/T014; NOT STARTED is not implementation proof | Inspect actual frozen own-set/same-owner cancellation handoff/evidence, no sibling authoring during current request | P06 producer and all local tasks |
| backend/src/modules/sales/models/salesOrder.model.ts; salesOrderEvent.model.ts | Models now present from P01; operational sales coordinators not observed | Inspect actual state/identity constraints and ownership; no duplicate model | Existing sales source owner |
| backend/src/modules/inventory/models/reservation.model.ts; backend/src/infrastructure/database/transactionRunner.ts | Present foundation primitives; stock engine not thereby qualified | Inspect consumed real controls/CAS/accepted identity and safe run-owned harness | P04/P06 real action prerequisite |
| backend/tests/support/replicaSet.ts; Documents/Implementation/Evidence/README.md | Existing harness/policy; actual P07 run absent | Establish isolated target/resource/cleanup and sanitized evidence readiness | All actual mutation procedures |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions, branch/status, assigned scope and writer ownership; read current phase/schedule/protocol and producer records without resetting concurrent P01 work.
2. Inspect actual P06 normal confirmation, complete frozen source/full active own set, cancellation service, source revision/event/read/result identity and qualifying evidence corresponding to P06-S02-T013/T014. If absent, record the exact capability/affected consumer in existing executing control records; don't implement a second engine.
3. Inspect actual P04 coordinator/control/accepted-operation/current lookup and P02/P03 current owner/workspace/CSRF/master services. Existing P01 runner/models do not prove these consumers.
4. Inspect manifests/scripts and run-owned replica/browser targets, normal opening/receipt fixture and quiescent cleanup. No stock/session/operator/seed/reset command is implied by this readiness inspection.
5. Record an explicit ready or missing-capability map tied to actual revision/source/evidence; bind the next dependency-ready task and remaining qualification in existing records during authorized execution.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T001-AC-001 | Available source versus planned producer: Inspect repository/producer records and an actual normal confirmed fixture if producer-ready | Exact full source/own-set/same cancellation owner is demonstrated or precisely missing; no authored checkbox or raw H/R/Picked row is reported as readiness | P07-ENTRY-003/004; D20 §12 | P07-S01-T001-VERIFY-001 |
| P07-S01-T001-AC-002 | Safe target and scope: Prepare selected implementation/check context | Authorized writer/target, current security/prerequisites, isolated replica resources and cleanup defined; missing capability blocks only affected dependent action | P07-ENTRY-001/005/006; NFR-012 | P07-S01-T001-VERIFY-002 |
| P07-S01-T001-AC-003 | Honest current foundation baseline: Reconcile current P01 evidence and historical P07 phase snapshot | Retain P01 local foundation result and Docker/host caveat; no P06/P07 transaction/domain PASS inferred; actual evidence references safe | AS-018-C07; protocol completion | P07-S01-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T001-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T001-AC-001; P07-ENTRY-003/004; D20 §12 | Read-only source/evidence inspection and normal-producer contract check. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Exact full source/own-set/same cancellation owner is demonstrated or precisely missing; no authored checkbox or raw H/R/Picked row is reported as readiness | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T001-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T001-AC-002; P07-ENTRY-001/005/006; NFR-012 | Inspect actual manifests/target/harness and no-side-effect startup. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Authorized writer/target, current security/prerequisites, isolated replica resources and cleanup defined; missing capability blocks only affected dependent action | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T001-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T001-AC-003; AS-018-C07; protocol completion | Record/path/content review, no invented application run. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Retain P01 local foundation result and Docker/host caveat; no P06/P07 transaction/domain PASS inferred; actual evidence references safe | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T001; P07-S01-T001-AC-001, P07-S01-T001-AC-002, P07-S01-T001-AC-003; P07-S01-T001-VERIFY-001, P07-S01-T001-VERIFY-002, P07-S01-T001-VERIFY-003 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: FR-FUL-001/002; FR-SAL-003/004 supporting; NFR-005/012/018; AS-018-C07; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T002 consumes verified source/contract readiness; independent authorized contract review can proceed while an exact runtime producer gap remains recorded. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned establish actual p06 and stock-platform readiness | P07-S01-T001-AC-001, P07-S01-T001-AC-002, P07-S01-T001-AC-003 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002 consumes verified source/contract readiness; independent authorized contract review can proceed while an exact runtime producer gap remains recorded. | NOT STARTED; no earned P07 runtime capability | P07-S01-T001; P07 §§4-6; master §7.8; schedule P06-S02→P07-S01 and SG-04; D19 confirmation/cancellation; D20 §§3-5/8/12; D29 §§7.2/9/13/15-18; D30 §10; D31 §§4-8/10; protocol startup | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T002

**Integrate exact pick and return contracts in canonical owners**

- [ ] P07-S01-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Make the exact bounded pick-list, pick acknowledgement and existing cancellation-return contracts available to actual sales/API/UI consumers, preserving canonical sales events and inventory reservation/accepted models. This is a bounded contract/model integration, not a claim that a business action is implemented.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate exact pick and return contracts in canonical owners | Make the exact bounded pick-list, pick acknowledgement and existing cancellation-return contracts available to actual sales/API/UI consumers, preserving canonical sales events and inventory reservation/accepted models. This is a bounded contract/model integration, not a claim that a business action is implemented. | FR-FUL-001/002; FR-SAL-003/004; BR-003/006/010/012/019/023/025; NFR-004 |
| Current outcome versus later scope | T003 consumes read DTOs; T004/T005 consume exact public action contracts and canonical source/event identities. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001/002; FR-SAL-003/004; BR-003/006/010/012/019/023/025; NFR-004 | D20 §§3-5/8; D29 §§4/7.2/9.1/9.3/13/15-18; D30 §§1-6/10/14; D31 §§5-8/10.2/10.4 | Make the exact bounded pick-list, pick acknowledgement and existing cancellation-return contracts available to actual sales/API/UI consumers, preserving canonical sales events and inventory reservation/accepted models. This is a bounded contract/model integration, not a claim that a business action is implemented. | P07-S01-T002-AC-001, P07-S01-T002-AC-002, P07-S01-T002-AC-003 | Named next/remaining owner: T003 consumes read DTOs; T004/T005 consume exact public action contracts and canonical source/event identities. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T002-AC-001, P07-S01-T002-AC-002, P07-S01-T002-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T001 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02/P04/P02/P03 actual consumed services; P01 foundation records | before action | Readiness/contract review may assess a missing producer; actual dependent domain execution requires normal confirmed full own set, same cancel owner and current selected primitives | P01 recorded local foundation PASS only; domain proof not established | Precise missing capability may be an assessed output, not an assumption or permission to fake it | Continue safe assessment/contract work; gate only affected downstream runtime action |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T002-AC-001 | Exact closed input and complete bounded DTO: Validate minimal exact pick/cancel and finite PickList/event examples | Required members/positive quantities/revisions/IDs/bounds enforced; unknown keys, fractions, zero, malformed/duplicate identity rejected per owner; no invented reason/bin/header boolean | D30 §§2-6/10/14; BR-003; NFR-004 | P07-S01-T002-VERIFY-001 |
| P07-S01-T002-AC-002 | Canonical durable identities: Inspect actual source/event/reservation/accepted validators and installed constraints | One sales source/event owner; correct stamp/returns and event sourceRevision/operation uniqueness; active/terminal whole-row and action-key/single-source-action constraints retained | D29 §§7.2/9/13/15-18; BR-025 | P07-S01-T002-VERIFY-002 |
| P07-S01-T002-AC-003 | No runtime overclaim from contract pass: Consume exports from web/API without action implementation | Runtime exports/types agree; schema pass does not claim pick/return/stock/API/UI completion and no new posting engine exists | D04 §7; D20 §12 | P07-S01-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T002-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T002-AC-001; D30 §§2-6/10/14; BR-003; NFR-004 | Contract unit/serialization and export checks. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Required members/positive quantities/revisions/IDs/bounds enforced; unknown keys, fractions, zero, malformed/duplicate identity rejected per owner; no invented reason/bin/header boolean | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T002-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T002-AC-002; D29 §§7.2/9/13/15-18; BR-025 | Inspect actual named DB indexes/validators; isolated negative writes where needed. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | One sales source/event owner; correct stamp/returns and event sourceRevision/operation uniqueness; active/terminal whole-row and action-key/single-source-action constraints retained | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T002-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T002-AC-003; D04 §7; D20 §12 | Build/export checks only if actual code changes, targeted inspection. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Runtime exports/types agree; schema pass does not claim pick/return/stock/API/UI completion and no new posting engine exists | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T002; P07-S01-T002-AC-001, P07-S01-T002-AC-002, P07-S01-T002-AC-003; P07-S01-T002-VERIFY-001, P07-S01-T002-VERIFY-002, P07-S01-T002-VERIFY-003 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: FR-FUL-001/002; FR-SAL-003/004; BR-003/006/010/012/019/023/025; NFR-004; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T003 consumes read DTOs; T004/T005 consume exact public action contracts and canonical source/event identities. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned integrate exact pick and return contracts in canonical owners | P07-S01-T002-AC-001, P07-S01-T002-AC-002, P07-S01-T002-AC-003 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T003 consumes read DTOs; T004/T005 consume exact public action contracts and canonical source/event identities. | NOT STARTED; no earned P07 runtime capability | P07-S01-T002; D20 §§3-5/8; D29 §§4/7.2/9.1/9.3/13/15-18; D30 §§1-6/10/14; D31 §§5-8/10.2/10.4 | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T003

**Deliver scoped fulfillment queues and complete pick-list reads**

- [ ] P07-S01-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide actual protected To pick/Ready to ship read projections and usable read-only queue/pick-list screens from the frozen source plan. Qualify current normal Confirmed/Cancelled branches now, and hand actual Picked membership integration to T007 after its normal producer exists.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver scoped fulfillment queues and complete pick-list reads | Provide actual protected To pick/Ready to ship read projections and usable read-only queue/pick-list screens from the frozen source plan. Qualify current normal Confirmed/Cancelled branches now, and hand actual Picked membership integration to T007 after its normal producer exists. | FR-FUL-001; FR-SAL-004 contribution; BR-006/019/024; NFR-003/006/009/017; AS-003-C04; AS-017-C01/C05 |
| Current outcome versus later scope | T004 derives preparation only from these exact saved facts; T005/T006 use complete current review; T007 qualifies actual Picked/Cancelled queue and history integration. Posted shipments/history remain P07-S02. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001; FR-SAL-004 contribution; BR-006/019/024; NFR-003/006/009/017; AS-003-C04; AS-017-C01/C05 | D20 §§3-4/10-12; D29 §9/read indexes; D30 §§4-5/10/14-15; D28 route register; D07 scoped query state | Provide actual protected To pick/Ready to ship read projections and usable read-only queue/pick-list screens from the frozen source plan. Qualify current normal Confirmed/Cancelled branches now, and hand actual Picked membership integration to T007 after its normal producer exists. | P07-S01-T003-AC-001, P07-S01-T003-AC-002, P07-S01-T003-AC-003 | Named next/remaining owner: T004 derives preparation only from these exact saved facts; T005/T006 use complete current review; T007 qualifies actual Picked/Cancelled queue and history integration. Posted shipments/history remain P07-S02. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T003-AC-001, P07-S01-T003-AC-002, P07-S01-T003-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T002 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T003-AC-001 | Correct queue selection and filters: Normal Confirmed and never-confirmed/confirmed Cancelled source reads with documented query variants | Only exact scoped fixed-state records appear; normalized literal SO search, customer/warehouse/planned-date filters, allowed stable sort and full metadata work; read has no stock/event/key effect | FR-FUL-001; D20 §§4/10; D30 §5 | P07-S01-T003-VERIFY-001 |
| P07-S01-T003-AC-002 | Complete immutable ordered pick list: Normal confirmed multi-line/multi-bin source and legitimate master metadata/address changes | Every accepted allocation/ID/SKU/unit/bin/full quantity and recorded destination shown in exact walking order; visual grouping preserves identities; no allocator/current-default rewrite | AS-003-C04; BR-006; D20 §4.2 | P07-S01-T003-VERIFY-002 |
| P07-S01-T003-AC-003 | State, scope and unavailable distinction: Draft/historically confirmed Cancelled/foreign ID/failed commitment lookup and empty out-of-range page | Exact 30 state/non-disclosure/error envelope; retained accepted list where eligible, no foreign join detail, false empty/no commitments or missing-row repair; later normal Picked branch remains explicit T007 | D30 §§10/14; AS-010; NFR-017 | P07-S01-T003-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T003-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T003-AC-001; FR-FUL-001; D20 §§4/10; D30 §5 | Supertest/real read projection plus actual read UI. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Only exact scoped fixed-state records appear; normalized literal SO search, customer/warehouse/planned-date filters, allowed stable sort and full metadata work; read has no stock/event/key effect | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T003-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T003-AC-002; AS-003-C04; BR-006; D20 §4.2 | Independent source/DTO/browser comparison. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Every accepted allocation/ID/SKU/unit/bin/full quantity and recorded destination shown in exact walking order; visual grouping preserves identities; no allocator/current-default rewrite | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T003-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T003-AC-003; D30 §§10/14; AS-010; NFR-017 | API negative cases and real loading/empty/unavailable browser states. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Exact 30 state/non-disclosure/error envelope; retained accepted list where eligible, no foreign join detail, false empty/no commitments or missing-row repair; later normal Picked branch remains explicit T007 | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T003; P07-S01-T003-AC-001, P07-S01-T003-AC-002, P07-S01-T003-AC-003; P07-S01-T003-VERIFY-001, P07-S01-T003-VERIFY-002, P07-S01-T003-VERIFY-003 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: FR-FUL-001; FR-SAL-004 contribution; BR-006/019/024; NFR-003/006/009/017; AS-003-C04; AS-017-C01/C05; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T004 derives preparation only from these exact saved facts; T005/T006 use complete current review; T007 qualifies actual Picked/Cancelled queue and history integration. Posted shipments/history remain P07-S02. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned deliver scoped fulfillment queues and complete pick-list reads | P07-S01-T003-AC-001, P07-S01-T003-AC-002, P07-S01-T003-AC-003 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004 derives preparation only from these exact saved facts; T005/T006 use complete current review; T007 qualifies actual Picked/Cancelled queue and history integration. Posted shipments/history remain P07-S02. | NOT STARTED; no earned P07 runtime capability | P07-S01-T003; D20 §§3-4/10-12; D29 §9/read indexes; D30 §§4-5/10/14-15; D28 route register; D07 scoped query state | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T004

**Implement atomic full preparation on the existing sales coordinator**

- [ ] P07-S01-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement the actual normal protected sales.pick server producer and source/event/accepted identity integration while general Mark picked UI remains gated. Real confirmed producers and current own commitments qualify preparation without any physical deduction or release.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement atomic full preparation on the existing sales coordinator | Implement the actual normal protected sales.pick server producer and source/event/accepted identity integration while general Mark picked UI remains gated. Real confirmed producers and current own commitments qualify preparation without any physical deduction or release. | FR-FUL-002; BR-010/019/021/022/023/024/025; NFR-005; AS-006-C02 |
| Current outcome versus later scope | T005 uses this real normal Picked producer only in the isolated owned integration lane before broad UI exposure; T006 composes actual preparation review; T008/T009 finish current fault/race/recovery proof. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-002; BR-010/019/021/022/023/024/025; NFR-005; AS-006-C02 | D20 §§3/5/9/12; D29 §§7.2/9.1/9.3/13/15-18; D30 §10; D31 §§4-8/10.2/14-18 | Implement the actual normal protected sales.pick server producer and source/event/accepted identity integration while general Mark picked UI remains gated. Real confirmed producers and current own commitments qualify preparation without any physical deduction or release. | P07-S01-T004-AC-001, P07-S01-T004-AC-002, P07-S01-T004-AC-003, P07-S01-T004-AC-004 | Named next/remaining owner: T005 uses this real normal Picked producer only in the isolated owned integration lane before broad UI exposure; T006 composes actual preparation review; T008/T009 finish current fault/race/recovery proof. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T004-AC-001, P07-S01-T004-AC-002, P07-S01-T004-AC-003, P07-S01-T004-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T002 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T003 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| T005/T006 action consumer integration | before action | T004 normal producer may develop in isolated owned composition; complete actual full Picked return/cancel and per-action safety before general Mark picked exposure | NOT RUN; future earned consumer gate | No reverse dependency requiring the return outcome before writing its actual producer; no broad unsafe pick promotion | Produce actual normal source in isolated harness only, no public bypass/new writer |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Run targeted meaningful service/API/real replica assertions and record exact producer interface/evidence for T005-T009; broad race/fault branches stay explicitly T008/T009.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T004-AC-001 | Preparation changes only preparation: Normal legal H10/O1R4/O2R2 then full pick O1 | H10/R6/A4 and active own rows unchanged, balance stock revision unchanged, required control use advances correctly; SO Picked/stamp/revision plus one full ack event/accepted identity, no movement/shipment | AS-006-C02; BR-010/019; V31-07 | P07-S01-T004-VERIFY-001 |
| P07-S01-T004-AC-002 | Owned zero-free stock remains pickable: Normal guarded opening4→confirm4 gives H4/R4/A0; also intact own set after unrelated legal stock/release revision change | Full pick accepts without new free availability/pre-confirmation review gate/reallocation; H/R/freshness preserved and own relations remain exact | D20 §5.2; D31 §10.2 | P07-S01-T004-VERIFY-002 |
| P07-S01-T004-AC-003 | Exact complete new-action validation: Submit malformed/incomplete/duplicate/foreign/wrong/partial/stale/terminal or inconsistent own intent | Exact typed rejection and no business effect for that attempt; no dropped rows, hidden repair, overwrite, partial pick or other-order change | D20 §5; D30 §§10/14; BR-024 | P07-S01-T004-VERIFY-003 |
| P07-S01-T004-AC-004 | Atomic accepted identity: Record-write failure, same original accepted key and conflicting key body | Required failure aborts tentative source/event/control/accepted facts; matching replay preserves original stable result without another event/revision; changed ordered intent/revision/source conflicts | BR-021/023/025; V31-01/05 | P07-S01-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T004-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T004-AC-001; AS-006-C02; BR-010/019; V31-07 | Independent real replica post-snapshot plus direct API. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | H10/R6/A4 and active own rows unchanged, balance stock revision unchanged, required control use advances correctly; SO Picked/stamp/revision plus one full ack event/accepted identity, no movement/shipment | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T004-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T004-AC-002; D20 §5.2; D31 §10.2 | Real normal producers and independent revision/stock comparison. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Full pick accepts without new free availability/pre-confirmation review gate/reallocation; H/R/freshness preserved and own relations remain exact | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T004-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T004-AC-003; D20 §5; D30 §§10/14; BR-024 | Unit/API + real replica failed-attempt snapshot. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Exact typed rejection and no business effect for that attempt; no dropped rows, hidden repair, overwrite, partial pick or other-order change | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T004-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T004-AC-004; BR-021/023/025; V31-01/05 | Targeted real transaction/fault/replay cases; T008/T009 expand matrix. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Required failure aborts tentative source/event/control/accepted facts; matching replay preserves original stable result without another event/revision; changed ordered intent/revision/source conflicts | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T004; P07-S01-T004-AC-001, P07-S01-T004-AC-002, P07-S01-T004-AC-003, P07-S01-T004-AC-004; P07-S01-T004-VERIFY-001, P07-S01-T004-VERIFY-002, P07-S01-T004-VERIFY-003, P07-S01-T004-VERIFY-004 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: FR-FUL-002; BR-010/019/021/022/023/024/025; NFR-005; AS-006-C02; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T005 uses this real normal Picked producer only in the isolated owned integration lane before broad UI exposure; T006 composes actual preparation review; T008/T009 finish current fault/race/recovery proof. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned implement atomic full preparation on the existing sales coordinator | P07-S01-T004-AC-001, P07-S01-T004-AC-002, P07-S01-T004-AC-003, P07-S01-T004-AC-004 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T005 uses this real normal Picked producer only in the isolated owned integration lane before broad UI exposure; T006 composes actual preparation review; T008/T009 finish current fault/race/recovery proof. | NOT STARTED; no earned P07 runtime capability | P07-S01-T004; D20 §§3/5/9/12; D29 §§7.2/9.1/9.3/13/15-18; D30 §10; D31 §§4-8/10.2/14-18 | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T005

**Complete same-owner Picked return cancellation and real review UI**

- [ ] P07-S01-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Extend the existing sales cancellation service and shared cancel page to require every original-bin/full-quantity return acknowledgement for a normal Picked order. Complete this real API/UI/operation-recovery branch before allowing Mark picked admission; Draft/Confirmed cancellation retains its selected empty-return contract.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete same-owner Picked return cancellation and real review UI | Extend the existing sales cancellation service and shared cancel page to require every original-bin/full-quantity return acknowledgement for a normal Picked order. Complete this real API/UI/operation-recovery branch before allowing Mark picked admission; Draft/Confirmed cancellation retains its selected empty-return contract. | FR-SAL-003/004 contribution; BR-010/012/019/021/022/023/024; AS-006-C01/C03; NFR-003/006/007/008 |
| Current outcome versus later scope | T006 may qualify/enable actual Mark picked only after this normal return path and shared per-action safety are usable. T008-T012 close required integrated qualifications; S02 ship/cancel remains unqualified. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003/004 contribution; BR-010/012/019/021/022/023/024; AS-006-C01/C03; NFR-003/006/007/008 | D19 cancellation/cleanup; D20 §8; D29 §§7.2/9/13; D30 §§10/13-14; D31 §§4-8/10.4; D07/13/27/28; P06-GATE-007 and P07-GATE-003 | Extend the existing sales cancellation service and shared cancel page to require every original-bin/full-quantity return acknowledgement for a normal Picked order. Complete this real API/UI/operation-recovery branch before allowing Mark picked admission; Draft/Confirmed cancellation retains its selected empty-return contract. | P07-S01-T005-AC-001, P07-S01-T005-AC-002, P07-S01-T005-AC-003, P07-S01-T005-AC-004 | Named next/remaining owner: T006 may qualify/enable actual Mark picked only after this normal return path and shared per-action safety are usable. T008-T012 close required integrated qualifications; S02 ship/cancel remains unqualified. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T005-AC-001, P07-S01-T005-AC-002, P07-S01-T005-AC-003, P07-S01-T005-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T003 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T004 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| SG-04; P07-S01-GATE-002/003/004 | before action | Actual normal source/API/lookup/minimal marker/frozen original input/current security/outcome consumer qualifies before form dispatch; T005 return path precedes T006 pick promotion | NOT RUN | Qualification is an earned action gate, not a precondition to begin implementing this same consumer | Use isolated normal composition; no temporary success/release/queued action; T009 broader cases remain required for exit |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T005-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T005-AC-001; AS-006-C03; D20 §8; V31-07 | Actual API/real replica and normal-source browser return procedure. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Cancelled retains confirmed/picked stamps/frozen plan and full return provenance; H10/R2/A8, O1 whole rows released/O2 active; release event/accepted result coherent; no movement/shipment/extra owner | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T005-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T005-AC-002; AS-006-C01/C03; D30 §10; D31 §10.4 | Unit/API/real replica invalid attempt and regression assertions. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Picked invalid attempts reject with no release/new event; Draft/Confirmed require[] and keep existing behavior; no mandatory reason or new endpoint, no Shipped cancellation admission | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T005-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T005-AC-003; SG-04; AS-005; AS-017-C07-C10; D07/13/28/31 | Browser/network/storage/API evidence, T009 later complete matrix. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Complete accessible explicit review, original memory intent/minimal predispatch marker, truthful accepted/unknown and safe close; no persisted private checklist/body or old-epoch result; original reconciliation avoids repeated handling | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T005-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T005-AC-004; P06-GATE-007; P07-GATE-003; FR-SAL-003 | Source/route evidence plus actual normal end-to-end return check. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | One canonical sales cancellation/own-release path; actual API/UI/provenance qualified; test producer development not mistaken for general action admission; no temporary no-ack Picked release | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T005; P07-S01-T005-AC-001, P07-S01-T005-AC-002, P07-S01-T005-AC-003, P07-S01-T005-AC-004; P07-S01-T005-VERIFY-001, P07-S01-T005-VERIFY-002, P07-S01-T005-VERIFY-003, P07-S01-T005-VERIFY-004 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: FR-SAL-003/004 contribution; BR-010/012/019/021/022/023/024; AS-006-C01/C03; NFR-003/006/007/008; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T006 may qualify/enable actual Mark picked only after this normal return path and shared per-action safety are usable. T008-T012 close required integrated qualifications; S02 ship/cancel remains unqualified. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned complete same-owner picked return cancellation and real review ui | P07-S01-T005-AC-001, P07-S01-T005-AC-002, P07-S01-T005-AC-003, P07-S01-T005-AC-004 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006 may qualify/enable actual Mark picked only after this normal return path and shared per-action safety are usable. T008-T012 close required integrated qualifications; S02 ship/cancel remains unqualified. | NOT STARTED; no earned P07 runtime capability | P07-S01-T005; D19 cancellation/cleanup; D20 §8; D29 §§7.2/9/13; D30 §§10/13-14; D31 §§4-8/10.4; D07/13/27/28; P06-GATE-007 and P07-GATE-003 | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T006

**Deliver full preparation review and safe Mark picked consumer**

- [ ] P07-S01-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate actual complete pick-list preparation review with the normal sales.pick API and shared accepted-operation coordinator. Enable the documented Mark picked action only after the real Picked-return path exists and this consumer's security/marker/outcome behavior qualifies.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver full preparation review and safe Mark picked consumer | Integrate actual complete pick-list preparation review with the normal sales.pick API and shared accepted-operation coordinator. Enable the documented Mark picked action only after the real Picked-return path exists and this consumer's security/marker/outcome behavior qualifies. | FR-FUL-002; FR-SAL-004 contribution; BR-010/023; NFR-006/007/008; AS-006-C02; AS-005; AS-017-C07-C10 |
| Current outcome versus later scope | T007 consumes real Picked queues/source/events; T008/T009/T010/T011 qualify broader races/recovery/security/UI before sprint exit; no shipment consumer is enabled by this task. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-002; FR-SAL-004 contribution; BR-010/023; NFR-006/007/008; AS-006-C02; AS-005; AS-017-C07-C10 | D20 §§4-5/8-9/11; D07/08/13/26/27/28; D30 §§10/13-14; D31 §§8/10.2/16; SG-04; P07-GATE-003/004/006/007 | Integrate actual complete pick-list preparation review with the normal sales.pick API and shared accepted-operation coordinator. Enable the documented Mark picked action only after the real Picked-return path exists and this consumer's security/marker/outcome behavior qualifies. | P07-S01-T006-AC-001, P07-S01-T006-AC-002, P07-S01-T006-AC-003, P07-S01-T006-AC-004 | Named next/remaining owner: T007 consumes real Picked queues/source/events; T008/T009/T010/T011 qualify broader races/recovery/security/UI before sprint exit; no shipment consumer is enabled by this task. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T006-AC-001, P07-S01-T006-AC-002, P07-S01-T006-AC-003, P07-S01-T006-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T003 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T004 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T005 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| SG-04; P07-S01-GATE-002/003/004 | before action | Actual normal source/API/lookup/minimal marker/frozen original input/current security/outcome consumer qualifies before form dispatch; T005 return path precedes T006 pick promotion | NOT RUN | Qualification is an earned action gate, not a precondition to begin implementing this same consumer | Use isolated normal composition; no temporary success/release/queued action; T009 broader cases remain required for exit |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
5. Qualify actual normal source/API/result/lookup/storage/accepted/definitive/unknown/refresh-failed cases using isolated same application routes, then expose Mark picked only after T005's real return UI/API qualifies. Do not add public test bypass or flag-based alternate business writer.
6. Invalidate source/timeline/To pick/Ready to ship/dispatch summaries after accepted pick, while H/R stock remains authoritative unchanged. No optimistic deduction, automatic return/release, navigation-driven mutation or duplicate physical picking instruction.
7. Run appropriate meaningful consumer assertions, record current actual API/browser evidence and hand complete normal Picked source to T007/T008; T011 owns full required browser/AT matrix before sprint exit.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T006-AC-001 | Full explicit normal preparation: Open normal Confirmed list, leave an allocation unacknowledged, then explicitly complete all and review/submit | Incomplete form cannot send a partial pick; actual complete action yields Picked source/event once, unchanged stock/commitments and queue transition; no default tick/header-only completion | AS-006-C02; D20 §5; D28 form behavior | P07-S01-T006-VERIFY-001 |
| P07-S01-T006-AC-002 | Original review and safe dispatch: Dirty checklist, background refetch/source revision change, duplicate click/offline/reconnect | No silent rebase/auto-ack/payload overwrite/queued mutation; exact original revision/key/body dispatched only explicitly, duplicate blocked and stale typed review feedback preserves intent | AS-017-C07/C08; D07/31 | P07-S01-T006-VERIFY-002 |
| P07-S01-T006-AC-003 | Accepted, refresh-failed and unknown distinguishable: Actual accepted source with refresh loss, response loss, close/unmount/reload/body loss | Known acceptance kept before refresh; historical summary separate from current status; unknown remains until current-authorized lookup/allowed exact replay; no replacement key/reconstruction/false rollback/repeated physical pick | AS-005; AS-017-C07-C10; V34-19 | P07-S01-T006-VERIFY-003 |
| P07-S01-T006-AC-004 | Required first-action gate: Normal Mark picked admission is promoted | T005 normal complete return cancellation available, required minimal marker/current security qualified for pick, full review keyboard reachable; partial handling warning and safe source/return links usable | P07-GATE-003/004/006/007; SG-04 | P07-S01-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T006-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T006-AC-001; AS-006-C02; D20 §5; D28 form behavior | Actual browser/network/API and independent stock/event read. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Incomplete form cannot send a partial pick; actual complete action yields Picked source/event once, unchanged stock/commitments and queue transition; no default tick/header-only completion | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T006-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T006-AC-002; AS-017-C07/C08; D07/31 | Browser controlled refetch/network/lifetime cases. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | No silent rebase/auto-ack/payload overwrite/queued mutation; exact original revision/key/body dispatched only explicitly, duplicate blocked and stale typed review feedback preserves intent | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T006-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T006-AC-003; AS-005; AS-017-C07-C10; V34-19 | Actual browser and shared source lookup/marker integration. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Known acceptance kept before refresh; historical summary separate from current status; unknown remains until current-authorized lookup/allowed exact replay; no replacement key/reconstruction/false rollback/repeated physical pick | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T006-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T006-AC-004; P07-GATE-003/004/006/007; SG-04 | Normal source API/UI evidence and gate review. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | T005 normal complete return cancellation available, required minimal marker/current security qualified for pick, full review keyboard reachable; partial handling warning and safe source/return links usable | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T006; P07-S01-T006-AC-001, P07-S01-T006-AC-002, P07-S01-T006-AC-003, P07-S01-T006-AC-004; P07-S01-T006-VERIFY-001, P07-S01-T006-VERIFY-002, P07-S01-T006-VERIFY-003, P07-S01-T006-VERIFY-004 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: FR-FUL-002; FR-SAL-004 contribution; BR-010/023; NFR-006/007/008; AS-006-C02; AS-005; AS-017-C07-C10; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T007 consumes real Picked queues/source/events; T008/T009/T010/T011 qualify broader races/recovery/security/UI before sprint exit; no shipment consumer is enabled by this task. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned deliver full preparation review and safe mark picked consumer | P07-S01-T006-AC-001, P07-S01-T006-AC-002, P07-S01-T006-AC-003, P07-S01-T006-AC-004 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T007 consumes real Picked queues/source/events; T008/T009/T010/T011 qualify broader races/recovery/security/UI before sprint exit; no shipment consumer is enabled by this task. | NOT STARTED; no earned P07 runtime capability | P07-S01-T006; D20 §§4-5/8-9/11; D07/08/13/26/27/28; D30 §§10/13-14; D31 §§8/10.2/16; SG-04; P07-GATE-003/004/006/007 | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T007

**Integrate real Picked and returned source history consumers**

- [ ] P07-S01-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Finish the real Picked/Cancelled read and cache/history integration that could not be qualified by T003's Confirmed producer alone. Show retained plan, pick/return provenance, own active/released commitments and current versus recorded accepted facts across queue/source/customer/inventory consumers.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate real Picked and returned source history consumers | Finish the real Picked/Cancelled read and cache/history integration that could not be qualified by T003's Confirmed producer alone. Show retained plan, pick/return provenance, own active/released commitments and current versus recorded accepted facts across queue/source/customer/inventory consumers. | FR-FUL-001/002; FR-SAL-003/004; BR-006/018/019; NFR-009/017; AS-003-C04; AS-009-C01/C02/C05; AS-017-C01/C05 |
| Current outcome versus later scope | T008-T012 qualify integrated invariants/queries/lifetimes; T013 hands accepted Picked and same cancellation interfaces to P07-S02, which owns actual Shipped/consumed/shipment history. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001/002; FR-SAL-003/004; BR-006/018/019; NFR-009/017; AS-003-C04; AS-009-C01/C02/C05; AS-017-C01/C05 | D15 customer history; D17 source/physical separation; D19 history; D20 §§4/8/10-12; D29 §§7.2/9.3/13; D30 finite source/event/result reads; D07 invalidation | Finish the real Picked/Cancelled read and cache/history integration that could not be qualified by T003's Confirmed producer alone. Show retained plan, pick/return provenance, own active/released commitments and current versus recorded accepted facts across queue/source/customer/inventory consumers. | P07-S01-T007-AC-001, P07-S01-T007-AC-002, P07-S01-T007-AC-003 | Named next/remaining owner: T008-T012 qualify integrated invariants/queries/lifetimes; T013 hands accepted Picked and same cancellation interfaces to P07-S02, which owns actual Shipped/consumed/shipment history. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T007-AC-001, P07-S01-T007-AC-002, P07-S01-T007-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T003 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T005 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T006 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/sales.queries.ts; sales.mapper.ts; source event read owner | Actual T003 projection and T004/T005 producers required | Complete current/historical plan/events/own commitment composition and bounded event paging | No unbounded source timeline or pseudo physical rows |
| frontend/src/pages/sales/; frontend/src/features/sales/; existing customer/inventory consumers | Planned/reused actual source/detail/customer/reservation views | Normal Confirmed→Picked→Cancelled status/list/link/release invalidation and provenance presentation | Shipment detail/history deferred S02, not a fake record |
| backend/tests/integration/; tests/e2e/ | Planned real source/read/cache cases | Normal typed-independent retained snapshots/lineage and no stale accepted DTO overwrite | Customer/master current labels supplemental only |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use normal T006 preparation and T005 return/cancel to produce actual Picked and historically picked Cancelled sources; retain all original confirmed/picked/return facts, no raw future-state fixtures.
2. Qualify exact queue transition Confirmed To pick→Picked Ready to ship→Cancelled absent from active queues, with accepted pick-list retained on historically confirmed terminal order and no shipment stub/history row.
3. Read timeline as separately bounded immutable events; relate original active/released reservations and accepted-operation summary without converting reserve/pick/release into physical movements or exposing internal controls.
4. Integrate actual source/customer/order/bin/product/movement links and recorded facts after legitimate master/name/address/default changes; a missing/foreign linked record follows exact current scope policy, not live snapshot repair.
5. Apply pick and release invalidation to existing actual consumers; cancelled release updates R/A, while pick H/R is unchanged. Reject current/historical aliasing: old accepted pick replay remains historical even if source later Cancelled.
6. Verify independent current source/commitment/event/movement/read snapshots and actual browser links/cache refresh, including empty/error/unavailable behavior and scoped replay. Record explicit future S02 Shipped/consumed/shipment and legal physical clearance branches.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T007-AC-001 | Actual queue/lifecycle read branch: Normal confirm→pick→full return cancellation | Exact queue membership each state, immutable retained list/picked/return facts and bounded source events; no shipment record/physical pick or return contribution invented | FR-FUL-001; AS-003-C04; D20 §§3/4/8 | P07-S01-T007-VERIFY-001 |
| P07-S01-T007-AC-002 | Recorded lineage and consumer invalidation: Normal master metadata/address/default changes and accepted pick/cancel refresh | Recorded source/unit/price/destination/bin and actor/time remain; source/customer/commitment/context links correctly scoped; pick stock unchanged, cancel own R/A refreshed without client arithmetic | AS-009-C01/C02/C05; AS-017-C05; NFR-009/017 | P07-S01-T007-VERIFY-002 |
| P07-S01-T007-AC-003 | Historical accepted result versus current source: Replay original accepted pick after later actual cancellation; separately force read refresh failure | One historical accepted summary, no second event/change or old Picked overwrite; current Cancelled source remains canonical, acceptance and freshness failure distinct | BR-023; AS-005; D29 §13/D30/D31 | P07-S01-T007-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T007-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T007-AC-001; FR-FUL-001; AS-003-C04; D20 §§3/4/8 | Real API/browser normal producer sequence. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Exact queue membership each state, immutable retained list/picked/return facts and bounded source events; no shipment record/physical pick or return contribution invented | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T007-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T007-AC-002; AS-009-C01/C02/C05; AS-017-C05; NFR-009/017 | Independent stored source/event/snapshot + actual browser consumers. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Recorded source/unit/price/destination/bin and actor/time remain; source/customer/commitment/context links correctly scoped; pick stock unchanged, cancel own R/A refreshed without client arithmetic | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T007-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T007-AC-003; BR-023; AS-005; D29 §13/D30/D31 | API original-key replay/current read and real browser cache checks. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | One historical accepted summary, no second event/change or old Picked overwrite; current Cancelled source remains canonical, acceptance and freshness failure distinct | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T007; P07-S01-T007-AC-001, P07-S01-T007-AC-002, P07-S01-T007-AC-003; P07-S01-T007-VERIFY-001, P07-S01-T007-VERIFY-002, P07-S01-T007-VERIFY-003 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: FR-FUL-001/002; FR-SAL-003/004; BR-006/018/019; NFR-009/017; AS-003-C04; AS-009-C01/C02/C05; AS-017-C01/C05; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T008-T012 qualify integrated invariants/queries/lifetimes; T013 hands accepted Picked and same cancellation interfaces to P07-S02, which owns actual Shipped/consumed/shipment history. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned integrate real picked and returned source history consumers | P07-S01-T007-AC-001, P07-S01-T007-AC-002, P07-S01-T007-AC-003 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T008-T012 qualify integrated invariants/queries/lifetimes; T013 hands accepted Picked and same cancellation interfaces to P07-S02, which owns actual Shipped/consumed/shipment history. | NOT STARTED; no earned P07 runtime capability | P07-S01-T007; D15 customer history; D17 source/physical separation; D19 history; D20 §§4/8/10-12; D29 §§7.2/9.3/13; D30 finite source/event/result reads; D07 invalidation | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T008

**Qualify preparation and return atomic faults and legal races**

- [ ] P07-S01-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Prove actual current pick and full Picked cancellation boundaries on a real replica set, including all applicable write failures, duplicate preparation and pick-versus-Confirmed-cancel orderings. Preserve precise current source/effect/accepted evidence and defer ship-versus-cancel to S02.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify preparation and return atomic faults and legal races | Prove actual current pick and full Picked cancellation boundaries on a real replica set, including all applicable write failures, duplicate preparation and pick-versus-Confirmed-cancel orderings. Preserve precise current source/effect/accepted evidence and defer ship-versus-cancel to S02. | BR-010/012/019/021/022/023/025; NFR-005/012; AS-005; AS-006-C01/C02/C03; V31-01/05/07; V34-10/21 |
| Current outcome versus later scope | T009 extends driver/commit/response ambiguity; T013 handoff retains real ship/cancel/duplicate-shipment/source effects for S02 and no claim of completed AS-006-C06. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-010/012/019/021/022/023/025; NFR-005/012; AS-005; AS-006-C01/C02/C03; V31-01/05/07; V34-10/21 | D31 §§4-8/10.2/10.4/14-18; D34 §§8-10 and fault/overlap procedures; P07-V05/V11 | Prove actual current pick and full Picked cancellation boundaries on a real replica set, including all applicable write failures, duplicate preparation and pick-versus-Confirmed-cancel orderings. Preserve precise current source/effect/accepted evidence and defer ship-versus-cancel to S02. | P07-S01-T008-AC-001, P07-S01-T008-AC-002, P07-S01-T008-AC-003 | Named next/remaining owner: T009 extends driver/commit/response ambiguity; T013 handoff retains real ship/cancel/duplicate-shipment/source effects for S02 and no claim of completed AS-006-C06. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T008-AC-001, P07-S01-T008-AC-002, P07-S01-T008-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T004 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T005 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T006 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T007 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/sales.pick.test.ts; sales.cancel.test.ts; backend/tests/support/ | Planned domain tests over existing real replica harness | Constructor-injected isolated failpoints/barriers and independent coherent before/after reads | No production fail header/route or fake raw positive lifecycle |
| backend/src/modules/sales/; backend/src/infrastructure/database/; backend/src/modules/inventory/ | Actual consumed service/runner/control owners | Fix discovered actual conditional/session/control/effect defects in owner only | No substitute test-only transaction or cleanup repair |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Build each branch through legal guarded stock, normal source confirmation, T004 pick and T005 cancellation. Capture coherent independent H/R/active reservations/source/events/movements/operations/control/use before and after.
2. Inject real failures after each applicable admission/master/use/balance-control, reservation, source, event and accepted-operation write and before commit. Pick has no reservation quantity/physical movement write; do not invent one merely for fault coverage. Cancellation includes actual R/own terminal updates.
3. Assert definite-abort all-or-nothing including earlier line/row/control/source facts and original currency/use provenance. No deleting tentative artifacts or manually balancing stock to imitate transaction abort.
4. Race same-key and different-key preparation and Confirmed pick-versus-cancel with controlled A-first, B-first and true overlap before genuine exclusive controls. Run D34's repeated critical overlaps on fresh owned fixtures; do not force both contenders past an exclusive gate.
5. On cancel-first, pick cannot accept; on pick-first, stale Confirmed cancellation with original revision/empty acknowledgements must not release Picked stock and requires the real full return procedure. Verify exact counts/source/event/active-or-released whole sets with O2 preserved.
6. Fix introduced owner defects, rerun affected checks and retain failed evidence history. Quiesce all actual driver work before cleanup; record ship/cancel, shipped terminal and physical dispatch branches as S02 remaining.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T008-AC-001 | Every applicable definite-abort boundary: Inject failure after each actual required write/control and before commit for pick and Picked release | No partial source/stamp/event/operation/control or reservation/R effect remains for the failed attempt; H/physical history unchanged; earlier accepted facts not removed | V31-01; BR-021; P07-V11 | P07-S01-T008-VERIFY-001 |
| P07-S01-T008-AC-002 | Duplicate preparation winner: Same-key and fresh-key normal pick requests overlap | At most one preparation transition/event/accepted source-action; matching replay only original result, fresh repeat exact typed denial/no alias; no stock/freshness change | V31-05/07; BR-023/025 | P07-S01-T008-VERIFY-002 |
| P07-S01-T008-AC-003 | Legal pick/cancel orderings: Current Confirmed order, valid original pick and empty-return Confirmed cancel intents | One legal source outcome; cancellation winner releases own only and blocks pick; pick winner preserves commitments and makes stale empty-return cancel reject rather than releasing Picked; never mixed source/history | D20 §9; AS-006; V31-07; V34-21 | P07-S01-T008-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T008-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T008-AC-001; V31-01; BR-021; P07-V11 | Real replica fault matrix with independent coherent snapshots. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | No partial source/stamp/event/operation/control or reservation/R effect remains for the failed attempt; H/physical history unchanged; earlier accepted facts not removed | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T008-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T008-AC-002; V31-05/07; BR-023/025 | Real separate-session duplicate race and counts/index inspection. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | At most one preparation transition/event/accepted source-action; matching replay only original result, fresh repeat exact typed denial/no alias; no stock/freshness change | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T008-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T008-AC-003; D20 §9; AS-006; V31-07; V34-21 | Controlled both legal orderings plus true overlap, minimum ten fresh-fixture critical overlaps under D34. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | One legal source outcome; cancellation winner releases own only and blocks pick; pick winner preserves commitments and makes stale empty-return cancel reject rather than releasing Picked; never mixed source/history | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T008; P07-S01-T008-AC-001, P07-S01-T008-AC-002, P07-S01-T008-AC-003; P07-S01-T008-VERIFY-001, P07-S01-T008-VERIFY-002, P07-S01-T008-VERIFY-003 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: BR-010/012/019/021/022/023/025; NFR-005/012; AS-005; AS-006-C01/C02/C03; V31-01/05/07; V34-10/21; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T009 extends driver/commit/response ambiguity; T013 handoff retains real ship/cancel/duplicate-shipment/source effects for S02 and no claim of completed AS-006-C06. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned qualify preparation and return atomic faults and legal races | P07-S01-T008-AC-001, P07-S01-T008-AC-002, P07-S01-T008-AC-003 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T009 extends driver/commit/response ambiguity; T013 handoff retains real ship/cancel/duplicate-shipment/source effects for S02 and no claim of completed AS-006-C06. | NOT STARTED; no earned P07 runtime capability | P07-S01-T008; D31 §§4-8/10.2/10.4/14-18; D34 §§8-10 and fault/overlap procedures; P07-V05/V11 | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T009

**Qualify original-intent recovery and action lifetimes**

- [ ] P07-S01-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Exercise actual sales.pick and Picked sales.cancel accepted identity, driver/commit ambiguity and normal client recovery. Shared fixture-level coordinator tests alone are insufficient; qualify real source/API/result/journal/error/epoch consumers without reconstructing lost commands or repeating physical handling.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify original-intent recovery and action lifetimes | Exercise actual sales.pick and Picked sales.cancel accepted identity, driver/commit ambiguity and normal client recovery. Shared fixture-level coordinator tests alone are insufficient; qualify real source/API/result/journal/error/epoch consumers without reconstructing lost commands or repeating physical handling. | BR-023/025; NFR-007/008/014; AS-005 applicable children; AS-010; AS-017-C07-C10; V31-05; V34-19/21 |
| Current outcome versus later scope | T010/T011 qualify current security and supported UI matrix; S02 must repeat actual source-specific shipping tracking/consume/single-shipment recovery, not inherit a blanket PASS. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023/025; NFR-007/008/014; AS-005 applicable children; AS-010; AS-017-C07-C10; V31-05; V34-19/21 | D07/13; D29 §13; D30 §§3/10/13-14; D31 §§5-8/14-18; D34 §10; SG-04 | Exercise actual sales.pick and Picked sales.cancel accepted identity, driver/commit ambiguity and normal client recovery. Shared fixture-level coordinator tests alone are insufficient; qualify real source/API/result/journal/error/epoch consumers without reconstructing lost commands or repeating physical handling. | P07-S01-T009-AC-001, P07-S01-T009-AC-002, P07-S01-T009-AC-003, P07-S01-T009-AC-004 | Named next/remaining owner: T010/T011 qualify current security and supported UI matrix; S02 must repeat actual source-specific shipping tracking/consume/single-shipment recovery, not inherit a blanket PASS. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T009-AC-001, P07-S01-T009-AC-002, P07-S01-T009-AC-003, P07-S01-T009-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T004 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T005 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T006 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T007 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T008 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/; backend/tests/support/ | Planned source-specific driver/transport/commit faults over real runner | Actual accepted-key/source/digest/result/majority/abort/commit/late-work checks | No fake success/absence as original rollback proof |
| frontend/src/ shared operation coordinator/access/query owners; frontend/src/features/sales/ | Reuse actual shared coordinator and T005/T006 consumers | Close/reload/lookup/marker/original memory/epoch handling fixes in owning code | No second payload store, automatic mutation retry or new operations browser route |
| tests/e2e/; frontend/tests/ | Planned normal-source recovery/lifetime checks | Actual pick and full return forms/API/lookup/storage and status assertions | Safe synthetic actors/context; no raw keys/digests/CSRF in evidence |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Run actual normal pick and return operations with response loss, decoding/transport failure, accepted-but-refresh-failed, driver transient body errors, ambiguous commit and late work. Preserve exact original reviewed body/key/source/IDs and current security.
2. Prove selected Core one-session sequential transaction and retry budgets: at most3 body attempts/shared8s work, at most3 commit calls/transaction, max2s server commit, remaining-time condition and 15s response limit under D31. No fresh body after commit may have been sent; track late work/quiesce before teardown.
3. Exercise matching accepted preflight before new-state/master/revision checks and mandatory gated current recheck/abort-provisional-control/fresh-majority reconfirm behavior. Same key changed source/revision/acknowledgement quantity/order conflicts; fresh-key protected repeat cannot alias acceptance.
4. Inspect minimal stockroom.operations.v1 predispatch marker closed schema/20 unresolved per tab/2KiB UTF-8 each. Full/corrupt/unavailable storage blocks new required dispatch without discarding aged/foreign unresolved identity; read inspection remains usable, no private full body/checklist/address/token/digest persists.
5. Exercise frozen memory/body survives route/dialog closure, exact explicit original replay, body loss on reload, four read-only lookups at1/2/4/8s respecting Retry-After and stop rules, explicit bounded recheck and unresolved persistence. Missing/404/denied/unavailable/later failed attempt cannot establish original no-effect.
6. Exercise access retirement/logout/relogin/demo/history/pageshow/focus/reconnect and delayed old callbacks against actual private consumers; no old DTO/cache/toast/navigation or queued mutation appears. Close/Escape/Fetch abort never claims business cancel/rollback.
7. Keep owner physical handling attestation and reconciliation honest: no re-pick/re-return/new key instruction on unknown. Record source-specific actual outcomes, timings/resources and limitations; retain unqualified actual-host/proxy/election/restore branches.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T009-AC-001 | Persisted accepted identity and historical replay: Actual normal pick then cancel/replay with original old source revision; same-key conflicts and response loss | Original stable bounded accepted summary returned under current authority with no duplicate event/control/material effect; current source separately read; changed semantic body/source conflicts | AS-005; V31-05; D29 §13/D31 preflight | P07-S01-T009-VERIFY-001 |
| P07-S01-T009-AC-002 | Driver/commit ambiguity remains honest: Inject genuine permitted body/commit/response failure and time-budget exhaustion | Only permitted definite body retry or same-session commit recovery; unknown not guessed rollback, no fresh body/replacement key; accepted effect/event/source stays coherent and late work owned | V34-21; D31 selected retry profile | P07-S01-T009-VERIFY-002 |
| P07-S01-T009-AC-003 | Minimal journal and original body lifetime: Storage quota/corrupt/unavailable/capacity; close/reload loses body; pending lookup unavailable/absent | Required marker before dispatch/no private payload, safe new-action blocking; current-authorized bounded read-only recovery and explicit original-memory replay only; lost body not rebuilt from marker/current source | D07/13/30/31; V34-19 | P07-S01-T009-VERIFY-003 |
| P07-S01-T009-AC-004 | Current acceptance versus access/view freshness: Acceptance with failed refresh, retired epoch delayed result/error, offline/reconnect/history restoration | Accepted recorded before invalidation, current source not overwritten by old result; no retired disclosure/toast/nav/automatic queued posting/physical repetition; later denial not original no-effect proof | AS-010; AS-017-C07-C10; V34-19 | P07-S01-T009-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T009-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T009-AC-001; AS-005; V31-05; D29 §13/D31 preflight | Real API/replica persisted evidence and current browser source. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Original stable bounded accepted summary returned under current authority with no duplicate event/control/material effect; current source separately read; changed semantic body/source conflicts | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T009-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T009-AC-002; V34-21; D31 selected retry profile | Real driver/session/fault/timing and independent accepted/source lookup. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Only permitted definite body retry or same-session commit recovery; unknown not guessed rollback, no fresh body/replacement key; accepted effect/event/source stays coherent and late work owned | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T009-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T009-AC-003; D07/13/30/31; V34-19 | Actual storage/network/browser normal pick and return consumers. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Required marker before dispatch/no private payload, safe new-action blocking; current-authorized bounded read-only recovery and explicit original-memory replay only; lost body not rebuilt from marker/current source | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T009-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T009-AC-004; AS-010; AS-017-C07-C10; V34-19 | Actual browser current/retired scope and late response matrix. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Accepted recorded before invalidation, current source not overwritten by old result; no retired disclosure/toast/nav/automatic queued posting/physical repetition; later denial not original no-effect proof | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T009; P07-S01-T009-AC-001, P07-S01-T009-AC-002, P07-S01-T009-AC-003, P07-S01-T009-AC-004; P07-S01-T009-VERIFY-001, P07-S01-T009-VERIFY-002, P07-S01-T009-VERIFY-003, P07-S01-T009-VERIFY-004 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: BR-023/025; NFR-007/008/014; AS-005 applicable children; AS-010; AS-017-C07-C10; V31-05; V34-19/21; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T010/T011 qualify current security and supported UI matrix; S02 must repeat actual source-specific shipping tracking/consume/single-shipment recovery, not inherit a blanket PASS. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned qualify original-intent recovery and action lifetimes | P07-S01-T009-AC-001, P07-S01-T009-AC-002, P07-S01-T009-AC-003, P07-S01-T009-AC-004 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T010/T011 qualify current security and supported UI matrix; S02 must repeat actual source-specific shipping tracking/consume/single-shipment recovery, not inherit a blanket PASS. | NOT STARTED; no earned P07 runtime capability | P07-S01-T009; D07/13; D29 §13; D30 §§3/10/13-14; D31 §§5-8/14-18; D34 §10; SG-04 | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T010

**Verify current scope, admission and cleanup constraints**

- [ ] P07-S01-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify actual preparation/return read, write, source/operation lookup and linked-resource consumers under current private authority, both subscription plans and fixed demo denial. Test only legally possible master/archive/admission races and preserve the selected safe same-scope cancellation cleanup exception.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify current scope, admission and cleanup constraints | Qualify actual preparation/return read, write, source/operation lookup and linked-resource consumers under current private authority, both subscription plans and fixed demo denial. Test only legally possible master/archive/admission races and preserve the selected safe same-scope cancellation cleanup exception. | NFR-003/004/005; BR-020/022/024; AS-010-C01-C06; AS-009-C06; V34-19/21 |
| Current outcome versus later scope | T011/T012 consume verified actual source/security for current matrix/read integrity; S02 must qualify its distinct shipment/history/consume/result consumers and later real host security remains NOT RUN. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-003/004/005; BR-020/022/024; AS-010-C01-C06; AS-009-C06; V34-19/21 | D12/13/14-16/19/20/24/25; D29 controls; D30 §§3/10/13-15; D31 genuine current boundary and §10.4 cleanup | Qualify actual preparation/return read, write, source/operation lookup and linked-resource consumers under current private authority, both subscription plans and fixed demo denial. Test only legally possible master/archive/admission races and preserve the selected safe same-scope cancellation cleanup exception. | P07-S01-T010-AC-001, P07-S01-T010-AC-002, P07-S01-T010-AC-003, P07-S01-T010-AC-004 | Named next/remaining owner: T011/T012 consume verified actual source/security for current matrix/read integrity; S02 must qualify its distinct shipment/history/consume/result consumers and later real host security remains NOT RUN. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T010-AC-001, P07-S01-T010-AC-002, P07-S01-T010-AC-003, P07-S01-T010-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T004 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T005 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T006 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T007 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/; protected auth/workspace/master/operation public interfaces | Actual current source/read/action consumers required | Verify workspace/parent/current membership/security/control relationships and no foreign result/joins | No client-selected workspace or key-as-authority |
| backend/tests/integration/; tests/e2e/ | Planned direct API/current browser and genuine overlap cases | Two synthetic private contexts plus explicit finite fixed demo; Starter/Pro core actions | No public mutable seed/test route or actual private evidence |
| frontend/src/ access/query/coordinator owners; sales feature | Existing private-demo epoch owners consumed | Scope cache/forms/result/status and retire old consumer responses | No owner-cookie elevation of demo |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Create isolated synthetic authenticated contexts through actual owner/session/provisioning contract where authorized. Test current authorization on parent source, own allocation/reservation/bin/customer/product/event/operation projections and aggregate reads, including guessed foreign identifiers.
2. Exercise exact missing/expired/session/current membership denial, origin/CSRF/strict methods and malformed/foreign relationship error policies without leaking values. Protected body lookup remains current-authorized and source-bound.
3. Exercise both Starter and Pro normal full pick/return/history; no Pro gate is added for core fulfillment. Fixed demo GET/HEAD projections follow explicit D30 surface; recognized writes deny even with valid owner cookie/CSRF and may not expose private source/result data.
4. Inspect and contend genuine mutable user/workspace/master/bin/product/unit/source/balance controls in canonical order. For active committed sources, normal archive may itself be blocked: assert the lawful blocker and no orphan acceptance, not two impossible successful orderings.
5. Use actual eligible competing writers for legal before/after/overlap cases. Preserve D19/D31 narrow same-scope safe cancellation cleanup; label impossible archive-with-active-commitment anomaly vectors as pure policy/integrity negatives, not normal workflow evidence.
6. Verify logout/principal/workspace/demo retirement and source/key spoofing at API plus actual UI/cache/result lifetimes. Record local cookie/session target limits; actual production HTTPS proxy/native host security remains separately owned.
7. Fix relevant current consumer defects, rerun affected evidence and bind exact negative/plan/admission branches without claiming full future demo/public/plan UI qualification.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T010-AC-001 | Private source/result/linked scope: Two workspaces, foreign parent/child/own-row/customer/bin/event/result and current security denial inputs | Exact non-disclosure/status/problem contract with no foreign detail or effect; client IDs/key never grant authority, current security required on protected lookup | AS-010-C01-C06; D13/30 | P07-S01-T010-VERIFY-001 |
| P07-S01-T010-AC-002 | Both plans and fixed read-only demo: Normal Starter/Pro pick/return and recognized demo mutation with valid owner cookie/CSRF | Core private actions allowed on both plans; demo writes always rejected and fixed finite reads cannot expose private data/result or allocate mutation authority | D24/25/30; NFR-003 | P07-S01-T010-VERIFY-002 |
| P07-S01-T010-AC-003 | Genuine eligibility and cleanup: Legally possible current admission/metadata/stock conflicts and active-commitment archive attempts | Real controls serialize lawful outcomes, no stale/foreign/orphan accepted source; legal archive blocker enforced; same-scope safe cleanup retained without admitting new stock/action into invalid master | BR-020/024; AS-009-C06; D19/D31 | P07-S01-T010-VERIFY-003 |
| P07-S01-T010-AC-004 | Access retirement safety: Logout/relogin/demo transition with delayed normal pick/return read/result/error | No old-scope DTO/form/checklist/token/cache/toast/nav/queued action leaks; unknown original outcome not erased or inferred from new denial | D07/13; V34-19 | P07-S01-T010-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T010-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T010-AC-001; AS-010-C01-C06; D13/30 | Direct API + actual current browser/private cache tests. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Exact non-disclosure/status/problem contract with no foreign detail or effect; client IDs/key never grant authority, current security required on protected lookup | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T010-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T010-AC-002; D24/25/30; NFR-003 | Normal plan fixtures and direct API/demo consumer checks. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Core private actions allowed on both plans; demo writes always rejected and fixed finite reads cannot expose private data/result or allocate mutation authority | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T010-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T010-AC-003; BR-020/024; AS-009-C06; D19/D31 | Real replica/control inspection and valid overlap; anomaly vectors separately labeled. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Real controls serialize lawful outcomes, no stale/foreign/orphan accepted source; legal archive blocker enforced; same-scope safe cleanup retained without admitting new stock/action into invalid master | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T010-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T010-AC-004; D07/13; V34-19 | Actual browser epoch/network/storage cases. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | No old-scope DTO/form/checklist/token/cache/toast/nav/queued action leaks; unknown original outcome not erased or inferred from new denial | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T010; P07-S01-T010-AC-001, P07-S01-T010-AC-002, P07-S01-T010-AC-003, P07-S01-T010-AC-004; P07-S01-T010-VERIFY-001, P07-S01-T010-VERIFY-002, P07-S01-T010-VERIFY-003, P07-S01-T010-VERIFY-004 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: NFR-003/004/005; BR-020/022/024; AS-010-C01-C06; AS-009-C06; V34-19/21; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T011/T012 consume verified actual source/security for current matrix/read integrity; S02 must qualify its distinct shipment/history/consume/result consumers and later real host security remains NOT RUN. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned verify current scope, admission and cleanup constraints | P07-S01-T010-AC-001, P07-S01-T010-AC-002, P07-S01-T010-AC-003, P07-S01-T010-AC-004 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011/T012 consume verified actual source/security for current matrix/read integrity; S02 must qualify its distinct shipment/history/consume/result consumers and later real host security remains NOT RUN. | NOT STARTED; no earned P07 runtime capability | P07-S01-T010; D12/13/14-16/19/20/24/25; D29 controls; D30 §§3/10/13-15; D31 genuine current boundary and §10.4 cleanup | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T011

**Qualify current screens across required browser and assistive matrix**

- [ ] P07-S01-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify actual To pick/Ready to ship/pick-list/full preparation/full return cancellation and affected source/history consumers with the required current responsive, keyboard, browser and assistive checks. Static review or component snapshots cannot stand in for actual visual/AT behavior.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify current screens across required browser and assistive matrix | Verify actual To pick/Ready to ship/pick-list/full preparation/full return cancellation and affected source/history consumers with the required current responsive, keyboard, browser and assistive checks. Static review or component snapshots cannot stand in for actual visual/AT behavior. | NFR-006/007/008/018; AS-017-C01/C05/C07-C10; AS-006-C02/C03; V34-10/19 |
| Current outcome versus later scope | T012/T013 consume current UI evidence; P07-S02 shipment review/tracking/history requires its own actual matrix, while later release-native/host/restore remain separate. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/008/018; AS-017-C01/C05/C07-C10; AS-006-C02/C03; V34-10/19 | D08/26/27/28; D34 supported browser/AT/viewport/style matrix; P07-V17 | Verify actual To pick/Ready to ship/pick-list/full preparation/full return cancellation and affected source/history consumers with the required current responsive, keyboard, browser and assistive checks. Static review or component snapshots cannot stand in for actual visual/AT behavior. | P07-S01-T011-AC-001, P07-S01-T011-AC-002, P07-S01-T011-AC-003 | Named next/remaining owner: T012/T013 consume current UI evidence; P07-S02 shipment review/tracking/history requires its own actual matrix, while later release-native/host/restore remain separate. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T011-AC-001, P07-S01-T011-AC-002, P07-S01-T011-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T005 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T006 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T007 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T009 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T010 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/sales/; frontend/src/features/sales/; shared tokens/components/status/dialog owners | Actual normal-source screens required | Fix full checklist reachability/focus/form errors/status/close/dirty state/responsive integration in owners | No copied design gallery or new state engine |
| tests/e2e/; frontend/tests/; existing Evidence policy | Planned actual journeys/assertions and sanitized captures | Automation plus native keyboard/AT/manual observations at specified current matrix | Label actual/manual/emulated layers and limitations |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect selected D34 current stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit matrix. Confirm actual target revisions and safe fixtures before executing; missing required current target remains NOT RUN.
2. Run normal full pick/return/queue/source journeys with loading, successful empty, filtered out-of-range, unavailable/error/stale, incomplete handling, rejected, accepted, accepted-refresh-failed and unknown states. Dirty checklist/refetch never silently changes review; complete original bin/full quantity return accessible.
3. Exercise keyboard-only complete traversal, headings/title/route focus, dialog focus/trap/return/Escape/Close, field and summary errors, one live status announcement, contextual disabled reasons, source/result recovery links and no focus theft on refetch.
4. Verify applicable 320×800,390×844,768×1024,1024×768,1440×900; every changed screen at390/1440. Test touch Chromium/WebKit390 portrait/landscape labeled emulation. Bounded200-allocation scrolling must keep every row reviewable, never acknowledge just a table page.
5. Run actual NVDA+Edge, required contrast,200% text zoom,320CSS-pixel reflow,text spacing,forced-colors/reduced-motion checks under D34. Record genuine native/manual observations, not DOM assumptions or emulation claimed as a physical device.
6. Verify physical-attestation/incomplete preparation/return wording and no blind repeat handling after conflict/unknown. Fix regressions and rerun affected checks, recording safe current screenshots or traces only as supporting visual evidence.
7. Bind actual per-screen/layer evidence and exact outstanding target/check; do not defer required current browser/AT acceptance wholesale to P12 or claim P07-S02 shipment screen qualified.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T011-AC-001 | Actual meaningful normal flows and statuses: Use real normal prepared/returned sources and controlled read/action outcomes | All current screen/form/queue/source states actionable, full bounded checklist reachable, no prechecked/header-only completion or stale/unknown false success; physical procedure accurately described | AS-017 relevant children; D20 §§5/8/11 | P07-S01-T011-VERIFY-001 |
| P07-S01-T011-AC-002 | Keyboard and assistive behavior: Keyboard-only plus actual NVDA+Edge normal review/error/close/accepted/unknown flow | Accessible names/order/focus/dialog return/error summaries/one status announcement and actionable source recovery pass; close not business cancellation | NFR-006; D08/27/28/34 | P07-S01-T011-VERIFY-002 |
| P07-S01-T011-AC-003 | Responsive/style/current target matrix: Applicable specified viewports/touch emulation and contrast/text/reflow/spacing/forced-colors/reduced-motion | Required controls/quantities/context readable and reachable without loss; actual target/layer recorded; missing current required branch remains open | AS-017-C07-C10; D34 matrix | P07-S01-T011-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T011-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T011-AC-001; AS-017 relevant children; D20 §§5/8/11 | Normal-source browser journeys at required matrix. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | All current screen/form/queue/source states actionable, full bounded checklist reachable, no prechecked/header-only completion or stale/unknown false success; physical procedure accurately described | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T011-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T011-AC-002; NFR-006; D08/27/28/34 | Actual keyboard and AT observations, automation supporting. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Accessible names/order/focus/dialog return/error summaries/one status announcement and actionable source recovery pass; close not business cancellation | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T011-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T011-AC-003; AS-017-C07-C10; D34 matrix | Actual browser/native/manual style checks and labeled emulation. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Required controls/quantities/context readable and reachable without loss; actual target/layer recorded; missing current required branch remains open | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T011; P07-S01-T011-AC-001, P07-S01-T011-AC-002, P07-S01-T011-AC-003; P07-S01-T011-VERIFY-001, P07-S01-T011-VERIFY-002, P07-S01-T011-VERIFY-003 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: NFR-006/007/008/018; AS-017-C01/C05/C07-C10; AS-006-C02/C03; V34-10/19; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T012/T013 consume current UI evidence; P07-S02 shipment review/tracking/history requires its own actual matrix, while later release-native/host/restore remain separate. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned qualify current screens across required browser and assistive matrix | P07-S01-T011-AC-001, P07-S01-T011-AC-002, P07-S01-T011-AC-003 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T012/T013 consume current UI evidence; P07-S02 shipment review/tracking/history requires its own actual matrix, while later release-native/host/restore remain separate. | NOT STARTED; no earned P07 runtime capability | P07-S01-T011; D08/26/27/28; D34 supported browser/AT/viewport/style matrix; P07-V17 | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T012

**Verify coherent stock/history reads and bounded workload**

- [ ] P07-S01-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Independently reconcile current preparation and return source facts against complete physical history and active own commitments, including fully owned zero-free stock, durable identity/freshness preservation and bounded queue/list/event queries. Do not claim physical return-to-zero or count posting without later real producers.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify coherent stock/history reads and bounded workload | Independently reconcile current preparation and return source facts against complete physical history and active own commitments, including fully owned zero-free stock, durable identity/freshness preservation and bounded queue/list/event queries. Do not claim physical return-to-zero or count posting without later real producers. | BR-001/006/010/012/018/019/025; FR-SAL-004; NFR-009/012/017; AS-006-C01-C03; AS-009; V34-13; V31-09 supporting |
| Current outcome versus later scope | T013 receives actual current source/control/read/evidence boundary; P07-S02 supplies physical consumption/zero/history and real shipment oracles, P09/P12 complete count/full conservation. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-001/006/010/012/018/019/025; FR-SAL-004; NFR-009/012/017; AS-006-C01-C03; AS-009; V34-13; V31-09 supporting | D17/19/20/29/30; D31 own-row/control/first-use semantics; D34 coherent independent oracles/query workload; P07-V02/V04/V07/V15/V18 | Independently reconcile current preparation and return source facts against complete physical history and active own commitments, including fully owned zero-free stock, durable identity/freshness preservation and bounded queue/list/event queries. Do not claim physical return-to-zero or count posting without later real producers. | P07-S01-T012-AC-001, P07-S01-T012-AC-002, P07-S01-T012-AC-003, P07-S01-T012-AC-004 | Named next/remaining owner: T013 receives actual current source/control/read/evidence boundary; P07-S02 supplies physical consumption/zero/history and real shipment oracles, P09/P12 complete count/full conservation. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T012-AC-001, P07-S01-T012-AC-002, P07-S01-T012-AC-003, P07-S01-T012-AC-004 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T007 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T008 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T009 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T010 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/; tests/fixtures/ | Planned independent synthetic expected results, existing real harness | Complete coherent physical/active own/source/accepted-event snapshots, not production total helper | Normal producers only for positive evidence |
| backend/src/modules/sales/sales.queries.ts; sales.mapper.ts; database index/query owners | Actual T003/T007 read consumers | Measure selected bounded query/projection/index contract and fix justified task-related read defects | No unlimited scan promise or new search service |
| backend/src/modules/inventory/ canonical reads; customer/source consumers | Actual active/released and immutable history interfaces | Preserve H/R/A, firstUse/unit/currency locks and stock freshness on pick/release | Physical clearance/count consumer remains later |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Build independent H10/O1R4/O2R2 fixtures through legal normal services; compare complete coherent post-snapshots with literal expected values, not UI totals/application reducer.
2. Assert full pick H10/R6/A4, independent Confirmed cancellation H10/R2/A8 and Picked full return cancellation H10/R2/A8; own4 released/O2 kept, no new physical movement for either pick or release. Check H equals complete signed physical contributions and R equals complete active own rows under one consistent observation.
3. Run fully owned H4/R4/A0 preparation/cancellation and intact-own case after unrelated legal receipt or other-order release revision change. Preserve canonical balance identity/firstUse/unit lock/currency lock; stock revision unchanged on pick and advanced by reservation release. No lock reset or obsolete review fence.
4. Measure queue/full list/event/result reads against selected D29/D30 query bounds, real representative dataset and D34 deadlines; inspect actual query/index plans and finite pages/metadata. No page-summed commitments or unbounded embedded event history; empty/error/unknown observations distinct.
5. Verify normal active commitments still block incompatible archive and history stays scoped. Reserve physical zero after full ship, valid eventual empty-location archive, actual stale count/floor and receive-to-ship/no-opening full proposal for named later producers.
6. Record exact current independent assertions/query workload/resources and immutable context, fix owner defects and bind no-repair evidence. No seed/reset, source deletion or balance patch to make conservation pass.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T012-AC-001 | Independent current conservation: Normal O1/O2 independent pick and cancellation branches | Pick10/6/4; release10/2/8, O2 preserved; H equals complete physical sum and R active own sum; source/events/accepted identities coherent and no physical preparation/return rows | AS-006-C01/C02/C03; V34-13 | P07-S01-T012-VERIFY-001 |
| P07-S01-T012-AC-002 | Durable identity/freshness and own eligibility: All-own4 A0 and actual unrelated legal revision changes | Full pick legal; active set/current invariants respected; firstUse/unit/currency lock/identity unchanged, pick stock freshness unchanged and release freshness advances; no reallocation/reset | D20 §5.2/D31; V31-09 supporting only | P07-S01-T012-VERIFY-002 |
| P07-S01-T012-AC-003 | Bounded truthful query results: Documented representative queue/list/event/history-source read workload and filters | Selected finite projection/limits/index/query observations measured, complete matching meta and not page-derived commitments; failures not false zero; evidence doesn't claim global production/host scale | D29 read indexes; D30 queries; D34 workload | P07-S01-T012-VERIFY-003 |
| P07-S01-T012-AC-004 | Later physical/count limits stay explicit: Review source facts and downstream remaining branches | No S01 claim of ship-to-zero/reopening rejection/legal post-ship archive/count freshness/floor/full AS-001/D32 dataset/report/restore PASS; current P07 producer proof separate | P07 §12; AS-001/008/016 remaining | P07-S01-T012-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T012-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T012-AC-001; AS-006-C01/C02/C03; V34-13 | Real coherent independent DB snapshots plus API read comparison. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Pick10/6/4; release10/2/8, O2 preserved; H equals complete physical sum and R active own sum; source/events/accepted identities coherent and no physical preparation/return rows | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T012-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T012-AC-002; D20 §5.2/D31; V31-09 supporting only | Normal real producers/current controls, independent revision facts. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Full pick legal; active set/current invariants respected; firstUse/unit/currency lock/identity unchanged, pick stock freshness unchanged and release freshness advances; no reallocation/reset | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T012-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T012-AC-003; D29 read indexes; D30 queries; D34 workload | Actual isolated measured reads/plan inspection at recorded workload. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Selected finite projection/limits/index/query observations measured, complete matching meta and not page-derived commitments; failures not false zero; evidence doesn't claim global production/host scale | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T012-VERIFY-004 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T012-AC-004; P07 §12; AS-001/008/016 remaining | Traceability/evidence review with exact remaining owners. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | No S01 claim of ship-to-zero/reopening rejection/legal post-ship archive/count freshness/floor/full AS-001/D32 dataset/report/restore PASS; current P07 producer proof separate | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T012; P07-S01-T012-AC-001, P07-S01-T012-AC-002, P07-S01-T012-AC-003, P07-S01-T012-AC-004; P07-S01-T012-VERIFY-001, P07-S01-T012-VERIFY-002, P07-S01-T012-VERIFY-003, P07-S01-T012-VERIFY-004 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: BR-001/006/010/012/018/019/025; FR-SAL-004; NFR-009/012/017; AS-006-C01-C03; AS-009; V34-13; V31-09 supporting; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T013 receives actual current source/control/read/evidence boundary; P07-S02 supplies physical consumption/zero/history and real shipment oracles, P09/P12 complete count/full conservation. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned verify coherent stock/history reads and bounded workload | P07-S01-T012-AC-001, P07-S01-T012-AC-002, P07-S01-T012-AC-003, P07-S01-T012-AC-004 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T013 receives actual current source/control/read/evidence boundary; P07-S02 supplies physical consumption/zero/history and real shipment oracles, P09/P12 complete count/full conservation. | NOT STARTED; no earned P07 runtime capability | P07-S01-T012; D17/19/20/29/30; D31 own-row/control/first-use semantics; D34 coherent independent oracles/query workload; P07-V02/V04/V07/V15/V18 | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T013

**Validate preparation and cancellation handoff to shipment sprint**

- [ ] P07-S01-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Validate the actual earned normal Picked producer and complete same-owner return cancellation interfaces for P07-S02. Preserve frozen own full-plan semantics and precise remaining ship/history/recovery/physical race assertions rather than fabricating Shipped fixtures to close the handoff.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Validate preparation and cancellation handoff to shipment sprint | Validate the actual earned normal Picked producer and complete same-owner return cancellation interfaces for P07-S02. Preserve frozen own full-plan semantics and precise remaining ship/history/recovery/physical race assertions rather than fabricating Shipped fixtures to close the handoff. | FR-FUL-001/002 completed current contribution; FR-SAL-003/004 partial; BR-010/011/012/019/023; AS-006-C02/C03 and remaining C04-C06; NFR-018 |
| Current outcome versus later scope | T014 reconciles current sprint/partial phase records; P07-S02 planned exact file remains uncreated here and must implement its actual source-specific behavior/checks. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-FUL-001/002 completed current contribution; FR-SAL-003/004 partial; BR-010/011/012/019/023; AS-006-C02/C03 and remaining C04-C06; NFR-018 | P07 §§5-9/12; master §7.8; schedule P07-S01→P07-S02; D19/20/29-31; D37 actual bindings | Validate the actual earned normal Picked producer and complete same-owner return cancellation interfaces for P07-S02. Preserve frozen own full-plan semantics and precise remaining ship/history/recovery/physical race assertions rather than fabricating Shipped fixtures to close the handoff. | P07-S01-T013-AC-001, P07-S01-T013-AC-002, P07-S01-T013-AC-003 | Named next/remaining owner: T014 reconciles current sprint/partial phase records; P07-S02 planned exact file remains uncreated here and must implement its actual source-specific behavior/checks. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T013-AC-001, P07-S01-T013-AC-002, P07-S01-T013-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T008 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T009 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T010 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T011 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P07-S01-T012 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/; inventory public interfaces; packages/contracts/src/sales/ | Actual current accepted source/own-set/cancel/action/lookup/read producers required | Verify normal Picked read, original identities/revision and safe exact whole return/terminal interfaces | S02 shipment coordinator must reuse same owner/primitives |
| Documents/Implementation/Phase_07_Picking_and_Shipments/00_Phase_Plan.md; existing Evidence/HANDOFF records | Existing phase/control owners; future implementation updates only | Bind actual current evidence, exact remaining phase exits and next S02 capability | No P07-S02 file authored by this request |
| backend/tests/integration/; tests/e2e/ | Existing/planned qualification procedures | Validate normal producer/consumer contract without actual future ship side effect | No raw Shipped/consumed/operation fixture presented as proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify actual normal Confirmed→Picked complete source/allocation/reservation/destination/product/unit/price/currency/warehouse/bin identities and current source revision, distinct business/control revisions and immutable accepted/event facts.
2. Verify full Picked return through same cancellation owner/API/UI and exact current lookup/replay/history contract. Reconcile first-pick return gate and actual per-consumer marker/outcome/security qualification with earned T005/T006/T008-T012 evidence.
3. Document shipment consumer boundary: current Picked full own active set, original revision, no free-A gate/obsolete confirm revision/new allocator; Expected+required nullable tracking under D30, full H/R consumption and source-derived one shipment/effect/event/accepted identity under D31.
4. Keep S02 actual full ship/single-shipment/negative per-allocation movement/optional tracking/history/customer links/ship-versus-cancel races and replay/response-loss/physical-zero/assertions open. No current-source projection or typed future DTO counts as shipped business proof.
5. Validate actual compatibility and residual exact contracts with source/test/interface review, fixing only owned actual mismatch when authorized. Supply current earned evidence and next consumer task; unauthored S02 task association remains UNBOUND.
6. Bind current handoff and remaining global/sample/report/native/host/restore branches in existing records during implementation; don't mark phase or M3 complete from S01 alone.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T013-AC-001 | Actual earned normal producer interface: Inspect normal accepted Picked source/current own set/events/result and actual full return path evidence | S02 can consume exact frozen full plan, current source/whole own commitments, safe same-owner cancel and selected recovery/control semantics; no raw future source or guessed external task | P07-GATE-003/008/010; D20 §12 | P07-S01-T013-VERIFY-001 |
| P07-S01-T013-AC-002 | Exact unqualified shipment boundary: Compare current interfaces with D29/D30/D31 shipment contract | S02 owns full H/R consume once, nullable tracking/single shipment/negative effects/history/ship-cancel and its real recovery/UI tests; no new allocator/free-A test/release path, no S01 shipment PASS | FR-FUL-003/004; AS-006-C04-C06; P07 §§5/12 | P07-S01-T013-VERIFY-002 |
| P07-S01-T013-AC-003 | Handoff state and current evidence: Review all current required results and next consumer | Real revision/target/evidence/limits recorded; unresolved current required gap blocks claimed handoff, actual downstream task remains UNBOUND until authored; S01/phase/M3/release statuses distinct | AS-018-C07; protocol/D37 | P07-S01-T013-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T013-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T013-AC-001; P07-GATE-003/008/010; D20 §12 | Actual normal API/browser/replica evidence plus interface review. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | S02 can consume exact frozen full plan, current source/whole own commitments, safe same-owner cancel and selected recovery/control semantics; no raw future source or guessed external task | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T013-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T013-AC-002; FR-FUL-003/004; AS-006-C04-C06; P07 §§5/12 | Contract/remaining assertion review, no future side-effect fabrication. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | S02 owns full H/R consume once, nullable tracking/single shipment/negative effects/history/ship-cancel and its real recovery/UI tests; no new allocator/free-A test/release path, no S01 shipment PASS | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T013-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T013-AC-003; AS-018-C07; protocol/D37 | Current required task/phase/evidence/traceability reconciliation. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Real revision/target/evidence/limits recorded; unresolved current required gap blocks claimed handoff, actual downstream task remains UNBOUND until authored; S01/phase/M3/release statuses distinct | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T013; P07-S01-T013-AC-001, P07-S01-T013-AC-002, P07-S01-T013-AC-003; P07-S01-T013-VERIFY-001, P07-S01-T013-VERIFY-002, P07-S01-T013-VERIFY-003 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: FR-FUL-001/002 completed current contribution; FR-SAL-003/004 partial; BR-010/011/012/019/023; AS-006-C02/C03 and remaining C04-C06; NFR-018; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | T014 reconciles current sprint/partial phase records; P07-S02 planned exact file remains uncreated here and must implement its actual source-specific behavior/checks. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned validate preparation and cancellation handoff to shipment sprint | P07-S01-T013-AC-001, P07-S01-T013-AC-002, P07-S01-T013-AC-003 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T014 reconciles current sprint/partial phase records; P07-S02 planned exact file remains uncreated here and must implement its actual source-specific behavior/checks. | NOT STARTED; no earned P07 runtime capability | P07-S01-T013; P07 §§5-9/12; master §7.8; schedule P07-S01→P07-S02; D19/20/29-31; D37 actual bindings | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P07-S01-T014

**Reconcile sprint acceptance and resumable records**

- [ ] P07-S01-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile every authored current task, independent assertion, actual evidence, P07 partial-phase contribution and precise P07-S02 handoff. Authoring this file creates the task definitions only; actual record updates and completion require future authorized implementation and passing current sprint exits.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile sprint acceptance and resumable records | Reconcile every authored current task, independent assertion, actual evidence, P07 partial-phase contribution and precise P07-S02 handoff. Authoring this file creates the task definitions only; actual record updates and completion require future authorized implementation and passing current sprint exits. | NFR-018; AS-018-C07; FR-FUL-001/002 and FR-SAL-003/004 current contributions; P07-EXIT-002-006 |
| Current outcome versus later scope | Next is the actually authorized dependency-ready P07-S02 work after its sprint/task authoring and source readiness; this one-file documentation request executes no task or sibling record update. | P07 §§3/5/6/8/9/12; D19/20/29-31; current sprint boundary |
| Authoring versus execution | Current request defines only this task in the requested sprint file; no application/check/control/evidence write is performed | Root AGENTS one-file scope; sprint template/protocol |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-FUL-001/002 and FR-SAL-003/004 current contributions; P07-EXIT-002-006 | Agent protocol; D37 §14; Evidence README; P07 §§8-12; sprint template completion/record ownership | Reconcile every authored current task, independent assertion, actual evidence, P07 partial-phase contribution and precise P07-S02 handoff. Authoring this file creates the task definitions only; actual record updates and completion require future authorized implementation and passing current sprint exits. | P07-S01-T014-AC-001, P07-S01-T014-AC-002, P07-S01-T014-AC-003 | Named next/remaining owner: Next is the actually authorized dependency-ready P07-S02 work after its sprint/task authoring and source readiness; this one-file documentation request executes no task or sibling record update. |
| BR-023; NFR-003/012/018 applicable to affected action/evidence | D07/13/30/31/34; agent protocol; Evidence README | Retain exact current scope, original accepted/unknown identity and truthful independently observed results; no speculative new action or private payload in notes | P07-S01-T014-AC-001, P07-S01-T014-AC-002, P07-S01-T014-AC-003 | Actual shipping/global/sample/native-host/restore branches remain their later owners; this row never expands current scope |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P07-S01-T013 | entry | Actual bounded producer outcome defined in that task, relevant exact interface/assertions/evidence; a checkbox alone is not capability | NONE RECORDED for P07; NOT RUN | Verify actual source/test/interface/evidence and any remaining boundary | Start only this authorized dependency-ready outcome; preserve original review and one active task |
| P06-S02 actual normal confirmed/own-set/cancel/read/result producer; P04/P02/P03 consumed services | entry | Hard consumed source readiness and current authority/control/accepted identity/stock primitives are actually usable; P06-S02-T013/T014 define actual authored handoff tasks, not passed evidence | NONE RECORDED for P07 normal runtime producer | Establish actual normal producer and required safe target from existing owners; P01 models/runner alone insufficient | Do not fabricate H/R/future state or duplicate engine; continue only authorized independently ready work |
| This task's assigned acceptance and procedures | exit | All applicable local implementation/consumer/assertion/check/evidence and record results agree; explicit later owner remains open | NOT RUN; no execution/evidence | Do not require this task's own earned PASS before beginning its ready scoped procedure | Record actual result/context; preserve FAIL/NOT RUN and unknown original intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This P07-S01 sprint and parent 00_Phase_Plan.md | This file authored now; parent exists; no runtime record changed now | During implementation synchronize canonical task state/checkbox/index and earned current phase contribution | Do not mark S02 or entire phase/M3 DONE |
| Documents/Implementation/PROGRESS.md; HANDOFF.md; BLOCKERS_AND_OPEN_QUESTIONS.md; DECISIONS_LOG.md | Existing records may be concurrently updated; inspect/preserve | Bind actual revision/scope/producer/gaps/next action without competing trackers | Implementation-session updates only |
| Documents/37_Requirements_Traceability_Matrix.md; Documents/Implementation/Evidence/ | Existing owning mapping/policy; P07 runtime artifact absent | Actual task/AC/VERIFY/AS/V/source/result/evidence bindings and exact remaining branches | No invented evidence path/run ID or reset of valid P01 results |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual current task state/checkboxes and per-assertion results, retained FAIL history and required current replica/API/browser/AT/read/outcome branches. Required FAIL/NOT RUN stays open; don't complete a task from the planned action or source-file existence.
2. Bind every current requirement/AS contribution/task/AC/procedure/V/source artifact/result and revision/environment/date/limitations to actual sanitized evidence under existing guide. No private payload/tracking/address/session/token/key/digest in ordinary evidence.
3. Reconcile current S01 task/index/sprint exits and partial P07 phase gates, consolidated PROGRESS and document37. Existing P07 parent UNBOUND text was its authoring snapshot; update actual associations only during authorized implementation, not as current extra authoring.
4. Update existing decisions/blockers only for actual resolved/new discrepancy or resource gap, preserving unrelated P01/user activity and precise later native/host/recovery scope. Already resolved C32-01 incoming source is not a new correction blocker.
5. Write actual HANDOFF with active/completed task, branch/worktree/revision/change context, checks/evidence, blockers/unknown intent and exact next authorized S02 capability/task or missing association.
6. Mark S01 DONE only after every current required exit passes and all records agree. Keep P07-S02, full P07/M3, complete FR-SAL-003/004, sample/report/system/native/host/restore/release obligations open as applicable.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P07-S01-T014-AC-001 | Actual task/assertion/evidence agreement: Reconcile all current task and sprint required checks | Each required implementation/consumer/assertion verified with real safe evidence; canonical checkbox/index/state agree; unresolved current check/gap not concealed | Sprint EXIT-001-004; P07-EXIT-002-006 | P07-S01-T014-VERIFY-001 |
| P07-S01-T014-AC-002 | Traceability and phase boundary: Bind current S01 requirements/children/tasks/AC/checks/results | Real bindings exist in owners, source contracts agree and valid unrelated P01 results preserved; partial phase/requirement versus full S02/M3/release distinction remains exact | NFR-018; D37 §14; P07 §§3/9/12 | P07-S01-T014-VERIFY-002 |
| P07-S01-T014-AC-003 | Resumable precise next action: End actual implementation session | Existing HANDOFF records current task/context/checks/evidence/unknown/blockers and exact S02 next dependency-ready capability or UNBOUND association; no fabricated future task/acceptance/deployment claim | AS-018-C07; protocol handoff | P07-S01-T014-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P07-S01-T014-VERIFY-001 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T014-AC-001; Sprint EXIT-001-004; P07-EXIT-002-006 | Content/source/evidence review over actual implementation results. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Each required implementation/consumer/assertion verified with real safe evidence; canonical checkbox/index/state agree; unresolved current check/gap not concealed | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T014-VERIFY-002 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T014-AC-002; NFR-018; D37 §14; P07 §§3/9/12 | Actual cross-record consistency review. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Real bindings exist in owners, source contracts agree and valid unrelated P01 results preserved; partial phase/requirement versus full S02/M3/release distinction remains exact | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |
| P07-S01-T014-VERIFY-003 — PLANNED; inspect actual scripts/test locations before execution | P07-S01-T014-AC-003; AS-018-C07; protocol handoff | Read back existing owning records, no operational command required. Use run-owned synthetic source/workspace and required actual layer; no deployed/private fallback. | Existing HANDOFF records current task/context/checks/evidence/unknown/blockers and exact S02 next dependency-ready capability or UNBOUND association; no fabricated future task/acceptance/deployment claim | NOT RUN | NONE RECORDED for P07; revision/target/date/procedure not invented | Verify actual prerequisites and record independent result. Required layer missing remains open; later owners per task handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | Claim actual task/context and update status/sole checkbox only after full assigned outcome/checks | P07-S01-T014; P07-S01-T014-AC-001, P07-S01-T014-AC-002, P07-S01-T014-AC-003; P07-S01-T014-VERIFY-001, P07-S01-T014-VERIFY-002, P07-S01-T014-VERIFY-003 | NOT STARTED; no implementer/run/evidence |
| Parent P07 plan and existing PROGRESS.md | During authorized implementation record earned current scope/gates/results and preserve concurrent unrelated records | Actual task/AC/procedure/source/result/revision/environment evidence; exact later branches | Future execution only; this authoring writes no sibling |
| Document37 and affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/AS/task/assertion/V/source/evidence; resolve material real discrepancy in its owner | Task refs: NFR-018; AS-018-C07; FR-FUL-001/002 and FR-SAL-003/004 current contributions; P07-EXIT-002-006; cross-file bindings UNBOUND until actually written | Retain actual FAIL/NOT RUN and uncertainty; no fabricated new decision/task/evidence |
| Existing Evidence policy and HANDOFF.md | Store safe actual procedure/assertion/result/limits and exact next resumable action | Next is the actually authorized dependency-ready P07-S02 work after its sprint/task authoring and source readiness; this one-file documentation request executes no task or sibling record update. | NONE RECORDED for this task; no extra files created by current authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P07 task assigned/executed; no task branch/run/target recorded | This document defines planned reconcile sprint acceptance and resumable records | P07-S01-T014-AC-001, P07-S01-T014-AC-002, P07-S01-T014-AC-003 | Expected acceptance above; no actual runtime observation | NOT RUN | NONE RECORDED; inspect prerequisites and actual source before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Next is the actually authorized dependency-ready P07-S02 work after its sprint/task authoring and source readiness; this one-file documentation request executes no task or sibling record update. | NOT STARTED; no earned P07 runtime capability | P07-S01-T014; Agent protocol; D37 §14; Evidence README; P07 §§8-12; sprint template completion/record ownership | Current applicable acceptance/checks remain NOT RUN; explicit later source/global/host/restore scope not qualified | Perform only the next actual authorized dependency-ready action; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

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

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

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

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| This sprint's14 planned task blocks/48 local ACs | Authored definitions only; NOT STARTED/Unassigned, execution NOT RUN | Unique IDs/acyclic dependencies/one checkbox per task; complete current scope and exact remaining owners | This file only; no runtime evidence |
| Shared exact sales contracts and canonical source/event/read integration | Planned additions/reuse of present foundation owners | T002/T003/T007; EXIT-005/011 | NONE RECORDED for P07; installed foundation models not feature proof |
| Atomic normal preparation and same-owner full return cancel | Planned actual source services and current controls/accepted result | T004/T005/T008/T009/T010; EXIT-006-010 | NONE RECORDED for P07 |
| Actual current queues/list/preparation/return/source history consumers | Planned real routes/screens/shared safe mutation integration | T003/T005-T007/T009/T011; EXIT-005-012 | NONE RECORDED; no shipment review/history implementation implied |
| Independent real fault/race/API/browser/AT/conservation/read evidence | Planned procedures, not invented artifact paths/run IDs | T008-T012; current exits all applicable layers | NONE RECORDED; future evidence follows existing policy |
| Actual frozen S02 handoff and current records | Future authorized implementation-session updates only | T013/T014; EXIT-014; no sibling writes now | UNBOUND cross-file task/evidence mappings until actually recorded |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Planned P07-S02; atomic task association UNBOUND | Normal fully Picked source and exact original line/allocation/reservation/unit/price/address/warehouse/bin/current revision and active own commitments; same full-return cancel owner | T013 earned real source/API/UI/replica evidence; D19/20/29-31 | Actual full H/R consumption, single shipment/negative per-allocation effects, nullable tracking/history/customer links, ship-cancel/race/recovery and its browser matrix NOT RUN | Author/execute actual dependency-ready S02 tasks when requested; no free-A/old confirm revision/reallocation/new release engine |
| P06 source/current customer/inventory consumers | Current/historical confirmed/picked/returned cancelled plan/events, own active/released rows and accepted summary separate from current source | T007/T012 actual evidence; D15/17/19/20 | P06 own prerequisite evidence remains required; actual Shipped/consumed/cleared-location history belongs S02 | Integrate current caches/source links now, preserve complete own sums and historical snapshots |
| P09/P12 count/conservation | Current own active set/stock freshness/firstUse/unit/currency facts; pick no stock change, cancellation R-only | T004/T005/T012 actual scoped assertions | Count capture/review/post/floor, physical zero/reopening/normal full proposal and all cross-source checks NOT RUN | Consume real source/control facts and later real producers; no raw positive H/R/count source or global pass |
| P10 reports/dashboard and P11 sample/demo/public | Actual canonical source state/date/customer/warehouse/own commitments and no pseudo physical movement | T003/T007/T010/T012; exact D29/30 read boundary | S02 ship facts plus actual P05/P08/P09 dependencies; report/export/runtime aggregates/full seed/public captures unqualified | Use authoritative full matching source/read composition; no current-page/failed-read totals or public writes |
| P12/P13 global/native/host/restore/release | Scoped actual current source/control/key/recovery evidence and safe reproducible environment/revision context | T008-T014 actual results, D34/35/36 | Global/full sample, actual provider/proxy/election/native-host/custody/coherent restore/accepted lost-tail/release remain separately NOT RUN | Qualify actual later target/procedure under authorized scope; local runner/restart not physical no-effect or restoration proof |
| Existing phase/progress/traceability/handoff owners | Real current task/AC/procedure/results, phase partial contribution and exact next task/capability | T014; protocol/D37/Evidence policy | Cross-file bindings UNBOUND until actual authorized update; S01 completion not full P07/M3/FR-SAL-003/004/release | Synchronize actual existing records during execution, preserve concurrent unrelated changes |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Current foundation versus P06 runtime readiness | T001/ENTRY-003/004 | Preserve P01 local PASS/DEC-021; verify actual P02/P04/P06 source/security/accepted own set before consumers | P01 models/runner/harness present; no normal P07 domain evidence or owner/stock engine inferred |
| Unsafe Picked promotion or second release path | T004-T006/GATE-002 | Complete actual original-bin return/cancel server/UI on existing sales owner before Mark picked exposure | Normal producer development permitted in isolated owned composition, no raw future state/no-ack workaround/public bypass |
| Free availability, obsolete review revision or reallocation | T004/T012; H4/R4/A0 | Validate actual intact own commitments/current invariants; unrelated legal stock revision changes don't invalidate ownership | Independent positive/negative real producers required; no new allocator/free-A guard |
| Physical attestation and incompatible handling in another tab | T005/T006/T009/GATE-004 | Explicit per-allocation after actual owner handling, incomplete handling restore, original outcome/source investigation | Software serializes source/effects, cannot independently certify physical return; no repeated handling/new key to guess outcome |
| Ambiguity/replay/marker/access epoch error | T005/T006/T009/T010 | Exact current-authorized accepted preflight/recheck, frozen intent/minimal marker/no queue/lookup/body-loss rules | Later denial/404/missing/equal H/R/close/elapsed time not original no-effect; no stored private checklist/full payload |
| Impossible archive or physical-zero test fixture | T010/T012 | Use legally possible race/readiness; active commitment archive may correctly block. S02 real ship needed for zero/clearance branch | Label pure policy/anomaly negatives, never fake normal positive state or repair balances/locks |
| Required current replica/browser/AT/read budget unavailable | T008-T012/sprint exits | Record exact missing required layer in existing executing blockers/forecast, continue independently ready authorized work | Required current NOT RUN blocks exit; no mock/static/emulated/native conflation or blanket later waiver |
| Historical source prose and concurrent control changes | T001/T014 and baseline | Inspect actual current source/evidence, preserve unrelated P01/user work and owning record boundaries | This request writes only requested sprint; parent earlier absence/UNBOUND is historical snapshot, no sibling correction now |
| Resolved C32-01 source and later report runtime | Downstream only | DEC-019 legal incoming open7+open2=9 already reconciled; do not copy older template correction blocker | Not a new S01 blocker; runtime report/query remains P10/P12 |
| Scheduling or scope drift | All tasks/central estimate | Central schedule owns2/3/3 D052-D054 assumption; requirements own expansions; maintain acceptance and serialized ownership | No fixed calendar/extra agent/partial-return/partial-ship/carrier/reopen/service/payment scope |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

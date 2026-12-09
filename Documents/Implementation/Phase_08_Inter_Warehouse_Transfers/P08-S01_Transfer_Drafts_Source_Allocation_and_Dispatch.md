# P08-S01 - Transfer Drafts, source allocation and dispatch

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-07 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md\
> Phase: P08\
> Milestone(s): M4 - Warehouse operations\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver current-Pro manual transfer Draft creation/replacement, bounded current list/detail/editor consumers, Draft-only cancellation and full source dispatch on the canonical transfer/stock/plan/accepted-operation platform. Source allocations are explicitly owner-selected; a Draft holds no stock, and dispatch uses full current selected-bin availability without consuming sales reservations.

P08-GATE-003's owning dispatch-review reconciliation is an explicit task and affected-work gate here. D21 §6.1 mentions reviewed balance-revision stale protection; D30 dispatch input is Expected only and D31 validates current saved-plan balance/CAS. This sprint cannot invent a wire field/token/endpoint or silently assert that unselected protection exists. Owner reconciliation is future authorized task work; no sibling specification is modified by this request.

The central allowance is **3 / 4 / 4 effort days (low/base/high), D059-D062**. P08 overall is 5 / 7 / 8, D059-D065; S02 is 2 / 3 / 4, D063-D065. M4 includes P08/P09/P10, 16 / 22 / 25, D059-D080. These are relative planning assumptions, not actual dates, fixed task durations, measured velocity, extra agents or reduced acceptance. Fourteen tasks refine the outcome; reforecast centrally if justified.

Only this S01 file is generated. Its 14 tasks and 46 local acceptance assertions are planned, NOT STARTED/Unassigned, checks NOT RUN and P08 execution/evidence NONE RECORDED. Existing models/local foundation results remain their recorded scope; no application source, contract/control/evidence sibling, test run, DB/operator/seed/deploy action or S02 file is produced.

Required observable sprint outcomes:

1. Actual current Pro/two-lawful-active-warehouse and available-stock/control/accepted prerequisites are verified; dispatch review wording/guarantee reconciled in owners before affected behavior.
2. Normal complete manual Draft create/replace uses exact selected/retained product/bin/warehouse and stable identity/client-key semantics, full line sums/bounds/current parent integrity. Above-A plan is allowed, no hold/stock/reservation/transit/movement.
3. Actual list/detail/new/edit and dirty/non-keyed save/current canonical inspection behaviors work with exact finite query/projections; current read failure is not zero or empty work.
4. Normal keyed Draft cancel retains the plan, ends canonical unfinished classification and creates no physical effect, release or currency reset.
5. Full source dispatch reduces selected H once with R unchanged, full current A predicate/reservation floor and immutable full negative leg/source/stamp/accepted identity; destination H unchanged/transit unavailable. No after-dispatch edit/cancel/delete/reroute/partial/reverse path.
6. Genuine planControlRevision/canonical queries/current Pro/master/unit/archive controls cover all current writers. Only legal normal blocker/contention/downgrade fixtures are claimed; unfinished-only anomaly predicate labeled.
7. Actual per-action normal source/API/result/lookup/minimal journal/frozen memory/current security/outcome/epoch behavior qualifies before cancel/dispatch form admission. Required real faults/races/replay/commit/privacy/current browser/AT/read/conservation evidence supports earned scope.
8. The actual immutable normal In Transit/source/negative/current unfinished interface is handed to S02 without fake receipt/Received/positive destination history or full phase/M4/global/seed/native-host/restore claims.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Readiness/owner reconciliation/exact contracts | Actual consumed services and precise dispatch review guarantee/strict source/action/read/identity ownership | P08-GATE-003; T001/T002; D21/29-31 |
| Complete manual Draft save and real editor/read consumers | Current Pro/source/dest/explicit bins/stable identities/full sums/no hold, exact finite list/detail and non-keyed uncertainty | FR-TRF-001/004 contribution; T003/T004 |
| Draft-only keyed cancellation | Same transfer/source/plan boundary, original revision/accepted key, retained plan and no physical effect | FR-TRF-004; BR-014; T005 |
| Full available-stock source dispatch | R unchanged/H decrease/full negative leg/unavailable transit/current genuine controls and actual safe consumer | FR-TRF-002; BR-002/013/021-026 applicable; T006/T007 |
| Current plan/dependency/isolation/recovery qualification | Every current transfer writer Pro/shared canonical unfinished, real valid stock/source/cancel races and per-action accepted/unknown lifetimes | BR-020/023/024/026/027; NFR-003/005/007/008; T008-T011 |
| Current UI/read/conservation and S02 handoff | Actual complete current browser/AT/query/source/physical/stock/result evidence and records, exact later qualifiers | NFR-006/009/017/018; T012-T014; AS-007 current children |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Full destination receipt/positive leg/Received/two-leg completed history | Included in S02, source interface handed off now | [Planned P08-S02](P08-S02_In_Transit_Stock_and_Destination_Receiving.md); FR-TRF-003; AS-007-C02 and receipt-specific C03/C05/C06 |
| Normal full-transfer dispatch/receipt replay after valid downgrade | S02 needs actual receipt/legitimate archive→one active/zero unfinished | Current S01 proves separate cancelled-Draft branch only; no raw Pro→Starter/In Transit positive fixture |
| New Pro/stock/reservation/transit/billing engine | Consume actual P02/P03/P04 canonical services; complete billing UI later | P11-S01 no prerequisite to early Pro service; no persisted usage/unfinished/transit counter or sales allocator copy |
| Count/transfer-intake first destination row/report/export/full sample/publication/global | Later included owners/actual producer layers | P08-S02/P09/P10/P11/P12; no standalone transfer CSV or complete AS-007/seed/M4 pass |
| Actual provider/proxy/election/native-host/custody/backup/restore/release | Later actual authorized target/procedure qualification | P13 and documents35/36; local runner/restart/old missing key not restored-tail/no-effect proof |
| Partial dispatch/receipt/relocation/reallocation/reroute/reversal/loss/write-off/extra roles/carrier/currency conversion | Deferred/unselected scope | D11/21/30; two distinct same-workspace warehouses, full planned quantity and no transfer price/currency selector |
| Any other authoring/runtime action in this request | Outside one-file authorization | No sibling phase/S02/control/spec/source/evidence/test/config/DB/commit/deploy/subagent work |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| P08 §§3-9/12; master §7.9; schedule S01/M4/SG-03/04 | P04-S02/P03-S03 hard capabilities, current guarded Pro setup and exact current Draft/full-dispatch/cancel scope | All tasks/gates and precise S02 handoff |
| D21 §§3-6/8-12; D16/17; DEC-008 | Manual source plan/no hold/current available full negative dispatch/unavailable transit/Draft cancel and master dependencies | T002-T009/T012/T013 |
| D21 §6.1 versus D29 §10/D30 §11/D31 §11 | Owning review guarantee/current stock and Expected-only wire discrepancy; reconcile before affected behavior/acceptance, no phase schema override | T002; T006/T007 gate; P08-GATE-003 |
| D24 §§3-8; DEC-012; D31 §14 | Early current Pro/genuine shared planControlRevision/canonical active/unfinished queries, exact-one downgrade/blocker/anomaly/history distinction | T001/T003/T005/T006/T008/T011 |
| D29 §§4/10/13/15-18; D30 §§1-6/11/13-15 | Exact source/model/IDs/bounds/select-retain/nullable balance/strict Draft/Expected/query/errors/results/constraints | T002-T011/T012 actual API/form/read consumers |
| D31 §§4-8/11/14-18 | Same-client sequential genuine owner/workspace/plan/master/balance/source/accepted protocol, stock floors/durable identities/retry/lookup/observation | T003/T005/T006/T008-T013 |
| D07/08/12/13/26/27/28 | Current authority/CSRF/private-demo scoped cache/epochs/minimal journal/frozen original intent/full usable current form/read/review/status/close | T004/T005/T007/T010-T012 |
| D04/33/34; Evidence README; current D35/36 limits | Canonical transfer versus inventory owners/actual manifests/scripts/normal safe fixtures/real replica/fault/race/current browser/AT/query evidence | All implementation/check tasks; later actual host/restore separately owned |
| D02/10/11/32/37, protocol/current records | Existing requirement/child IDs/release boundaries, normal fixture/full seed distinction/actual task-to-assertion/evidence/next handoff | T001/T012-T014; no sibling updates from authoring |

Use the central P08-S01 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-TRF-001; AS-007-C05/C06; AS-017-C01 | Current Pro/manual complete Draft shape/selected-retained/stable IDs/full sums/no hold, actual editor/current read behavior | T002/T003-AC-001-003; T004-AC-001-003; T008/T011/T012 | P02/P03 current services and P04 platform; no future P11 billing UI prerequisite |
| FR-TRF-002; BR-002/013; AS-007-C01/C03/C05 | Full selected current A/H/R-floor-safe source dispatch5 from12/R2/dest3→source7/R2/A5,dest3/transit5 with negative leg once | T002-AC-001; T006-AC-001-004; T007/T009/T012 | Actual normal R2 producer for integrated branch; S02 full destination8/transit0/positive leg/receipt replay remaining |
| FR-TRF-004; BR-014/018/019; AS-007-C04 | Actual list/retained plan/Draft cancel/no physical effect and no after-dispatch edit/cancel/delete/erase escape | T004/T005-AC-001-003; T006-AC-004; T009/T012 | S02 real Received/two-leg terminal history/receipt exception boundary completes remaining feature |
| BR-021/022/023/025; NFR-005/012/014/016; AS-005 current branches | Real full Draft/cancel/dispatch control/write faults/duplicate/source cancel/available competition, accepted body-vs-commit and original outcome lifetimes | T003/T005/T006; T009-AC-001-003; T010-AC-001-004 | P04 shared runner; S02 actual receipt/key/first destination row/Received/downgrade-leg proof; later actual count/host/restore |
| BR-020/024/026/027; FR-PLN-002/003/004 supporting; AS-011-C02/C03/C05; AS-012-C01/C05/C06 | Canonical Pro/shared plan/unfinished/full master dependencies, reachable blocker/current lawful contention and labeled independent anomaly predicate | T008-AC-001-004; T011-AC-002; T012 | P02 plan owner, P11 full UI/export/usage integration; S02 actual receipt finishing and completed transfer history/downgrade |
| AS-012-C02-C04 current cancel-only contribution | Zero-stock above-A normal Draft/cancel→lawful empty source archive→one-active/zero-unfinished downgrade preserves accepted cancelled history/result, fresh Pro mutation denied | T008-AC-003; T010/T011-AC-003 | Actual original dispatch/receipt replay after Received/normal downgrade S02, not current normal In Transit→Starter |
| NFR-003/004/007/008; AS-010-C01-C06; AS-009-C03/C06 | Current source/child/negative-leg/result/parent/security/Pro/fixed-demo/epoch scope and legal archive predicates | T002/T008/T010/T011-AC-001-003 | S02 distinct destination/receipt/two-leg projections; P11 public sample and P13 actual proxy/cookie/native-host security |
| BR-005; AS-015-C03 supporting | Current Draft unit-use/stock firstUse/currency provenance and no fake first-post unlocked positive stock fixture | T003-AC-002; T006; T008-AC-004; T012 | D12/D14/P04 initial lock; selected defensive policy vector not normal initial dispatch proof |
| NFR-006/009/017/018; AS-017-C01/C06-C10; AS-018-C07 | Actual full current matrix/coherent queries/complete source/transit/physical/active reservation oracles and precise S02 records | T012-AC-001-004; T013/T014-AC-001-003 | S02 actual receipt/two-leg UI and later full seed/count/report/global/native-host/restore/release remaining |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Inspected context | 2026-12-07 Asia/Calcutta; D:\POC\ERP; branch codex/p01-foundation-tooling, HEAD4700413; existing untracked P07-S01/S02 and P08 phase plan | No branch/commit/task started here; preserve existing source/doc changes, recheck actual status before execution |
| P08 current phase/source owners | Parent phase exists with manual plan/two-leg boundaries and P08-GATE-003 review discrepancy; exact master/schedule/protocol/template/proposal/index/domain/data/API/state/route/test/trace read or unchanged content hash-verified for reuse | Source plans/requirements define intended capability, not runtime evidence; owner reconciliation needed, no sibling altered now |
| Actual foundation result | Current PROGRESS/HANDOFF P00/P01 DONE local scope, P01-S02 local integration recorded PASS/DEC-021 Docker caveat; models/Core/harness/session adapter present | Read-only evidence/source review, no run repeated here; no actual owner/Pro/location/stock engine or P08 domain PASS inferred, actual host/failover/backup remains P13 |
| Actual code/consumer availability | backend transfer/workspace/inventory canonical models/database primitives and common contracts present; operational transfer routes/services/shared transfer schemas not observed, frontend transfer pages/features absent | Inspect/reuse existing owners and source layout; expected domain/test files below planned, no working transfer consumer inferred |
| Requested sprint and next file | Target absent before authoring, P08-S02 planned/absent; parent current task bindings UNBOUND | This document creates 14 local planned task definitions only; implementation NOT STARTED/checks NOT RUN/evidence NONE RECORDED, cross-file associations not silently updated |
| Control/source snapshot interpretation | Existing current foundation alongside older authoring prose; DEC-008/012 source choices; DEC-019 C32-01 legal incoming already resolved | Use actual code/evidence for availability, preserve valid old results; no new report blocker/extra sibling cleanup or operational authority |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P08-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P08-S01-ENTRY-003 | Actual source location/master/stock/current authority/Pro services consumed by selected runtime task ready | P03-S03/P04-S02 and relevant early P02; SG-03/04 | Foundation models/Core present, normal P08 consumer readiness unqualified | NOT RUN | T001 assesses exact capability; runtime work cannot use model presence/raw flag/stock/source fixture as proof |
| P08-S01-ENTRY-004 | Safe normal Pro/two-warehouse/stock/current target and required UI/AT/check resources available | Actual guarded upgrade/location/normal opening or receipt, real isolated replica/scripts/resources; normal reservation source for R2 branch | No P08 actual run/target/evidence | NOT RUN | Verify isolated ownership/budgets/quiescence and exact relevant producer; no P11 UI or blanket P05/P06/P07 hard entry invented |
| P08-S01-ENTRY-005 | Owning source/contract guarantee adequate for affected work | P08-GATE-003; T002 owner review reconciliation | Known exact discrepancy, source owners unmodified | NOT RUN | Independent safe assessment/Draft contract work may proceed only within its needed settled scope; affected dispatch gate requires actual resolution |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-GATE-001 | entry | P03-S03/P04-S02+actual early P02→runtime consumers | Central hard capabilities/current Pro/lawful parents/canonical stock-control-accepted service ready, not full prior phase labels or P11 UI | NOT RUN | T001 can assess missing capability, exact gap blocks affected runtime action not authoring |
| P08-S01-GATE-002 | before action | T002 owning reconciliation→T006/T007 dispatch behavior/acceptance | P08-GATE-003 exact D21 §6.1 reviewed balance wording versus Expected-only/current CAS reconciled in owners, no hidden guarantee reduction/input/token/endpoint addition | RECONCILIATION REQUIRED; NOT RUN | Do not begin affected dispatch implementation from contradictory promises; record material unresolved question/precise blocker and continue independent authorized ready work |
| P08-S01-GATE-003 | before action | Actual current plan/master/control platform→every new Draft/replace/cancel/dispatch | Genuine current Pro/planControlRevision/canonical active/Draft-InTransit facts and proper parent/master/unit/source controls under31 | NOT RUN | No raw Pro flag/snapshot count/no-op fence/persisted usage-counter shortcut; actual guarded early service |
| P08-S01-GATE-004 | before action | T005/T006 normal producer and actual T005/T007 consumer→keyed form admission | SG-04/P08-GATE-004/006: actual source/API/result/current lookup/minimal marker/frozen original input/current security/outcome before cancel/dispatch enabled | NOT RUN | Producer/consumer can develop/qualify in isolated owned normal composition, no future-PASS self-cycle/public bypass/placeholder success/partial writer |
| P08-S01-GATE-005 | before action | Actual plan/archive/source setup→lawful downgrade/contender assertions | Normal unfinished retains≥2 active warehouse dependencies; unfinished-only is labeled policy/anomaly negative, actual cancelled zero-stock history downgrade lawful | NOT RUN | No valid one-warehouse unfinished transfer/illegal archive/current InTransit→Starter fixture, S02 full receipt enables leg replay after valid downgrade |
| P08-S01-GATE-006 | exit | T008-T014 actual current qualifications→S01 handoff | All required source/control/stock/plan/fault/race/recovery/privacy/browser/AT/query/reconciliation and current record assertions pass | NOT RUN | Required current FAIL/NOT RUN blocks scope; independent no-R/component check cannot pass actual R2/normal API/source branch |
| P08-S01-GATE-007 | downstream | Actual S01→planned S02 | Full immutable normal dispatch/unresolved source/negative leg/current unfinished/accepted identity; actual destination placement/intake/Received/two-leg history/recovery later | NOT RUN; unauthored S02 task association UNBOUND | No fake receipt/positive row/full AS-007/P08/M4/global/native-host/restore acceptance |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P08-S01-T001](#p08-s01-t001) | Establish actual Pro, location and stock-platform readiness | Readiness assessment; actual external proof assessed, not assumed | Unassigned; NOT STARTED | FR-TRF-001/002/004 supporting; BR-026; NFR-005/012/018; AS-018-C07 |
| [P08-S01-T002](#p08-s01-t002) | Reconcile the dispatch-review guarantee in its owning contracts | T001; actual external capabilities per task | Unassigned; NOT STARTED | FR-TRF-001/002/004; BR-003/013/014/023/024/025; NFR-004/018 |
| [P08-S01-T003](#p08-s01-t003) | Implement guarded manual Transfer Draft create and replacement | T001; actual external capabilities per task | Unassigned; NOT STARTED | FR-TRF-001; BR-013/020/024/026; NFR-004/005; AS-007-C05/C06; AS-017-C01 |
| [P08-S01-T004](#p08-s01-t004) | Deliver manual Draft forms and bounded transfer list/detail | T003; actual external capabilities per task | Unassigned; NOT STARTED | FR-TRF-001/004; NFR-003/006/007/008/009/017; AS-017-C01/C06-C10; AS-007-C05/C06 |
| [P08-S01-T005](#p08-s01-t005) | Deliver Draft-only cancellation and exact own source retention | T003, T004; actual external capabilities per task | Unassigned; NOT STARTED | FR-TRF-004; BR-014/018/021/023/026/027; NFR-007/008; AS-007-C04/C06 |
| [P08-S01-T006](#p08-s01-t006) | Implement atomic full source dispatch and unavailable transit | T002, T003, T005; actual external capabilities per task | Unassigned; NOT STARTED | FR-TRF-002; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C01/C03/C05 |
| [P08-S01-T007](#p08-s01-t007) | Deliver complete dispatch review and actual In Transit feedback | T004, T005, T006; actual external capabilities per task | Unassigned; NOT STARTED | FR-TRF-002/004; BR-002/013/023; NFR-006/007/008/009/017; AS-007-C01/C03; AS-017-C06-C10 |
| [P08-S01-T008](#p08-s01-t008) | Qualify canonical plan, unfinished work and master dependencies | T003, T005, T006; actual external capabilities per task | Unassigned; NOT STARTED | BR-005/020/024/026/027; FR-PLN-002/003/004 supporting; AS-011-C02/C03/C05; AS-012-C01/C05/C06; AS-009-C03/C06; AS-015-C03 |
| [P08-S01-T009](#p08-s01-t009) | Prove full dispatch faults, stock floors and source races | T005, T006, T007, T008; actual external capabilities per task | Unassigned; NOT STARTED | BR-013/014/021/022/023/025; NFR-005/012; AS-007-C01/C03/C04/C05; relevant AS-004; V31-01/05/08; V34-21 |
| [P08-S01-T010](#p08-s01-t010) | Qualify actual dispatch and cancel original-intent recovery | T005, T006, T007, T008, T009; actual external capabilities per task | Unassigned; NOT STARTED | BR-023/025; NFR-007/008/014/016; AS-005 applicable; AS-017-C07-C10; V31-05/06/16; V34-19/21 |
| [P08-S01-T011](#p08-s01-t011) | Verify current scope, Pro admission and fixed-demo denial | T003, T004, T005, T006, T007, T008; actual external capabilities per task | Unassigned; NOT STARTED | NFR-003/004/005; BR-020/024/026/027; AS-007-C05/C06; AS-010-C01-C06; AS-009-C06; V31-11/13 |
| [P08-S01-T012](#p08-s01-t012) | Qualify current UI, coherent reads and independent conservation | T004, T005, T006, T007, T008, T009, T010, T011; actual external capabilities per task | Unassigned; NOT STARTED | FR-TRF-001/002/004; BR-002/013/018/019; NFR-006/007/008/009/012/017/018; AS-007-C01/C04/C05; AS-017-C01/C06-C10; V34-11/13/19 |
| [P08-S01-T013](#p08-s01-t013) | Validate real dispatch and unfinished-work handoff to S02 | T008, T009, T010, T011, T012; actual external capabilities per task | Unassigned; NOT STARTED | Earned immutable dispatch S02 interface |
| [P08-S01-T014](#p08-s01-t014) | Reconcile current sprint acceptance and resumable records | T013; actual external capabilities per task | Unassigned; NOT STARTED | Current task/sprint/partial phase records |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P08-S01-T001

**Establish actual Pro, location and stock-platform readiness**

- [ ] P08-S01-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Assess the actual P03-S03/P04-S02 and early P02 owner/session/CSRF/guarded plan services consumed by transfers. Produce a precise capability/target map without inferring operational Pro, locations or stock from foundation models.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Establish actual Pro, location and stock-platform readiness | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-001/002/004 supporting; BR-026; NFR-005/012/018; AS-018-C07 |
| Current versus later boundary | T002 safely reconciles contracts; actual runtime consumers require usable P02/P03/P04 capabilities. Reserved-stock branch requires its real normal source, not a newly invented universal phase dependency. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-001/002/004 supporting; BR-026; NFR-005/012/018; AS-018-C07 | P08 §§4-6; master §7.9; schedule P04-S02/P03-S03→P08-S01 and SG-03/04; DEC-008/012; protocol startup | Assess the actual P03-S03/P04-S02 and early P02 owner/session/CSRF/guarded plan services consumed by transfers. Produce a precise capability/target map without inferring operational Pro, locations or stock from foundation models. | P08-S01-T001-AC-001, P08-S01-T001-AC-002, P08-S01-T001-AC-003 | T002 safely reconciles contracts; actual runtime consumers require usable P02/P03/P04 capabilities. Reserved-stock branch requires its real normal source, not a newly invented universal phase dependency. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P03/P04/early P02 sources and current authority | before action | Readiness/owner content review can inspect missing runtime capability; dependent execution still needs normal Pro/location/stock/current guards/accepted service | Foundation local records present, operational P08 proof absent | Assess precise gap and gate only affected runtime consumer | No presumed Pro/H/R/source readiness or duplicate engine |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md; Documents/Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md | Existing authored producer plans; actual outcomes/evidence must be inspected | Verify distinct current active locations/guards and actual available-stock/control/accepted platform | Use actual authored external task IDs when inspected, otherwise capability binding UNBOUND |
| backend/src/modules/transfers/models/transfer.model.ts; backend/src/modules/workspaces/models/workspace.model.ts; backend/src/modules/inventory/ | Present foundation canonical model owners, no transfer service observed | Inspect actual persistence/current authority/plan/usage/stock/action consumers and constraints | No duplicate transfer/transit/stock engine |
| backend/src/infrastructure/database/; backend/tests/support/replicaSet.ts; existing Evidence guide | Present local foundation/harness policy | Verify safe isolated run-owned target/scripts/resource budgets/quiescent cleanup and current browser/AT access | No DB/test/provision/seed/reset started by readiness authoring |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current root/scoped/protocol/phase instructions, branch/status and selected task ownership, preserving unrelated files and existing local foundation results.
2. Inspect actual early current owner/workspace/session/CSRF/guarded Starter→Pro service and lawful two-active-warehouse/product/bin setup, using actual producer evidence rather than raw plan/warehouse fixture flags. P11 billing UI is not a prerequisite.
3. Inspect actual P04 same-client/session genuine controls/CAS/source-effect/accepted runner/current-authorized lookup and normal stock producers. P01 models/Core/harness PASS is supporting foundation only.
4. Identify normal P06 reservation producer for AS-007 sourceR2 and relevant contender checks when that branch runs; do not introduce blanket P06/P07 hard entry or substitute an orphan R row. Independent no-R tests are a different scope.
5. Inspect manifests, safe owned replica/browser/AT resources and fixture teardown/quiescence. Record exact missing capability/affected consumer and next independent authorized action in existing executing records; readiness assessment itself can proceed without its future capability PASS.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T001-AC-001 | Actual capability versus authored plan: Inspect actual Pro/location/stock/lookup producers and evidence | Exact current usable service or precise missing prerequisite recorded; no model/checkbox/raw Pro/H/R interpreted as operational readiness | P08-ENTRY-003/004; SG-03/04 | P08-S01-T001-VERIFY-001 |
| P08-S01-T001-AC-002 | Safe normal setup and scoped resources: Assess target/scripts/location/stock/reserved fixture dependencies | Guarded Pro/two-lawful-warehouse path, canonical stock/accepted/current security and safe owned resources mapped; missing branch remains open, no future P11 UI dependency | P08-ENTRY-005; NFR-012 | P08-S01-T001-VERIFY-002 |
| P08-S01-T001-AC-003 | Current and later evidence boundaries: Review foundation/local/native-host and normal reservation availability | Preserve local foundation PASS/DEC-021 caveat; no P08 domain or unavailable R2/browser/restore branch PASS inferred, next action exact | AS-018-C07; protocol | P08-S01-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T001-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T001-AC-001; P08-ENTRY-003/004; SG-03/04 | Read-only source/interface/evidence review. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Exact current usable service or precise missing prerequisite recorded; no model/checkbox/raw Pro/H/R interpreted as operational readiness | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T001-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T001-AC-002; P08-ENTRY-005; NFR-012 | Actual manifests/target/harness/readiness inspection. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Guarded Pro/two-lawful-warehouse path, canonical stock/accepted/current security and safe owned resources mapped; missing branch remains open, no future P11 UI dependency | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T001-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T001-AC-003; AS-018-C07; protocol | Record/content consistency review. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Preserve local foundation PASS/DEC-021 caveat; no P08 domain or unavailable R2/browser/restore branch PASS inferred, next action exact | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T001; P08-S01-T001-AC-001, P08-S01-T001-AC-002, P08-S01-T001-AC-003; P08-S01-T001-VERIFY-001, P08-S01-T001-VERIFY-002, P08-S01-T001-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | FR-TRF-001/002/004 supporting; BR-026; NFR-005/012/018; AS-018-C07; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned establish actual pro, location and stock-platform readiness | P08-S01-T001-AC-001, P08-S01-T001-AC-002, P08-S01-T001-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002 safely reconciles contracts; actual runtime consumers require usable P02/P03/P04 capabilities. Reserved-stock branch requires its real normal source, not a newly invented universal phase dependency. | NOT STARTED; no earned P08 runtime capability | P08-S01-T001; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T002

**Reconcile the dispatch-review guarantee in its owning contracts**

- [ ] P08-S01-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Resolve P08-GATE-003 in the owning specifications and existing decision records before affected dispatch implementation or acceptance. Establish one explicit review guarantee consistent with exact storage/wire/transaction owners; this bounded reconciliation does not block independent Draft work whose exact contract is already settled.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile the dispatch-review guarantee in its owning contracts | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-001/002/004; BR-003/013/014/023/024/025; NFR-004/018 |
| Current versus later boundary | T003 may implement already settled Draft/read contracts independently from T001 actual readiness; T006/T007 affected dispatch implementation requires this owning review guarantee closure. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-001/002/004; BR-003/013/014/023/024/025; NFR-004/018 | P08-GATE-003/P08-EXIT-007; D21 §6.1; D29 §§4/10/13/15-18; D30 §§1-6/11/13-14; D31 §§4-8/11/14-18; root source ownership | Resolve P08-GATE-003 in the owning specifications and existing decision records before affected dispatch implementation or acceptance. Establish one explicit review guarantee consistent with exact storage/wire/transaction owners; this bounded reconciliation does not block independent Draft work whose exact contract is already settled. | P08-S01-T002-AC-001, P08-S01-T002-AC-002, P08-S01-T002-AC-003 | T003 may implement already settled Draft/read contracts independently from T001 actual readiness; T006/T007 affected dispatch implementation requires this owning review guarantee closure. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T001 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| Actual P03/P04/early P02 sources and current authority | before action | Readiness/owner content review can inspect missing runtime capability; dependent execution still needs normal Pro/location/stock/current guards/accepted service | Foundation local records present, operational P08 proof absent | Assess precise gap and gate only affected runtime consumer | No presumed Pro/H/R/source readiness or duplicate engine |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/21_Inter_Warehouse_Transfers_Spec.md; Documents/29_Data_Model_Spec.md; Documents/30_API_Contract_Spec.md; Documents/31_Inventory_Transactions_Concurrency_and_Idempotency.md | Existing authoritative owners; no sibling changed by current authoring | During authorized task execution reconcile D21 reviewed-balance stale wording versus Expected-only/current CAS, recording exact intended guarantee | No sprint-local input/token/endpoint/persisted review or silent guarantee waiver |
| Documents/Implementation/DECISIONS_LOG.md; BLOCKERS_AND_OPEN_QUESTIONS.md; parent00_Phase_Plan.md | Existing record owners; inspect applicable entries | Actual resolved authority/content or precise material decision/affected dispatch gap | Independent settled Draft/read/cancel contracts remain usable |
| Existing canonical transfer model, shared source contracts and current consumers if implemented | Present model/planned operational consumers; inspect actual implementation first | Read-only contract-to-source comparison and targeted changed-owner validation | T003 owns normal Draft schemas/model integration; T006 owns dispatch consumer code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Compare D21 §6.1's reviewed-balance stale promise with D30 Expected-only dispatch, D29 saved fields and D31 current full-plan availability/CAS; inspect existing decisions/actual consumers and state exact observable guarantee in conflict.
2. Resolve the discrepancy in owning sources and existing decisions under authorized task scope. Exact D29/30/31 storage/wire/consistency retain authority; no unselected caller balanceRevision/token/preview endpoint/persisted review or silently asserted frozen balance protection.
3. If materially intended behavior remains unresolved from authority/context, record focused blocker/question and affected dispatch branch. Do not mark this task/gate passed; independent T003/T004/T005 settled Draft/read/cancel work may proceed on actual capability without waiting for this dispatch-only closure.
4. Review final strict dispatch Expected/source revision/body/key, source/balance control/CAS and safe stale-versus-insufficient semantics across owners; if an actual contract change is required, reconcile all affected owning specs/decision before code and identify consumers explicitly.
5. Perform content/ID/path/owner consistency review for wording-only resolution; meaningful targeted source/contract tests only if actual executable/schema changes are required by authorized resolution. Do not fabricate app results for prose.
6. Bind real owning resolution or exact unresolved decision in current records and T006/T007 prerequisite. T003 independently implements settled Draft schemas/model/read contracts; no duplicated contract owner or global phase block.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T002-AC-001 | Owning guarantee resolved consistently: Review D21 §6.1 versus exact D29/30/31 and source authority | Owners and existing decision record agree on actual dispatch review/current stock guarantee; no phase-only reinterpretation/hidden waiver/unselected wire or stale-protection claim. Material unresolved decision leaves this task and affected dispatch gate open | P08-GATE-003; P08-V01; P08-EXIT-007 | P08-S01-T002-VERIFY-001 |
| P08-S01-T002-AC-002 | Exact action/input/control alignment: Compare selected Expected-only source revision/current stock and error behavior across owning sources/actual consumers | One explicit observable contract and current guarded stock predicate, exact storage/wire authority retained; any material selected change reconciled in all owners before dependent code, not guessed by sprint | D29 §10; D30 §11; D31 §11; root source ownership | P08-S01-T002-VERIFY-002 |
| P08-S01-T002-AC-003 | Scoped gate and honest verification: Record actual resolution or precise missing decision and next independent work | Actual resolution evidence required before T006/T007; current check/result truthful, independent settled Draft/read/cancel not falsely blocked or declared dispatch-safe; no application PASS from authoring | P08-GATE-003; protocol; NFR-018 | P08-S01-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T002-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T002-AC-001; P08-GATE-003; P08-V01; P08-EXIT-007 | Owning content/contract/decision review. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Owners and existing decision record agree on actual dispatch review/current stock guarantee; no phase-only reinterpretation/hidden waiver/unselected wire or stale-protection claim. Material unresolved decision leaves this task and affected dispatch gate open | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T002-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T002-AC-002; D29 §10; D30 §11; D31 §11; root source ownership | Contract-to-source/decision review; targeted executable tests only for actual code/schema changes. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | One explicit observable contract and current guarded stock predicate, exact storage/wire authority retained; any material selected change reconciled in all owners before dependent code, not guessed by sprint | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T002-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T002-AC-003; P08-GATE-003; protocol; NFR-018 | Content/record/dependency consistency review. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Actual resolution evidence required before T006/T007; current check/result truthful, independent settled Draft/read/cancel not falsely blocked or declared dispatch-safe; no application PASS from authoring | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T002; P08-S01-T002-AC-001, P08-S01-T002-AC-002, P08-S01-T002-AC-003; P08-S01-T002-VERIFY-001, P08-S01-T002-VERIFY-002, P08-S01-T002-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | FR-TRF-001/002/004; BR-003/013/014/023/024/025; NFR-004/018; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned reconcile the dispatch-review guarantee in its owning contracts | P08-S01-T002-AC-001, P08-S01-T002-AC-002, P08-S01-T002-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T003 may implement already settled Draft/read contracts independently from T001 actual readiness; T006/T007 affected dispatch implementation requires this owning review guarantee closure. | NOT STARTED; no earned P08 runtime capability | P08-S01-T002; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T003

**Implement guarded manual Transfer Draft create and replacement**

- [ ] P08-S01-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver normal Pro transfer Draft creation and complete replacement on the canonical transfer owner, with explicit complete source-bin allocations and stable identities. Planned quantities may exceed current A; saving never creates stock, reservation, transit or movement.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement guarded manual Transfer Draft create and replacement | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-001; BR-013/020/024/026; NFR-004/005; AS-007-C05/C06; AS-017-C01 |
| Current versus later boundary | T004 integrates actual manual editor/list/detail; T005 Draft cancel and T006 full source dispatch reuse this owner and genuine plan/dependency boundary. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-001; BR-013/020/024/026; NFR-004/005; AS-007-C05/C06; AS-017-C01 | D21 §§3-5; D29 §§4/10/15-18; D30 §§5-6/11/14; D31 §§4/11/14; SG-03 | Deliver normal Pro transfer Draft creation and complete replacement on the canonical transfer owner, with explicit complete source-bin allocations and stable identities. Planned quantities may exceed current A; saving never creates stock, reservation, transit or movement. | P08-S01-T003-AC-001, P08-S01-T003-AC-002, P08-S01-T003-AC-003 | T004 integrates actual manual editor/list/detail; T005 Draft cancel and T006 full source dispatch reuse this owner and genuine plan/dependency boundary. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T001 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| T002 dispatch-only owner reconciliation | before action | This task's settled Draft contracts/services may proceed from T001 actual readiness while T002 unresolved; affected dispatch T006/T007 may not | T002 NOT STARTED/NOT RUN | Record T002 exact material gap and mark it appropriately during actual execution; it is not a Draft dependency | Use exact settled29/30 Draft contract, no dispatch guarantee implied by this outcome |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/transfers/; packages/contracts/src/index.ts; packages/contracts/tests/ | Planned transfer schemas; common package/selected Draft wire contract settled in D29/30 | Implement exact Draft/Transfer/TransferRow/query/select-retain/NewOrExisting schemas and exports with canonical model/index validation | T004 read/form/T005 cancel/T006 dispatch reuse shared contracts, no duplicate owner |
| backend/src/modules/transfers/transfers.routes.ts; transfers.controller.ts; transfers.service.ts; transfers.mapper.ts | Planned representative files, reuse actual selected-layer equivalents | POST /transfers and PATCH /transfers/:id non-keyed complete Draft commands | Canonical transfer source owner, no public generic status write |
| backend/src/modules/transfers/models/transfer.model.ts; product/location/workspace public collaborators | Existing model owners; actual Pro/current services required | Genuine same-session owner/workspace/plan/master/unit/dependency controls and source CAS | No separate billing gate/counter or direct raw master update |
| packages/contracts/src/transfers/; backend/tests/integration/transfers.draft.test.ts; backend/tests/unit/ | Shared exact contract T002; tests planned | Normal full create/replace/identity/no-hold/plan/security/error assertions | No fake positive current Pro/location setup |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual P03/P04/P02 public collaborators and exact settled D29/30 Draft/DTO/model/index contracts; implement/reuse shared TransferCreate/TransferDraftReplace/finite Transfer/TransferRow/query schemas/exports and relevant canonical validators/indexes. This Draft scope may proceed independently while T002 dispatch-only guarantee is unresolved. Use one current mutation boundary with genuine user/workspace/planControlRevision and relevant product/location/unit/dependency guards, caller session sequentially.
2. Validate current Pro, distinct active same-workspace warehouses,1-100 distinct active products and explicit selected source-bin positive quantities/full line sums,≤200 allocations total. Same bin may serve different products, not repeat within one line; wrong/foreign/inactive parents reject safely.
3. Implement new/select-only creation with server transfer/reference/line/allocation identities and exact response assignments; no gap-free claim. Stable client keys correlate input, not idempotency/authorization/business identity.
4. Implement Draft-only complete replacement/original expectedRevision. Keep line/allocation IDs for unchanged product/bin relationship through quantity/order edits; replacement product/bin gets new identity, removed IDs cannot recycle; parent change cannot retain hidden incompatible bins.
5. Allow valid plans above current A and nullable absent source balance; no positive/zero stock manufacture/hold/reservation/transit/movement/accepted-posting identity. Product unit-use locks and direct source-bin/both-warehouse dependencies commit with Draft; quantity-only save doesn't establish first-posting currency lock.
6. Make source/references/use/control facts atomic. Fresh semantically unchanged replacement follows changed=false/no material public revision/time advance, stale revision conflicts even if values match; genuine internal ordering controls still apply.
7. Verify actual normal guarded create/replace/read DTO and invalid shape/identity/plan/scope/no-stock effects with independent pre/post snapshots and targeted fault where needed. Record consumers and exact remaining UI/dispatch ownership.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T003-AC-001 | Complete manual normal Draft: Guarded Pro/two active warehouses/product/source-bin create and full replace | Exact stable source/reference/line/allocation/snapshots/assignments, complete manual sums and parent/uniqueness limits; no greedy/default/FIFO/implicit source selection | FR-TRF-001; D21 §4; D30 §11 | P08-S01-T003-VERIFY-001 |
| P08-S01-T003-AC-002 | Above-availability plan has no stock effect: Valid current source A too small or balance absent, save positive full plan | Draft saved as plan with allowed nullable identity, H/R/stock rows/transit/movements/accepted-posting count unchanged; unit/dependency/plan controls genuine, no first-posting currency lock from quantity-only Draft | D21 §4; D29 §10; D31 §11 | P08-S01-T003-VERIFY-002 |
| P08-S01-T003-AC-003 | Replacement identity, state and current admission: Reorder/quantity edit, replace product/bin/parent, stale/no-op/duplicate/foreign/inactive/Starter/terminal attempts | Exact select/retain/NewOrExisting and source revision rules; changed=false material semantics only, no recycled/hidden identity or partial accepted Draft; invalid attempt no new source/use effect | AS-007-C05/C06; BR-020/024/026; D30 | P08-S01-T003-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T003-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T003-AC-001; FR-TRF-001; D21 §4; D30 §11 | Normal direct API/real replica/source identity comparison. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Exact stable source/reference/line/allocation/snapshots/assignments, complete manual sums and parent/uniqueness limits; no greedy/default/FIFO/implicit source selection | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T003-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T003-AC-002; D21 §4; D29 §10; D31 §11 | Independent coherent DB/API before/after with actual normal product/location setup. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Draft saved as plan with allowed nullable identity, H/R/stock rows/transit/movements/accepted-posting count unchanged; unit/dependency/plan controls genuine, no first-posting currency lock from quantity-only Draft | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T003-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T003-AC-003; AS-007-C05/C06; BR-020/024/026; D30 | Schema/API + real normal source/control/state tests. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Exact select/retain/NewOrExisting and source revision rules; changed=false material semantics only, no recycled/hidden identity or partial accepted Draft; invalid attempt no new source/use effect | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T003; P08-S01-T003-AC-001, P08-S01-T003-AC-002, P08-S01-T003-AC-003; P08-S01-T003-VERIFY-001, P08-S01-T003-VERIFY-002, P08-S01-T003-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | FR-TRF-001; BR-013/020/024/026; NFR-004/005; AS-007-C05/C06; AS-017-C01; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned implement guarded manual transfer draft create and replacement | P08-S01-T003-AC-001, P08-S01-T003-AC-002, P08-S01-T003-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004 integrates actual manual editor/list/detail; T005 Draft cancel and T006 full source dispatch reuse this owner and genuine plan/dependency boundary. | NOT STARTED; no earned P08 runtime capability | P08-S01-T003; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T004

**Deliver manual Draft forms and bounded transfer list/detail**

- [ ] P08-S01-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver actual scoped transfer list/detail and complete manual Draft create/edit consumers using normal T003 APIs, explicit parent-aware selections and non-keyed save uncertainty. Current In Transit read integration is completed on normal T006 dispatch in T007/T012; full receipt remains S02.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver manual Draft forms and bounded transfer list/detail | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-001/004; NFR-003/006/007/008/009/017; AS-017-C01/C06-C10; AS-007-C05/C06 |
| Current versus later boundary | T005 actual cancel UI and T007 normal dispatch/read UI use complete current source; T012 qualifies full current browser/AT/query/conservation, actual destination receipt/history S02. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-001/004; NFR-003/006/007/008/009/017; AS-017-C01/C06-C10; AS-007-C05/C06 | D21 §§4/10-11; D07/08/13/26/27/28; D29 read indexes; D30 §§4-6/11/14-15; D31 §16.1 | Deliver actual scoped transfer list/detail and complete manual Draft create/edit consumers using normal T003 APIs, explicit parent-aware selections and non-keyed save uncertainty. Current In Transit read integration is completed on normal T006 dispatch in T007/T012; full receipt remains S02. | P08-S01-T004-AC-001, P08-S01-T004-AC-002, P08-S01-T004-AC-003 | T005 actual cancel UI and T007 normal dispatch/read UI use complete current source; T012 qualifies full current browser/AT/query/conservation, actual destination receipt/history S02. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T003 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/transfers.queries.ts; transfers.mapper.ts; transfers.routes.ts | Planned/reuse actual source read owner | GET /transfers TransferQuery and /transfers/:id finite workspace/parent-scoped projection | Current source/history, no transit store or unbounded embedded event list |
| frontend/src/pages/transfers/TransfersPage.tsx; TransferDetailPage.tsx; TransferFormPage.tsx; frontend/src/features/transfers/ | Planned representative route wrappers/features; absent at inspection | Actual /app/transfers,new,:id,:id/edit with manual rows/parent-aware selections/review | Shared RHF/Zod/TanStack/token/component owners |
| frontend/src/app/router/AppRouter.tsx; shared current access/query owners | Foundation router/providers present; operational consumers prerequisite | Protected route/link/filter/query/cache and actual dirty/non-keyed save behavior | No local persisted private form/auto-post/placeholder server success |
| backend/tests/integration/; frontend/tests/; tests/e2e/ | Planned normal read/editor assertions | Actual source/save/list/read/filter/identity/keyboard/error/uncertain no-duplicate cases | Later normal dispatch membership/read branch T007/T012 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact scoped TransferQuery q/status/productId/sourceWarehouseId/destinationWarehouseId/D(createdAt), created-at descending/stableID only. Normalized literal reference search/default25/max100/full matching metadata/empty out-of-range and finite detail; no dispatch-time sort/view or transfer CSV invented.
2. Compose one bounded coherent read response under31 with scoped joins/current source context/recorded facts. Failed required query is unavailable, never empty or zero A/transit/usage; independent page/refetch/panel new observation.
3. Wire actual normal Draft form with distinct current parents/products, explicit source-bin/full quantities and stable temporary client keys separate from persisted IDs. Parent replacement visibly clears/invalidate incompatible choices; don't silently substitute same-code bin or auto-allocate.
4. Use actual T003 create/complete replace; dirty form never rebased/overwritten by background fetch. Show planned versus currently observed stock, allowed above-A plan and no stock hold; Pro/location restriction actionable.
5. Handle non-keyed save response loss by current canonical inspection/source revision and retained user intent, no invented posting lookup/key/automatic duplicate create because same warehouses/products. Fresh no-op and stale typed conflict reflected accurately; current security/epoch always guards results.
6. Deliver normal list/detail/new/edit loading/empty/error/stale/success/field summary/route focus behavior. Readonly terminal projections can be contract/component examples only until actual normal producer exists; T007/T012 must qualify real In Transit and cancelled history.
7. Run meaningful normal API/browser editor/read checks and bind actual scope; future S02 receipt/Received/two-leg/downgrade dispatch replay remains explicitly unqualified.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T004-AC-001 | Actual full manual editor: Normal Pro source/product/bin selection, multi-line allocation, parent changes and real create/replace | Complete explicit plan editable/reviewable, identities and exact API assignments retained; no default allocation/hidden parent/partial body, above-A plan clearly not dispatch readiness | FR-TRF-001; AS-017-C01; D21 §§4/11 | P08-S01-T004-VERIFY-001 |
| P08-S01-T004-AC-002 | Finite scoped list/detail and read states: Normal Draft/current Cancelled when producer-ready and exact allowed filters/pages/read faults | Correct literal/status/product/location/created-time query/defaults/meta/stable order, finite detail/history context; unavailable distinct from empty/zero, no unsupported queue sort/foreign join | D30 §5/11; NFR-009/017 | P08-S01-T004-VERIFY-002 |
| P08-S01-T004-AC-003 | Dirty/non-keyed uncertain save: Background fetch, stale source, response loss/no-op/duplicate create risk, retired context | No silent rebase/input overwrite/automatic mutation queue/repeated create/invented posting result; canonical inspection/current revision/explicit review, no old-scope DTO/cache/toast/nav | D07/13/30/31; AS-017-C07-C10 | P08-S01-T004-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T004-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T004-AC-001; FR-TRF-001; AS-017-C01; D21 §§4/11 | Actual normal browser/network/API/source inspection. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Complete explicit plan editable/reviewable, identities and exact API assignments retained; no default allocation/hidden parent/partial body, above-A plan clearly not dispatch readiness | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T004-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T004-AC-002; D30 §5/11; NFR-009/017 | Direct read API plus actual list/detail browser. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Correct literal/status/product/location/created-time query/defaults/meta/stable order, finite detail/history context; unavailable distinct from empty/zero, no unsupported queue sort/foreign join | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T004-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T004-AC-003; D07/13/30/31; AS-017-C07-C10 | Actual controlled browser/refetch/network/epoch and normal API behavior. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | No silent rebase/input overwrite/automatic mutation queue/repeated create/invented posting result; canonical inspection/current revision/explicit review, no old-scope DTO/cache/toast/nav | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T004; P08-S01-T004-AC-001, P08-S01-T004-AC-002, P08-S01-T004-AC-003; P08-S01-T004-VERIFY-001, P08-S01-T004-VERIFY-002, P08-S01-T004-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | FR-TRF-001/004; NFR-003/006/007/008/009/017; AS-017-C01/C06-C10; AS-007-C05/C06; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned deliver manual draft forms and bounded transfer list/detail | P08-S01-T004-AC-001, P08-S01-T004-AC-002, P08-S01-T004-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T005 actual cancel UI and T007 normal dispatch/read UI use complete current source; T012 qualifies full current browser/AT/query/conservation, actual destination receipt/history S02. | NOT STARTED; no earned P08 runtime capability | P08-S01-T004; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T005

**Deliver Draft-only cancellation and exact own source retention**

- [ ] P08-S01-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement and qualify actual current-Pro Draft cancellation and its documented review/dialog/detail consumer on the same transfer owner. End unfinished work atomically with accepted identity while retaining the unexecuted plan and preserving all physical/reservation/currency facts.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver Draft-only cancellation and exact own source retention | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-004; BR-014/018/021/023/026/027; NFR-007/008; AS-007-C04/C06 |
| Current versus later boundary | T006 and T009 share source/current plan/cancel controls; T008 can prove cancel-history replay after a separate lawful zero-stock warehouse cleanup/downgrade, full transfer-leg downgrade history remains S02. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-004; BR-014/018/021/023/026/027; NFR-007/008; AS-007-C04/C06 | D21 §§5/8-11; D29 §§10/13/15-18; D30 §§11/13-14; D31 §§4-8/11/14/16; SG-04; P08-GATE-006 | Implement and qualify actual current-Pro Draft cancellation and its documented review/dialog/detail consumer on the same transfer owner. End unfinished work atomically with accepted identity while retaining the unexecuted plan and preserving all physical/reservation/currency facts. | P08-S01-T005-AC-001, P08-S01-T005-AC-002, P08-S01-T005-AC-003 | T006 and T009 share source/current plan/cancel controls; T008 can prove cancel-history replay after a separate lawful zero-stock warehouse cleanup/downgrade, full transfer-leg downgrade history remains S02. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T003 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T004 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| SG-04; P08-GATE-004/006; actual normal keyed consumer | before action | Source/API/result/lookup/minimal marker/frozen memory/current security/outcome qualifies before enabled cancel/dispatch form | NOT RUN | Earn within isolated normal consumer development, broad T010 later doesn't postpone base safety | No public bypass/fake ready/accepted response/queued mutation/physical resend |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/transfers.service.ts; transfers.routes.ts; transfers.controller.ts | Planned canonical source/action owner, reuse T003 | POST /transfers/:id/cancel K(transfer.cancel), Expected, Draft-only | Same source/plan/accepted boundary as dispatch, no release/cleanup engine |
| frontend/src/pages/transfers/TransferDetailPage.tsx; frontend/src/features/transfers/; shared review/coordinator owners | Actual T004 detail and selected27/28 components | Documented Draft cancellation review/dialog/detail action and actual safe keyed consumer | No new cancellation page/mandatory reason/status PATCH |
| backend/tests/integration/transfers.cancel.test.ts; tests/e2e/; frontend/tests/ | Planned normal cancellation/replay/consumer assertions | Current Pro/original revision/source identity/unfinished/physical no-effect and actual marker/lookup/outcome | Broad driver/race cases T009/T010 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate current auth/origin/CSRF/safe key/body/source and matching accepted preflight before new Pro/state/revision gates under31. For new cancel acquire genuine selected owner/workspace/plan/master/source controls and require Draft/original revision/no accepted dispatch.
2. CAS source Cancelled/cancellation stamp/public revision, end canonical unfinished classification and persist bounded accepted cancellation identity together. Retain source/destination/product/allocation snapshots; no H/R/stock/transit/movement/lock reset or mandatory reason.
3. Build actual detail review/dialog/complete consequence and explicit submit using exact Expected-only body and current scope. No invented page/API/partial cancellation or auto-cancel to resolve downgrade.
4. Qualify normal source/API/accepted lookup/minimal predispatch marker/frozen memory intent/current security/outcome/epoch before form dispatch. Nonphysical transfer.cancel is public keyed under31; T010 broadens coverage, doesn't postpone base safety.
5. Record known acceptance before current-source/billing/archive refresh; refresh failure separate. Close/Escape/abort not business cancel/rollback; unknown uses original current-authorized lookup/allowed exact replay, no replacement key.
6. Verify normal cancelled Draft plan retained, no physical effects, canonical counts/own controls consistent, old-key original replay safe and Starter new cancel denied. Actual after-dispatch rejection/race uses T006/T009 normal producer, not raw In Transit state.
7. Record actual API/browser/replica consumer and affected current invalidations/remaining race/recovery branch.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T005-AC-001 | Normal complete Draft cancellation: Actual Pro Draft/original revision then explicit cancel review | Cancelled retains all planned source facts/stamp/revision/accepted identity, canonical unfinished ends; H/R/transit/movements/currency lock unchanged, no reason required | AS-007-C04; D21 §8; D31 §11 | P08-S01-T005-VERIFY-001 |
| P08-S01-T005-AC-002 | Lifecycle/current Pro/original identity: Starter new cancel, stale/foreign/key conflict or repeated accepted cancel; later actual dispatch from T006 | Exact current denial/conflict/replay; no alias/stock effect/deletion/history loss or dispatch cleanup bypass; original accepted replay historical and currently authorized | AS-007-C04/C06; BR-023/026; D30 | P08-S01-T005-VERIFY-002 |
| P08-S01-T005-AC-003 | Actual keyed cancel consumer: Normal cancel form storage/security/lookup/freeze/close/accepted-refresh/response loss | Required safe minimal marker before dispatch, truthful accepted/unknown/current source and epoch guard, no private payload storage/automatic queue/new key/false rollback; safe close preserves unresolved identity | SG-04; D07/13/31; V34-19 | P08-S01-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T005-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T005-AC-001; AS-007-C04; D21 §8; D31 §11 | Actual API/real replica/normal browser and independent no-effect snapshot. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Cancelled retains all planned source facts/stamp/revision/accepted identity, canonical unfinished ends; H/R/transit/movements/currency lock unchanged, no reason required | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T005-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T005-AC-002; AS-007-C04/C06; BR-023/026; D30 | Direct API/real source/state cases, T009 actual dispatch overlap completes branch. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Exact current denial/conflict/replay; no alias/stock effect/deletion/history loss or dispatch cleanup bypass; original accepted replay historical and currently authorized | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T005-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T005-AC-003; SG-04; D07/13/31; V34-19 | Actual normal browser/network/storage/result/source integration. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Required safe minimal marker before dispatch, truthful accepted/unknown/current source and epoch guard, no private payload storage/automatic queue/new key/false rollback; safe close preserves unresolved identity | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T005; P08-S01-T005-AC-001, P08-S01-T005-AC-002, P08-S01-T005-AC-003; P08-S01-T005-VERIFY-001, P08-S01-T005-VERIFY-002, P08-S01-T005-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | FR-TRF-004; BR-014/018/021/023/026/027; NFR-007/008; AS-007-C04/C06; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned deliver draft-only cancellation and exact own source retention | P08-S01-T005-AC-001, P08-S01-T005-AC-002, P08-S01-T005-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006 and T009 share source/current plan/cancel controls; T008 can prove cancel-history replay after a separate lawful zero-stock warehouse cleanup/downgrade, full transfer-leg downgrade history remains S02. | NOT STARTED; no earned P08 runtime capability | P08-S01-T005; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T006

**Implement atomic full source dispatch and unavailable transit**

- [ ] P08-S01-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement the actual normal transfer.dispatch producer on the existing transfer coordinator after owning review-contract reconciliation. Consume only currently available selected-bin stock, preserve every sales reservation and commit the full negative leg/source/In Transit/accepted facts together.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement atomic full source dispatch and unavailable transit | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-002; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C01/C03/C05 |
| Current versus later boundary | T007 consumes actual dispatch read/result; S02 owns real full destination placement/intake and two-leg completed history. No raw received/placement/receipt operation closes that future boundary. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-002; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C01/C03/C05 | D21 §§3/6/9; P08-GATE-003/004; D29 §§7/10/13/15-18; D30 §11; D31 §§4-8/11/14-18 | Implement the actual normal transfer.dispatch producer on the existing transfer coordinator after owning review-contract reconciliation. Consume only currently available selected-bin stock, preserve every sales reservation and commit the full negative leg/source/In Transit/accepted facts together. | P08-S01-T006-AC-001, P08-S01-T006-AC-002, P08-S01-T006-AC-003, P08-S01-T006-AC-004 | T007 consumes actual dispatch read/result; S02 owns real full destination placement/intake and two-leg completed history. No raw received/placement/receipt operation closes that future boundary. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T002 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T003 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T005 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| P08-S01-T002; P08-GATE-003 | before action | Actual owning D21 review guarantee aligned with exact D29/30/31 before affected dispatch implementation/acceptance | RECONCILIATION REQUIRED; NOT RUN | Do not add balanceRevision/token/route/state or silently waive/create promise | Verify real owning source/decision resolution; missing material decision blocks this affected branch |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/transfers.service.ts; transfers.routes.ts; transfers.controller.ts | Planned/reuse canonical source owner | POST /transfers/:id/dispatch K(transfer.dispatch), exact Expected body,200 accepted result | No source reallocation/status patch/separate stock engine |
| backend/src/modules/inventory/ canonical stock/movement/operation primitives; backend/src/infrastructure/database/ | Present foundation models/Core, actual P04 domain primitives required | Sequential same-session genuine controls/full grouped A/H/R CAS/negative effect/accepted runner | No direct balance repair or consumed sales reservation |
| backend/src/modules/transfers/models/transfer.model.ts; current workspace/product/warehouse/bin public collaborators | Existing canonical source/master owners | Stable frozen source/balance/allocation/leg/stamp/use/currency/plan/current source identities | No transit bin/counter/PO receipt/sales shipment |
| backend/tests/integration/transfers.dispatch.test.ts; backend/tests/unit/ | Planned targeted real normal dispatch/shortage/identity/failure cases | Normal stock→manual Draft→full dispatch literal oracle and exact negative effect set | No raw positive In Transit/H/R/accepted fixture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify T002 actually reconciled owning D21 review/Expected/current CAS contract before affected implementation/acceptance. Inspect actual T003/T005/P04 current source/plan/cancel/stock interfaces and installed constraints.
2. Validate exact current security/key/body/source identity, matching accepted preflight then new Draft/original revision/Pro/current same-scope source/destination/product/unit/bin relationships under genuine selected controls. Preallocate stable operation/movement IDs once per reviewed intent for allowed body retries.
3. Read complete frozen Draft plan and full grouped current source A=H-R. Resolve null Draft balance IDs only to actual selected eligible tuple; absent/insufficient chosen bin rejects all, no stock materialization/substitution/trim/other-warehouse/pending supply. No sales allocator/auto-reservation/consumption.
4. Conditionally decrease every selected source H by own grouped q with current trusted tuple/H/R/revision/control and matched+modified checks; R remains exactly unchanged and floor preserved. Advance applicable balance freshness once; no destination H/positive counterpart movement.
5. Append one negative movement per source allocation, source transfer/sourceLineId transfer line/contributionId source allocation/leg dispatch/type transferDispatch/counterpart destination warehouse with exact29/31 snapshots/nulls/actor/time.
6. Freeze accepted actual source balance/line/allocation facts and CAS Draft→In Transit/original revision/stamp once; maintain canonical unfinished classification and genuine plan/currency/use controls, insert accepted operation last in same caller transaction. Transit derives as full quantity from accepted source state, no stored counter.
7. Normal pre-existing legal stock commonly already locked currency/firstUse. Preserve earlier accepted provenance; selected defensive lock branch can't be tested by deleting lock/history or forging unlocked positive stock. Required failure aborts all tentative effects, not earlier accepted stock.
8. Return committed accepted summary only after known acceptance; original-key historical replay no additional source/control/material effect, fresh protected repeat exact typed rejection. Qualify normal source12/R2/dest3→source7/R2/A5,dest3/transit5 and full multi-product/bin/shortage/source-state cases.
9. General dispatch consumer waits for T007 actual normal API/read/lookup/journal/current-security/outcome qualification. Producer may develop in isolated owned composition; no public bypass/partial writer/placeholder receipt. T009/T010 extend required faults/races/commit/lifetimes.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T006-AC-001 | Full normal available-stock source leg: Legal source12/R2/dest3 manual Draft5, actual normal R2 producer, then dispatch | Source7/R2/A5,dest3/transit5 and per-product total15; exact whole source/status/stamp/negative per-allocation/accepted/use/plan facts once, no destination intake or reservation change | AS-007-C01; BR-002/013; V31-08 | P08-S01-T006-VERIFY-001 |
| P08-S01-T006-AC-002 | Selected-bin insufficiency/current saved plan: Source stock physically sufficient but R leaves A too small, absent tuple, wrong/foreign/inactive bin, stale source/invalid full plan | Full typed rejection/no new effects; cannot spend reserved/pending/other-bin stock or reallocate/trim, contract guarantee exactly T002 reconciled owner not invented old balance field | AS-007-C05; BR-024; P08-GATE-003 | P08-S01-T006-VERIFY-002 |
| P08-S01-T006-AC-003 | Atomic immutable accepted dispatch: Required persistence failure, same accepted original key and fresh-key repeated protected dispatch | Definite abort no tentative H/source/movement/control/use/identity; replay stable historical result/no extra committed effects, new repeat no alias/partial movement set | BR-021/023/025; V31-01/05 | P08-S01-T006-VERIFY-003 |
| P08-S01-T006-AC-004 | No after-dispatch escape or premature receiving: Actual normal In Transit source then edit/cancel/delete/reroute/partial/reverse/new status writes | Exact selected denial with accepted dispatch/H/R/transit/history intact; destination remains unavailable, no positive receipt/stock counter/PO shipment or invented reversal | AS-007-C04; D21 §§3/7/8; D30 | P08-S01-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T006-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T006-AC-001; AS-007-C01; BR-002/013; V31-08 | Independent real coherent replica/API source/reservation/effect/operation snapshot. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Source7/R2/A5,dest3/transit5 and per-product total15; exact whole source/status/stamp/negative per-allocation/accepted/use/plan facts once, no destination intake or reservation change | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T006-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T006-AC-002; AS-007-C05; BR-024; P08-GATE-003 | Actual normal direct API/real stock floor and strict source/schema cases. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Full typed rejection/no new effects; cannot spend reserved/pending/other-bin stock or reallocate/trim, contract guarantee exactly T002 reconciled owner not invented old balance field | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T006-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T006-AC-003; BR-021/023/025; V31-01/05 | Targeted real transaction/fault/replay, T009/T010 full matrix. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Definite abort no tentative H/source/movement/control/use/identity; replay stable historical result/no extra committed effects, new repeat no alias/partial movement set | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T006-VERIFY-004 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T006-AC-004; AS-007-C04; D21 §§3/7/8; D30 | Direct API/real source state/method negative checks; full receipt S02. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Exact selected denial with accepted dispatch/H/R/transit/history intact; destination remains unavailable, no positive receipt/stock counter/PO shipment or invented reversal | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T006; P08-S01-T006-AC-001, P08-S01-T006-AC-002, P08-S01-T006-AC-003, P08-S01-T006-AC-004; P08-S01-T006-VERIFY-001, P08-S01-T006-VERIFY-002, P08-S01-T006-VERIFY-003, P08-S01-T006-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | FR-TRF-002; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C01/C03/C05; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned implement atomic full source dispatch and unavailable transit | P08-S01-T006-AC-001, P08-S01-T006-AC-002, P08-S01-T006-AC-003, P08-S01-T006-AC-004 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T007 consumes actual dispatch read/result; S02 owns real full destination placement/intake and two-leg completed history. No raw received/placement/receipt operation closes that future boundary. | NOT STARTED; no earned P08 runtime capability | P08-S01-T006; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T007

**Deliver complete dispatch review and actual In Transit feedback**

- [ ] P08-S01-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate the actual full source dispatch review with complete saved manual plan/current stock observations, exact settled revision contract and shared operation coordinator. Enable explicit dispatch only after normal source/API/lookup/journal/security/outcome behavior qualifies.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver complete dispatch review and actual In Transit feedback | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-002/004; BR-002/013/023; NFR-006/007/008/009/017; AS-007-C01/C03; AS-017-C06-C10 |
| Current versus later boundary | T008-T012 qualify current predicates/races/recovery/security/browser/query; T013 hands real immutable dispatch/unresolved source to S02, which builds actual full receipt and completed history. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-002/004; BR-002/013/023; NFR-006/007/008/009/017; AS-007-C01/C03; AS-017-C06-C10 | D21 §§6/7/9-11; P08-GATE-003/004/006; D07/08/13/26/27/28; D30 §§11/13-14; D31 §16; SG-04 | Integrate the actual full source dispatch review with complete saved manual plan/current stock observations, exact settled revision contract and shared operation coordinator. Enable explicit dispatch only after normal source/API/lookup/journal/security/outcome behavior qualifies. | P08-S01-T007-AC-001, P08-S01-T007-AC-002, P08-S01-T007-AC-003 | T008-T012 qualify current predicates/races/recovery/security/browser/query; T013 hands real immutable dispatch/unresolved source to S02, which builds actual full receipt and completed history. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T004 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T005 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T006 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| P08-S01-T002; P08-GATE-003 | before action | Actual owning D21 review guarantee aligned with exact D29/30/31 before affected dispatch implementation/acceptance | RECONCILIATION REQUIRED; NOT RUN | Do not add balanceRevision/token/route/state or silently waive/create promise | Verify real owning source/decision resolution; missing material decision blocks this affected branch |
| SG-04; P08-GATE-004/006; actual normal keyed consumer | before action | Source/API/result/lookup/minimal marker/frozen memory/current security/outcome qualifies before enabled cancel/dispatch form | NOT RUN | Earn within isolated normal consumer development, broad T010 later doesn't postpone base safety | No public bypass/fake ready/accepted response/queued mutation/physical resend |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/transfers/TransferDispatchPage.tsx; frontend/src/features/transfers/ | Planned documented /app/transfers/:transferId/dispatch wrapper/feature | Full source/destination/product/unit/bin/quantity/current H/R/A review and exact original source dispatch | No client allocator/quantity override or unselected balance token |
| frontend/src/ shared operation/access/query/coordinator owners | Actual P04/current shared coordinator prerequisite | Exact Expected memory intent/key/epoch/minimal journal/lookup/accepted-vs-current outcomes | No second store/payload journal/automatic reconnect action |
| backend/src/modules/transfers/transfers.queries.ts; transfers.mapper.ts; frontend detail/list readers | Actual T004/T006 source/read/result owners | Normal In Transit details/filtered list/negative leg/history and truthful destination unavailable | S02 receipt page/action not faked as completed capability |
| tests/e2e/; frontend/tests/; backend/tests/integration/ | Planned normal source/API/browser consumer cases | Full review/shortage/stale/dirty/key/result/journal/safe close/lifetime checks | T010/T012 broaden current recovery/browser/AT/query qualification |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Open actual current Draft and complete accepted plan, both parents/products/units/all source allocations and current H/R/A observation. Explain no prior hold, full dispatch/unavailable transit, all goods required; shortage selected source cannot silently reallocate.
2. Use reconciled T002 review guarantee and exact Expected-only dispatch wire, original source revision/key/epoch frozen in memory on explicit reviewed submit. Background refetch never rebases source/reallocates/overwrites dirty plan or turns a current stock observation into an invented held token.
3. Wire actual normal source/API/accepted result/current lookup/minimal marker/current CSRF/origin/security before enabling dispatch. No fake ready/source/accepted response, public test bypass or pending queue. T010 broadens faults, not basic per-consumer safety.
4. Use retry:false/networkMode always/local duplicate guard; required minimal predispatch marker closed safe fields, no quantities/notes/allocations/full input/response/token/digest persisted. Offline/focus/reconnect/history restore cannot send later.
5. Record acceptance before query invalidation, show current In Transit separately from historical accepted summary and stable source/movement/result links. Failed refresh stays accepted with warning, source/destination/transit read outage unavailable not zero.
6. Invalidate actual transfer list/detail, source product/bin/inventory/movements, transit/dashboard/report readers and relevant currency/plan/archive/blocker contexts; no optimistic H/destination/transit/status or client arithmetic as authority.
7. Preserve safe Close/Escape/unmount and original unresolved status. Unknown original outcome uses bounded current-authorized read-only lookup/allowed surviving exact replay, never new key/body reconstruction/physical resending or after-dispatch cancel.
8. Qualify actual full normal review→dispatch→In Transit route/list/detail, incomplete source/shortage/stale/accepted/refresh failure/response loss/close/reload and current access. S02 actual receiving consumer remains explicit later; don't present an enabled placeholder receipt as usable.
9. Bind actual normal consumer gate and remaining exact recovery/UI/stock checks; T012 independently qualifies full current screen/query/history/conservation matrix.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T007-AC-001 | Actual full source review/dispatch: Normal Pro manual Draft with full positive selected stock, explicit review/submit | Exact entire plan/current H/R/A shown, no override/reallocation/held-stock fiction; actual accepted source7/R2/dest3/transit5 where AS-007 fixture used, correct source/detail/negative links | AS-007-C01; D21 §6; P08-GATE-004 | P08-S01-T007-VERIFY-001 |
| P08-S01-T007-AC-002 | Original review and required action safety: Dirty/refetched/stale source/shortage/duplicate/offline intent | Exact T002 owner guarantee/Expected/original key/body, no silent rebase/queue/new field; actual current source/API/lookup/minimal marker/security/outcome qualifies before enabled dispatch | P08-GATE-003/004/006; SG-04 | P08-S01-T007-VERIFY-002 |
| P08-S01-T007-AC-003 | Truthful accepted/unknown/In Transit feedback: Known acceptance with refresh failure, response loss, Close/Escape/reload/body loss | Acceptance retained before refresh; destination unavailable/read failures not zero, original unknown reconciliation/no new key/repeated physical send; complete actual source/history UI, no fake receipt/cancel escape | AS-005; AS-017-C06-C10; V34-19 | P08-S01-T007-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T007-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T007-AC-001; AS-007-C01; D21 §6; P08-GATE-004 | Actual normal browser/network/API plus independent stock/source/effect reads. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Exact entire plan/current H/R/A shown, no override/reallocation/held-stock fiction; actual accepted source7/R2/dest3/transit5 where AS-007 fixture used, correct source/detail/negative links | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T007-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T007-AC-002; P08-GATE-003/004/006; SG-04 | Actual source/browser/network/storage/error and review gate evidence. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Exact T002 owner guarantee/Expected/original key/body, no silent rebase/queue/new field; actual current source/API/lookup/minimal marker/security/outcome qualifies before enabled dispatch | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T007-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T007-AC-003; AS-005; AS-017-C06-C10; V34-19 | Normal actual browser/result/lookup/journal/source transitions. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Acceptance retained before refresh; destination unavailable/read failures not zero, original unknown reconciliation/no new key/repeated physical send; complete actual source/history UI, no fake receipt/cancel escape | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T007; P08-S01-T007-AC-001, P08-S01-T007-AC-002, P08-S01-T007-AC-003; P08-S01-T007-VERIFY-001, P08-S01-T007-VERIFY-002, P08-S01-T007-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | FR-TRF-002/004; BR-002/013/023; NFR-006/007/008/009/017; AS-007-C01/C03; AS-017-C06-C10; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned deliver complete dispatch review and actual in transit feedback | P08-S01-T007-AC-001, P08-S01-T007-AC-002, P08-S01-T007-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T008-T012 qualify current predicates/races/recovery/security/browser/query; T013 hands real immutable dispatch/unresolved source to S02, which builds actual full receipt and completed history. | NOT STARTED; no earned P08 runtime capability | P08-S01-T007; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T008

**Qualify canonical plan, unfinished work and master dependencies**

- [ ] P08-S01-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify current Pro/planControlRevision/canonical unfinished predicates and real product/source-bin/both-warehouse dependencies across Draft, cancel and dispatch. Exercise lawful S01 plan/archive histories and label unreachable downgrade predicate fixtures instead of inventing one-warehouse unfinished transfer flows.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify canonical plan, unfinished work and master dependencies | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | BR-005/020/024/026/027; FR-PLN-002/003/004 supporting; AS-011-C02/C03/C05; AS-012-C01/C05/C06; AS-009-C03/C06; AS-015-C03 |
| Current versus later boundary | T009/T011 cover source/current security overlaps; S02 must qualify actual full receipt/end unfinished and completed dispatch/receipt replay after lawful downgrade, not inherit cancel-only scope. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-005/020/024/026/027; FR-PLN-002/003/004 supporting; AS-011-C02/C03/C05; AS-012-C01/C05/C06; AS-009-C03/C06; AS-015-C03 | D21 §§4-6/8-9; D16 archive; D24 §§3-8; D29 controls; D31 §§4/11/14; P08-GATE-002/007; DEC-012 | Verify current Pro/planControlRevision/canonical unfinished predicates and real product/source-bin/both-warehouse dependencies across Draft, cancel and dispatch. Exercise lawful S01 plan/archive histories and label unreachable downgrade predicate fixtures instead of inventing one-warehouse unfinished transfer flows. | P08-S01-T008-AC-001, P08-S01-T008-AC-002, P08-S01-T008-AC-003, P08-S01-T008-AC-004 | T009/T011 cover source/current security overlaps; S02 must qualify actual full receipt/end unfinished and completed dispatch/receipt replay after lawful downgrade, not inherit cancel-only scope. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T003 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T005 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T006 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/; workspace/warehouse/product/plan public collaborators | Actual normal T003/T005/T006 and early P02/P03 services required | Genuine workspace plan/control and canonical active/unfinished queries, actual master dependencies | No new billing service/usage/unfinished counter or permissive middleware |
| backend/tests/integration/ transfer-plan/archive cases; backend/tests/unit/ policy | Planned actual valid-ordering and separately labeled independent policy assertions | Normal guarded Pro/location/writers, reachable combined blockers and cancel-history downgrade branch | No illegal raw normal fixture or falsely valid downgrade contender |
| frontend/src/features/transfers/; current source/blocker/plan read consumers | Actual current consumers required | Specific actionable canonical usage/unfinished/archive facts, accepted history retained | P11 full billing UI and S02 completed leg history remain later |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify every new create/edit/cancel/dispatch acquires genuine current workspace planControlRevision before canonical active warehouse/Draft/In Transit queries; no persisted usage/unfinished counters or public plan/settings/source revision conflation.
2. Use actual guarded Starter→Pro and lawful two-warehouse setup for normal positives; Starter direct new mutation denial and Pro caps/current eligible path separate. No raw Pro flag/two-active Starter positive fixture or dependency on future P11 UI.
3. Prove Draft and In Transit unfinished, Cancelled finished; full receipt will finish only in S02. Both warehouses/product/direct source bins block incompatible archive while unfinished even sourceH0 after dispatch; destination not yet assigned to a bin does not reference every unused destination bin.
4. Exercise legal normal archive-versus-Draft creation ordering using a destination warehouse eligible for archive with no active child/stock/work, and a separate active source bin/valid above-A plan. Archive-first prevents that new Draft; Draft-first blocks destination archive. Do not force both contenders past exclusive controls or report valid Pro→Starter with two active parents.
5. Check reachable warehouse-only and combined warehouse+unfinished downgrade blockers/all categories. Unfinished-only predicate and abnormal Starter-with-unfinished are separately labeled pure policy/isolated anomaly safe-denial tests, never a claimed normal successful archive/downgrade.
6. For actual S01 retained-cancel replay, use separate zero-stock Pro Draft permitted above A, cancel normally, archive eligible empty source bins/warehouse with no other blockers, then guarded one-active/zero-unfinished Starter downgrade. Read cancelled plan/result and replay original cancel key under current authority, no new effect; fresh Starter mutations remain denied. Dispatch/receipt history after normal downgrade awaits S02 full receipt.
7. Test genuine Draft first unit-use versus legal product unit edit/current master revision and preserve existing unit/currency/firstUse facts. Normal stocked dispatch already has opening/intake lock; no removed prior lock/fake unlocked positive stock as currency-race proof.
8. Verify actual canonical billing/usage/source blocker read coherence and affected UI invalidation, fix owned defects and bind precise current versus later plan/receipt/global results.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T008-AC-001 | All current transfer writers and dependencies: Normal Draft/replace/cancel/dispatch plus lawful archive attempts | Current Pro and genuine planControlRevision with canonical counts across every writer; Draft/In Transit unfinished, source-bin/product/both warehouses protected and no unused destination-bin overblocking | BR-020/024/026/027; D21 §5; D31 §14 | P08-S01-T008-VERIFY-001 |
| P08-S01-T008-AC-002 | Legal current plan/archive contention and independent blockers: Normal eligible destination archive versus new Draft and downgrade requests; separately labeled unfinished-only vector | Only legal normal outcomes, all reachable blocker categories/current plan preserved; independent unfinished predicate safe denial explicitly not reachable normal one-warehouse transfer, no snapshot-only/counter bypass | AS-011-C05; AS-012-C01/C05/C06; P08-V12 | P08-S01-T008-VERIFY-002 |
| P08-S01-T008-AC-003 | Normal cancelled history after lawful downgrade: Separate Pro zero-stock above-A Draft→cancel→lawful empty source archive→one-active/zero-unfinished Starter | Cancelled source/history/original cancel accepted key remains currently authorized/replayable without physical/plan effect or false new Pro denial; new Starter actions deny, dispatch/receipt completed-history branch stays S02 | AS-012-C02-C04 current cancel-only contribution; D21/24/31 | P08-S01-T008-VERIFY-003 |
| P08-S01-T008-AC-004 | Unit/currency/use provenance: Draft first operational reference versus legal unit edit; normal legally stocked dispatch | Genuine current unit/master ordering and lock retained; quantity-only Draft no first-posting currency lock, earlier stock/currency firstUse not reset/deleted, defensive policy vector not normal first-post proof | BR-005; AS-015-C03 supporting; P08-V14 | P08-S01-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T008-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T008-AC-001; BR-020/024/026/027; D21 §5; D31 §14 | Actual guard/control/DB/source inspection and normal API/read cases. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Current Pro and genuine planControlRevision with canonical counts across every writer; Draft/In Transit unfinished, source-bin/product/both warehouses protected and no unused destination-bin overblocking | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T008-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T008-AC-002; AS-011-C05; AS-012-C01/C05/C06; P08-V12 | Real replica valid before/after/overlap plus labeled pure policy/anomaly negative. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Only legal normal outcomes, all reachable blocker categories/current plan preserved; independent unfinished predicate safe denial explicitly not reachable normal one-warehouse transfer, no snapshot-only/counter bypass | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T008-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T008-AC-003; AS-012-C02-C04 current cancel-only contribution; D21/24/31 | Actual guarded source/plan/archive APIs and current browser/result. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Cancelled source/history/original cancel accepted key remains currently authorized/replayable without physical/plan effect or false new Pro denial; new Starter actions deny, dispatch/receipt completed-history branch stays S02 | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T008-VERIFY-004 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T008-AC-004; BR-005; AS-015-C03 supporting; P08-V14 | Real normal control/use API/replica plus explicitly labeled policy layer where necessary. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Genuine current unit/master ordering and lock retained; quantity-only Draft no first-posting currency lock, earlier stock/currency firstUse not reset/deleted, defensive policy vector not normal first-post proof | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T008; P08-S01-T008-AC-001, P08-S01-T008-AC-002, P08-S01-T008-AC-003, P08-S01-T008-AC-004; P08-S01-T008-VERIFY-001, P08-S01-T008-VERIFY-002, P08-S01-T008-VERIFY-003, P08-S01-T008-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | BR-005/020/024/026/027; FR-PLN-002/003/004 supporting; AS-011-C02/C03/C05; AS-012-C01/C05/C06; AS-009-C03/C06; AS-015-C03; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned qualify canonical plan, unfinished work and master dependencies | P08-S01-T008-AC-001, P08-S01-T008-AC-002, P08-S01-T008-AC-003, P08-S01-T008-AC-004 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T009/T011 cover source/current security overlaps; S02 must qualify actual full receipt/end unfinished and completed dispatch/receipt replay after lawful downgrade, not inherit cancel-only scope. | NOT STARTED; no earned P08 runtime capability | P08-S01-T008; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T009

**Prove full dispatch faults, stock floors and source races**

- [ ] P08-S01-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify actual Draft/current source/negative leg/accepted behavior under required real write faults, duplicate dispatch, dispatch-versus-Draft cancel and selected-bin available-stock competition. Preserve exact normal reserved-stock and source/control history evidence without repair patches.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Prove full dispatch faults, stock floors and source races | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | BR-013/014/021/022/023/025; NFR-005/012; AS-007-C01/C03/C04/C05; relevant AS-004; V31-01/05/08; V34-21 |
| Current versus later boundary | T010 broadens driver/commit/response uncertainty; T013 hands actual immutable full dispatch/current reserved-floor facts to S02, with receipt/count/downgrade leg branches unqualified. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-013/014/021/022/023/025; NFR-005/012; AS-007-C01/C03/C04/C05; relevant AS-004; V31-01/05/08; V34-21 | D21 §§6/8-9; D31 §§4-8/11/14-18; D34 faults/overlap/normal fixtures; P08-V05/V09-V11 | Qualify actual Draft/current source/negative leg/accepted behavior under required real write faults, duplicate dispatch, dispatch-versus-Draft cancel and selected-bin available-stock competition. Preserve exact normal reserved-stock and source/control history evidence without repair patches. | P08-S01-T009-AC-001, P08-S01-T009-AC-002, P08-S01-T009-AC-003 | T010 broadens driver/commit/response uncertainty; T013 hands actual immutable full dispatch/current reserved-floor facts to S02, with receipt/count/downgrade leg branches unqualified. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T005 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T006 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T007 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T008 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| Actual normal P06 reservation producer for AS-007 R2 branch | before action | Real source-owned active reservations explain R2 and selected available-stock floor; independent no-R branch is a distinct assertion | NOT RUN for current P08 R2 fixture | No raw orphan R/positive balance or no-R test qualifies missing reserved branch; no new blanket phase entry | Continue independently ready required assertions, keep exact current R2 branch open until real producer |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/transfers.dispatch.test.ts; transfers.cancel.test.ts; transfers.draft.test.ts; backend/tests/support/ | Planned actual source/stock/plan/fault/contender procedures | Constructor-injected owned test controls and coherent independent before/after queries | No public test header/route/production failpoint/raw future-state writer |
| backend/src/modules/transfers/; canonical inventory/Core/master/workspace/control owners | Actual normal services required | Fix actual atomic/session/CAS/full set/constraint/replay/control defects in their owner | No substitute test runner/duplicate skip/cleanup balancing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Produce every positive source through normal guarded Pro/location/product/stock/manual Draft services and actual normal P06 commitments when R2 is asserted. Independent no-R last-unit cases do not pass the missing reserved-stock branch.
2. Inject failures after each applicable genuine user/workspace/plan/currency/master/unit/use/control, first/later source balance, source CAS, movement and accepted operation write and before commit; include Draft/cancel business/control writes where affected. No reservation quantity or destination intake write exists in dispatch.
3. Assert definite abort leaves no tentative source deduction/transit/state/stamp/movement/accepted/control/use/lock; earlier normal opening/reservation/currency/unit history retained. Don't delete tentative artifacts or patch balances to simulate rollback.
4. Race same-key and fresh-key dispatch and valid Draft dispatch-versus-cancel with A-first/B-first/true overlap before genuine serialized controls. Cancel-first leaves initial H/R/transit/no dispatch; dispatch-first retains negative full leg/In Transit and cancel rejects.
5. Exercise competing normal transfers/current stock spender/reservation on selected last available unit; protect every active R and reject full loser/no partial earlier line. Use source12/R2 positive5→7/R2 and insufficient current A despite physical H branch, no borrowing other bin/warehouse/pending receipt.
6. Run at least10 fresh-fixture critical overlap repetitions per34, separate requests/transactions and barriers before exclusive gate; no impossible both-past-gate barrier. Record independently coherent winner counts/H/R/source/negative movements/accepted identities and typed loser/no new effects.
7. Fix introduced owner defects, rerun affected checks retaining FAIL history and tracked driver quiescence before owned cleanup. Receipt/receipt/first destination tuple/count interplay require S02/P09/P12 normal producers and stay explicit.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T009-AC-001 | Actual required definite-abort boundaries: Fault after each actual applicable Draft/cancel/dispatch business/control/write stage and before commit | No partial current source/H/R/transit/state/effect/accepted/use/control from failed attempt, earlier accepted stock/locks preserved; no fake reservation/destination write just to fill matrix | V31-01; BR-021; P08-V10 | P08-S01-T009-VERIFY-001 |
| P08-S01-T009-AC-002 | Duplicate/source cancel legal winner: Actual normal Draft, same/fresh dispatch contenders or full valid Draft cancel intent | One coherent source accepted action ordering: dispatch negative full leg/In Transit or cancel no stock/transit/dispatch; no alias/duplicate effects/mixed history and loser no new effect | AS-007-C03/C04; V31-05/08 | P08-S01-T009-VERIFY-002 |
| P08-S01-T009-AC-003 | Available-stock/whole-plan reservation floor: Normal last available selected unit competition and sourceH12/R2/A10 with transfer5 or insufficient A request | Positive5 leavesH7/R2/A5/dest3/transit5 when fixture used; competing/shortage loser all-line rollback, R never consumed/released/clamped, no partial dispatch/substitute stock or negative floor | AS-007-C01/C05; BR-013/022; relevant AS-004 | P08-S01-T009-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T009-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T009-AC-001; V31-01; BR-021; P08-V10 | Real isolated replica fault matrix and independent coherent state/control snapshots. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | No partial current source/H/R/transit/state/effect/accepted/use/control from failed attempt, earlier accepted stock/locks preserved; no fake reservation/destination write just to fill matrix | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T009-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T009-AC-002; AS-007-C03/C04; V31-05/08 | Real separate-session both legal orderings/true overlap and≥10 fresh critical repetitions. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | One coherent source accepted action ordering: dispatch negative full leg/In Transit or cancel no stock/transit/dispatch; no alias/duplicate effects/mixed history and loser no new effect | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T009-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T009-AC-003; AS-007-C01/C05; BR-013/022; relevant AS-004 | Real normal producers/independent H/R/active rows/source/effects, exact missing normal R branch remains NOT RUN. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Positive5 leavesH7/R2/A5/dest3/transit5 when fixture used; competing/shortage loser all-line rollback, R never consumed/released/clamped, no partial dispatch/substitute stock or negative floor | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T009; P08-S01-T009-AC-001, P08-S01-T009-AC-002, P08-S01-T009-AC-003; P08-S01-T009-VERIFY-001, P08-S01-T009-VERIFY-002, P08-S01-T009-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | BR-013/014/021/022/023/025; NFR-005/012; AS-007-C01/C03/C04/C05; relevant AS-004; V31-01/05/08; V34-21; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned prove full dispatch faults, stock floors and source races | P08-S01-T009-AC-001, P08-S01-T009-AC-002, P08-S01-T009-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T010 broadens driver/commit/response uncertainty; T013 hands actual immutable full dispatch/current reserved-floor facts to S02, with receipt/count/downgrade leg branches unqualified. | NOT STARTED; no earned P08 runtime capability | P08-S01-T009; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T010

**Qualify actual dispatch and cancel original-intent recovery**

- [ ] P08-S01-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Exercise actual normal dispatch/cancel accepted identities, driver/commit/response loss and current browser marker/lifetime consumers. Shared fixture-only coordinator checks do not prove this source action; non-keyed Draft uncertainty keeps its separate inspect-current behavior.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify actual dispatch and cancel original-intent recovery | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | BR-023/025; NFR-007/008/014/016; AS-005 applicable; AS-017-C07-C10; V31-05/06/16; V34-19/21 |
| Current versus later boundary | T011/T012 qualify current actual scope/browser/read matrix; S02 must repeat receipt-specific full placement/current-intake/Received/downgrade recovery, no blanket inherited PASS. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023/025; NFR-007/008/014/016; AS-005 applicable; AS-017-C07-C10; V31-05/06/16; V34-19/21 | D07/13; D29 §13; D30 §§3/11/13-14; D31 §§5-8/14-18; D34 recovery; SG-04 | Exercise actual normal dispatch/cancel accepted identities, driver/commit/response loss and current browser marker/lifetime consumers. Shared fixture-only coordinator checks do not prove this source action; non-keyed Draft uncertainty keeps its separate inspect-current behavior. | P08-S01-T010-AC-001, P08-S01-T010-AC-002, P08-S01-T010-AC-003, P08-S01-T010-AC-004 | T011/T012 qualify current actual scope/browser/read matrix; S02 must repeat receipt-specific full placement/current-intake/Received/downgrade recovery, no blanket inherited PASS. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T005 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T006 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T007 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T008 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T009 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ transfer action/runner cases; backend/tests/support/ | Planned actual persisted source/key/commit/transport faults | Current-auth preflight/recheck/majority/original semantic digest/bounded runner and late-work proof | No fake accepted response/absence as original no-effect |
| frontend/src/ shared operation/access/query owners; frontend/src/features/transfers/ | Actual T005/T007 forms and shared coordinator | Minimal marker/frozen memory/source/key/epoch/lookup/close/body-loss/outcome behavior | No second payload store/automatic queue/reconstructed intent |
| tests/e2e/; frontend/tests/ | Planned normal action/storage/network/access cases | Actual dispatch and cancel form/API/lookup/journal/results plus Draft non-keyed contrast | Current body/keys/digests/session/CSRF/private payload not ordinary evidence |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Exercise normal same accepted original dispatch/cancel replay with old source revision, current metadata/state and meaningful source/revision/input conflicts; source/action/key scope exact and no new alias/control/material/effect.
2. Verify matching accepted preflight before new-command Pro/state/revision checks, mandatory current gated recheck, abort provisional controls and fresh-authorized-primary-majority reconfirm under31. S01 normal cancel-after-downgrade branch from T008 is real; dispatch-after-Received/downgrade needs S02, no raw Starter/In Transit positive fixture.
3. Inject actual transient definite-body abort, UnknownTransactionCommitResult/network/commit/response decode/loss/evidence outage/budget exhaustion and late work. Preserve stable original IDs/body; selected shared8s/≤3 body/≤3 commit calls/max2s commit/remaining-time condition/15s response and exact jitter/driver profile, no new body after commit may be sent.
4. Inspect exact closed stockroom.operations.v1 marker before dispatch and cancel,≤20 unresolved/tab/≤2KiB UTF-8 each. Corrupt/full/unavailable blocks new required action, read inspection stays; no silent aged/foreign eviction/quantities/allocations/full body/DTO/token/digest persistence.
5. Exercise route/dialog close/Fetch abort/unmount/reload/body loss, four read-only lookups1/2/4/8 respecting Retry-After and early stops, explicit bounded recheck, explicit replay only surviving exact original memory/current security. Missing/404/later401/403/422/stale/rolledBack/notAdmitted cannot prove original no-effect.
6. Exercise known acceptance before failed invalidation, retired principal/workspace/private-demo/logout/relogin/pageshow/focus/reconnect/delayed old errors/results. No old DTO/cache/toast/nav or queued mutation; safe Close not business cancel, unknown never new key/physical resend.
7. Test uncertain non-keyed Draft save via canonical source/revision inspection, not posting lookup/automatic duplicate create from matching content. Keep all original outcome distinctions and owner/target privacy.
8. Track real driver work/quiesce before cleanup, fix/retest actual owner defects and bind exact actual action/layer/context. Local restart not multi-member host/election/custody/coherent restore/lost-tail proof.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T010-AC-001 | Actual stable accepted source identity: Normal dispatch/cancel accepted replay/original old revision and semantic source/revision conflicts | Original bounded result stable/no repeated H/source/event/effect/control, changed meaningful intent exact safe conflict; current source separately read and authorized | AS-005; V31-05; D29 §13/D31 | P08-S01-T010-VERIFY-001 |
| P08-S01-T010-AC-002 | Driver/commit ambiguity and budgets: Genuine definite body/ambiguous commit/response/evidence/budget/late-work fault | Only permitted body-versus-same-session commit handling, no speculative fresh body/new key/false rollback; accepted source/effects stable or honest unknown terminal=false, late work owned | V31-06; V34-21; D31 selected profile | P08-S01-T010-VERIFY-002 |
| P08-S01-T010-AC-003 | Journal/body loss/current lifetime: Storage quota/corrupt/unavailable/capacity, close/reload/epoch/private-demo/delayed callback/offline reconnect | Required safe marker before network, memory-only exact intent/no queue/bounded read-only recovery/explicit surviving-original replay, lost body not rebuilt; no private storage/retired result/physical resend, acceptance before refresh | D07/13/31; V31-16; V34-19 | P08-S01-T010-VERIFY-003 |
| P08-S01-T010-AC-004 | Non-keyed versus keyed unknown: Lose normal Draft create/replace response beside keyed dispatch/cancel unknown | Draft canonical inspection/current revision/no duplicate-create guess, no fabricated posting identity; later failed attempt/current denial/absent lookup doesn't erase prior keyed uncertainty | D30/31; P08-V04/V15/V16 | P08-S01-T010-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T010-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T010-AC-001; AS-005; V31-05; D29 §13/D31 | Real persisted API/replica/result and current normal browser. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Original bounded result stable/no repeated H/source/event/effect/control, changed meaningful intent exact safe conflict; current source separately read and authorized | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T010-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T010-AC-002; V31-06; V34-21; D31 selected profile | Actual isolated driver/session/fault/timing and primary-majority/source evidence. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Only permitted body-versus-same-session commit handling, no speculative fresh body/new key/false rollback; accepted source/effects stable or honest unknown terminal=false, late work owned | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T010-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T010-AC-003; D07/13/31; V31-16; V34-19 | Actual normal dispatch/cancel browser/storage/network/result/source matrix. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Required safe marker before network, memory-only exact intent/no queue/bounded read-only recovery/explicit surviving-original replay, lost body not rebuilt; no private storage/retired result/physical resend, acceptance before refresh | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T010-VERIFY-004 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T010-AC-004; D30/31; P08-V04/V15/V16 | Actual API/browser uncertain save/action comparison and record review. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Draft canonical inspection/current revision/no duplicate-create guess, no fabricated posting identity; later failed attempt/current denial/absent lookup doesn't erase prior keyed uncertainty | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T010; P08-S01-T010-AC-001, P08-S01-T010-AC-002, P08-S01-T010-AC-003, P08-S01-T010-AC-004; P08-S01-T010-VERIFY-001, P08-S01-T010-VERIFY-002, P08-S01-T010-VERIFY-003, P08-S01-T010-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | BR-023/025; NFR-007/008/014/016; AS-005 applicable; AS-017-C07-C10; V31-05/06/16; V34-19/21; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned qualify actual dispatch and cancel original-intent recovery | P08-S01-T010-AC-001, P08-S01-T010-AC-002, P08-S01-T010-AC-003, P08-S01-T010-AC-004 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011/T012 qualify current actual scope/browser/read matrix; S02 must repeat receipt-specific full placement/current-intake/Received/downgrade recovery, no blanket inherited PASS. | NOT STARTED; no earned P08 runtime capability | P08-S01-T010; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T011

**Verify current scope, Pro admission and fixed-demo denial**

- [ ] P08-S01-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify actual Draft/read/cancel/dispatch/negative-leg/result consumers under current private authority and correct source/destination/bin parents, with current Pro server admission and fixed finite demo denial. Preserve safe historical reads and access retirement without inventing a reachable two-active Starter transfer.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify current scope, Pro admission and fixed-demo denial | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | NFR-003/004/005; BR-020/024/026/027; AS-007-C05/C06; AS-010-C01-C06; AS-009-C06; V31-11/13 |
| Current versus later boundary | T012 current matrix/read/conservation and T013 source handoff use real scope evidence; full S02 receipt/Received/source-history-after-downgrade and actual host/sample security still require their own checks. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-003/004/005; BR-020/024/026/027; AS-007-C05/C06; AS-010-C01-C06; AS-009-C06; V31-11/13 | D12/13/14/16/21/24/25; D29/30 §§3/11/13-15; D31 current genuine boundaries; P08-V17 | Verify actual Draft/read/cancel/dispatch/negative-leg/result consumers under current private authority and correct source/destination/bin parents, with current Pro server admission and fixed finite demo denial. Preserve safe historical reads and access retirement without inventing a reachable two-active Starter transfer. | P08-S01-T011-AC-001, P08-S01-T011-AC-002, P08-S01-T011-AC-003 | T012 current matrix/read/conservation and T013 source handoff use real scope evidence; full S02 receipt/Received/source-history-after-downgrade and actual host/sample security still require their own checks. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T003 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T004 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T005 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T006 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T007 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T008 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/; current auth/workspace/warehouse/bin/product/inventory/operation collaborators | Actual current normal APIs/reads/actions required | Trusted workspace/current access/Pro/parent/source/effect/result scope and safe exact errors | Client plan flag/bin code/source key not authority |
| backend/tests/integration/; tests/e2e/ | Planned actual two-private-workspace/Starter/Pro/fixed-demo/retired-context cases | Direct strict API/current browser/finite demo projections | No actual private credentials/keys/payload or raw anomalous positive stock fixture |
| frontend/src/ private-demo/access/query/coordinator owners; transfer feature | Current scoped operational consumers required | Retire private DTO/forms/tokens/toast/nav/caches and require current authority for lookup | No owner-cookie elevation of public demo |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Create isolated normal owner/sessions/private contexts via actual contracts. Exercise guessed foreign/wrong-parent warehouse/product/bin/source/allocation/movement/operation and list/aggregate/result joins, exact safe30 status/problem context no foreign echo.
2. Exercise missing/expired/disabled/rotated/current membership/security/origin/CSRF and strict supported/unsupported methods/body/scalars. Server resolves scope; key/DTO/warehouse selector never grants authority, current protected lookup source-bound.
3. Verify actual Pro normal create/replace/cancel/dispatch; direct recognized Starter writes deny under selected30 plan admission without inventing otherwise-normal two-active Starter setup. When independent business-validity preconditions cannot coexist with Starter, label policy/anomaly vectors correctly rather than positive normal flow.
4. Verify fixed synthetic demo only explicit finite GET/HEAD family/projections and no recognized transfer mutations/results with owner cookie/CSRF/private IDs. Safe independent test context/projection not full published sample qualification.
5. Inspect genuine current master/parent/archive/stock/plan controls and legal ordering from T008/T009; same-code other-warehouse bins never substitute. Active commitments/unfinished refs correctly block archive; historical cancel-after-normal-downgrade read remains authorized and new mutations gated.
6. Exercise logout/private-demo/relogin/principal/workspace retirement and delayed old read/action/error/lookup response in actual consumer, no DTO/form/cache/toast/nav disclosure. Later access denial not original uncertain noncommit proof.
7. Fix only task-related actual owner defects and record current API/browser/security scope; production HTTPS/proxy/native-host/full public sample and future receipt/Received consumers stay separately unqualified.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T011-AC-001 | Current parent/source/effect/result scope: Two private contexts, foreign/wrong-parent IDs/joins and current auth/origin/CSRF inputs | Exact non-disclosure/status/field/attempt problem contract and no effect/leak; every read/write/negative leg/result scoped, current key/flag not authority | AS-010-C01-C06; AS-007-C05; D13/30 | P08-S01-T011-VERIFY-001 |
| P08-S01-T011-AC-002 | Pro positive and recognized Starter/demo denial: Normal Pro actions; direct Starter and fixed-demo writes with owner cookie/CSRF/selectors | Current server Pro required for every new transfer writer including cancel; demo writes/results never elevated/private leaked; no fake normal two-warehouse Starter positive fixture or UI-only enforcement | AS-007-C06; AS-011-C02/C03; V31-13 | P08-S01-T011-VERIFY-002 |
| P08-S01-T011-AC-003 | Retired access and legal history: Current cancel/history/result after normal valid downgrade and delayed old-scope callback/lookup | Authorized history/replay retained without new effect, new gated action denied; retired private DTO/forms/tokens/cache/toast/nav blocked, no disclosure or original-unknown rollback inference | AS-012-C03/C04 current cancel-only; D07/13/31 | P08-S01-T011-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T011-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T011-AC-001; AS-010-C01-C06; AS-007-C05; D13/30 | Direct actual API/scoped DB reads plus current browser/cache/lookup. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Exact non-disclosure/status/field/attempt problem contract and no effect/leak; every read/write/negative leg/result scoped, current key/flag not authority | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T011-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T011-AC-002; AS-007-C06; AS-011-C02/C03; V31-13 | Actual normal Pro/current plan/direct API and finite demo route assertions. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Current server Pro required for every new transfer writer including cancel; demo writes/results never elevated/private leaked; no fake normal two-warehouse Starter positive fixture or UI-only enforcement | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T011-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T011-AC-003; AS-012-C03/C04 current cancel-only; D07/13/31 | Actual current browser/context/storage/API/result and legal fixture evidence. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Authorized history/replay retained without new effect, new gated action denied; retired private DTO/forms/tokens/cache/toast/nav blocked, no disclosure or original-unknown rollback inference | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T011; P08-S01-T011-AC-001, P08-S01-T011-AC-002, P08-S01-T011-AC-003; P08-S01-T011-VERIFY-001, P08-S01-T011-VERIFY-002, P08-S01-T011-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | NFR-003/004/005; BR-020/024/026/027; AS-007-C05/C06; AS-010-C01-C06; AS-009-C06; V31-11/13; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned verify current scope, pro admission and fixed-demo denial | P08-S01-T011-AC-001, P08-S01-T011-AC-002, P08-S01-T011-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T012 current matrix/read/conservation and T013 source handoff use real scope evidence; full S02 receipt/Received/source-history-after-downgrade and actual host/sample security still require their own checks. | NOT STARTED; no earned P08 runtime capability | P08-S01-T011; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T012

**Qualify current UI, coherent reads and independent conservation**

- [ ] P08-S01-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Independently qualify actual S01 editor/list/detail/cancel/dispatch/In Transit screens, complete source stock/negative movement/transit conservation and exact bounded read workload. Include required current keyboard/browser/AT/styles; receipt destination intake/completed two-leg/global oracles stay explicitly later.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify current UI, coherent reads and independent conservation | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-001/002/004; BR-002/013/018/019; NFR-006/007/008/009/012/017/018; AS-007-C01/C04/C05; AS-017-C01/C06-C10; V34-11/13/19 |
| Current versus later boundary | T013 validates exact real S01 full-dispatch/unresolved source interface; S02 must implement/qualify actual full receipt/two-leg history/Received/downgrade dispatch replay. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-001/002/004; BR-002/013/018/019; NFR-006/007/008/009/012/017/018; AS-007-C01/C04/C05; AS-017-C01/C06-C10; V34-11/13/19 | D21 §§3/6/10-12; D07/08/26/27/28; D29 read indexes/D30 TransferQuery/D31 §16.1; D34 independent/workload/browser/AT matrix; P08-V05/V08/V18/V19 | Independently qualify actual S01 editor/list/detail/cancel/dispatch/In Transit screens, complete source stock/negative movement/transit conservation and exact bounded read workload. Include required current keyboard/browser/AT/styles; receipt destination intake/completed two-leg/global oracles stay explicitly later. | P08-S01-T012-AC-001, P08-S01-T012-AC-002, P08-S01-T012-AC-003, P08-S01-T012-AC-004 | T013 validates exact real S01 full-dispatch/unresolved source interface; S02 must implement/qualify actual full receipt/two-leg history/Received/downgrade dispatch replay. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T004 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T005 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T006 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T007 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T008 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T009 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T010 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T011 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| Actual normal P06 reservation producer for AS-007 R2 branch | before action | Real source-owned active reservations explain R2 and selected available-stock floor; independent no-R branch is a distinct assertion | NOT RUN for current P08 R2 fixture | No raw orphan R/positive balance or no-R test qualifies missing reserved branch; no new blanket phase entry | Continue independently ready required assertions, keep exact current R2 branch open until real producer |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/; tests/fixtures/; backend/tests/support/ | Planned literal independent normal source/oracle/workload fixtures | Coherent full H/R/active reservation/physical/source/operation/transit query and limits | Production totals/current page not oracle; no stock repair |
| frontend/src/pages/transfers/; frontend/src/features/transfers/; shared tokens/components/form/status owners | Actual normal current consumers required | Full manual editor/review/source/history/status/focus/responsive/AT behavior fixes in owners | No receipt screen/positive intake placeholder |
| tests/e2e/; frontend/tests/; existing Evidence policy | Planned actual browser/native/manual/style/query evidence | Exact current matrix and recorded safe per-screen/layer results | No screenshot-only/static/DOM/emulation-as-native claim |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use normal Draft/cancel/dispatch fixtures and actual R2 source where that branch runs; independently compare complete coherent DB H=physical signed sum,R=active commitments,source/dest/transit per-product H+transit constant. Assert initial12/R2/dest3→dispatch7/R2/dest3/transit5,total15, Draft/cancel no movements, original replay no effect.
2. Qualify actual In Transit list/detail/links/snapshots/source/negative effect/accepted result using T006 normal producer, closing T004's earlier projection-only future branch. Current source stock may change legally later but immutable transit stays full; no fake Received/positive destination leg or double-counted inbound/outbound/unlike units.
3. Measure selected representative exact normalized reference/status/product/source/dest/created-time query, created-at-desc/stableID/default25/max100/full meta/out-of-range/finite detail/deadline/index plans. Inject posting between internal reads: one composite response coherent, separate pages/refetch panels new observations; required read failure unavailable, not zero/transit resolved.
4. Execute actual current stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit on normal editor/list/detail/full dispatch/cancel/In Transit/unknown/accepted-refresh flows. Dirty source/refetch/stale/field errors/complete≤200-allocation review and source/result/plan/archive feedback actionable.
5. Run keyboard-only route/title/heading focus, dialog trap/return/Escape/Close, names/order/error-summary/field links/one status announcement/safe recovery; complete manual source rows never only visible page acknowledged. Close not business cancel, no response-loss physical resend.
6. Verify applicable320×800,390×844,768×1024,1024×768,1440×900; every changed screen390/1440. Touch Chromium/WebKit390 portrait/landscape labeled emulation; actual NVDA+Edge, contrast,200%text zoom,320CSS reflow,text spacing,forced colors/reduced motion per34.
7. Record actual revision/environment/workload/browser/AT/layer/expected/observed/result/limits and safe supporting captures, fix/rerun affected defects. Missing required current target remains NOT RUN, no blanket P12 deferral.
8. Keep full receipt/source unchanged/destination8/transit0, first destination row/receipt duplication/legal dispatch replay after normal full transfer downgrade/full seed/global/native-host/restore assertions to named S02/P09-P13 owners, no full AS-007 family PASS.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T012-AC-001 | Independent current full source conservation: Normal sourceR2 positive branch and separate Draft/cancel/replay/stock changes | Draft/cancel no physical effect; dispatch7/R2/A5,dest3/transit5,total15; signed physical/active commitment/source/accepted identities independently coherent, no page sum/repair/helper oracle | AS-007-C01/C04; V34-13; P08-V08 | P08-S01-T012-VERIFY-001 |
| P08-S01-T012-AC-002 | Actual bounded read workload and source history: Normal Draft/Cancelled/In Transit producers, metadata changes/filters/pages/read faults/concurrent internal observation | Complete frozen source/negative history/context and exact finite query/meta/index/deadline/one-response snapshot verified; created-at sort only, failed read not zero and pages not one held snapshot | D29/D30/31; NFR-009/017; P08-V18 | P08-S01-T012-VERIFY-002 |
| P08-S01-T012-AC-003 | Actual current supported browser/keyboard/AT/styles: Required current browsers/engines/viewports/touch emulation/keyboard/NVDA+Edge/style matrix | Complete manual editor/dispatch/cancel/read/accepted/unknown review/focus/errors/one announcement/safe close usable, all rows accessible and privacy/dirty state preserved; actual layer/target evidence, missing current layer open | AS-017-C01/C06-C10; D34; P08-V19 | P08-S01-T012-VERIFY-003 |
| P08-S01-T012-AC-004 | Current versus future qualifier boundary: Review current results and unavailable source/layer map | No raw R2/no-R substitute, fake Received/destination leg/global seed/host/restore family PASS; every current required gap explicit and exact later producer owner recorded | P08 §§8/12; AS-007 remaining; protocol | P08-S01-T012-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T012-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T012-AC-001; AS-007-C01/C04; V34-13; P08-V08 | Coherent independent real replica/API/browser current source readers. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Draft/cancel no physical effect; dispatch7/R2/A5,dest3/transit5,total15; signed physical/active commitment/source/accepted identities independently coherent, no page sum/repair/helper oracle | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T012-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T012-AC-002; D29/D30/31; NFR-009/017; P08-V18 | Actual measured isolated query/plan/observation and normal list/detail browser. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Complete frozen source/negative history/context and exact finite query/meta/index/deadline/one-response snapshot verified; created-at sort only, failed read not zero and pages not one held snapshot | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T012-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T012-AC-003; AS-017-C01/C06-C10; D34; P08-V19 | Actual normal browser/native/manual/AT plus labeled emulation, automation supporting. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Complete manual editor/dispatch/cancel/read/accepted/unknown review/focus/errors/one announcement/safe close usable, all rows accessible and privacy/dirty state preserved; actual layer/target evidence, missing current layer open | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T012-VERIFY-004 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T012-AC-004; P08 §§8/12; AS-007 remaining; protocol | Actual source/task/evidence/traceability consistency review. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | No raw R2/no-R substitute, fake Received/destination leg/global seed/host/restore family PASS; every current required gap explicit and exact later producer owner recorded | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T012; P08-S01-T012-AC-001, P08-S01-T012-AC-002, P08-S01-T012-AC-003, P08-S01-T012-AC-004; P08-S01-T012-VERIFY-001, P08-S01-T012-VERIFY-002, P08-S01-T012-VERIFY-003, P08-S01-T012-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | FR-TRF-001/002/004; BR-002/013/018/019; NFR-006/007/008/009/012/017/018; AS-007-C01/C04/C05; AS-017-C01/C06-C10; V34-11/13/19; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned qualify current ui, coherent reads and independent conservation | P08-S01-T012-AC-001, P08-S01-T012-AC-002, P08-S01-T012-AC-003, P08-S01-T012-AC-004 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T013 validates exact real S01 full-dispatch/unresolved source interface; S02 must implement/qualify actual full receipt/two-leg history/Received/downgrade dispatch replay. | NOT STARTED; no earned P08 runtime capability | P08-S01-T012; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T013

**Validate real dispatch and unfinished-work handoff to S02**

- [ ] P08-S01-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Validate the actual earned manual Draft/full dispatch/Draft cancel/current source/negative-leg/accepted/plan interface before S02 consumes it. Preserve complete immutable transit obligation and explicit remaining destination receipt/terminal-history/normal downgrade assertions.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Validate real dispatch and unfinished-work handoff to S02 | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-001/002 current contribution; FR-TRF-004 partial; BR-002/013/014/023/026/027; NFR-018; AS-007-C01/C03/C04; AS-018-C07 |
| Current versus later boundary | T014 reconciles current sprint and partial phase records; planned S02 file remains uncreated here and must implement its normal source-specific receipt/current UI/fault/recovery/history checks. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-001/002 current contribution; FR-TRF-004 partial; BR-002/013/014/023/026/027; NFR-018; AS-007-C01/C03/C04; AS-018-C07 | P08 §§5-9/12; master §7.9; schedule P08-S01→P08-S02; D21/24/29-31; current contract reconciliation and actual evidence | Validate the actual earned manual Draft/full dispatch/Draft cancel/current source/negative-leg/accepted/plan interface before S02 consumes it. Preserve complete immutable transit obligation and explicit remaining destination receipt/terminal-history/normal downgrade assertions. | P08-S01-T013-AC-001, P08-S01-T013-AC-002, P08-S01-T013-AC-003 | T014 reconciles current sprint and partial phase records; planned S02 file remains uncreated here and must implement its normal source-specific receipt/current UI/fault/recovery/history checks. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T008 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T009 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T010 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T011 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T012 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/; canonical inventory/workspace/master public interfaces; packages/contracts/src/transfers/ | Actual normal source/negative/current control/read/result producers required | Frozen transfer/source line/product/unit/warehouse/bin/allocation/balance/quantity/stamp/key identity and exact current unfinished query | One transfer/stock/plan owner each |
| Documents/Implementation/Phase_08_Inter_Warehouse_Transfers/00_Phase_Plan.md; existing Evidence/HANDOFF/traceability owners | Existing owners; future execution update only | Bind actual current source/reconciliation/results/gates and exact remaining consumer scope | No S02 document/task/evidence created by current request |
| backend/tests/integration/; tests/e2e/ actual earned assertions | Current normal producers/evidence, not future state examples | Validate exact S02 consumed interface through actual source/read/operation, no receipt side effect fabricated | Unauthored S02 atomic association remains UNBOUND |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual T002 owner reconciliation and current source/contracts, full normal manual Draft/cancel/dispatch/API/UI/read/plan/security/driver/fault/stock/browser/query evidence. Current required gaps block claimed S01 handoff.
2. Verify stable frozen complete In Transit source, original accepted source line/allocation/balance IDs, full per-product obligation/current source revision, original negative leg/stamp/result, current stock/active reservations/firstUse/currency/unit/control facts and genuine canonical unfinished classification.
3. Verify same current source/read/replay distinction: old accepted dispatch summary historical, source/current H can change independently without changing full transit; no new stock/source/revision rebase or Pro bypass.
4. Freeze exact S02 contract: every dispatched transferLineId once, positive full fixed-destination BinSelect placements≤200, server-generated stable placement IDs, own source/transit/evidence/Pro/current revision validation; destination H increase/R unchanged/source no second deduction, positive transferReceipt leg/Received/end unfinished/accepted identity atomic.
5. Keep actual receipt/receipt/first destination row/intake/source-not-available rerun avoidance/placement failures/two-leg completed history/downgrade dispatch+receipt replay, all S02 current UI/recovery and later count/report/full seed/global/native-host/restore scope open. No fake receipt/Received/placement operation as current proof.
6. Record actual interface/source/evidence and exact next authorized S02 capability/task or UNBOUND association in existing owners; future receipt success is not a prerequisite to begin writing its real dispatch producer, nor a S01 acceptance claim.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T013-AC-001 | Actual earned source interface: Inspect normal dispatch/cancel/current plan/source/API/UI/operation and current required results | S02 receives exact full immutable source/negative leg/active parent dependencies/original current revision/current authenticated accepted identity with real evidence, no raw In Transit/guessed task or unresolved owner guarantee | P08-GATE-001/003/008/009; D21 §12 | P08-S01-T013-VERIFY-001 |
| P08-S01-T013-AC-002 | Full destination contract remains exact and unqualified: Compare current source interface with exact D29/30/31 receipt | S02 full fixed-destination placement/intake/Received/positive leg/end unfinished/race/recovery/history/normal full-transfer downgrade owners explicit; no source A rerun/extra source deduction/partial receipt or invented counter/model | FR-TRF-003; AS-007-C02/C03; P08 §12 | P08-S01-T013-VERIFY-002 |
| P08-S01-T013-AC-003 | Scoped handoff status and next action: Reconcile all current required evidence and actual next consumer association | Real revision/target/results/limits recorded; missing required current check blocks claimed handoff; S01 not full P08/M4/AS-007/seed/host/release, unauthored S02 task remains UNBOUND | AS-018-C07; protocol/D37 | P08-S01-T013-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T013-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T013-AC-001; P08-GATE-001/003/008/009; D21 §12 | Actual normal interface/source/effect/evidence and gate review. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | S02 receives exact full immutable source/negative leg/active parent dependencies/original current revision/current authenticated accepted identity with real evidence, no raw In Transit/guessed task or unresolved owner guarantee | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T013-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T013-AC-002; FR-TRF-003; AS-007-C02/C03; P08 §12 | Contract/remaining-assertion review, no fabricated future posting. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | S02 full fixed-destination placement/intake/Received/positive leg/end unfinished/race/recovery/history/normal full-transfer downgrade owners explicit; no source A rerun/extra source deduction/partial receipt or invented counter/model | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T013-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T013-AC-003; AS-018-C07; protocol/D37 | Current source/task/evidence/traceability review. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Real revision/target/results/limits recorded; missing required current check blocks claimed handoff; S01 not full P08/M4/AS-007/seed/host/release, unauthored S02 task remains UNBOUND | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T013; P08-S01-T013-AC-001, P08-S01-T013-AC-002, P08-S01-T013-AC-003; P08-S01-T013-VERIFY-001, P08-S01-T013-VERIFY-002, P08-S01-T013-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | FR-TRF-001/002 current contribution; FR-TRF-004 partial; BR-002/013/014/023/026/027; NFR-018; AS-007-C01/C03/C04; AS-018-C07; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned validate real dispatch and unfinished-work handoff to s02 | P08-S01-T013-AC-001, P08-S01-T013-AC-002, P08-S01-T013-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T014 reconciles current sprint and partial phase records; planned S02 file remains uncreated here and must implement its normal source-specific receipt/current UI/fault/recovery/history checks. | NOT STARTED; no earned P08 runtime capability | P08-S01-T013; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S01-T014

**Reconcile current sprint acceptance and resumable records**

- [ ] P08-S01-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile actual S01 task outcomes, required current checks, independent evidence, P08 partial contribution and precise S02 handoff in existing owners. Current authoring defines only this sprint and performs no task, contract/control/evidence sibling update or operational action.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile current sprint acceptance and resumable records | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | NFR-018; AS-018-C07; FR-TRF-001/002 and FR-TRF-004 current contribution; P08-EXIT-002-006 |
| Current versus later boundary | Continue only actual authorized dependency-ready S02 work after its sprint/task authoring and consumed source readiness; current request creates only this S01 document. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-TRF-001/002 and FR-TRF-004 current contribution; P08-EXIT-002-006 | Agent protocol; D37 §14; existing Evidence README; P08 §§8-12; sprint/task template completion ownership | Reconcile actual S01 task outcomes, required current checks, independent evidence, P08 partial contribution and precise S02 handoff in existing owners. Current authoring defines only this sprint and performs no task, contract/control/evidence sibling update or operational action. | P08-S01-T014-AC-001, P08-S01-T014-AC-002, P08-S01-T014-AC-003 | Continue only actual authorized dependency-ready S02 work after its sprint/task authoring and consumed source readiness; current request creates only this S01 document. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T013 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| This task's own current acceptance and records | exit | Full scoped implementation/actual consumers/independent required checks/evidence and records agree, exact later owners open | NOT RUN; no P08 execution/evidence | No future own-PASS prerequisite before starting ready producer/procedure, no waived current gap | Record actual result/limitations and preserve original unresolved intent |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint and parent00_Phase_Plan.md | This requested file authored now; parent exists | During execution reconcile sole task checkboxes/status/index/current sprint exits and partial phase contribution | No full S02/P08/M4 completion from S01 definitions |
| Documents/Implementation/PROGRESS.md; HANDOFF.md; BLOCKERS_AND_OPEN_QUESTIONS.md; DECISIONS_LOG.md | Existing owners, inspect current context/preserve unrelated work | Actual source/revision/results/uncertain intent/gaps and precise next dependency-ready action | Implementation-session updates only, no duplicate tracker |
| Documents/37_Requirements_Traceability_Matrix.md; Documents/Implementation/Evidence/ | Existing mapping/policy; P08 runtime artifact absent at authoring | Actual requirement/AS/task/AC/VERIFY/V/source/result/environment/date/limits/artifact links | No invented evidence/run/task or private payload/key/digest |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual T001-T013 state/checkboxes, required source/API/replica/current security/plan/archive/recovery/browser/AT/query/reserved-source branches and retained failure history. Current required FAIL/NOT RUN remains open; no task checkbox from source existence/authoring.
2. Bind actual owning requirement/child/task/AC/procedure/V/source/result/evidence with recorded revision/environment/date/expected/observed/limits. Keep real credentials/session/CSRF/private payloads and operation keys/digests out of ordinary evidence; use sanitized synthetic quantities for required independent assertions.
3. Reconcile this sprint/index/exits and partial P08 phase gates with document37 and PROGRESS. Older parent UNBOUND/absence text is historical snapshot, not authority to reset foundation/user results or infer later task PASS.
4. Record actual owning dispatch-review reconciliation and any unresolved material question/target gap in existing source/decision/blocker records; do not invent an identifier to hide missing proof. Preserve unrelated P07/P01/user changes and resolved C32-01 source.
5. Update existing HANDOFF with actual active/completed task, branch/worktree/revision/change context, implementation/check/evidence, unresolved original intent/blockers and exact next authorized S02 capability/task or UNBOUND association.
6. Mark S01 DONE only when every assigned current implementation/consumer/check/evidence/record and current sprint exit agrees. Keep P08-S02/full P08/M4/complete transfer history/receipt/global/seed/report/native-host/restore/release scope separately open.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T014-AC-001 | Current task/check/evidence agreement: Review all actual current task and sprint required outcomes | Every current required source/consumer/assertion/check real evidence passes, canonical sole checkbox/state/index agree, missing R2/layer/contract/recovery gap not concealed | Sprint EXIT-001-004; P08 current gates | P08-S01-T014-VERIFY-001 |
| P08-S01-T014-AC-002 | Owning contract/traceability/partial phase records: Bind actual current requirements/children/tasks/AC/checks/results and owner reconciliation | Contracts/consumers/phase/progress/traceability agree; unrelated results preserved and S01 current contribution versus S02/full phase/M4/release exact | NFR-018; P08-EXIT-002-006; D37 §14 | P08-S01-T014-VERIFY-002 |
| P08-S01-T014-AC-003 | Precise resumable next action: End actual implementation session | Existing HANDOFF records exact context/checks/evidence/unknown/blockers and next authorized ready task/capability or UNBOUND association, no future source/receipt/publication/restore claim | AS-018-C07; protocol | P08-S01-T014-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S01-T014-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T014-AC-001; Sprint EXIT-001-004; P08 current gates | Actual source/task/evidence/content review, no fabricated run. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Every current required source/consumer/assertion/check real evidence passes, canonical sole checkbox/state/index agree, missing R2/layer/contract/recovery gap not concealed | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T014-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T014-AC-002; NFR-018; P08-EXIT-002-006; D37 §14 | Actual cross-record/source/evidence consistency review. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Contracts/consumers/phase/progress/traceability agree; unrelated results preserved and S01 current contribution versus S02/full phase/M4/release exact | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |
| P08-S01-T014-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S01-T014-AC-003; AS-018-C07; protocol | Readback actual existing records and artifact references. Use safe owned synthetic context at required actual layer; content-only review has no fabricated app run. | Existing HANDOFF records exact context/checks/evidence/unknown/blockers and next authorized ready task/capability or UNBOUND association, no future source/receipt/publication/restore claim | NOT RUN | NONE RECORDED for P08; no run/revision/target/date invented | Establish actual prerequisite and independent assertion, required missing layer stays open; later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim context/state/sole checkbox only when entire scoped outcome passes | P08-S01-T014; P08-S01-T014-AC-001, P08-S01-T014-AC-002, P08-S01-T014-AC-003; P08-S01-T014-VERIFY-001, P08-S01-T014-VERIFY-002, P08-S01-T014-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Update earned current gate/scope/result and preserve unrelated records | Actual source/consumer/assertion/result/revision/environment/evidence; current versus later scope | Future actual execution only; this authoring no sibling write |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind actual requirement/child/task/AC/procedure/V/result/evidence and owner resolution/precise gap | NFR-018; AS-018-C07; FR-TRF-001/002 and FR-TRF-004 current contribution; P08-EXIT-002-006; cross-file bindings UNBOUND until actually written | Retain FAIL/NOT RUN/layer/uncertainty, no invented association/decision |
| Existing Evidence guide and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local proof/limits and actual remaining/receiving owner below | NONE RECORDED; no extra control/artifact generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned reconcile current sprint acceptance and resumable records | P08-S01-T014-AC-001, P08-S01-T014-AC-002, P08-S01-T014-AC-003 | Acceptance above planned; no actual runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisite/source before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Continue only actual authorized dependency-ready S02 work after its sprint/task authoring and consumed source readiness; current request creates only this S01 document. | NOT STARTED; no earned P08 runtime capability | P08-S01-T014; exact owner contracts in task §2 | Current applicable task assertions/checks NOT RUN, explicit later source/receipt/global/native-host/restore not qualified | Perform actual next authorized ready task/capability, preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P08-S01-INTEGRATION-001 — owner reconciliation and canonical Draft contracts | T002-AC-001-003; T003; P08-V01/V03; P08-GATE-003 | Owning content/decision/strict schema/model review; independent settled Draft work versus affected dispatch guarantee | D21/29/30/31 aligned before dispatch implementation/acceptance, no extra balanceRevision/token/route/hidden guarantee waiver; exact manual Draft/current source identity remains valid | NOT RUN | NONE RECORDED; owner reconciliation not performed by this authoring |
| P08-S01-INTEGRATION-002 — normal manual Draft/editor/read | T003/T004; FR-TRF-001; AS-007-C05/C06; AS-017-C01; P08-V02/V03/V18 | Actual guarded Pro/two-lawful-parent/manual source plan, above-A or absent balance and full NewOrExisting/select-retain source/read/editor | Complete1-100 line/≤200 allocation/full sums/IDs/parent changes/no-op/stale/strict scopes; no hold/stock/transit/movement, exact bounded query/meta/current availability | NOT RUN | NONE RECORDED; normal provider/source/ownership evidence required, no sales algorithm/raw Pro fixture |
| P08-S01-INTEGRATION-003 — non-keyed save versus keyed cancel | T004/T005/T010; AS-007-C04; AS-005 current; P08-V04/V16 | Actual Draft create/complete replace/no-op/uncertain response/current source inspection; explicit normal cancel with exact key/revision/marker/current lookup | Draft no fabricated posting identity/repeated-create guess; cancelled plan retained/unfinished ends, H/R/transit/physical/currency unchanged, accepted/unknown status truthful | NOT RUN | NONE RECORDED; broad per-action recovery T010, not delayed base safety |
| P08-S01-INTEGRATION-004 — full source available-stock oracle | T006/T007/T009/T012; AS-007-C01/C05; V31-08; P08-V05/V08 | Actual normal source12/R2/dest3/manual Draft5; real P06 commitments for R2 branch, separate no-R cases explicitly different; multi-bin/product and insufficient selected A | Source7/R2/A5,dest3/transit5,total15, complete frozen negative source leg/stamp/result/control once; R unchanged/available floor/partial earlier line rollback/no reallocation | NOT RUN | NONE RECORDED; missing real R2 cannot be passed by orphan R/no-R/helper/page totals |
| P08-S01-INTEGRATION-005 — normal action gate and In Transit read | T005/T006/T007/T012; SG-04; P08-GATE-004/006; P08-V06/V16 | Actual source/API/result/lookup/journal/current security/outcome before cancel/dispatch form, normal real In Transit list/detail/source/history | Complete exact original review, accepted before refresh, destination unavailable/failed read not zero; no after-dispatch cancel/edit/delete/reroute/partial or enabled fake receipt, no optimistic stock/transit | NOT RUN | NONE RECORDED; service producer may develop first in isolated normal composition, no future-PASS self-cycle |
| P08-S01-INTEGRATION-006 — plan/master/current lawful predicates | T008/T011; AS-011-C05; AS-012-C01-C06 current scope; AS-009-C03/C06; P08-V12/V14 | Real planControlRevision/canonical counts; lawful empty destination archive versus new Draft, Draft/InTransit refs and unit-use/currency provenance. Labeled independent unfinished-only policy/anomaly negative | All current new writers Pro/genuine control, no counters/no-op predicates; only legal normal orders, both parents protected, unused destination bins not overblocked, no erased prior lock/fake unlocked stock | NOT RUN | NONE RECORDED; full receipt/end unfinished/dispatch-leg downgrade positive remains S02 |
| P08-S01-INTEGRATION-007 — retained cancelled history after normal downgrade | T008-AC-003; T010/T011; AS-012-C02-C04 cancel-only | Separate zero-stock Pro Draft above A→cancel→lawful source bin/warehouse archive→one-active/zero unfinished guarded Starter; current accepted cancel key/history read | Original cancelled source/result replay readable under current authority, no new physical/plan/control material effect or false Pro new-command denial; fresh gated action denies | NOT RUN | NONE RECORDED; not normal In Transit→Starter or actual accepted dispatch/receipt replay after Received |
| P08-S01-INTEGRATION-008 — real faults and stock/source race | T009; V31-01/05/08; V34-21; P08-V09-V11 | Real actual applicable first/later write/control/use/lock/source/movement/accepted fault; duplicate dispatch and valid dispatch/Draft cancel both legal orderings/true overlap, last available selected unit,≥10 fresh critical overlaps | Definite abort no tentative fact/repair; one coherent dispatch negative/InTransit or cancellation/no stock winner; R floors and full source preserved, no duplicate alias/partial effect; all actual work quiescent | NOT RUN | NONE RECORDED; barrier before genuine exclusive gate, no normal raw state/R/positive stock fixture |
| P08-S01-INTEGRATION-009 — real source outcome/access lifetimes | T005/T007/T010/T011; AS-005/010 current; V31-05/06/16; V34-19/21; P08-V15-V17 | Actual normal persisted dispatch/cancel/result/current gated recheck/majority/driver commit/response/refresh loss; minimal marker/body loss/lookup/epochs/demo/offline/stale close | Exact original source/body/key, bounded body-vs-commit and read-only recovery or honest unknown; no new key/reconstructed payload/queued action/physical resend/old-scope disclosure/false rollback | NOT RUN | NONE RECORDED; actual later host/election/receipt/restore remain separate |
| P08-S01-INTEGRATION-010 — actual current UI and bounded coherent reads | T004/T007/T012; NFR-006/009/017; applicable AS-017; P08-V18/V19 | D34 actual Windows3 browsers/Playwright3 engines/keyboard/NVDA+Edge/styles/viewports/touch emulation; actual representative query/index/observation/complete physical+active-R/source oracle | Complete manual forms/source review/read/plan/shortage/error/accepted/unknown/safe close usable and actual In Transit source qualified; exact finite query/meta/deadline coherent, no false empty/zero or unlike/double transit totals | NOT RUN | NONE RECORDED; label actual native/manual/automation/emulation, missing current required layer remains open |
| P08-S01-INTEGRATION-011 — true current source handoff/records | T013/T014; AS-018-C07; P08 current gates/§12 | Actual current tasks/checks/owner-reconciliation/source/evidence/phase partial/progress/traceability/HANDOFF, precise S02 interface | Earned immutable full dispatch/transit/negative/current plan/cancel boundary; exact remaining receipt/full history/normal dispatch-replay downgrade/count/report/seed/global/native-host/restore and UNBOUND unauthored tasks | NOT RUN | NONE RECORDED; no phase/M4/release PASS from authored scope or partial child |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-EXIT-001 | Actual current-Pro manual Draft create/replace/list/editor, Draft-only cancel and full available-stock source dispatch work through normal protected API/UI with exact owner-reconciled review/identities, R preserved/H decrease/unavailable transit once, genuine plan/archive/current controls and required current recovery/qualification; S02 receipt/full history remains open | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P08-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P08-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P08-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P08-S01-EXIT-005 | Owning D21/29/30/31/decision agree before affected implementation/acceptance, no unselected field/token/route/protection or silently weakened promise; independent settled Draft work not falsely blocked | T002; INTEGRATION-001; P08-GATE-003 | NONE RECORDED | NOT RUN | Complete owning review guarantee reconciled for dispatch and bind real independent evidence |
| P08-S01-EXIT-006 | Current Pro/manual complete identities/sums/parents/bounds/no hold and actual editor/list/detail/complete replace/no-op/stale/dirty/non-keyed uncertain inspection work; no duplicate-create or posting-key fiction | T003/T004; INTEGRATION-002/003 | NONE RECORDED | NOT RUN | Complete exact real manual draft/save/read consumer and bind real independent evidence |
| P08-S01-EXIT-007 | Cancelled plan/unfinished/accepted source coherent with H/R/transit/movement/currency unchanged, actual key/journal/lookup/current-security/outcome qualified before cancel form; no mandatory reason/new page or dispatched cleanup bypass | T005; INTEGRATION-003/005 | NONE RECORDED | NOT RUN | Complete actual draft-only cancel/current form safety and bind real independent evidence |
| P08-S01-EXIT-008 | Normal full source7/R2/A5,dest3/transit5 oracle and multi-bin/product complete negative source/identity/control once, current selected A floor/R unchanged and no source substitution/partial writer | T006/T007/T009; INTEGRATION-004/005 | NONE RECORDED | NOT RUN | Complete complete full available-stock dispatch and bind real independent evidence |
| P08-S01-EXIT-009 | Normal accepted dispatch/full frozen source/negative history/query links and unavailable transit exposed; no after-dispatch edit/cancel/delete/partial/reverse/reroute or fake ready receipt, accepted summary separate from current read | T004/T007/T012; INTEGRATION-004/005/010 | NONE RECORDED | NOT RUN | Complete truthful actual in transit/current source consumers and bind real independent evidence |
| P08-S01-EXIT-010 | All current new writers Pro/genuine canonical usage/unfinished controls, real parent/archive/unit/currency facts; only legal normal contention, explicit independent anomaly and cancelled-history downgrade scope | T008/T011; INTEGRATION-006/007 | NONE RECORDED | NOT RUN | Complete genuine current plan/master/unfinished predicates and bind real independent evidence |
| P08-S01-EXIT-011 | Every required actual definite-abort boundary no tentative effects, real duplicate/dispatch-cancel/last selected unit overlap/repetitions one coherent winner/full stock floor, no repair/raw positive proof | T009; INTEGRATION-008; V31-01/05/08 | NONE RECORDED | NOT RUN | Complete actual required fault/race/stock-floor proof and bind real independent evidence |
| P08-S01-EXIT-012 | Actual original key/source/body/preflight/recheck/majority/driver/late-work and minimal journal/lost-body/lookup/epoch/close/no queue safe; no missing/later denial noncommit inference/new key/physical resend | T010/T011; INTEGRATION-009 | NONE RECORDED | NOT RUN | Complete source-specific accepted/unknown/recovery/access proof and bind real independent evidence |
| P08-S01-EXIT-013 | Actual auth/origin/CSRF/current Pro/source/child/negative leg/result/finite demo/retired context scoped and safe; no key/ID/raw flag or owner-cookie elevation | T011/T012; INTEGRATION-006/009/010 | NONE RECORDED | NOT RUN | Complete current scope/pro/fixed-demo/read obligations and bind real independent evidence |
| P08-S01-EXIT-014 | Actual current full matrix/keyboard/AT/style/review/read states and finite measured query/observation/full H/R/transit/source/accepted independent assertions pass; current missing layer/R2 not waived | T012; INTEGRATION-010 | NONE RECORDED | NOT RUN | Complete required current browser/at/query/conservation and bind real independent evidence |
| P08-S01-EXIT-015 | Actual current tasks/owner contracts/checks/evidence/sprint/partial phase/traceability/progress/HANDOFF agree, exact S02 full receipt/history and later scopes open, no S01-only P08/M4/global/release pass | T013/T014; INTEGRATION-011 | NONE RECORDED | NOT RUN | Complete earned s02 handoff and consistent records and bind real independent evidence |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| This sprint's 14 planned task blocks/46 local acceptance assertions | Authored definitions, NOT STARTED/Unassigned/NOT RUN | Stable IDs/one checkbox each/acyclic staged capabilities/current exact scope/later qualifiers | This file only; no actual application result |
| Actual owning dispatch review guarantee and current canonical Draft/action/read contracts | Future authorized T002 reconciliation; T003/T005/T006 executable integration, no sibling update now | T002/T003; EXIT-005/006; exactD21/29/30/31 authoritative | NONE RECORDED for resolved/current P08 behavior |
| Actual normal Pro manual Draft/save/cancel/full dispatch/current source services | Planned source owner/API/current control/inventory/accepted integration | T003/T005/T006/T008-T011; current independent source/plan/fault/stock/recovery checks | NONE RECORDED; model presence not feature evidence |
| Actual complete current list/detail/editor/cancel/dispatch/In Transit screens | Planned route/feature/shared query/form/coordinator consumers | T004/T005/T007/T010-T012; required current full normal API/UI/outcome/matrix | NONE RECORDED; no receipt/Received placeholder |
| Independent source/stock/physical/current plan/race/fault/driver/browser/AT/query evidence | Planned current exact safe required procedures, actual scripts/files chosen after inspection | T008-T012; every required current child/layer/exit | NONE RECORDED; no fabricated test path/run/commit/URL |
| Actual immutable dispatch S02 handoff and current records | Future implementation-session updates only | T013/T014; EXIT-015; P08 partial contribution/later exact owners | Cross-file task/evidence associations UNBOUND until actually recorded |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Planned P08-S02; actual atomic association UNBOUND until authored | Normal full immutable In Transit/manual source/line/product/unit/warehouse/bin/allocation/accepted balance/quantity/stamp/current revision and negative leg/operation; source H may later change but transit obligation not | T013 actual evidence; T002 owning review closure; D21/29-31 | Actual full destination placement/intake/first row/positive leg/Received/end unfinished/receipt duplication/recovery/current UI/two-leg history NOT RUN | Implement exact every dispatched line/full fixed-dest BinSelect input≤200/server placement IDs, no rerun source A/second deduction/partial receipt/new model |
| P02/P03/current P11 plan/master readers | Actual Pro/planControlRevision/canonical Draft-InTransit queries/source-bin/product/both-parent archive/current blockers, lawful cancelled history after downgrade | T003/T005/T008/T011 actual source/control/read/cancel-history evidence | P11 full billing/usage/export/UI and S02 receipt-finishing/normal dispatch+receipt after completed transfer downgrade remain unqualified | Use same narrow same-session current control/source facts; no counter/raw flag/future UI gate/illegal archive |
| P09 counts and P12 integrated source conservation; tasks UNBOUND | Source H decrease/R unchanged/current stock freshness/firstUse/unit/currency/protected floor and exact complete source physical/accepted identities | T006/T009/T012 current actual independent oracle | Actual destination intake/first row S02, count snapshot/generation/floor/post/transfer-vs-count normal interplay P09/P12 NOT RUN | Consume actual selected stock/source identities/controls, no fake raw count/R/source or repair to fill evidence |
| P10 dashboard/report and P11 sample/demo/public; tasks UNBOUND | Actual scoped manual Draft/cancel/full negative dispatch/unavailable transit once/current full source facts, strict finite query and fixed demo denial | T004/T007/T008/T011/T012 actual normal producer evidence; D21/24/29-32 | S02 receipt/two-leg completed facts, central actual P05/P07/P09 inputs, full report/export/sample34accepted30movements/public captures/global NOT RUN | Compose canonical full matching facts/services, not double transit/page sums/failed-read zero; no public mutation/reset or mock capture |
| P12/P13 global/native-host/operations/restore/release; tasks UNBOUND | Scoped actual current source/stock/plan/control/key/lookup/driver/browser evidence tied to safe revision/target/limits and unresolved intent | T009-T014 actual results; D34/35/36 | Full all-source/global/seed, actual provider/proxy/election/native-host/custody/coherent restore/accepted omitted-tail/release NOT RUN | Qualify actual later target/procedure; local restart/missing key/equal stock/replay into rewound history not original physical no-effect |
| Existing phase/sprint/progress/traceability/handoff owners | Actual current tasks/AC/procedures/owner-reconciliation/results/source context and exact next-ready S02 capability | T014; protocol/D37/Evidence policy | This authoring leaves cross-file bindings UNBOUND, current S01 partial contribution not full P08/M4/release | Synchronize actual existing records during authorized execution, preserve unrelated P07/foundation/user work |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Dispatch review guarantee mismatch | T002/GATE-002; T006/T007 affected implementation | Reconcile owner D21§6.1 versus Expected-only/current CAS in D29/30/31 and decisions before affected behavior/acceptance | Known source discrepancy, no owner edited now/unselected field/token/route/waiver; independent settled Draft work allowed |
| Actual current Pro/location/stock readiness absent as operational proof | T001/ENTRY-003/004 | Real early P02 guarded service/two lawful active warehouses and P03-S03/P04-S02 current stock/accepted capabilities | Foundation local PASS/models preserved, no raw Pro/H/R/source/checkbox as evidence or P11 UI prerequisite |
| Manual allocation accidentally becomes greedy/stock hold/current-source substitution | T003/T004/T006 | Complete explicit manual source IDs/full sums/current eligible parents, above-A Draft only plan, full selected A dispatch R floor | No sales allocator/default source bin/auto-reserve/trim/other-bin or incoming borrow |
| Draft/cancel/dispatch source/control/identity split | T003/T005/T006/T009 | Same genuine source/plan/current authority/inventory/accepted owners, exact whole action/source/effect uniqueness | No persisted usage/transit counter/independent engine/nested session/partial duplicate skip/repair |
| Invalid downgrade/plan contention or archive fixture | T008/GATE-005 | Only lawful normal destination archive-versus-Draft and reachable blockers, unfinished-only labeled policy/anomaly, separate cancelled-zero-Draft downgrade | No current valid one-warehouse unfinished transfer/normal InTransit→Starter/illegal stock/source archive; S02 full receipt enables leg-history branch |
| Impossible first-post transfer currency/R2 fixture | T006/T008/T009/T012 | Normal stocked source preserves prior opening/intake lock/firstUse, actual normal commitments for R2 | No removed lock/fake unlocked stock/raw orphan R or no-R/component test labeled reserved-stock/full AS-007 PASS |
| Commit/response ambiguity/private payload/access epoch error | T005/T007/T010/T011 | Exact current-authorized original intent/key/preflight/recheck/majority/minimal journal/no queue/read-only lookup/body-loss/late-work rules | No fresh body/key after ambiguity/rebuilt command/404 or later denial rollback inference/physical resend/old scope disclosure |
| Current required normal browser/AT/replica/query/reserved-source layer missing | T009-T012/sprint exits | Record exact missing current target/producer/check and continue independent ready authorized work, central forecast as needed | NOT RUN remains open, no mock/static/DOM/emulation-native conflation or wholesale P12 waiver |
| Current S01 proof mistaken for full receipt/phase/M4/global | T013/T014 | Exact frozen source interface/current actual result and named S02/other producer/layer owners | No raw Received/positive placement/receipt operation/full seed/report/host/restore/release fabrication |
| Historical/proposal/control instructions or concurrent file changes | Baseline/T014 | Source requirements not execution authority, current inspection/evidence wins availability, preserve unrelated edits and valid foundation | Only requested S01 generated, no sibling cleanup/commit/DB/test/seed/deploy/subagent work |
| Resolved report example and schedule/scope drift | Downstream/forecast | DEC-019 C32-01 legal incoming already reconciled; central3/4/4 D059-D062 assumption and full current acceptance maintained | No new report blocker/extra service/agent/paid fallback/partial transfer/reversal/currency conversion to meet window |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

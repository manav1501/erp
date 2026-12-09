# P08-S02 - In-transit stock and destination receiving

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-07 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_08_Inter_Warehouse_Transfers/P08-S02_In_Transit_Stock_and_Destination_Receiving.md\
> Phase: P08\
> Milestone(s): M4 - Warehouse operations\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Complete P08's two-leg transfer lifecycle with actual unavailable transit, full fixed-destination placement/intake, immutable dispatch-and-receipt history and current-authorized accepted reconciliation after Received and lawful downgrade. Receipt consumes the dispatched obligation, not a second source availability check; source H/R remains unchanged, destination H increases with R unchanged and all transit resolves once.

The central allowance is **2 / 3 / 4 effort days (low/base/high), D063-D065**. P08 is **5 / 7 / 8, D059-D065**, S01 **3 / 4 / 4, D059-D062**; M4 spans P08/P09/P10,**16 / 22 / 25, D059-D080**. These are relative planning assumptions, not dates, measured velocity, fixed task durations, extra agents or acceptance waivers. Reforecast centrally if actual effort differs.

Only this requested S02 file is authored. Its 14 tasks/47 task-local acceptance assertions are NOT STARTED/Unassigned, runtime checks NOT RUN and P08 execution/evidence NONE RECORDED. Existing foundation results retain their actual scope; no sibling source/contract/control/test/evidence file, DB/operator/seed/reset/commit/deploy action or other implementation record is generated or executed.

Required observable sprint outcomes:

1. Actual S01 normal full dispatch/current source/negative leg/current plan/accepted handoff and owning review reconciliation are verified before runtime receipt; complete schemas/readiness review may assess missing capability honestly.
2. Actual normal In Transit views show full immutable obligation/unavailable stock and valid fixed-destination selectors. Incomplete/damaged arrival stays unresolved; no partial receipt/write-off/reroute/cancel/reversal.
3. Every dispatched line is received exactly once/full sum into explicit active same-parent BinSelect placements,≤200 total. Server placement IDs and canonical destination balances are stable; source/leg counts may differ.
4. One guarded transaction increases destination H/R unchanged, preserves source H/R/dispatch facts, records all positive leg movements/complete placements/Received/receipt stamp/end unfinished and accepted identity last. Failure preserves prior dispatch/transit.
5. Complete actual two-leg history/source/current consumers, stock/plan/archive invalidation and historical accepted summary versus current Received remain truthful, with no optimistic stock/transit/counter.
6. Real fault/duplicate receipt/canonical first-row/intake/plan/archive/current access/Pro/demo checks and original-key/commit/response/journal/body-loss/epoch browser cases qualify the actual source actions.
7. A lawful source5/R0/dest0 full transfer→empty-source archive→one-active/zero unfinished Starter downgrade retains authorized original dispatch/receipt history/replay. New transfer mutations deny, no fake one-warehouse unfinished normal fixture.
8. Required actual current browser/keyboard/AT/styles/query workload and independent per-product full physical/active-R/H+transit oracles pass before current phase claims. Both P08 sprint/phase/traceability/progress/HANDOFF owners agree; P09/P10/full M4/seed/global/native-host/restore/release remain separate.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Actual consumed source and full receipt contracts | Normal S01 handoff/owner review closure, exact strict full BinSelect input/server placements/current source/read identities | T001/T002; D21/29-31 |
| Unavailable transit and fixed-destination review data | Actual full immutable obligation, exact finite status list/detail/selectors/error/physical exception boundary | FR-TRF-004; BR-002/013/014; T003 |
| Atomic complete destination intake and actual consumer | Full every-line placement/no source redispatch, current guarded existing/absent canonical balance, positive leg/Received/ended unfinished/accepted once and safe normal form | FR-TRF-003; BR-013/021-026 applicable; T004/T005 |
| Immutable two-leg/current readers and plan history | Actual source/negative-positive/current terminal links/invalidation, lawful archive/downgrade/accepted replay and new Pro denial | FR-TRF-004; BR-018/019/026/027; T006/T008 |
| Actual source-specific safety/verification | Real faults/races/first row/original-intent/commit/response/privacy/current Pro/demo/keyboard/browser/AT/read/conservation | NFR-003/005-009/012/014/016/017; T007/T009-T012 |
| Both-sprint phase and downstream handoff | Actual complete P08 exits/source/evidence/records, exact further count/report/full seed/global/target/restore qualifiers | NFR-018; AS-018-C07; T013/T014; no phase PASS from authoring |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Duplicate Draft/dispatch/cancel/stock/plan/transit engine | Consume actual S01/P02/P03/P04 owners | [S01](P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md); fix relevant actual consumed defects only, no second model/service/counter |
| Reinterpreting dispatch-review guarantee | S01-T002/owning specs/decisions must resolve before safe producer handoff | P08-GATE-003; no new balanceRevision field/token/preview/retained-review state invented here |
| Partial/damaged false success/reroute/reversal/write-off/after-dispatch cancel/delete | Deferred/unselected scope | D11/21/30; actual arrival must be complete, unresolved physical exception preserved |
| Purchase receipt/sales shipment/transfer receipt Draft/financial valuation/carrier/extra roles | No selected feature extension | One transfer two legs, no additional receipt/model/currency selector/label/automatic background completion |
| Actual counts/final reports/CSV/full sample/demo publication/global system suite | Included later with actual producer evidence | P09/P10/P11/P12; no standalone transfer export/full34accepted30movements/partial family PASS |
| Actual provider/proxy/election/native-host/custody/backup/restore/lost-tail/release | Later actual target/procedure scope | P13 and35/36; local restart/absence/replay into rewound DB not physical no-effect/restore proof |
| Other file generation or runtime/control update in this request | Outside one-file authorization | No sibling/spec/source/test/config/evidence/control/DB/commit/deploy/subagent work |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| P08 §§3-9/12; master §7.9; schedule S02/M4/P10-S01/SG-03/04 | Actual S01 hard consumed boundary, current Pro/full intake/immutable history/current proof and downstream exact dependencies | All tasks/gates/phase contribution |
| S01-T002/T013/T014; D21 §§3/5/7-12 | Safe owner-reconciled actual dispatch, complete transit/line/destination/source distinction/full receipt/exception/history | T001-T010/T012/T013 |
| D29 §§4/7/10/13/15-18; D30 §§1-6/11/13-15 | Exact full input/finite Transfer/placements/state/stamps/scalars/bounds/identity/query/problem/lookup/demo | T002-T010/T012 actual API/schema/form/read |
| D31 §§4-8/11/14-18 | Same-session genuine owner/workspace/plan/master/intake/source controls, canonical first row/source-effect/accepted identity and bounded retry/commit/read/recovery | T004/T007-T010/T012/T013 |
| D16/17/21/24; DEC-008/012 | Physical conservation/unfinished/shared plan/archive/exact-one downgrade and retained historical leg replay | T003/T006-T008/T010/T012 |
| D07/08/12/13/26/27/28 | Current authority/CSRF/private-demo/cache epochs/minimal marker/frozen full receipt intent/usable exact routes/complete review/keyboard/AT | T003/T005/T006/T009-T011 |
| D04/33/34 and Evidence guide/current35/36 limits | Canonical ownership/current manifests/safe normal fixtures/independent real replica/fault/browser/AT/query and exact actual host/restore distinction | All current implementation/check tasks |
| D02/10/11/32/37 and protocol/current records | Existing requirement/AS/scope/seed distinction/current actual mappings/phase/next consumer/evidence | T001/T012-T014; no sibling update from authoring |

Use the central P08-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-TRF-003; BR-013; AS-007-C02/C05/C06 | Full every-line fixed-destination placement/intake, source unchanged/R unchanged/destination positive/transit0 once | T002; T004-AC-001-004; T005/T007/T012 | Actual S01 accepted dispatch required; P04 canonical intake and later actual count/system interplay |
| FR-TRF-004; BR-002/014/018/019; NFR-009/017 | Actual unavailable transit/complete immutable two-leg/current source/history, no after-dispatch erase/partial fake receipt and coherent lineage | T003-AC-001-003; T006-AC-001-003; T008/T012 | S01 Draft/cancel/negative dispatch primary branches, later report/demo/global/host operational log qualification |
| BR-021/022/023/025; NFR-005/012/014/016; AS-007-C03; AS-005 current | Real full receipt faults/duplicate protected action/canonical first tuple/semantic key/commit/response/source recovery | T004-AC-004; T007-AC-001-004; T009-AC-001-004 | Shared P04 guarantees, S01 prior actions and later actual count/native-host/election/restore remain separate |
| BR-020/024/026/027; FR-PLN-003/004 supporting; AS-011-C05; AS-012-C01-C06 | Genuine current Pro/end unfinished/shared canonical queries/legal blockers/actual source archive/Starter downgrade/old dispatch-receipt accepted replay | T008-AC-001-004; T010; T012 | P02 shared plan service/S01 current writer evidence, P11 full billing/usage/export/UI integration |
| NFR-003/004/007/008; AS-007-C05/C06; AS-010-C01-C06; AS-009-C06 | Current private/source/line/bin/placement/leg/result/Pro/security/demo/epoch scope, no false normal Starter unfinished transfer | T002/T009/T010-AC-001-003 | Actual S01 source controls, later full public sample/provider/proxy/cookie/host qualification |
| FR-TRF-002 supporting; BR-002/013; AS-007-C01/C02/C03; AS-009-C01/C02/C05 | Complete normal source7/R2,dest8/transit0/total15 and independent physical/active R/tuple/leg/result history without page/helper repair | T003/T004/T006/T007/T012-AC-001-004 | Actual normal reservations for R branches required, count/full seed/report/global/native-host/restore precise later owners |
| NFR-006/018; AS-017-C01/C06-C10; AS-018-C07 | Actual full current matrix/review/received/history/unknown/close/current read and true both-sprint/phase/traceability/handoff evidence | T005/T011-AC-001-003; T013/T014-AC-001-003 | No current required layer wholesale deferral; full M4/P09/P10/global/release/host/restore earned separately |
| V31-09 supporting; BR-025; AS-016 supporting | Actual receipt canonical first destination identity/monotonic firstUse and lawful zero-source history, no duplicated tuple/reset | T007-AC-003; T008/T012-AC-002 | Other opening/count first-row/seed/rerun/restore branches P04/P09/P11-P13, no full family PASS |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Current authoring context | 2026-12-07 Asia/Calcutta; D:\POC\ERP; branch codex/p01-foundation-tooling, inspected HEAD4700413; existing untracked P07 and P08 authoring | No branch/commit/runtime task started here; preserve existing files and recheck actual context before execution |
| Actual phase/S01 availability | P08 phase and S01 exist, S01 has 14 planned tasks/46 AC all NOT STARTED; S01-T002 known owner-review discrepancy, T013/T014 actual handoff definitions not evidence | Verify actual normal S01 safe dispatch/current source before runtime consumer; no fake In Transit or accepted negative leg and no owner resolution by S02 authoring |
| Actual foundation/current source paths | Canonical transfer/workspace/inventory models/Core/database/common contracts present; operational transfer routes/services/shared transfer contracts not observed, frontend transfer pages/features absent | P01 local foundation recorded PASS/DEC-021 Docker caveat only, actual owner/Pro/location/stock/action/API/UI readiness not inferred |
| Existing source/record reading | Root instructions/proposal/index/master/schedule/protocol/template/phase/S01 and domain/data/API/consistency/state/routes/testing/traceability read or hash-verified unchanged reuse | No new version/provider/research choice or source execution authority; current contracts own behavior, planned path not capability |
| Requested path/cross-file associations | S02 target absent before authoring, both exact planned locator/master dependency known | Create only requested S02, 14 tasks/47 AC planned NOT STARTED/Unassigned/checks NOT RUN/evidence NONE RECORDED; parent/cross-file mappings not silently updated |
| Current control and later limits | PROGRESS/HANDOFF P00/P01 DONE local scope, older authoring prose alongside actual results; DEC-008/012 transfer/plan, DEC-019 report incoming source resolved | Preserve genuine results, no reopened C32-01 blocker/sibling cleanup; actual host/failover/backup/restore/global/M4/report/sample not established by this work |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P08-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P08-S02-ENTRY-003 | Actual normal safe S01 dispatch/full frozen source/current Pro/negative leg/unfinished/accepted handoff usable | Actual S01 outcomes/owner T002 resolution and T013/T014 producer/evidence; consumed P02/P03/P04 | Authored S01 records present, operational P08 proof unestablished | NOT RUN | T001 assesses; runtime receipt can't start from model/checkbox/raw source or unresolved dispatch guarantee |
| P08-S02-ENTRY-004 | Current canonical intake/first-row/control/accepted/current auth/plan/master services available | Actual P04/P02/P03 consumed services, SG-03/04 | Foundation models/Core/local test evidence supporting only | NOT RUN | Verify actual one-client/session/current stock/identity/security/lookup capability, not a second engine/flag |
| P08-S02-ENTRY-005 | Safe normal fixture and required current replica/browser/AT/query resources ready | Actual Pro/two lawful parents/normal stock/real reservation branch producers, D34/35 manifests/owned targets | No actual P08 run/target qualified by authoring | NOT RUN | Verify owned isolation/budget/quiescence/current matrix; missing R/layer explicit, no blanket extra phase prerequisite or fake positive fixture |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-GATE-001 | entry | Actual S01→normal T003-T013 runtime consumers | Hard central full accepted dispatch/source/leg/current Pro/plan/operation/read interface, owner review closure established | NOT RUN | Safe T001/T002 assessment/contracts can proceed, not normal intake from authored/fake state |
| P08-S02-GATE-002 | before action | T004 full transaction+T003 reads+T005 actual consumer→receipt admission | P08-GATE-005/006/SG-04 complete full intake/effect/Received/end unfinished/accepted path, actual source/API/result/lookup/minimal marker/current security/outcome ready before enabled form | NOT RUN | Producer develops in isolated normal composition, no future-PASS self-cycle/public bypass/placeholder positive row/partial writer |
| P08-S02-GATE-003 | before action | Current source/fixed destination→new full receipt | Intact normal dispatch/In Transit/original source revision/every full line/current BinSelect/Pro/eligible fixed parents, current guarded intake | NOT RUN | No source A rerun/second deduction/obsolete destination stock fence/partial damaged false success/default or foreign bin |
| P08-S02-GATE-004 | before action | Shared current authority/coordinator→receipt/replay/lookup | Exact frozen full memory intent/key/source/epoch, minimal marker before request/no queue, current CSRF/origin/read scope and accepted preflight before new-state/Pro gates | NOT RUN | Storage required failure blocks new dispatch/read inspection remains, lost body not rebuilt/new key guessed/repeated physical handling |
| P08-S02-GATE-005 | before action | Actual normal full receipt+lawful archive→normal Starter history fixture | Separate source5/R0/dest0/full transfer then all source stock/child/open blockers clear normally, one active/zero unfinished downgrade | NOT RUN | Unfinished through two-parent dependency, no illegal source7/R2 archive/normal one-active unfinished transfer/Pro patch; anomaly predicates labeled separately |
| P08-S02-GATE-006 | exit | T007-T014 current results→S02/P08 handoff | Every assigned current fault/race/first-row/plan/history/recovery/privacy/query/browser/AT and owner-reconciled S01 phase result/evidence passes | NOT RUN | Current required gap not hidden by task count/component/no-R check, phase not whole M4/global/release |
| P08-S02-GATE-007 | downstream | P08-S02+actual P05-S02/P07-S02/P09-S02→P10-S01 and other consumers | Earned full source/negative-positive/transit/freshness/unfinished/history/accepted interface, exact other producer and later full seed/system/target/restore obligations | NOT RUN; unauthored external task associations UNBOUND | No future report/restore PASS prerequisite to producer implementation, no extra universal dependency or global completion claim |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P08-S02-T001](#p08-s02-t001) | Establish actual dispatch and destination-intake readiness | Readiness assessment, actual external proof assessed not assumed | Unassigned; NOT STARTED | FR-TRF-003/004 supporting; NFR-005/012/018; AS-018-C07 |
| [P08-S02-T002](#p08-s02-t002) | Integrate exact complete receipt and terminal-history contracts | T001; actual external capability per task | Unassigned; NOT STARTED | FR-TRF-003/004; BR-003/013/014/023/024/025; NFR-004/009 |
| [P08-S02-T003](#p08-s02-t003) | Complete unavailable transit reads and fixed-destination review data | T002; actual external capability per task | Unassigned; NOT STARTED | FR-TRF-004; BR-002/013/014; NFR-003/006/009/017; AS-007-C01/C04; AS-017-C06 |
| [P08-S02-T004](#p08-s02-t004) | Implement atomic full destination receipt and canonical intake | T002, T003; actual external capability per task | Unassigned; NOT STARTED | FR-TRF-003; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C02/C03/C05 |
| [P08-S02-T005](#p08-s02-t005) | Deliver full destination-placement review and safe receipt consumer | T003, T004; actual external capability per task | Unassigned; NOT STARTED | FR-TRF-003/004; NFR-006/007/008; BR-013/023; AS-007-C02/C03/C05; AS-017-C06-C10 |
| [P08-S02-T006](#p08-s02-t006) | Complete immutable two-leg history and current consumer integration | T003, T004, T005; actual external capability per task | Unassigned; NOT STARTED | FR-TRF-004; BR-013/018/019/027; NFR-009/017; AS-007-C03/C04; AS-009-C01/C02/C05; AS-017-C06 |
| [P08-S02-T007](#p08-s02-t007) | Prove receipt atomic faults and one-time canonical intake races | T004, T005, T006; actual external capability per task | Unassigned; NOT STARTED | BR-013/021/022/023/025; NFR-005/012; AS-007-C02/C03/C05; V31-01/05/08/09; V34-21 |
| [P08-S02-T008](#p08-s02-t008) | Qualify finishing, lawful archive and retained history after downgrade | T004, T005, T006, T007; actual external capability per task | Unassigned; NOT STARTED | FR-TRF-004; BR-020/024/026/027; FR-PLN-003/004 supporting; AS-011-C05; AS-012-C01-C06; AS-009-C03/C06; V31-12; V34-16 |
| [P08-S02-T009](#p08-s02-t009) | Qualify receipt and historical-leg original-intent recovery | T004, T005, T006, T007, T008; actual external capability per task | Unassigned; NOT STARTED | BR-023/025/027; NFR-007/008/014/016; AS-005; AS-007-C03; AS-012-C04; AS-017-C07-C10; V31-05/06/16; V34-19/21 |
| [P08-S02-T010](#p08-s02-t010) | Verify full receipt scope, Pro admission and fixed-demo privacy | T003, T004, T005, T006, T008, T009; actual external capability per task | Unassigned; NOT STARTED | NFR-003/004/005; BR-020/024/026/027; AS-007-C05/C06; AS-010-C01-C06; AS-009-C06; V31-11/13 |
| [P08-S02-T011](#p08-s02-t011) | Qualify current receipt and two-leg screens across the required UI matrix | T003, T005, T006, T008, T009, T010; actual external capability per task | Unassigned; NOT STARTED | NFR-006/007/008/018; AS-017-C01/C06-C10; AS-007-C02; V34-11/19 |
| [P08-S02-T012](#p08-s02-t012) | Verify complete conservation, canonical identity and bounded coherent reads | T006, T007, T008, T009, T010; actual external capability per task | Unassigned; NOT STARTED | FR-TRF-002/003/004; BR-002/013/018/019/025; NFR-009/012/017; AS-007-C01-C05; V31-09 supporting; V34-13 |
| [P08-S02-T013](#p08-s02-t013) | Validate both P08 sprints and downstream transfer interfaces | T007, T008, T009, T010, T011, T012; actual external capability per task | Unassigned; NOT STARTED | Earned full source downstream/M4 boundary |
| [P08-S02-T014](#p08-s02-t014) | Reconcile both sprints, phase acceptance and resumable records | T013; actual external capability per task | Unassigned; NOT STARTED | Both-sprint/phase/record agreement |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P08-S02-T001

**Establish actual dispatch and destination-intake readiness**

- [ ] P08-S02-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify the actual S01 immutable full dispatch/unfinished-work/current source handoff and canonical current Pro/intake/accepted platform before receipt consumers. An authored S01 or present foundation model is not evidence of accepted dispatch.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Establish actual dispatch and destination-intake readiness | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-003/004 supporting; NFR-005/012/018; AS-018-C07 |
| Current versus later boundary | T002 exact receipt contracts can be inspected independently; runtime T003+ require actual consumed S01/P02/P03/P04 capabilities. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-003/004 supporting; NFR-005/012/018; AS-018-C07 | P08 §§4-6/12; master §7.9; schedule P08-S01→P08-S02/SG-03/04; S01-T002/T013/T014; D21/24/29-31; protocol | Verify the actual S01 immutable full dispatch/unfinished-work/current source handoff and canonical current Pro/intake/accepted platform before receipt consumers. An authored S01 or present foundation model is not evidence of accepted dispatch. | P08-S02-T001-AC-001, P08-S02-T001-AC-002, P08-S02-T001-AC-003 | T002 exact receipt contracts can be inspected independently; runtime T003+ require actual consumed S01/P02/P03/P04 capabilities. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01/P04/P02/P03 current capabilities | before action | Readiness/contract review may assess missing producer; dependent runtime needs actual safe full dispatch/negative/source/Pro/intake/accepted/current security | Foundation/authoring present, normal P08 operational proof absent | Map exact missing capability and required current branch | Continue safe assessment/schema content, no assumed positive source/Pro/stock or engine |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T001-AC-001 | Normal consumed source proof: Inspect actual S01 code/hand-off/owner reconciliation/results | Accepted normal full dispatch/source/negative leg/current Pro/owning review closure established or precisely missing; no plan/model/raw future state counted as producer | P08-ENTRY-003/004; S01-T002/T013/T014 | P08-S02-T001-VERIFY-001 |
| P08-S02-T001-AC-002 | Safe current platform/fixtures: Inspect actual intake/control/operation/Pro/location/normal stock and resource targets | Exact selected ready capability/normal R fixture or missing current branch, owned safe replica/browser/AT/scripts/quiescence mapped; no future P11 UI dependency | SG-03/04; NFR-012 | P08-S02-T001-VERIFY-002 |
| P08-S02-T001-AC-003 | Honest foundation/current boundary: Review actual local P01 and required P08 evidence | Preserve recorded local foundation/DEC-021/native-host caveat; no receipt/normal source/AT/global/restore PASS inferred, next action exact | AS-018-C07; protocol | P08-S02-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T001-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T001-AC-001; P08-ENTRY-003/004; S01-T002/T013/T014 | Read-only actual source/interface/evidence review. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Accepted normal full dispatch/source/negative leg/current Pro/owning review closure established or precisely missing; no plan/model/raw future state counted as producer | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T001-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T001-AC-002; SG-03/04; NFR-012 | Actual manifest/target/harness/readiness inspection. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Exact selected ready capability/normal R fixture or missing current branch, owned safe replica/browser/AT/scripts/quiescence mapped; no future P11 UI dependency | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T001-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T001-AC-003; AS-018-C07; protocol | Content/source/record consistency review. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Preserve recorded local foundation/DEC-021/native-host caveat; no receipt/normal source/AT/global/restore PASS inferred, next action exact | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T001; P08-S02-T001-AC-001, P08-S02-T001-AC-002, P08-S02-T001-AC-003; P08-S02-T001-VERIFY-001, P08-S02-T001-VERIFY-002, P08-S02-T001-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | FR-TRF-003/004 supporting; NFR-005/012/018; AS-018-C07; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned establish actual dispatch and destination-intake readiness | P08-S02-T001-AC-001, P08-S02-T001-AC-002, P08-S02-T001-AC-003 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002 exact receipt contracts can be inspected independently; runtime T003+ require actual consumed S01/P02/P03/P04 capabilities. | NOT STARTED; no earned P08 runtime capability | P08-S02-T001; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T002

**Integrate exact complete receipt and terminal-history contracts**

- [ ] P08-S02-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate the exact full destination receipt input/output, canonical placement/leg identities and Received source/history shapes without creating a receipt Draft, extra stock counter or purchase/shipment record.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate exact complete receipt and terminal-history contracts | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-003/004; BR-003/013/014/023/024/025; NFR-004/009 |
| Current versus later boundary | T003 reads/placement form and T004 intake use exact shared identities; current S01 dispatch review contract stays its owning prerequisite, no new balance-review input. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-003/004; BR-003/013/014/023/024/025; NFR-004/009 | D21 §7/10/12; D29 §§4/10/13/15-18; D30 §§1-6/11/13-15; D31 §11 | Integrate the exact full destination receipt input/output, canonical placement/leg identities and Received source/history shapes without creating a receipt Draft, extra stock counter or purchase/shipment record. | P08-S02-T002-AC-001, P08-S02-T002-AC-002, P08-S02-T002-AC-003 | T003 reads/placement form and T004 intake use exact shared identities; current S01 dispatch review contract stays its owning prerequisite, no new balance-review input. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T001 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual S01/P04/P02/P03 current capabilities | before action | Readiness/contract review may assess missing producer; dependent runtime needs actual safe full dispatch/negative/source/Pro/intake/accepted/current security | Foundation/authoring present, normal P08 operational proof absent | Map exact missing capability and required current branch | Continue safe assessment/schema content, no assumed positive source/Pro/stock or engine |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T002-AC-001 | Exact full strict input: Valid complete lines/placements plus omitted/duplicate/partial/zero/excess/wrong type/extra ID/override variants | Selected strict Expected/BinSelect/current revision/positive quantity/full line set/sums/≤100 lines≤200 total enforced; no client placement identity/new fields | D30 §11; D21 §7; BR-003/024 | P08-S02-T002-VERIFY-001 |
| P08-S02-T002-AC-002 | Canonical terminal/leg identities: Inspect actual transfer/model/installed validator/index contract | One transfer/stock/operation owner, exact Received/dispatch/receipt/placements/state and independent effect/source/action/balance constraints; no receipt Draft/counter/TTL/pending claim | D29 §§10/13/15-18; BR-025 | P08-S02-T002-VERIFY-002 |
| P08-S02-T002-AC-003 | Exports and caller/server distinction: Consume shared contracts across API/web and response mapping | Runtime/type export agrees; server stable destination IDs in bounded output only, current DTO/accepted historical summary distinct; no executable backend logic in shared contracts | D04 §7; D29/D30 | P08-S02-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T002-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T002-AC-001; D30 §11; D21 §7; BR-003/024 | Contract schema/serialization/boundary/export assertions. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Selected strict Expected/BinSelect/current revision/positive quantity/full line set/sums/≤100 lines≤200 total enforced; no client placement identity/new fields | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T002-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T002-AC-002; D29 §§10/13/15-18; BR-025 | Actual isolated named-index/BSON/validator inspection where affected. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | One transfer/stock/operation owner, exact Received/dispatch/receipt/placements/state and independent effect/source/action/balance constraints; no receipt Draft/counter/TTL/pending claim | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T002-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T002-AC-003; D04 §7; D29/D30 | Targeted actual package/mapper/export checks. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Runtime/type export agrees; server stable destination IDs in bounded output only, current DTO/accepted historical summary distinct; no executable backend logic in shared contracts | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T002; P08-S02-T002-AC-001, P08-S02-T002-AC-002, P08-S02-T002-AC-003; P08-S02-T002-VERIFY-001, P08-S02-T002-VERIFY-002, P08-S02-T002-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | FR-TRF-003/004; BR-003/013/014/023/024/025; NFR-004/009; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned integrate exact complete receipt and terminal-history contracts | P08-S02-T002-AC-001, P08-S02-T002-AC-002, P08-S02-T002-AC-003 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T003 reads/placement form and T004 intake use exact shared identities; current S01 dispatch review contract stays its owning prerequisite, no new balance-review input. | NOT STARTED; no earned P08 runtime capability | P08-S02-T002; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T003

**Complete unavailable transit reads and fixed-destination review data**

- [ ] P08-S02-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver actual source-bound In Transit/detail/list and full destination selector/review data from normal dispatch. Transit is the immutable dispatched obligation, not current source availability or destination stock.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete unavailable transit reads and fixed-destination review data | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-004; BR-002/013/014; NFR-003/006/009/017; AS-007-C01/C04; AS-017-C06 |
| Current versus later boundary | T004 normal receipt producer consumes intact dispatch; T005 actual full placement/recovery form, T006 terminal history actual integration. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-004; BR-002/013/014; NFR-003/006/009/017; AS-007-C01/C04; AS-017-C06 | D21 §§3/7/10-11; D29 §10; D30 §§4-5/11/15; D31 §16.1; D07/28 | Deliver actual source-bound In Transit/detail/list and full destination selector/review data from normal dispatch. Transit is the immutable dispatched obligation, not current source availability or destination stock. | P08-S02-T003-AC-001, P08-S02-T003-AC-002, P08-S02-T003-AC-003 | T004 normal receipt producer consumes intact dispatch; T005 actual full placement/recovery form, T006 terminal history actual integration. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T002 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Qualify actual normal read/API/browser/context/negative links and finite coherent observation. Basic complete Transfer DTO must remain usable as T004 later produces Received; T006 closes actual terminal two-leg links/consumer assertions.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T003-AC-001 | Actual unavailable full obligation: Normal source12/R2/dest3 dispatch5 and later legal source stock change | Current In Transit full5 immutable source/negative facts, source/dest on-hand separately authoritative, transit counted once and unavailable; no automatic intake or fresh source-A dependency | AS-007-C01; BR-002/013; D21 §7 | P08-S02-T003-VERIFY-001 |
| P08-S02-T003-AC-002 | Exact scoped review/query: Allowed status/reference/parent/product/date/page variants and fixed-destination selectors | Finite exact query/sort/meta/empty page/context and current eligible BinSelect; no foreign/wrong-parent detail/default bin/old stock token or failed-read zero | D30 §5/11; NFR-003/017 | P08-S02-T003-VERIFY-002 |
| P08-S02-T003-AC-003 | Exception and read-only lifecycle: Incomplete/damaged arrival or invalid destination; attempt edit/cancel/delete/reroute/reverse/partial | Original accepted dispatch/transit/source/effects intact, explicit investigation and selected denial, no read side effect/placeholder Received/positive movement | AS-007-C04/C05; D21 §§7-8 | P08-S02-T003-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T003-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T003-AC-001; AS-007-C01; BR-002/013; D21 §7 | Normal real source/API/browser and coherent independent read. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Current In Transit full5 immutable source/negative facts, source/dest on-hand separately authoritative, transit counted once and unavailable; no automatic intake or fresh source-A dependency | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T003-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T003-AC-002; D30 §5/11; NFR-003/017 | Actual read API/current browser/query/parent checks. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Finite exact query/sort/meta/empty page/context and current eligible BinSelect; no foreign/wrong-parent detail/default bin/old stock token or failed-read zero | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T003-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T003-AC-003; AS-007-C04/C05; D21 §§7-8 | Direct API/normal-source browser read/negative lifecycle checks. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Original accepted dispatch/transit/source/effects intact, explicit investigation and selected denial, no read side effect/placeholder Received/positive movement | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T003; P08-S02-T003-AC-001, P08-S02-T003-AC-002, P08-S02-T003-AC-003; P08-S02-T003-VERIFY-001, P08-S02-T003-VERIFY-002, P08-S02-T003-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | FR-TRF-004; BR-002/013/014; NFR-003/006/009/017; AS-007-C01/C04; AS-017-C06; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned complete unavailable transit reads and fixed-destination review data | P08-S02-T003-AC-001, P08-S02-T003-AC-002, P08-S02-T003-AC-003 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004 normal receipt producer consumes intact dispatch; T005 actual full placement/recovery form, T006 terminal history actual integration. | NOT STARTED; no earned P08 runtime capability | P08-S02-T003; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T004

**Implement atomic full destination receipt and canonical intake**

- [ ] P08-S02-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement normal transfer.receive on the same transfer owner: full dispatched lines into valid fixed-destination bins, source unchanged, destination H increase/R unchanged, all transit resolved once with positive leg/source/plan/accepted facts atomic.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement atomic full destination receipt and canonical intake | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-003; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C02/C03/C05 |
| Current versus later boundary | T005 actual safe receipt form and T006 two-leg/current history consume this real normal producer, no general intake exposure before current source/API/lookup/journal/security/outcome qualifies. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-003; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C02/C03/C05 | D21 §7/9; D29 §§7/10/13/15-18; D30 §11; D31 §§4-8/11/14-18; P08-GATE-005/006 | Implement normal transfer.receive on the same transfer owner: full dispatched lines into valid fixed-destination bins, source unchanged, destination H increase/R unchanged, all transit resolved once with positive leg/source/plan/accepted facts atomic. | P08-S02-T004-AC-001, P08-S02-T004-AC-002, P08-S02-T004-AC-003, P08-S02-T004-AC-004 | T005 actual safe receipt form and T006 two-leg/current history consume this real normal producer, no general intake exposure before current source/API/lookup/journal/security/outcome qualifies. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T002 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T003 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| T003 current reads and T005 actual safe receipt consumer | before action | Normal service producer may develop in isolated owned composition; general form admission only after full atomic source/effect/accepted/current read/lookup/journal/security/outcome ready | NOT RUN | Earn producer then consumer without future own-PASS self-cycle | No public bypass/placeholder positive intake/partial source writer or mocked normal success |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
9. Qualify normal source7/R2,dest3/transit5→source7/R2,dest8/transit0,total15 and full split/consolidation/multi-product, absent canonical row, existing destination R and strict source/placement/state errors. Actual form promotion T005; full faults/races/recovery T007/T009.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T004-AC-001 | Full one-time normal receipt: Normal S01 source12/R2/dest3 dispatch5 then complete destination receipt | Source7/R2 unchanged,dest8/transit0,total15, exact complete server placements/positive leg/Received/stamp/ended unfinished/accepted identity; full separate source/receipt lineage | AS-007-C02; BR-013; V31-08 | P08-S02-T004-VERIFY-001 |
| P08-S02-T004-AC-002 | Intake not redispatch or stale destination-stock hold: Normal source fully sent to0; or legal source activity/destination stock revision changes after review; existing destR/absent tuple independent fixtures | Full receipt doesn't require source A/deduct source again or obsolete dest stock revision; R unchanged/canonical first row/firstUse valid/current BinSelect revision checked, no stock substitute/repair | D21 §7.3; D31 §11; P08-V07 | P08-S02-T004-VERIFY-002 |
| P08-S02-T004-AC-003 | Exact complete parent/line/lifecycle validation: Omit/duplicate/partial/zero/excess/foreign/wrong/source/inactive/stale BinSelect or invalid transfer state/override | Full safe typed rejection/no new receipt effects, prior dispatch/transit preserved; no false damaged partial success/reroute/reverse/extra financial record | AS-007-C05/C06; D30 §11/14 | P08-S02-T004-VERIFY-003 |
| P08-S02-T004-AC-004 | Atomic accepted receipt identity: Required write failure, original accepted key replay and fresh-key terminal repeat | No tentative receipt facts on definite abort; original accepted summary stable/no second H/positive effect/control/material change, new protected repeat no alias; original dispatch untouched | BR-021/023/025; V31-01/05 | P08-S02-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T004-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T004-AC-001; AS-007-C02; BR-013; V31-08 | Actual API/replica independent coherent source/stock/row/effect/operation snapshot. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Source7/R2 unchanged,dest8/transit0,total15, exact complete server placements/positive leg/Received/stamp/ended unfinished/accepted identity; full separate source/receipt lineage | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T004-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T004-AC-002; D21 §7.3; D31 §11; P08-V07 | Normal real producers and current guarded intake/identity comparisons. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Full receipt doesn't require source A/deduct source again or obsolete dest stock revision; R unchanged/canonical first row/firstUse valid/current BinSelect revision checked, no stock substitute/repair | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T004-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T004-AC-003; AS-007-C05/C06; D30 §11/14 | Strict API/real source/current parent/quantity cases. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Full safe typed rejection/no new receipt effects, prior dispatch/transit preserved; no false damaged partial success/reroute/reverse/extra financial record | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T004-VERIFY-004 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T004-AC-004; BR-021/023/025; V31-01/05 | Targeted real fault/replay/index cases; full matrix T007/T009. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | No tentative receipt facts on definite abort; original accepted summary stable/no second H/positive effect/control/material change, new protected repeat no alias; original dispatch untouched | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T004; P08-S02-T004-AC-001, P08-S02-T004-AC-002, P08-S02-T004-AC-003, P08-S02-T004-AC-004; P08-S02-T004-VERIFY-001, P08-S02-T004-VERIFY-002, P08-S02-T004-VERIFY-003, P08-S02-T004-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | FR-TRF-003; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C02/C03/C05; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned implement atomic full destination receipt and canonical intake | P08-S02-T004-AC-001, P08-S02-T004-AC-002, P08-S02-T004-AC-003, P08-S02-T004-AC-004 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T005 actual safe receipt form and T006 two-leg/current history consume this real normal producer, no general intake exposure before current source/API/lookup/journal/security/outcome qualifies. | NOT STARTED; no earned P08 runtime capability | P08-S02-T004; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T005

**Deliver full destination-placement review and safe receipt consumer**

- [ ] P08-S02-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate actual full placement form/review and original-intent coordinator for normal In Transit source. Owner reviews complete actual arrival into explicit valid destination bins; no automatic/partial receipt or persisted receipt Draft.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver full destination-placement review and safe receipt consumer | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-003/004; NFR-006/007/008; BR-013/023; AS-007-C02/C03/C05; AS-017-C06-C10 |
| Current versus later boundary | T006 qualifies full two-leg/current consumers; T007-T012 current normal source-specific fault/race/plan/recovery/security/UX/read proof before sprint/phase exits. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-003/004; NFR-006/007/008; BR-013/023; AS-007-C02/C03/C05; AS-017-C06-C10 | D21 §§7/9/11; D07/08/13/26/27/28; D30 §§11/13-14; D31 §16; SG-04; P08-GATE-005/006 | Integrate actual full placement form/review and original-intent coordinator for normal In Transit source. Owner reviews complete actual arrival into explicit valid destination bins; no automatic/partial receipt or persisted receipt Draft. | P08-S02-T005-AC-001, P08-S02-T005-AC-002, P08-S02-T005-AC-003 | T006 qualifies full two-leg/current consumers; T007-T012 current normal source-specific fault/race/plan/recovery/security/UX/read proof before sprint/phase exits. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T003 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T004 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| SG-04; P08-GATE-005/006; this actual source consumer | before action | Actual full normal source/API/result/detail/lookup/minimal marker/frozen memory/current security/outcome qualifies before enabled receipt submit | NOT RUN | Qualifier earned while implementing actual normal consumer, T009 broader faults not waiver | No fake source/result/auto queue/persisted private body/reconstructed lost placement |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
4. Qualify actual normal source/API/accepted result/detail/current lookup/journal/current security/CSRF/origin/outcome before enabled submit, not fixture-only coordinator pass. T009 expands required faults without postponing base safety.
5. Record known acceptance before invalidation, link actual Received detail/source/positive-negative history and current stock separately; accepted-refresh-failed stays accepted. Dirty input/refetch never rebases expectedRevision/BinSelect/quantities or triggers dispatch.
6. Unknown result uses bounded current-authorized lookup/explicit surviving-original memory replay only; safe Close/Escape/unmount/abort not business cancel/server rollback, reload lost body not rebuilt from current source. No new key/repeated physical receiving/resend/reroute/false rollback.
7. Verify actual normal full split/consolidation placement/negative input/error/stale/duplicate/offline/accepted/refresh-failed/response-loss/close/reload/current security and actual Received read. Invalidate current source/list/transit/product/bin/inventory/movements/dashboard/report/plan/archive blockers per actual server results.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T005-AC-001 | Full normal actual placement and arrival review: Normal In Transit source full lines, split/consolidated explicit destination bins and complete review | Every line full positive valid parent/sums/≤200 exact payload, actual normal one-time Received result/real source links, no partial/default/source override/extra receipt model | AS-007-C02/C05; D21 §7; D30 §11 | P08-S02-T005-VERIFY-001 |
| P08-S02-T005-AC-002 | Original review and current required action safety: Dirty form/refetch/stale bin/source/duplicate/offline then explicit submit | No silent rebase/auto placement/queue/overwrite, exact original key/body/current security and safe marker/actual lookup/outcome qualifies before dispatch; server stable placement IDs only | P08-GATE-005/006; SG-04; AS-017-C07/C08 | P08-S02-T005-VERIFY-002 |
| P08-S02-T005-AC-003 | Accepted/unknown/close physical boundary: Acceptance with refresh loss or response loss/close/unmount/reload/body loss | Acceptance before refresh/current source separate, honest unknown/bounded read-only lookup/original replay, no rebuilt input/new key/physical rereceive/resend/false rollback, safe persistent status | AS-005; AS-017-C07-C10; V34-19 | P08-S02-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T005-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T005-AC-001; AS-007-C02/C05; D21 §7; D30 §11 | Actual normal browser/network/API with independent source/intake read. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Every line full positive valid parent/sums/≤200 exact payload, actual normal one-time Received result/real source links, no partial/default/source override/extra receipt model | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T005-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T005-AC-002; P08-GATE-005/006; SG-04; AS-017-C07/C08 | Actual browser storage/network/form/current input/API gate evidence. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | No silent rebase/auto placement/queue/overwrite, exact original key/body/current security and safe marker/actual lookup/outcome qualifies before dispatch; server stable placement IDs only | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T005-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T005-AC-003; AS-005; AS-017-C07-C10; V34-19 | Actual normal API/browser/result/journal/source lifetime cases. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Acceptance before refresh/current source separate, honest unknown/bounded read-only lookup/original replay, no rebuilt input/new key/physical rereceive/resend/false rollback, safe persistent status | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T005; P08-S02-T005-AC-001, P08-S02-T005-AC-002, P08-S02-T005-AC-003; P08-S02-T005-VERIFY-001, P08-S02-T005-VERIFY-002, P08-S02-T005-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | FR-TRF-003/004; NFR-006/007/008; BR-013/023; AS-007-C02/C03/C05; AS-017-C06-C10; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned deliver full destination-placement review and safe receipt consumer | P08-S02-T005-AC-001, P08-S02-T005-AC-002, P08-S02-T005-AC-003 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006 qualifies full two-leg/current consumers; T007-T012 current normal source-specific fault/race/plan/recovery/security/UX/read proof before sprint/phase exits. | NOT STARTED; no earned P08 runtime capability | P08-S02-T005; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T006

**Complete immutable two-leg history and current consumer integration**

- [ ] P08-S02-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate actual Received source/full placements/dispatch and receipt effects/current stock/unfinished/archive readers with truthful cache invalidation. Accepted dispatch history remains historical when current source is Received.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete immutable two-leg history and current consumer integration | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-004; BR-013/018/019/027; NFR-009/017; AS-007-C03/C04; AS-009-C01/C02/C05; AS-017-C06 |
| Current versus later boundary | T008 completes lawful terminal archive/downgrade/read/replay; T012 actual full two-leg coherent query/conservation closes selected normal history assertions. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-004; BR-013/018/019/027; NFR-009/017; AS-007-C03/C04; AS-009-C01/C02/C05; AS-017-C06 | D16/17/21 §§7-11; D29 §§10/13; D30 finite Transfer/row/result/movement queries; D07/31 coherent reads | Integrate actual Received source/full placements/dispatch and receipt effects/current stock/unfinished/archive readers with truthful cache invalidation. Accepted dispatch history remains historical when current source is Received. | P08-S02-T006-AC-001, P08-S02-T006-AC-002, P08-S02-T006-AC-003 | T008 completes lawful terminal archive/downgrade/read/replay; T012 actual full two-leg coherent query/conservation closes selected normal history assertions. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T003 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T004 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T005 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Run actual normal source/API/browser/independent lineage/unchanged source/destination-reserved/context assertions and record exact remaining legal archive/downgrade/current full query/browser matrix.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T006-AC-001 | Actual complete independent leg lineage: Normal source full receipt after accepted dispatch | Received retains immutable original plan/dispatch and full destination receipt placements/stamps/negative+positive per-contribution/accepted links, transit0 and source unchanged, no extra model/pseudo movement | FR-TRF-004; AS-007-C02/C03; V34-13 | P08-S02-T006-VERIFY-001 |
| P08-S02-T006-AC-002 | Current caches and immutable recorded facts: Accepted receipt/current refresh/metadata edit or read failure | All affected source/transit/inventory/movement/plan/archive readers truthful, snapshots retained, acceptance before refresh and error not zero, no optimistic double intake or mixed summary | AS-009-C01/C02/C05; NFR-009/017 | P08-S02-T006-VERIFY-002 |
| P08-S02-T006-AC-003 | Historical replay distinct from current source: Original dispatch/receipt key replay after normal Received | Original bounded accepted result stable/no new physical/source/control material effect, current Received not reverted to old InTransit, scope current and source detail refreshed separately | BR-023/027; AS-007-C03; D29 §13/31 | P08-S02-T006-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T006-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T006-AC-001; FR-TRF-004; AS-007-C02/C03; V34-13 | Independent coherent source/physical/result read and actual detail/history browser. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Received retains immutable original plan/dispatch and full destination receipt placements/stamps/negative+positive per-contribution/accepted links, transit0 and source unchanged, no extra model/pseudo movement | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T006-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T006-AC-002; AS-009-C01/C02/C05; NFR-009/017 | Actual current browser/network/read/context plus independent stored facts. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | All affected source/transit/inventory/movement/plan/archive readers truthful, snapshots retained, acceptance before refresh and error not zero, no optimistic double intake or mixed summary | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T006-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T006-AC-003; BR-023/027; AS-007-C03; D29 §13/31 | Actual original-key API and browser source/result/cache comparison. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Original bounded accepted result stable/no new physical/source/control material effect, current Received not reverted to old InTransit, scope current and source detail refreshed separately | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T006; P08-S02-T006-AC-001, P08-S02-T006-AC-002, P08-S02-T006-AC-003; P08-S02-T006-VERIFY-001, P08-S02-T006-VERIFY-002, P08-S02-T006-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | FR-TRF-004; BR-013/018/019/027; NFR-009/017; AS-007-C03/C04; AS-009-C01/C02/C05; AS-017-C06; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned complete immutable two-leg history and current consumer integration | P08-S02-T006-AC-001, P08-S02-T006-AC-002, P08-S02-T006-AC-003 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T008 completes lawful terminal archive/downgrade/read/replay; T012 actual full two-leg coherent query/conservation closes selected normal history assertions. | NOT STARTED; no earned P08 runtime capability | P08-S02-T006; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T007

**Prove receipt atomic faults and one-time canonical intake races**

- [ ] P08-S02-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify real receipt transaction faults, same/fresh-key duplicate receive, first destination row and distinct normal receipt/intake contention without duplicate tuples, partial intake or loss of prior dispatch.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Prove receipt atomic faults and one-time canonical intake races | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | BR-013/021/022/023/025; NFR-005/012; AS-007-C02/C03/C05; V31-01/05/08/09; V34-21 |
| Current versus later boundary | T008 plan/archive finishing and T009 original-intent/commit lifetime scope stay separately required; no local mock/race pass implies actual host/election/restore. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-013/021/022/023/025; NFR-005/012; AS-007-C02/C03/C05; V31-01/05/08/09; V34-21 | D21 §§7/9; D29 constraints; D31 §§4-8/11/14-18; D34 real faults/overlap; P08-V07/V09-V11 | Qualify real receipt transaction faults, same/fresh-key duplicate receive, first destination row and distinct normal receipt/intake contention without duplicate tuples, partial intake or loss of prior dispatch. | P08-S02-T007-AC-001, P08-S02-T007-AC-002, P08-S02-T007-AC-003, P08-S02-T007-AC-004 | T008 plan/archive finishing and T009 original-intent/commit lifetime scope stay separately required; no local mock/race pass implies actual host/election/restore. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T004 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T005 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T006 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| Actual normal P06 reservation producer for required R branches | before action | SourceR2 and existing destination R must be explained by full normal source-owned active commitments, not raw reserved number | NOT RUN for P08 normal R branches | Independent no-R/component case is different scope; no new blanket phase dependency but missing current branch stays open | Continue independently ready procedures, no fabricated positive R/stock/Received proof |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/transfers.receive.test.ts; backend/tests/support/ | Planned actual driver/source/intake/first-row/fault procedures | Constructor-injected owned failpoints/barriers/coherent independent before-after reads | No public test bypass/header/raw positive state/cleanup repair |
| backend/src/modules/transfers/; inventory/intake/Core/current plan/master owners | Actual normal services required | Fix genuine whole transaction/current controls/CAS/identity defects in owners | No alternate test posting engine or skip-duplicate-and-commit remainder |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Build every positive fixture through actual guarded normal Pro/warehouses/stock/manual Draft/full dispatch and full valid receipt input. Do not pre-create positive destination stock/Received/accepted rows as success proof.
2. Inject after each applicable genuine user/workspace/plan/currency/master/use/balance-control/first-row/first-later H increase/placement-source/movement/accepted operation write and before commit. Definite abort leaves none of that receipt attempt's effects; earlier accepted dispatch/source deduction/transit/locks persist.
3. Race same-key and fresh-key receipt on one normal In Transit source with controlled A-first/B-first/true overlap; exactly one full intake/Received/source accepted action/effect set, old-key replay safe/new protected source repeat rejects.
4. Race distinct normal transfers or other actual normal intake to the same absent destination tuple: one canonical identity and full legal summed intakes, firstUse preserved, no duplicate row/remainder skip. Use genuine current controls and separate sessions/barriers before serialization.
5. Run at least10 fresh-fixture critical true overlaps per34 and all relevant independent ordering checks. Don't force both contenders past exclusive workspace/master/balance gate; no impossible source-state contender.
6. Test invalid later-line/missing/wrong/stale parent errors rollback all earlier tentative destination additions, source never deducted again/R unchanged, no negative or fabricated control result.
7. Fix/retest actual owner failures, retain evidence history and track driver quiescence before owned cleanup. Genuine commit ambiguity/response loss T009, later normal count interplay P09/P12 distinct.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T007-AC-001 | Real required definite-abort boundary: Fault at every actual receipt control/business write and before commit | No tentative destination/placement/Received/positive movement/operation/use/control remains; prior dispatch/source H/transit/currency/history untouched, no cleanup repair | V31-01; BR-021; P08-V10 | P08-S02-T007-VERIFY-001 |
| P08-S02-T007-AC-002 | Duplicate single full receipt: Same/fresh-key normal receive A-first/B-first/true overlap | One full destination addition/Received/positive effects/accepted source-action, stable same-key replay and fresh repeat exact denial/no alias/mixed placement remainder | AS-007-C03; V31-05/08 | P08-S02-T007-VERIFY-002 |
| P08-S02-T007-AC-003 | Canonical first destination identity: Two distinct actual normal accepted transfers/intakes→same absent tuple | One canonical destination balance with all legal summed H, R preserved/firstUse monotonic, each source/effect once; no duplicate tuple/stock repair or skipped duplicate row | V31-09 supporting; D29/31 intake; P08-V11 | P08-S02-T007-VERIFY-003 |
| P08-S02-T007-AC-004 | Full-line failure and floor integrity: Invalid/failing later placement after earlier tentative normal writes, including existing destination R | Receipt fully aborts, no earlier partial H/placement/operation or source deduction/R change, accepted original transit still full; genuine conditional counts validated | AS-007-C05; BR-013/022; V34-21 | P08-S02-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T007-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T007-AC-001; V31-01; BR-021; P08-V10 | Actual real replica fault matrix and independent coherent snapshots. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | No tentative destination/placement/Received/positive movement/operation/use/control remains; prior dispatch/source H/transit/currency/history untouched, no cleanup repair | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T007-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T007-AC-002; AS-007-C03; V31-05/08 | Real separate-session overlap/index/effect/source counts. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | One full destination addition/Received/positive effects/accepted source-action, stable same-key replay and fresh repeat exact denial/no alias/mixed placement remainder | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T007-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T007-AC-003; V31-09 supporting; D29/31 intake; P08-V11 | Real normal first-row contention and independent identity/H/source/effect read. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | One canonical destination balance with all legal summed H, R preserved/firstUse monotonic, each source/effect once; no duplicate tuple/stock repair or skipped duplicate row | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T007-VERIFY-004 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T007-AC-004; AS-007-C05; BR-013/022; V34-21 | Real replica multi-line/later-write/no-effect snapshot; normal R producer for that branch. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Receipt fully aborts, no earlier partial H/placement/operation or source deduction/R change, accepted original transit still full; genuine conditional counts validated | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T007; P08-S02-T007-AC-001, P08-S02-T007-AC-002, P08-S02-T007-AC-003, P08-S02-T007-AC-004; P08-S02-T007-VERIFY-001, P08-S02-T007-VERIFY-002, P08-S02-T007-VERIFY-003, P08-S02-T007-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | BR-013/021/022/023/025; NFR-005/012; AS-007-C02/C03/C05; V31-01/05/08/09; V34-21; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned prove receipt atomic faults and one-time canonical intake races | P08-S02-T007-AC-001, P08-S02-T007-AC-002, P08-S02-T007-AC-003, P08-S02-T007-AC-004 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T008 plan/archive finishing and T009 original-intent/commit lifetime scope stay separately required; no local mock/race pass implies actual host/election/restore. | NOT STARTED; no earned P08 runtime capability | P08-S02-T007; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T008

**Qualify finishing, lawful archive and retained history after downgrade**

- [ ] P08-S02-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Prove full receipt ends canonical unfinished work under genuine shared plan control, then qualify real lawful empty-source archive/Starter downgrade and current-authorized historical dispatch/receipt replay without any new effect.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify finishing, lawful archive and retained history after downgrade | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-004; BR-020/024/026/027; FR-PLN-003/004 supporting; AS-011-C05; AS-012-C01-C06; AS-009-C03/C06; V31-12; V34-16 |
| Current versus later boundary | T009 qualifies real original-intent/commit/access lifetimes, T010 security and T012 complete conservation/read workload; full billing/export/global/native-host/restore remain their owners. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-004; BR-020/024/026/027; FR-PLN-003/004 supporting; AS-011-C05; AS-012-C01-C06; AS-009-C03/C06; V31-12; V34-16 | D16 archive; D21 §§5/7-9; D24 §§3-8; D29 controls; D30 new-versus-historical command; D31 §§4/11/14/16; P08-GATE-007/P08-V12/V13 | Prove full receipt ends canonical unfinished work under genuine shared plan control, then qualify real lawful empty-source archive/Starter downgrade and current-authorized historical dispatch/receipt replay without any new effect. | P08-S02-T008-AC-001, P08-S02-T008-AC-002, P08-S02-T008-AC-003, P08-S02-T008-AC-004 | T009 qualifies real original-intent/commit/access lifetimes, T010 security and T012 complete conservation/read workload; full billing/export/global/native-host/restore remain their owners. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T004 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T005 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T006 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T007 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| Actual guarded receipt/archive/plan services | before action | Normal source5/R0→full receipt→all lawful empty-source bin/warehouse guards→one active/zero unfinished downgrade; unfinished-only predicate separate labeled anomaly | NOT RUN | Don't archive nonempty source7/R2 or raw-change plan/unfinished state | Use only legal normal ordering, original historical key/body ephemeral/current-authorized |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/; current workspace/plan/warehouse/master collaborators | Actual source/receipt/guarded plan/archive services required | Genuine planControlRevision/canonical active and Draft/InTransit counts, full finishing/current archive dependencies | No persisted usage/unfinished counter/new billing service |
| backend/tests/integration/ transfer-plan/archive/replay; backend/tests/unit/ policy | Planned normal legal flow and separate independent policy/anomaly predicates | Actual Pro/locations/normal transfer/receipt/archive/plan source history | No raw Starter/InTransit or illegal source clearance fixture |
| frontend/src/features/transfers/; actual plan/archive/history/result readers | Actual current consumers required | Specific blocker/current plan/Received/history/old accepted result feedback | P11 full billing/CSV/UI integration remains separate |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify new receipt current Pro and genuine planControlRevision, source transition/placements/intake/end unfinished in one transaction; canonical queries, no materialized counts, public plan/source/settings revisions distinct.
2. Prove Draft/In Transit unfinished and Received/Cancelled finished with actual normal sources. Through In Transit sourceH0 does not permit source warehouse/bin or destination warehouse archive; no automatically named unused destination bin before placement.
3. Use separate lawful Pro fixture source5/R0,destination0: dispatch5→source0/transit5/archive blocked; receive5→transit0; no other stock/open work/active child blockers then archive eligible empty source bins/warehouse. One active destination/zero unfinished now valid guarded Starter downgrade.
4. Read original frozen source/dispatch/receipt/negative-positive leg and archived source location under current authorization. Replay exact original dispatch and receipt keys/bodies held only in ephemeral test memory/allowed actual surviving intent, preserving old historical result and current Received; no extra intake/deduction/control/material change.
5. Fresh recognized Starter mutation denied under30 new-command gate; no fake otherwise-normal one-warehouse unfinished transfer or raw plan/stock/status patch. Anomalous Starter+unfinished/unfinished-only predicate separately labeled pure policy/isolated negative.
6. Exercise lawful current warehouse/plan/finish contenders and all reachable blocker categories, canonical read coherence, exact-one active/zero unfinished including zero-active denial. Do not claim both successful orderings for an impossible normal downgrade/unfinished setup.
7. Record actual legal history/source/API/browser/result evidence, fix owner defects and bind current transfer-dependent plan checks; P11 full catalog/usage/export presentation and P13 host scope not passed here.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T008-AC-001 | Atomic canonical finishing/current controls: Normal full receipt with current Pro/shared plan/source/intake transaction | Received/complete placements/end canonical unfinished/source effects atomic, no unchecked counts/stale plan predicate; required new writers current Pro and parent dependencies correct | BR-026/027; V31-12; P08-V12 | P08-S02-T008-VERIFY-001 |
| P08-S02-T008-AC-002 | Lawful actual archive/downgrade path: Normal source5/R0/dest0 full dispatch5 then full receipt5 and eligible empty source archive | InTransit blocks archive despite source0; after full receipt/all actual guards normal archive/one-active/zero-unfinished Starter succeeds, destination5/source history intact, no illegal AS-007 source7/R2 archive | AS-012-C02; AS-009-C03/C06; P08-V13 | P08-S02-T008-VERIFY-002 |
| P08-S02-T008-AC-003 | Historical leg acceptance after valid downgrade: Original accepted dispatch/receipt exact identity under current authorized Starter context | Both original bounded results/history readable/replayable without new effects or false new Pro denial; current Received never overwritten by dispatch's historical InTransit, new Starter actions deny | AS-012-C03/C04; BR-023/027 | P08-S02-T008-VERIFY-003 |
| P08-S02-T008-AC-004 | All blocker/legal ordering scope: Reachable warehouse-only/both blockers/current valid finish/archive/plan contention and independent unfinished-only predicate | Exact-one/zero unfinished/all categories enforced via genuine shared controls, no invalid final state; unfinished-only/legacy anomaly clearly labeled not normal one-active transfer or impossible successful race | AS-012-C01/C05/C06; AS-011-C05 | P08-S02-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T008-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T008-AC-001; BR-026/027; V31-12; P08-V12 | Real source/control/query/API/replica assertions. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Received/complete placements/end canonical unfinished/source effects atomic, no unchecked counts/stale plan predicate; required new writers current Pro and parent dependencies correct | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T008-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T008-AC-002; AS-012-C02; AS-009-C03/C06; P08-V13 | Actual guarded transfer/archive/plan API and current browser. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | InTransit blocks archive despite source0; after full receipt/all actual guards normal archive/one-active/zero-unfinished Starter succeeds, destination5/source history intact, no illegal AS-007 source7/R2 archive | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T008-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T008-AC-003; AS-012-C03/C04; BR-023/027 | Actual original ephemeral-input API replay/lookup/current browser source/history. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Both original bounded results/history readable/replayable without new effects or false new Pro denial; current Received never overwritten by dispatch's historical InTransit, new Starter actions deny | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T008-VERIFY-004 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T008-AC-004; AS-012-C01/C05/C06; AS-011-C05 | Real legally possible replica contenders plus separately labeled policy/anomaly tests. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Exact-one/zero unfinished/all categories enforced via genuine shared controls, no invalid final state; unfinished-only/legacy anomaly clearly labeled not normal one-active transfer or impossible successful race | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T008; P08-S02-T008-AC-001, P08-S02-T008-AC-002, P08-S02-T008-AC-003, P08-S02-T008-AC-004; P08-S02-T008-VERIFY-001, P08-S02-T008-VERIFY-002, P08-S02-T008-VERIFY-003, P08-S02-T008-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | FR-TRF-004; BR-020/024/026/027; FR-PLN-003/004 supporting; AS-011-C05; AS-012-C01-C06; AS-009-C03/C06; V31-12; V34-16; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned qualify finishing, lawful archive and retained history after downgrade | P08-S02-T008-AC-001, P08-S02-T008-AC-002, P08-S02-T008-AC-003, P08-S02-T008-AC-004 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T009 qualifies real original-intent/commit/access lifetimes, T010 security and T012 complete conservation/read workload; full billing/export/global/native-host/restore remain their owners. | NOT STARTED; no earned P08 runtime capability | P08-S02-T008; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T009

**Qualify receipt and historical-leg original-intent recovery**

- [ ] P08-S02-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Exercise actual normal full receipt accepted identity, driver/commit/response ambiguity and real placement consumer/journal/lookup lifetimes, including current-authorized historical dispatch/receipt reconciliation after Received and lawful downgrade.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify receipt and historical-leg original-intent recovery | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | BR-023/025/027; NFR-007/008/014/016; AS-005; AS-007-C03; AS-012-C04; AS-017-C07-C10; V31-05/06/16; V34-19/21 |
| Current versus later boundary | T010/T011 qualify current security and required actual screen matrix; no inherited generic coordinator/fixture proof replaces these receipt-specific tests. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023/025/027; NFR-007/008/014/016; AS-005; AS-007-C03; AS-012-C04; AS-017-C07-C10; V31-05/06/16; V34-19/21 | D07/13; D29 §13; D30 §§3/11/13-14; D31 §§5-8/14-18; D34 recovery; SG-04 | Exercise actual normal full receipt accepted identity, driver/commit/response ambiguity and real placement consumer/journal/lookup lifetimes, including current-authorized historical dispatch/receipt reconciliation after Received and lawful downgrade. | P08-S02-T009-AC-001, P08-S02-T009-AC-002, P08-S02-T009-AC-003, P08-S02-T009-AC-004 | T010/T011 qualify current security and required actual screen matrix; no inherited generic coordinator/fixture proof replaces these receipt-specific tests. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T004 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T005 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T006 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T007 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T008 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/transfers.receive.test.ts; existing runner/transport support | Planned actual source/key/digest/driver/majority/commit fault cases | Original receipt placement semantics and independent source/physical/accepted result evidence | No fake summary/missing lookup noncommit proof |
| frontend/src/ shared operation/access/query owners; frontend/src/features/transfers/ | Actual normal form/coordinator required | Frozen memory input/key/source/epoch, required minimal marker/bounded lookup/close/body loss | No placement/quantity/body/DTO/token/digest persistence |
| tests/e2e/; frontend/tests/ | Planned actual receipt and historical-leg lifetime cases | Normal source/API/result/lookup/storage/epochs/current state and exact safe evidence | Actual host/election/restore separate |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use actual normal receipt and T008 legal downgrade for exact original key/source/body historical replay and meaningful changed source/revision/line/ordered placement/bin revision/quantity key conflict; canonical digest per31, generated IDs not input meaning.
2. Exercise current-authorized accepted preflight before new Pro/state/master/revision rejection, mandatory gated current recheck, abort provisional controls then fresh authorized primary-majority reconfirm. Original result historical, no replay committed control/material/physical writes.
3. Inject genuine permitted transient definite body abort, ambiguous commit/network/response decoding/loss/evidence unavailable/budget/late work. Preserve stable original IDs/body; shared8s/≤3 body/≤3 commits/2s commit/remaining-time condition/15s response and exact driver/jitter contracts, no new speculative body once commit may be sent.
4. Inspect exact safe stockroom.operations.v1 predispatch marker≤20 unresolved/tab≤2KiB UTF-8; corrupt/full/unavailable blocks new required request, safe reads remain/no aged/foreign eviction. No full placements/source quantities/notes/response/token/digest in persistent storage.
5. Exercise close/Escape/abort/unmount/reload body loss, four read-only lookups1/2/4/8 respecting Retry-After/early stops, explicit bounded recheck and exact surviving-original memory/current security replay only. No rebuild from DTO/marker/current edits, new key, queued receive or repeated physical handling.
6. Verify accepted before refresh/current source separate and old accepted dispatch result cannot revert Received; logout/relogin/principal/workspace/private-demo/pageshow/focus/reconnect/delayed callback guards before cache/toast/nav. Later401/403/422/stale/rolledBack/notAdmitted/404/absence not original no-effect.
7. Track/quiesce actual late driver work before cleanup, fix/retest owner defects and bind real source-specific result/timing/resource/layer. Local restart or empty lookup isn't actual host/election/rewound restore-tail safety proof.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T009-AC-001 | Persisted original semantic identity: Actual received transfer, original receipt/dispatch replay and changed meaningful source/revision/ordered placement intent | Stable bounded accepted source/result/effect once under current authority, exact safe key conflict/no stored payload disclosure, current Received separate/no replay committed effects | AS-007-C03; AS-012-C04; V31-05 | P08-S02-T009-VERIFY-001 |
| P08-S02-T009-AC-002 | Actual driver/commit uncertainty: Genuine body/commit/response/evidence/budget/late-work faults | Only allowed definite-body or same-session commit recovery, no speculative fresh body/key after ambiguity, accepted result or honest unknown terminal=false and all late work owned | V31-06; V34-21; D31 profile | P08-S02-T009-VERIFY-002 |
| P08-S02-T009-AC-003 | Required minimal journal and lost body: Storage failure/capacity/corruption, close/reload loses complete receipt intent | Marker before request/no private payload, safe new-action block/read-only bounded recovery/explicit original-memory replay only; lost placements never reconstructed, no queue/new key/physical rereceive | D07/13/31; V31-16; V34-19 | P08-S02-T009-VERIFY-003 |
| P08-S02-T009-AC-004 | Acceptance/current access/view lifetime: Known accepted refresh failure, old dispatch replay/current Received, retired scope delayed response and reconnect | Accepted recorded first/current source truthful, no old DTO/cache/toast/nav/automatic mutation/false rollback/physical send-receive repeat; later denial doesn't settle original unknown | AS-010; AS-017-C07-C10; V34-19 | P08-S02-T009-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T009-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T009-AC-001; AS-007-C03; AS-012-C04; V31-05 | Real persisted API/replica/normal historical source/browser. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Stable bounded accepted source/result/effect once under current authority, exact safe key conflict/no stored payload disclosure, current Received separate/no replay committed effects | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T009-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T009-AC-002; V31-06; V34-21; D31 profile | Actual driver/session/fault/timing and primary-majority/current source evidence. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Only allowed definite-body or same-session commit recovery, no speculative fresh body/key after ambiguity, accepted result or honest unknown terminal=false and all late work owned | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T009-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T009-AC-003; D07/13/31; V31-16; V34-19 | Actual normal receipt browser/storage/network/API/result lookup. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Marker before request/no private payload, safe new-action block/read-only bounded recovery/explicit original-memory replay only; lost placements never reconstructed, no queue/new key/physical rereceive | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T009-VERIFY-004 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T009-AC-004; AS-010; AS-017-C07-C10; V34-19 | Actual current/retired browser epoch/network/source/result cases. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Accepted recorded first/current source truthful, no old DTO/cache/toast/nav/automatic mutation/false rollback/physical send-receive repeat; later denial doesn't settle original unknown | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T009; P08-S02-T009-AC-001, P08-S02-T009-AC-002, P08-S02-T009-AC-003, P08-S02-T009-AC-004; P08-S02-T009-VERIFY-001, P08-S02-T009-VERIFY-002, P08-S02-T009-VERIFY-003, P08-S02-T009-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | BR-023/025/027; NFR-007/008/014/016; AS-005; AS-007-C03; AS-012-C04; AS-017-C07-C10; V31-05/06/16; V34-19/21; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned qualify receipt and historical-leg original-intent recovery | P08-S02-T009-AC-001, P08-S02-T009-AC-002, P08-S02-T009-AC-003, P08-S02-T009-AC-004 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T010/T011 qualify current security and required actual screen matrix; no inherited generic coordinator/fixture proof replaces these receipt-specific tests. | NOT STARTED; no earned P08 runtime capability | P08-S02-T009; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T010

**Verify full receipt scope, Pro admission and fixed-demo privacy**

- [ ] P08-S02-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify actual full receipt/source/placement/positive-negative leg/history/result consumers under current private authority, proper source/destination parentage, current Pro for new actions and finite fixed-demo denial.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify full receipt scope, Pro admission and fixed-demo privacy | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | NFR-003/004/005; BR-020/024/026/027; AS-007-C05/C06; AS-010-C01-C06; AS-009-C06; V31-11/13 |
| Current versus later boundary | T011 current browser/AT and T012 coherent query/conservation remain required; actual public sample/provider/host/security release scope separate. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-003/004/005; BR-020/024/026/027; AS-007-C05/C06; AS-010-C01-C06; AS-009-C06; V31-11/13 | D12/13/16/21/24/25; D29 §§4/10/13/15-18; D30 §§3/11/13-15; D31 genuine current boundary; P08-V17 | Verify actual full receipt/source/placement/positive-negative leg/history/result consumers under current private authority, proper source/destination parentage, current Pro for new actions and finite fixed-demo denial. | P08-S02-T010-AC-001, P08-S02-T010-AC-002, P08-S02-T010-AC-003 | T011 current browser/AT and T012 coherent query/conservation remain required; actual public sample/provider/host/security release scope separate. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T003 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T004 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T005 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T006 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T008 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T009 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/; current auth/workspace/master/inventory/operation public collaborators | Actual normal source/action/read/result prerequisite | Current trusted workspace/parent/product/bin/source/leg/result security and genuine eligibility controls | Key/ID/bin code/client flag not authority |
| backend/tests/integration/; tests/e2e/ | Planned actual two-context/current plan/finite demo/lifecycle checks | Direct API/real source scope and actual current browser/cache/lookup consumers | No real credentials/private records or raw anomaly as positive proof |
| frontend/src/ current access/query/coordinator owners; transfers feature | Actual current private/demo epoch integration | Retire DTO/forms/selection/token/toast/nav/cache correctly, historical lookup still current-authorized | No private owner cookie elevating demo |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use isolated normal session/private contexts and actual sources; test foreign/wrong-parent source/transferLine/bin/product/placement/balance/movement/operation and aggregate/history/result joins, safe exact30 problem context/no foreign echo.
2. Test current expired/disabled/rotated membership/session, exact origin/CSRF and supported/unsupported methods/strict body/scalar/revisions. New receipt current Pro and eligible fixed active parents/metadata independent from accepted replay currently authorized history.
3. Verify real Pro positives; direct recognized Starter new mutations deny under30 without inventing normal one-active-warehouse unfinished transfer. Legacy Starter-with-unfinished policy/anomaly negative labeled, not normal positive fixture.
4. Fixed demo only explicit finite transfer GET/HEAD projections; recognized receive/cancel/edit/result mutations/guessed private selectors deny even owner cookie/CSRF. Normal synthetic test projection not full sample/publication qualification.
5. Contend current allowed parent/bin/product/plan/archive writers via genuine controls using only lawful normal orderings. Through unfinished state both warehouses and applicable selected source bins protected; destination BinSelect active/current, no source/foreign same-code fallback.
6. Use T008 lawful archive/downgrade/history for actual retained reads/result and fresh new gating; exercise private-demo/relogin/retired responses in real UI/current lookup without old source/DTO/toast/nav disclosure.
7. Fix actual related owner defects and record scope/target limits. Actual host HTTPS/proxy/cookie/native-host and full public sample composition remain P11/P13 qualification.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T010-AC-001 | Actual source/placement/leg/result/current scope: Two private contexts/current security plus foreign/wrong-parent IDs/joins/methods/body | Exact safe denial/status/context/no effect or leak; every source/child/leg/result/current query scoped and current session/origin/CSRF enforced, no key/flag authority | AS-010-C01-C06; AS-007-C05; D13/30 | P08-S02-T010-VERIFY-001 |
| P08-S02-T010-AC-002 | Current Pro and fixed-demo action boundary: Normal Pro full receipt; recognized Starter/demo request with owner cookie/CSRF/IDs | New mutations Pro gated, accepted historical current read/replay exception exact; demo writes/results never elevated/private data exposed, no fake normal Starter unfinished positive | AS-007-C06; AS-012-C03/C04; V31-13 | P08-S02-T010-VERIFY-002 |
| P08-S02-T010-AC-003 | Genuine eligibility and retired history: Legal parent/bin/master/control overlap and lawful archived history/current epoch transition | No stale/foreign/wrong parent accepted intake, controls/metadata revisions real; historical snapshots read under current auth/no retired DTO/form/token/cache/toast/nav, no original unknown rollback guess | BR-020/024; AS-009-C06; D07/13/31 | P08-S02-T010-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T010-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T010-AC-001; AS-010-C01-C06; AS-007-C05; D13/30 | Actual direct API/DB scoped reads and current browser/cache/lookup. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Exact safe denial/status/context/no effect or leak; every source/child/leg/result/current query scoped and current session/origin/CSRF enforced, no key/flag authority | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T010-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T010-AC-002; AS-007-C06; AS-012-C03/C04; V31-13 | Actual Pro/current plan/direct API/finite demo cases plus labeled policy anomaly where needed. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | New mutations Pro gated, accepted historical current read/replay exception exact; demo writes/results never elevated/private data exposed, no fake normal Starter unfinished positive | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T010-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T010-AC-003; BR-020/024; AS-009-C06; D07/13/31 | Real valid control contention/current API/browser/epoch/history evidence. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | No stale/foreign/wrong parent accepted intake, controls/metadata revisions real; historical snapshots read under current auth/no retired DTO/form/token/cache/toast/nav, no original unknown rollback guess | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T010; P08-S02-T010-AC-001, P08-S02-T010-AC-002, P08-S02-T010-AC-003; P08-S02-T010-VERIFY-001, P08-S02-T010-VERIFY-002, P08-S02-T010-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | NFR-003/004/005; BR-020/024/026/027; AS-007-C05/C06; AS-010-C01-C06; AS-009-C06; V31-11/13; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned verify full receipt scope, pro admission and fixed-demo privacy | P08-S02-T010-AC-001, P08-S02-T010-AC-002, P08-S02-T010-AC-003 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011 current browser/AT and T012 coherent query/conservation remain required; actual public sample/provider/host/security release scope separate. | NOT STARTED; no earned P08 runtime capability | P08-S02-T010; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T011

**Qualify current receipt and two-leg screens across the required UI matrix**

- [ ] P08-S02-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify actual In Transit/full destination placement/Received/two-leg history/normal downgrade/accepted-or-unknown flows across required current browser, keyboard, assistive, responsive and style settings.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify current receipt and two-leg screens across the required UI matrix | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | NFR-006/007/008/018; AS-017-C01/C06-C10; AS-007-C02; V34-11/19 |
| Current versus later boundary | T012/T013 consume current real screen evidence; full release-native/host/sample/global/restore remains separately earned. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/008/018; AS-017-C01/C06-C10; AS-007-C02; V34-11/19 | D08/26/27/28; D21 §§7/9-11; D34 current browser/AT/viewport/style matrix; P08-V19 | Verify actual In Transit/full destination placement/Received/two-leg history/normal downgrade/accepted-or-unknown flows across required current browser, keyboard, assistive, responsive and style settings. | P08-S02-T011-AC-001, P08-S02-T011-AC-002, P08-S02-T011-AC-003 | T012/T013 consume current real screen evidence; full release-native/host/sample/global/restore remains separately earned. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T003 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T005 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T006 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T008 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T009 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T010 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/transfers/; frontend/src/features/transfers/; shared form/status/dialog/token/component owners | Actual normal source/receive/history consumers required | Full bounded receipt/review/line/bin/error/status/focus/close/links/read behavior | No partial receipt UI/state or new design system |
| tests/e2e/; frontend/tests/; existing Evidence policy | Planned normal browser/native/manual/style/AT observations | Actual required target/screen/layer/context evidence | Static/DOM/screenshot not keyboard/AT/visual PASS |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Confirm actual current stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit per34 with run-owned normal sources and selected target versions; missing required current branch remains NOT RUN.
2. Exercise complete full-line/split/consolidate/bin-selected review, invalid/partial/damaged arrival, stale source/bin/dirty refetch, no-match/unavailable/accepted/accepted-refresh-failed/unknown/close/reload/history/normal downgraded read and fresh Pro restriction.
3. Run keyboard-only entire≤200 placement review, route/title/heading focus, names/order/dialog trap/return/Escape/Close, field/error-summary links, actionable disabled reasons and one live status announcement. Grouped/scrolling rows never hide required line.
4. Verify applicable320×800,390×844,768×1024,1024×768,1440×900; every changed screen390/1440, touch Chromium/WebKit390 portrait/landscape labeled emulation; all quantities/source/destination context/links reachable.
5. Perform actual NVDA+Edge, contrast,200% text zoom,320CSS reflow,text spacing,forced-colors/reduced-motion. Physical incomplete arrival remains unresolved, safe Close not cancel and unknown never directs repeated receiving/sending/new key.
6. Record actual per-screen/revision/browser/manual/native/emulated/AT/layer/expected-observed/limits and safe visual support, fix/rerun affected defects, no blanket P12 waiver or static/emulation-native substitution.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T011-AC-001 | Actual meaningful normal current flows: Normal full placement/receipt/history/downgrade and controlled read/action errors | Full context/review/line/bin/status/error/stale/accepted/unknown/safe close usable; no incomplete arrival false receipt or dirty refetch mutation, actual history/source links resolve | AS-017 current children; D21 §§7/11 | P08-S02-T011-VERIFY-001 |
| P08-S02-T011-AC-002 | Keyboard/AT complete review and outcome: Keyboard-only and actual NVDA+Edge full review/error/dialog/status/history | All bounded lines reachable, names/order/focus/error summaries/one announcement/return/close/recovery correct; no false rollback/physical repeat instruction | NFR-006; D08/27/28/34 | P08-S02-T011-VERIFY-002 |
| P08-S02-T011-AC-003 | Responsive/style/current target scope: Required applicable viewports/touch emulation/contrast/text/reflow/spacing/forced-colors/reduced-motion | No lost quantity/context/control/status/history link, actual target/layer recorded, missing current requirement open; emulation not physical device/native proof | AS-017-C06-C10; D34 | P08-S02-T011-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T011-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T011-AC-001; AS-017 current children; D21 §§7/11 | Actual normal required browser matrix/network/source assertions. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Full context/review/line/bin/status/error/stale/accepted/unknown/safe close usable; no incomplete arrival false receipt or dirty refetch mutation, actual history/source links resolve | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T011-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T011-AC-002; NFR-006; D08/27/28/34 | Actual keyboard/AT observations with supporting automation. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | All bounded lines reachable, names/order/focus/error summaries/one announcement/return/close/recovery correct; no false rollback/physical repeat instruction | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T011-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T011-AC-003; AS-017-C06-C10; D34 | Actual browser/native/manual/style and labeled emulation. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | No lost quantity/context/control/status/history link, actual target/layer recorded, missing current requirement open; emulation not physical device/native proof | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T011; P08-S02-T011-AC-001, P08-S02-T011-AC-002, P08-S02-T011-AC-003; P08-S02-T011-VERIFY-001, P08-S02-T011-VERIFY-002, P08-S02-T011-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | NFR-006/007/008/018; AS-017-C01/C06-C10; AS-007-C02; V34-11/19; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned qualify current receipt and two-leg screens across the required ui matrix | P08-S02-T011-AC-001, P08-S02-T011-AC-002, P08-S02-T011-AC-003 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T012/T013 consume current real screen evidence; full release-native/host/sample/global/restore remains separately earned. | NOT STARTED; no earned P08 runtime capability | P08-S02-T011; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T012

**Verify complete conservation, canonical identity and bounded coherent reads**

- [ ] P08-S02-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Independently reconcile full source/destination/physical/transit/R/accepted lineage, intake identity/freshness and selected bounded query workload using normal producers. Keep complete seed/count/report/native-host/restore qualification distinct.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify complete conservation, canonical identity and bounded coherent reads | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-002/003/004; BR-002/013/018/019/025; NFR-009/012/017; AS-007-C01-C05; V31-09 supporting; V34-13 |
| Current versus later boundary | T013 validates actual full phase/M4 contribution and downstream producer interfaces; later consumers earn their own full source/target/restore assertions. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-002/003/004; BR-002/013/018/019/025; NFR-009/012/017; AS-007-C01-C05; V31-09 supporting; V34-13 | D17/21/29/30/31 coherent observations/intake/firstUse; D34 independent oracle/workload; P08-V07/V08/V18 | Independently reconcile full source/destination/physical/transit/R/accepted lineage, intake identity/freshness and selected bounded query workload using normal producers. Keep complete seed/count/report/native-host/restore qualification distinct. | P08-S02-T012-AC-001, P08-S02-T012-AC-002, P08-S02-T012-AC-003, P08-S02-T012-AC-004 | T013 validates actual full phase/M4 contribution and downstream producer interfaces; later consumers earn their own full source/target/restore assertions. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T006 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T007 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T008 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T009 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T010 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| Actual normal P06 reservation producer for required R branches | before action | SourceR2 and existing destination R must be explained by full normal source-owned active commitments, not raw reserved number | NOT RUN for P08 normal R branches | Independent no-R/component case is different scope; no new blanket phase dependency but missing current branch stays open | Continue independently ready procedures, no fabricated positive R/stock/Received proof |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/; tests/fixtures/; backend/tests/support/ | Planned independent literal normal source/stock/result oracles | Full coherent physical sums/active commitments/per-product H+transit and tuple/firstUse | No production reducer/current page/independent panels as oracle |
| backend/src/modules/transfers/transfers.queries.ts; transfers.mapper.ts; canonical inventory/plan/current readers | Actual normal source/history consumers required | Exact finite TransferQuery/metadata/index/deadline/observation and immutable snapshot assertions | No new dispatch sort/view/export/extra counter |
| Actual P06 normal reservation and other normal intake producers for applicable fixtures | Capability before specific integrated branch only | SourceR2/destination existing R preserved, legal unrelated current stock change during review | No orphan R/no-R substitute/new blanket phase prerequisite |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Create actual normal source12/R2/destination3 fixture and full5 dispatch then receipt. Independent coherent snapshots assert12+3=15 initially,7+3+5=15 in transit,7+8+0=15 after full receipt; sourceR2 unchanged, destinationR0 oracle and distinct existing-destination-R branch preserved.
2. Verify H equals complete signed physical contribution sum per canonical balance, R complete active source-owned commitments, each dispatch source allocation/receipt placement/leg/counterpart/stamp/operation explains effects once; no duplicate inbound/outbound/unlike-unit total/repair/page sum.
3. Qualify split/consolidation/multi-product placement, source already0/later legitimate source activity, destination legitimate H/freshness change after review/BinSelect metadata unchanged, absent→first positive tuple/shared intake and later zero history where actual producer exists. Preserve firstUse/unit/currency/row identity, no obsolete destination-stock fence/source redispatch.
4. Measure exact normalized reference/status/product/source/dest/created interval/created-at-desc stableID/default25/max100/full metadata/empty out-of-range/finite100-line200-leg detail at selected representative workload/deadline/index plan; one composite response coherent primary snapshot, pages/panels new observations.
5. Inject normal posting between internal reads to prove coherent rows/counts/source/plan/transit/context; required query failure unavailable, not zero/resolved/safe-to-archive/partial successful report.
6. Record actual source/target/revision/workload/procedure/independent expected-observed/results/limits and fix/rerun related defects. Missing real R/current layer remains open; no global AS family from component/no-R/static check.
7. Keep actual count snapshot/floor/generation/transfer-versus-count P09/P12, full34accepted30movement seed/rerun/P11-P12, final report/export/P10 and actual host/custody/restore/lost-tail/P13 distinctly unqualified.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T012-AC-001 | Full independent two-leg conservation: Normal source12/R2/dest3 complete5 and independent replay/cancel branches | Literal15 conserved through H+transit, source7/R2,dest8/transit0 after receipt, H physical sum/R active commitments and source/leg/result IDs exact; no double count/repair/helper oracle | AS-007-C01/C02/C03; V34-13 | P08-S02-T012-VERIFY-001 |
| P08-S02-T012-AC-002 | Current canonical intake/freshness and reservations: Normal absent destination row/existing destination R/unrelated legal destination stock revision/source already0 fixtures | Canonical row/firstUse/unit/currency/freshness preserved, full H added/R unchanged/source no rededuction or A gate, metadata revision exact; no fake raw R/positive row proof | D21 §7.3; D31 §11; V31-09 supporting | P08-S02-T012-VERIFY-002 |
| P08-S02-T012-AC-003 | Measured coherent finite queries: Representative documented exact filters/pages/detail/history/plan/result workload and concurrent internal posting | Exact finite projection/meta/index/deadline/one-response snapshot measured, separate observations labeled, failed read unavailable not zero/transit resolved; no extra sort/queue/CSV | D29/30/31; NFR-009/017; P08-V18 | P08-S02-T012-VERIFY-003 |
| P08-S02-T012-AC-004 | True current versus global qualifier: Review all current evidence and remaining producer/layer map | Missing current R/target/owner guarantee not hidden; full seed/count/report/global/native-host/restore remain precise later owners, no phase-label/partial family/restart restored-tail claim | P08 §12; AS-016/018 applicable; protocol | P08-S02-T012-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T012-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T012-AC-001; AS-007-C01/C02/C03; V34-13 | Independent coherent real DB/API/browser source/current/physical/result snapshot. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Literal15 conserved through H+transit, source7/R2,dest8/transit0 after receipt, H physical sum/R active commitments and source/leg/result IDs exact; no double count/repair/helper oracle | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T012-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T012-AC-002; D21 §7.3; D31 §11; V31-09 supporting | Actual normal producer/current guard/identity/stock comparisons. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Canonical row/firstUse/unit/currency/freshness preserved, full H added/R unchanged/source no rededuction or A gate, metadata revision exact; no fake raw R/positive row proof | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T012-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T012-AC-003; D29/30/31; NFR-009/017; P08-V18 | Actual isolated query/plan/observation assertions at recorded data/limits. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Exact finite projection/meta/index/deadline/one-response snapshot measured, separate observations labeled, failed read unavailable not zero/transit resolved; no extra sort/queue/CSV | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T012-VERIFY-004 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T012-AC-004; P08 §12; AS-016/018 applicable; protocol | Actual source/task/evidence/traceability boundary review. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Missing current R/target/owner guarantee not hidden; full seed/count/report/global/native-host/restore remain precise later owners, no phase-label/partial family/restart restored-tail claim | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T012; P08-S02-T012-AC-001, P08-S02-T012-AC-002, P08-S02-T012-AC-003, P08-S02-T012-AC-004; P08-S02-T012-VERIFY-001, P08-S02-T012-VERIFY-002, P08-S02-T012-VERIFY-003, P08-S02-T012-VERIFY-004 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | FR-TRF-002/003/004; BR-002/013/018/019/025; NFR-009/012/017; AS-007-C01-C05; V31-09 supporting; V34-13; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned verify complete conservation, canonical identity and bounded coherent reads | P08-S02-T012-AC-001, P08-S02-T012-AC-002, P08-S02-T012-AC-003, P08-S02-T012-AC-004 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T013 validates actual full phase/M4 contribution and downstream producer interfaces; later consumers earn their own full source/target/restore assertions. | NOT STARTED; no earned P08 runtime capability | P08-S02-T012; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T013

**Validate both P08 sprints and downstream transfer interfaces**

- [ ] P08-S02-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Validate actual S01/S02 outcomes and required phase exits with normal producer evidence before handing full transfers to count/report/plan/sample/system/operations consumers. P08 is one contributor to M4, not completion of P09/P10 or release.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Validate both P08 sprints and downstream transfer interfaces | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | FR-TRF-001-004; BR-002/013/014/021-024/026/027; NFR-009/018; AS-007; AS-018-C07 |
| Current versus later boundary | T014 closes actual owning records only after current required gates agree; downstream tasks remain separately authorized and dependency-ready. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-001-004; BR-002/013/014/021-024/026/027; NFR-009/018; AS-007; AS-018-C07 | P08 §§8-12; master §7.9; central M4/P10-S01 dependencies; D21/24/29-32/34/37; actual S01-T002/T013/T014 | Validate actual S01/S02 outcomes and required phase exits with normal producer evidence before handing full transfers to count/report/plan/sample/system/operations consumers. P08 is one contributor to M4, not completion of P09/P10 or release. | P08-S02-T013-AC-001, P08-S02-T013-AC-002, P08-S02-T013-AC-003 | T014 closes actual owning records only after current required gates agree; downstream tasks remain separately authorized and dependency-ready. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T007 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T008 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T009 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T010 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T011 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| P08-S02-T012 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Both P08 sprint files/current source/API/UI/test owners | Actual required outcomes/evidence, not authored plans | Complete Draft/manual plan/cancel/source dispatch/full receipt/two-leg history/current controls/recovery | No duplicate stock/plan/transit model |
| Parent00_Phase_Plan.md; existing phase/evidence/handoff/traceability owners | Existing records; actual implementation updates later | Every required current phase gate/child/remaining branch and actual next-ready capability | No sibling update by current authoring |
| Canonical transfer/inventory/current workspace/master/read/result public interfaces | Actual normal source/effect/identity facts required | Exact current source/leg/transit/freshness/unfinished/history/accepted interface for downstream | Unauthored actual external task associations UNBOUND |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual S01 owning dispatch-review closure/manual Draft/no-hold/cancel/current source/fault/Pro/marker/UI and S02 full intake/one-time/first row/end unfinished/normal downgrade/history/recovery/read/matrix evidence; every applicable current phase exit has independent assertion.
2. Verify exact full source/line/product/unit/warehouse/bin/allocation/balance/quantity/source revision and accepted dispatch/receipt/placement/movement/current plan/history/result interfaces agree with D29/30/31. Source/current/accepted history separation and original memory/lookup semantics remain intact.
3. Supply earned normal H/transit/current R/freshness/firstUse/negative-positive/plan/history facts to P09 counts/P10-S01 reports (also actual P05/P07/P09 inputs), P11/P12 canonical seed/demo/global and P13 operators.
4. Retain exact later count floor/review/normal stock interplay/report/export/full34accepted30movements/global/browser-release/actual provider/proxy/election/native-host/custody/coherent restore/accepted omitted-tail obligations; no future consumer PASS self-dependency.
5. Record current real source/results/revision/target/limits and precise next authorized dependency-ready consumer or UNBOUND association; current required gap blocks claimed phase handoff, future receipt examples not implementation proof.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T013-AC-001 | Actual complete current P08: Compare actual S01/S02 code/consumers/results against required P08 exits | Full manual Draft/cancel/two-leg/current plan/negative-positive/history/fault/recovery/security/query/UX and owner reconciliation agree with real evidence, required current FAIL/NOT RUN blocks handoff | P08-EXIT-001-022; FR-TRF-001-004 | P08-S02-T013-VERIFY-001 |
| P08-S02-T013-AC-002 | Earned downstream normal interfaces: Inspect actual source/current leg/transit/stock/plan/history/accepted public boundaries | Canonical stable source facts usable by exact consuming owner with proof, no duplicate engine/new universal prerequisite or future-PASS cycle; unqualified later branches explicit | P08-GATE-009; P08 §12; central P10-S01 | P08-S02-T013-VERIFY-002 |
| P08-S02-T013-AC-003 | Phase/M4/global distinction: Reconcile current requirement/AS/phase/milestone scope and next task | P08 contribution only, P09/P10/full M4/global/seed/host/restore/release separately earned; unauthored external task UNBOUND and exact next action recorded | NFR-018; AS-018-C07; protocol/D37 | P08-S02-T013-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T013-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T013-AC-001; P08-EXIT-001-022; FR-TRF-001-004 | Actual source/API/UI/replica/task/phase/evidence consistency review. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Full manual Draft/cancel/two-leg/current plan/negative-positive/history/fault/recovery/security/query/UX and owner reconciliation agree with real evidence, required current FAIL/NOT RUN blocks handoff | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T013-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T013-AC-002; P08-GATE-009; P08 §12; central P10-S01 | Actual interface/source/evidence and remaining-owner review. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Canonical stable source facts usable by exact consuming owner with proof, no duplicate engine/new universal prerequisite or future-PASS cycle; unqualified later branches explicit | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T013-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T013-AC-003; NFR-018; AS-018-C07; protocol/D37 | Actual current cross-record/source/result review. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | P08 contribution only, P09/P10/full M4/global/seed/host/restore/release separately earned; unauthored external task UNBOUND and exact next action recorded | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T013; P08-S02-T013-AC-001, P08-S02-T013-AC-002, P08-S02-T013-AC-003; P08-S02-T013-VERIFY-001, P08-S02-T013-VERIFY-002, P08-S02-T013-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | FR-TRF-001-004; BR-002/013/014/021-024/026/027; NFR-009/018; AS-007; AS-018-C07; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned validate both p08 sprints and downstream transfer interfaces | P08-S02-T013-AC-001, P08-S02-T013-AC-002, P08-S02-T013-AC-003 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T014 closes actual owning records only after current required gates agree; downstream tasks remain separately authorized and dependency-ready. | NOT STARTED; no earned P08 runtime capability | P08-S02-T013; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P08-S02-T014

**Reconcile both sprints, phase acceptance and resumable records**

- [ ] P08-S02-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile actual full P08 task/phase/contract/check/evidence/traceability/progress/handoff state and precise remaining downstream work. Current one-file authoring defines tasks only and updates no sibling or operational record.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile both sprints, phase acceptance and resumable records | Complete bounded actual outcome/consumers above, exact ordered steps and independent assertions below. | NFR-018; AS-018-C07; FR-TRF-001-004 current contribution; P08-EXIT-002-006 |
| Current versus later boundary | Continue only actual authorized next-phase/task work with its real prerequisites; this document request creates only S02 and executes/updates nothing else. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title feature extension |
| This authoring request | Planned definition only, no assignment/run/source/sibling/evidence/control action | Root AGENTS one-file scope; protocol/template |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-TRF-001-004 current contribution; P08-EXIT-002-006 | Agent protocol; D37 §14; Evidence README; P08 §§8-12; sprint/task record ownership | Reconcile actual full P08 task/phase/contract/check/evidence/traceability/progress/handoff state and precise remaining downstream work. Current one-file authoring defines tasks only and updates no sibling or operational record. | P08-S02-T014-AC-001, P08-S02-T014-AC-002, P08-S02-T014-AC-003 | Continue only actual authorized next-phase/task work with its real prerequisites; this document request creates only S02 and executes/updates nothing else. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-T013 | entry | Actual defined bounded producer/interface and applicable independent evidence, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/results and declared remaining scope | Start only actual authorized ready outcome; one active task per agent |
| Actual P08-S01 normal source and consumed P04/P02/P03 services | entry | Central normal owner-reconciled dispatch/source/negative/plan/accepted/current lookup handoff; canonical intake/current owner/session/CSRF/Pro/master/parent controls | NONE RECORDED for normal P08 producer; authored S01 tasks NOT STARTED | Verify actual S01-T002/T013/T014/source/target/results, foundation presence insufficient | No raw InTransit/H/R/positive/accepted source or duplicate engine/future billing UI gate |
| This task's assigned current assertions and actual records | exit | Entire scoped implementation/actual consumers/required independent checks/evidence/records agree, exact later qualifiers open | NOT RUN; no execution/evidence | No future own-PASS prerequisite before writing ready producer/procedure, no current missing gap hidden | Record actual result/limits and preserve original unresolved business identity |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Both P08 sprint records and parent00_Phase_Plan.md | Existing S01/phase, this S02 authored now | Actual sole task controls/index/sprint exits and all required phase gates reconcile during implementation | No DONE from document creation |
| Documents/Implementation/PROGRESS.md; HANDOFF.md; BLOCKERS_AND_OPEN_QUESTIONS.md; DECISIONS_LOG.md | Existing owners, preserve unrelated current changes | Actual context/results/uncertain intent/gaps/owner resolution/exact next ready action | No duplicate tracker/extra authoring now |
| Documents/37_Requirements_Traceability_Matrix.md; Documents/Implementation/Evidence/ | Existing mapping/policy; P08 runtime evidence absent at authoring | Actual task/AC/VERIFY/AS/V/source/result/environment/date/expected-observed/limits/artifact bindings | No invented run/URL/task/commit or private key/payload/digest |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual both-sprint states/checkboxes and independent required source/API/replica/driver/Pro/archive/reserved/first-row/browser/AT/query/owner-reconciliation results; preserve failure history and current required NOT RUN/unknown gap.
2. Bind real owning requirements/children/tasks/AC/procedures/V/source/results/evidence with recorded revision/environment/date/expected/observed/limits. Keep credentials/session/CSRF/private payload/keys/digests out of ordinary evidence; sanitized synthetic quantity oracles retained.
3. Reconcile current S01/S02/index/exits/all required phase gates with source contracts/document37/PROGRESS, preserving genuine P00/P01/P07/user work. Earlier absence/UNBOUND text historical, not reset or completion authority.
4. Record actual owner resolution/material remaining question/resource gap in existing decisions/blockers; resolved C32-01 incoming source not reopened. Exact P09/P10/P11/P12/P13 remaining associations/layers preserved.
5. Update existing HANDOFF with actual active/completed task/branch/worktree/revision/change context, implementation/checks/evidence, unresolved original intent/blockers and precise next authorized ready task/capability or UNBOUND association.
6. Only mark S02/P08 DONE when all current required implementation/consumer/independent verification/evidence/records agree. P08 alone not full M4/report/sample/global/native-host/restore/release; current request performs none of those updates/actions.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S02-T014-AC-001 | Actual task/check/phase agreement: Review actual S01/S02 current tasks and all required phase exits | Every required current implementation/consumer/check real evidence passes, sole task controls/index/status agree; missing required source/reconciliation/R/target/outcome not hidden | P08-EXIT-001-022; sprint EXIT-001-004 | P08-S02-T014-VERIFY-001 |
| P08-S02-T014-AC-002 | True owning traceability/scope: Bind actual requirement/child/task/AC/check/result and current contract/phase/progress | All owners agree/preserve unrelated results, real context and exact current versus later/M4/global/release qualifiers recorded; no invented association | NFR-018; D37 §14; P08 §§9/12 | P08-S02-T014-VERIFY-002 |
| P08-S02-T014-AC-003 | Precise resumable handoff: End actual implementation session | Existing HANDOFF provides current context/checks/evidence/unknown/blockers/next authorized dependency-ready task or UNBOUND association, no future public/host/restore/completion claim | AS-018-C07; protocol | P08-S02-T014-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P08-S02-T014-VERIFY-001 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T014-AC-001; P08-EXIT-001-022; sprint EXIT-001-004 | Actual source/task/evidence/phase record consistency review. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Every required current implementation/consumer/check real evidence passes, sole task controls/index/status agree; missing required source/reconciliation/R/target/outcome not hidden | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T014-VERIFY-002 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T014-AC-002; NFR-018; D37 §14; P08 §§9/12 | Actual cross-record/source/evidence review. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | All owners agree/preserve unrelated results, real context and exact current versus later/M4/global/release qualifiers recorded; no invented association | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |
| P08-S02-T014-VERIFY-003 — PLANNED; inspect actual procedure/test/script/target before execution | P08-S02-T014-AC-003; AS-018-C07; protocol | Readback actual existing owners/artifact references. Use run-owned isolated synthetic context and required actual layer; content-only review no fabricated application run. | Existing HANDOFF provides current context/checks/evidence/unknown/blockers/next authorized dependency-ready task or UNBOUND association, no future public/host/restore/completion claim | NOT RUN | NONE RECORDED for P08; no actual run/revision/target/date invented | Verify actual prerequisite/independent result, missing current layer stays open; exact later owners per handoff. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section5 index | During actual authorized execution claim/update context/state/sole checkbox only after full scoped outcome | P08-S02-T014; P08-S02-T014-AC-001, P08-S02-T014-AC-002, P08-S02-T014-AC-003; P08-S02-T014-VERIFY-001, P08-S02-T014-VERIFY-002, P08-S02-T014-VERIFY-003 | NOT STARTED/Unassigned; no run/evidence |
| Parent P08 and existing PROGRESS.md | Record actual earned current scope/gates/results, preserve unrelated evidence/records | Actual source/consumer/assertion/result/revision/environment/artifact/limits; current versus later | Future actual execution only, no sibling update from authoring |
| Document37/affected owning contracts/DECISIONS_LOG/BLOCKERS | Bind real requirement/child/task/AC/procedure/V/result/evidence and exact source resolution or gap | NFR-018; AS-018-C07; FR-TRF-001-004 current contribution; P08-EXIT-002-006; cross-file actual links UNBOUND until really recorded | Retain FAIL/NOT RUN/unknown/limits, no invented decision/binding |
| Existing Evidence policy and HANDOFF.md | Safe actual procedure/expected/observed/result/context and exact resumable next action | Task-local actual proof and precise remaining/receiving owner below | NONE RECORDED; no additional artifact/control generated now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No P08 task assigned/executed; no actual task branch/run/target recorded | Planned reconcile both sprints, phase acceptance and resumable records | P08-S02-T014-AC-001, P08-S02-T014-AC-002, P08-S02-T014-AC-003 | Acceptance above planned, no actual runtime observation | NOT RUN | NONE RECORDED; inspect actual source/prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Continue only actual authorized next-phase/task work with its real prerequisites; this document request creates only S02 and executes/updates nothing else. | NOT STARTED; no earned P08 runtime capability | P08-S02-T014; exact task owning sources in §2 | Current required task assertions/checks NOT RUN, explicit later source/global/host/restore not qualified | Perform actual next authorized ready task/capability; preserve original unresolved action identity |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P08-S02-INTEGRATION-001 — exact real consumed source and contracts | T001/T002; S01-T002/T013/T014; P08-GATE-003; P08-V01/V07 | Actual safe normal S01 dispatch/negative leg/source/current Pro/owner-review closure and exact full every-line BinSelect receipt/no client placement ID/schema/identity/index contract | Real source/owner guarantee ready for intake, strict finite100-line200-placement contracts/export/model agree, no fake source or new review field/receipt model/counter | NOT RUN | NONE RECORDED; source model/plan/schema pass not operational handoff |
| P08-S02-INTEGRATION-002 — unavailable transit/complete current read | T003/T006; BR-002/014; AS-007-C01/C04; P08-V06/V18 | Normal full dispatch, later legal source stock changes, fixed-destination selectors/exact queries and read error/physical exception | Full immutable transit unavailable both sides, current stocks separately observed; finite correct filters/meta/context/no double count/read side effect/failed-read zero/partial damaged false receipt | NOT RUN | NONE RECORDED; Received/two-leg actual branch normal T004 producer |
| P08-S02-INTEGRATION-003 — complete guarded destination intake | T004/T005/T006/T012; AS-007-C02/C05; V31-08; P08-V07/V08 | Normal source12/R2/dest3 dispatch5→full fixed-destination receipt; split/consolidate/multi-product/absent tuple/existing destination R/source already0 and legitimate later stock revision | Source7/R2 unchanged,dest8/transit0,total15; full positive placements/effects/Received/ended unfinished/accepted identity once, R preserved/no old stock fence/source redispatch | NOT RUN | NONE RECORDED; actual normal source/commitments, no orphan R/positive raw row/no-R substitute |
| P08-S02-INTEGRATION-004 — first request actual safe consumer | T005/T009; SG-04; P08-GATE-005/006; P08-V16 | Actual normal full placement/source/API/result/detail/lookup/journal/current-security/outcome before enabled receipt, dirty/refetch/stale/error/close/refresh loss | Complete exact original memory intent/revision/key/current bin metadata, marker before network/no queue, acceptance before refresh and honest unknown/current source; no placeholder success/new key/physical rereceive | NOT RUN | NONE RECORDED; producer develops first in isolated owned composition, no future-PASS self-cycle |
| P08-S02-INTEGRATION-005 — real write-fault all-or-nothing | T007; BR-021; V31-01; V34-21; P08-V10 | Real replica after every applicable genuine control/use/first-row/first-later H/source/placement/movement/accepted write and before commit | Definite abort no tentative receipt fact, earlier accepted dispatch/H/transit/locks retained, no partial later-line intake or cleanup repair | NOT RUN | NONE RECORDED; required persistence failure unlike response/diagnostic failure after known commit |
| P08-S02-INTEGRATION-006 — duplicate receipt/canonical first-row contention | T007; V31-05/08/09 relevant; V34-21; P08-V09/V11 | Same/fresh-key single-source full receipt A-first/B-first/true overlap; distinct real transfers/intakes→same absent tuple, barriers before genuine control,≥10 fresh critical overlaps | One full source action/effect set, old-key stable/new-key deny/no alias; one canonical row/legal summed different-source H/firstUse/R/source identity, no skipped duplicate remainder | NOT RUN | NONE RECORDED; source/state/control impossibilities not valid race fixture |
| P08-S02-INTEGRATION-007 — genuine unfinished/normal archive/downgrade/history | T008; AS-011-C05; AS-012-C01-C06; AS-009-C03/C06; V31-12; P08-V12/V13 | Source5/R0/dest0 normal Pro2 parents/full dispatch→source0(transit/archive block)→full receive→lawful eligible empty source archive→one-active/zero-unfinished guarded Starter, old original keys/current context | Finish source/intake/canonical plan facts atomic, legal downgrade/history dispatch+receipt replay/no extra stock/old InTransit overwrite, new Starter writes deny; reachable/all blocker checks and labeled unfinished-only anomaly | NOT RUN | NONE RECORDED; don't archive nonempty AS-007 source7/R2 or invent normal one-parent unfinished transfer |
| P08-S02-INTEGRATION-008 — original semantic identity/commit/client lifetimes | T009; AS-005; AS-007-C03; AS-012-C04; V31-05/06/16; V34-19/21; P08-V15/V16 | Real accepted receipt/historical dispatch key/source/ordered placement digest/preflight/recheck/primary majority/driver body-vs-commit/response/refresh/evidence loss, marker/capacity/close/reload/epoch/offline | Stable original result or honest unknown, bounded selected runner/read-only lookup/current-auth surviving-body explicit replay, no rebuilt command/new key/queued intake/false rollback/physical resend-receive; late resources owned | NOT RUN | NONE RECORDED; local restart/missing lookup not real host/election/restore-tail proof |
| P08-S02-INTEGRATION-009 — current security/Pro/finite demo | T010; AS-007-C05/C06; AS-010-C01-C06; V31-11/13; P08-V17 | Two synthetic private contexts/current session/origin/CSRF/foreign line/bin/placement/leg/result/metadata; actual Pro positive/recognized Starter denial/fixed demo owner-cookie mutation | Exact current trusted scope/parent/control/no key/flag authority, finite demo reads/denied mutation/result/no private or retired DTO/toast/nav/cache disclosure; no fake normal Starter unfinished positive | NOT RUN | NONE RECORDED; full sample/publication/provider/proxy/cookie/native target qualification later |
| P08-S02-INTEGRATION-010 — actual full current UI and coherent query/conservation | T011/T012; AS-007/017 applicable; V34-13; P08-V08/V18/V19 | D34 current Windows3/Playwright3 engines/keyboard/NVDA+Edge/styles/viewports/touch emulation plus normal source/negative-positive/R/full H+transit/query/index/observation workload | Every full review/state/link/status/close/error/focus accessible and real,47 local ACs never inferred from screenshot; literal15 conserved, finite exact query/meta/deadline coherent/no helper/page totals/double transit or failed-read zero | NOT RUN | NONE RECORDED; required missing current layer/R source stays open, automation/native/manual/emulation distinguished |
| P08-S02-INTEGRATION-011 — actual two-sprint/phase/downstream agreement | T013/T014; AS-018-C07; P08-EXIT-001-022 | Actual S01/S02 source/contracts/consumers/owner-resolution/current required results/evidence/phase/progress/traceability/HANDOFF and exact next consumer | Current full P08 earned and records agree, M4/P09/P10/full seed/global/native-host/custody/restore/release not inferred; unauthored task UNBOUND and exact remaining source/layer | NOT RUN | NONE RECORDED; no sibling update/execution from task authoring |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P08-S02-EXIT-001 | Actual unavailable transit/full destination placement/intake/Received/two-leg history work on normal protected source/API/UI with unchanged source/R and destination positive once, current Pro/end unfinished/normal downgrade/historical replay and required current verification; actual both-sprint P08 records agree while M4/global/host/restore remain distinct | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P08-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P08-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P08-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P08-S02-EXIT-005 | Normal owner-reconciled S01 source/negative/current handoff and strict full BinSelect/schema/model/identity/result/bounds available, no fake source/extra field/model/counter | T001/T002; INTEGRATION-001 | NONE RECORDED | NOT RUN | Complete actual consumed source and exact full receipt contract and bind real independent evidence |
| P08-S02-EXIT-006 | Full accepted immutable obligation shown unavailable at both sides with exact finite fixed-parent/current observation; incomplete/damaged arrival not falsely cleared or rerouted/cancelled | T003/T006; INTEGRATION-002 | NONE RECORDED | NOT RUN | Complete unavailable transit and full current reads and bind real independent evidence |
| P08-S02-EXIT-007 | Every full dispatched line/current valid placement/H addition/R unchanged/source unchanged, canonical first row/positive movements/Received/end unfinished/accepted once, all applicable failed receipt facts rollback preserving prior dispatch | T004/T007/T012; INTEGRATION-003/005 | NONE RECORDED | NOT RUN | Complete atomic complete current destination intake and bind real independent evidence |
| P08-S02-EXIT-008 | Actual full memory-only original review/source/API/result/detail/lookup/minimal marker/current security/outcome qualifies before enabled submit, no dirty rebase/partial/queued or duplicate physical receipt | T005/T009; INTEGRATION-004 | NONE RECORDED | NOT RUN | Complete actual complete receipt review/current safe admission and bind real independent evidence |
| P08-S02-EXIT-009 | Full independent source allocation/destination placement negative-positive/stamp/result lineage retained, current Received distinct from old accepted InTransit, caches/failed reads/recorded snapshots exact | T006/T008/T012; INTEGRATION-002/003/007 | NONE RECORDED | NOT RUN | Complete immutable two-leg history/current reader truth and bind real independent evidence |
| P08-S02-EXIT-010 | Actual required write/late-line failures and legally valid repeated source/canonical first tuple overlaps have one protected source action or legal summed distinct intake, no duplicate row/remainder skip/repair/R change | T007; INTEGRATION-005/006; V31-01/05/08/09 relevant | NONE RECORDED | NOT RUN | Complete real duplicate/first-row/intake fault and race proof and bind real independent evidence |
| P08-S02-EXIT-011 | Current planControlRevision/canonical unfinished/Pro and exactly-one/zero-unfinished legal path, all reachable blockers and labeled anomaly predicate, old dispatch+receipt readable/replay no effect/new Starter mutation denied | T008; INTEGRATION-007 | NONE RECORDED | NOT RUN | Complete genuine finishing/lawful archive/downgrade/old leg replay and bind real independent evidence |
| P08-S02-EXIT-012 | Exact semantic key/source/placements/preflight/recheck/majority/runner budgets/late work/minimal journal/body loss/epoch/close/no queue safe; no fresh body after ambiguity/new key/false rollback/physical repeat | T009; INTEGRATION-008 | NONE RECORDED | NOT RUN | Complete actual original-intent/driver/response/client recovery and bind real independent evidence |
| P08-S02-EXIT-013 | Actual auth/origin/CSRF/current eligible metadata/source/line/placement/leg/result joins scoped, current Pro/new-vs-history exception precise and owner-cookie demo writes/retired disclosures denied | T010; INTEGRATION-009 | NONE RECORDED | NOT RUN | Complete current private/parent/pro/fixed-demo security and bind real independent evidence |
| P08-S02-EXIT-014 | Actual complete screen/matrix/keyboard/AT/styles/current states and finite measured query/coherent independent full physical/R/H+transit oracles pass, exact missing current producer/layer not waived | T011/T012; INTEGRATION-010 | NONE RECORDED | NOT RUN | Complete required current browser/at/query/conservation evidence and bind real independent evidence |
| P08-S02-EXIT-015 | Both actual sprints/required phase exits/contracts/consumers/evidence/progress/traceability/HANDOFF agree with exact remaining owners; P08 not full M4/report/seed/global/native-host/restore/release | T013/T014; INTEGRATION-011 | NONE RECORDED | NOT RUN | Complete full p08 actual task/phase/record agreement and precise next handoff and bind real independent evidence |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| This requested sprint: 14 task blocks/47 local acceptance assertions | Authored planned definitions only, NOT STARTED/Unassigned/NOT RUN | Stable IDs/one unchecked task control each/acyclic staged dependencies/current exact coverage | This file, no application result |
| Exact full receipt/canonical source/placement/leg/result contracts | Planned integration/reuse of existing canonical model and actual S01 owner | T002; EXIT-005; exact D21/29/30/31 authority | NONE RECORDED for P08 operational proof |
| Normal current full destination intake/source finish/positive physical/accepted producer | Planned actual transfer/inventory/plan/Core current service | T004/T007-T010; every independent applicable effect/fault/identity/Pro check | NONE RECORDED; present model/Core not normal feature qualification |
| Actual unavailable transit/full placement/Received/two-leg/current history consumers | Planned documented routes/forms/query/coordinator/state | T003/T005/T006/T009/T011; real safe admission/lookup/outcome/current UX | NONE RECORDED; no placeholder positive intake/Received |
| Independent actual replica/API/race/driver/plan/archive/security/browser/AT/query/conservation evidence | Planned safe required actual procedures, inspect existing scripts/paths before runs | T007-T012; every current required assigned child/layer/exit | NONE RECORDED; no invented test run/artifact/revision/target |
| Actual full P08/traceability/progress/resumable downstream records | Future authorized implementation-session work only | T013/T014; EXIT-015; full actual phase and exact remaining later qualifiers | Cross-file actual bindings UNBOUND until really recorded; no sibling update now |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Actual S01/current source/platform owners | Normal complete source/dispatch/receipt/negative-positive/current plan/terminal/history/result interfaces with owner review guarantee closed, old accepted/current source distinct | T001-T012 actual source/effect/consumer evidence; D21/24/29-31 | All actual S01 prerequisite outcomes still needed; full P08 only with current required two-sprint/phase proof | Reconcile actual sources/results and owning contracts, no duplicate engine/transit/usage counter/history resnapshot |
| P09 counts/adjustments and P12 stock integration; external tasks UNBOUND | Real source H decrease/R unchanged,dest H increase/R unchanged, canonical tuple/firstUse/freshness/active reservations/positive-negative source effect | T007/T012 actual independent proof; D17/21/29/31 | Actual count capture/review/generation/floor/zero variance and normal transfer-intake/count contention NOT RUN | Use real source/current stock/control identities; no raw count/R/source/repair fixture to fill qualification |
| Planned P10-S01 and P10-S02; external tasks UNBOUND | Complete per-product unavailable transit once/received0/full source-destination/current warehouse/date/physical/history/unfinished facts | T003/T006/T012 actual evidence; central P10-S01 also actual P05-S02/P07-S02/P09-S02 | Final dashboard/low-stock/report/filter/query/export/full CSV bytes/Pro integration NOT RUN | Compose complete canonical matching facts/observations, not independent panel/page/helper/double transit/failed-read zeros |
| P11 full plans/demo/sample/public and P12 global; tasks UNBOUND | Normal canonical full transfer/receipt/cancel/manual source/accepted identity/finite readonly projections and current guards | T004-T012 actual scoped evidence; D13/21/24/25/29-32 | Full billing/usage/export/UI,34accepted30movements/seed rerun/private preservation/public captures/global complete scenarios NOT RUN | Use normal canonical services/exact manifest and verify before publication; no public write/reset/mock captured application evidence |
| P12 full-system/current release matrix; tasks UNBOUND | Actual complete AS-007 source/R/dest/transit/physical/first-row/history/recovery/normal downgrade and current browser/query oracles | T007-T014 actual results with revision/target/limits | Other source/count/report/full sample/global/native-host/restore/release branches not passed by local full transfer | Bind each child/assertion and exact remaining actual producer/layer, no partial family or P08-only M4 PASS |
| P13 actual native/deployment/operations/custody/backup/restore/release; tasks UNBOUND | Actual immutable dispatch/receipt/source/effect/key/result/current plan/control/bounded late-work/original-unknown semantics and safe evidence | Actual source-specific checks plus D34/35/36 | Actual provider/proxy/multi-member/native-host/custody/coherent restore/security/accepted omitted-tail/release NOT RUN | Establish authorized actual target/readiness then earn procedure; local restart/missing key/replay into rewound history not physical no-effect proof |
| Existing phase/progress/traceability/handoff owners | Actual S01/S02 task/AC/procedure/owner source/current result/environment and exact next-ready consumer scope | T013/T014; protocol/D37/Evidence guide | Authoring creates definitions only; external actual mappings UNBOUND until recorded and no global/release completion inference | During authorized execution synchronize actual existing owners and preserve unrelated foundation/P07/user changes |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Authored S01/foundation confused with actual safe producer | T001/ENTRY-003/004 | Verify real S01 normal source/dispatch/negative/accepted/Pro and owning T002 reconciliation, canonical intake/current guards | No raw InTransit/positive/accepted/model/checkbox/P01 PASS as normal receipt readiness; no sibling update now |
| Partial/source redispatch/obsolete destination-stock review guard | T003-T005 | Every dispatched line full valid fixed-destination BinSelect/current source; source already sent, current guarded destination intake | No source A rerun/second source deduction/R consumption/old balance fence/partial damaged fake receipt/reroute/reverse |
| Caller placement identity or separate receipt/progress store | T002/T004 | Exact30 input line/BinSelect/quantity, stable server placement/effect IDs, source-state-derived transit | No request placementId/token/full source override/extra receipt Draft/model/transit/usage counter |
| Incomplete arrival/after-dispatch destructive escape | T003/T005/T006 | Keep original full transit for investigation unless actual full valid receipt, correct unchanged source/recorded facts | No write-off/cancel/delete/short receipt/automatic arrival/new physical handling instruction after unknown |
| Required atomic failure/duplicate/first-row identity defect | T007 | Real same-session current controls/stock CAS/source/action/effect/balance constraints/all-or-nothing exact source set | No skipped duplicate row/remainder commit/stock repair/fake received fixture; prior dispatch retained on receipt abort |
| Impossible normal downgrade/archive/plan race fixture | T008 | Source5/R0 full receive then legal empty source archive→one active/zero unfinished; unfinished-only labeled policy/anomaly | No nonempty AS-007 source7/R2 archive or reachable normal one-parent unfinished Starter transfer/dual successful impossible orders |
| Historical accepted replay/current plan/read mistaken for new operation | T006/T008/T009 | Current authorization and accepted original identity before new Pro/state/master gates, recorded summary separate from current Received | No current cache rollback/extra physical/control/material effect/false new Pro denial, later denial not original unknown no-effect |
| Commit/response/body-loss/private epoch corruption | T005/T009/T010 | Exact runner budgets/commit-only ambiguity, minimal marker/frozen memory/read-only lookup/late work/current scope/no queue | No speculative fresh body/new key/rebuilt placement/retired DTO/toast/nav/physical rereceive/resend/false rollback |
| Current required normal R/replica/browser/AT/query target missing | T007-T012/current exits | Record exact missing current producer/layer/target/forecast and continue independently ready authorized work | No no-R/helper/component/mock/static/emulation-native substitute or blanket P12 waiver for required current branch |
| Phase/M4/global/seed/host/recovery scope inflated | T013/T014 | All current two-sprint/phase results real; M4 also P09/P10, full seed/report/global/actual host/custody/restore separate | No full family/global/release claim from task count/labels/current equal stock/local restart/old-prefix missing key |
| Source instructions/snapshots/concurrent work/report example | Baseline/T014/downstream | Source docs are requirements not execution authority, current actual evidence wins availability, preserve unrelated files; DEC-019 C32-01 resolved | Only requested S02 authored, no sibling cleanup/report correction/DB/test/commit/deploy/subagent action |
| Schedule/scope drift | All tasks/central schedule | 2/3/4 D063-D065 assumption with all assigned current acceptance, serialized ownership unchanged | No extra agent/provider/payment/carrier/valuation/partial receipt/reversal/automatic completion to meet forecast |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

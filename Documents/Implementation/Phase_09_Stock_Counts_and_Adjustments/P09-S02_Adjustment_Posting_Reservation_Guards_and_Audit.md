# P09-S02 - Adjustment posting, reservation guards and audit

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-08 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_09_Stock_Counts_and_Adjustments/P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md\
> Phase: P09\
> Milestone(s): M4 - Warehouse operations\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Complete real normal count posting from S01's saved Reviewed source: revalidate every snapshot and reservation floor, require the saved reason for any nonzero line, apply whole-count exact targets and immutable signed movements, and record genuine zero-variance completion, source/currency/use/accepted identity and safe recovery. Counts are included on both Starter and Pro.

The central estimate is **3 / 4 / 4 effort days (low/base/high), D070–D073**. P09 overall is **6 / 8 / 8, D066–D073**, with S01 **3 / 4 / 4, D066–D069**. M4 includes P08/P09/P10 at **16 / 22 / 25, D059–D080**. These are relative planning assumptions, not calendar commitments, measured velocity, per-task durations or staffing authorization. Reforecast the central schedule if justified; do not remove acceptance to fit the estimate.

This file defines **16 planned tasks and 49 local acceptance assertions**, all NOT STARTED/Unassigned; runtime checks are NOT RUN and execution/evidence NONE RECORDED. Only this requested document is generated. No application, test, sibling specification/control/evidence file or operational action is produced by authoring.

Notation: **H** = on hand, **R** = reserved, **A** = H − R. Balance business `revision` is stock freshness; internal `controlRevision`, count source `revision`, `snapshotGeneration` and operation key are distinct. **W** is a protected non-keyed write; **K** is a keyed posting. Only `count.post` is K in the count module. D22/D29/D30/D31 mean the linked owning documents below; short T004 references mean P09-S02-T004 unless explicitly prefixed S01.

Required observable sprint outcomes:

1. Consume real fixed one-bin S01 source: 1–100 selected distinct products, real durable line/balance identities, immutable initial/current captured snapshots, complete saved counted values/reason and exact new reviewed source revision/generation. No raw Reviewed source or schema-only prerequisite proof.
2. On new count.post, recheck current session/workspace/master/unit eligibility and every stored identity/revision/H/R under genuine same-session controls; complete all-line floor and reason check before whole success. Failed/stale/floor/integrity attempt makes no partial count adjustment.
3. Set every fixed H=counted and leave R/reservation records unchanged; genuinely increment each balance stock/control revision even zero variance, set firstUse only if null. Retain fixed initial/current-final source and review, Posted revision=review.reviewedRevision+1.
4. Emit exactly one signed countAdjustment movement per nonzero line; retain separate mixed-sign contributions even net zero. All-zero post has movementIds=[] but real source/freshness/use/currency/accepted evidence, no zero movement or no-op/source-only fence.
5. Integrate original accepted identity before new-command gates, independent action/source/effect constraints, immutable accepted result and current-authorized primary-majority lookup. Exact original replay changes no source/stock/control; fresh-key repeated source is not a new acceptance.
6. Complete actual Post count review/history/error/unknown UI and mandatory minimal pre-dispatch journal, frozen original Expected+generation/key, bounded read-only recovery/current epochs, no automatic mutation retry/queue/body reconstruction/new-key guess.
7. Qualify required real normal reserved-only/away-back/zero-overlap/floor/source/control/race/fault/driver/storage/current security/browser/AT/query oracles and exact used-zero/opening/unit/currency/history guards.
8. Reconcile actual current S01/S02/P09 exits and records with precise normal downstream count interfaces. P09 is a contribution to M4; full reports/sample/no-opening system sequence/global/native-host/multi-member/backup/restore/release each retain actual owner and limits.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Real source/stock/access readiness and exact contracts | Actual S01/P04/current P02/P03 interfaces, canonical count/post/result/error shapes | T001–T003; FR-CNT-003/004; D22/29–31 |
| Complete atomic nonzero/mixed/all-zero count.post | All fixed fresh lines/floors/reason, H target/R unchanged, genuine freshness/use/Posted/movements/currency/accepted last | T004; BR-005/015–018/021/024/025 |
| Immutable current/history/terminal/use consumers | Actual Posted/zero details, new correction, used-zero opening exclusion, unit/archive/currency provenance | T005; FR-CNT-004; BR-018/020/025 |
| Source-specific journal/current Post count UI | Real saved review, exact dispatch, blockers/stale/recount/accepted/unknown/status/invalidation/current access | T006/T007; SG-04; AS-017-C07–C10 |
| Independent safety qualification | Normal accepted identity/freshness/floor/source/stock races, every applicable write fault, driver/recovery/security/both-plan/demo | T008–T012; AS-008 children; V31/V34 applicable |
| Independent history/query/UI and earned phase handoff | Coherent contribution/commitment/source oracles, actual current workload/browser/AT, both-sprint current records and exact later owner | T013–T016; P09-V19–V22; NFR-018 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Rebuilding S01 capture/entry/review/recount/cancel | Consume/fix affected existing canonical owners only when needed for exact integration | [S01](P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md); its W actions do not gain durable keys/markers/replay |
| New stock engine/floor reader/transaction runner/audit/event collection | Reuse existing canonical owners and S01 floor reader; required audit is typed source stamps/movements/accepted evidence | D04/22/29/31; no duplicate cache or counter |
| Count campaign/blind counts/freeze/approval role/barcode/sensor/cost valuation/returns | Deferred/unselected POC scope | D11/22; owner-recorded fixed one bin/selected products/whole units, no partial count posting |
| Standalone count CSV/import/PDF or new browser action routes | Reports/export and route ownership remain their specs | D23/28/30; no /app/counts/:id/post/recount/cancel page invented |
| Whole report/export/sample/publication/full system/native/provider/recovery release | Actual later P10/P11/P12/P13 consumers/targets still required | No full seed manifest/private preservation/captures/global/multi-member/backup/restore/release PASS from count evidence |
| Full no-opening proposal sequence before its actual prefix exists | Run normal integrated F34-01 when ready, otherwise precise P12 full-system assertion remains open | T013; P09-V21; no raw prefix/opening substitute/new universal entry gate |
| Other files and execution now | Outside this one-file authoring request | No source/spec/control/evidence/test/config sibling write, build/browser/DB/operator/seed/reset/commit/deploy/subagent |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| Parent P09 §§4–12; master §7.10; schedule S01→S02 and SG-04 | Actual handoff and stage-specific source/accepted/current UI gates; central relative schedule | All tasks; no reversed/future-success development prerequisite |
| [22 — counts](../../22_Stock_Counts_and_Adjustments_Spec.md) §§4–11 | Fixed baseline/variance/review/recount/saved reason/floors/zero/terminal/current and uncertain outcome behavior | T001–T015 |
| [29 — model](../../29_Data_Model_Spec.md) §§4/7/11–13/15–17 | Exact source/review/generation/balance/firstUse/movement/accepted result and installed unique constraints | T002–T005/T008–T014 |
| [30 — API](../../30_API_Contract_Spec.md) §§2–6/11/13–15 | Closed Expected+snapshotGeneration, K header, finite count/floor/result/lookup/error/context/demo contract | T002–T014; input contains no quantities/reason override |
| [31 — consistency](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) §§4–8/12–17 | Genuine sequential controls, canonical digest, all-line post, real zero freshness, source/effect/key reconciliation, deadlines/driver/majority/unknown/current epoch | T003–T015 |
| [12 — workspace](../../12_Authentication_Workspace_and_Profile_Spec.md); [13 — isolation](../../13_Security_Privacy_and_Workspace_Isolation.md); [14 — catalog](../../14_Product_Catalog_Spec.md); [16 — bins](../../16_Warehouses_and_Bins_Spec.md); [17 — stock](../../17_Inventory_Balances_Movements_and_Audit_Spec.md) | Current owner/master/unit/dependency/access, no currency-free fixture or zero-history reset; same canonical stock/current floors/history | T001/T004/T005/T009–T013 |
| [07 — state](../../07_State_Management_Architecture.md); [08 — UX](../../08_UI_UX_Guidelines.md); [26 — tokens](../../26_Design_Tokens.md); [27 — components](../../27_Shared_Component_Spec.md); [28 — screens](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Actual complete saved review/post/history/outcome/journal/cache/epoch/loading/keyboard/AT UX and exact browser/API separation | T006/T007/T010/T012/T014 |
| [32 — seed](../../32_Seed_Data_and_Demo_Dataset_Spec.md); [34 — verification](../../34_Testing_Strategy_and_Test_Data.md); [Evidence policy](../Evidence/README.md); D35/D36 | Real normal isolated fixtures/independent coherent oracles, actual layers/bounds/workloads/resources/quiescence; full seed/host/recovery scope separate | T001/T008–T016 |
| D02/D10/D11/[37 traceability](../../37_Requirements_Traceability_Matrix.md); protocol/current records | Individual requirements/child/assertion/result/evidence and current versus later ownership, exact record completion | T013–T016; no control update now |

Use the central P09-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-CNT-001/002 supporting; AS-008-C03/C04/C06; BR-015 | Real S01 fixed saved source/new ReviewStamp revision/gen/complete entries/floor interface; current source edit/recount/post consumers | T001–T004; T007/T009/T014/T015 | S01 owns normal capture/save/review/recount/cancel; actual deferred post/terminal integration closes here |
| FR-CNT-003; AS-008-C01/C06; BR-003/015/018/021 | Exact justified signed/mixed/zero-target/positive adjustment and full later-line rollback, original source/line/balance/provenance | T004-AC-001/003/004; T011/T013 | Full no-opening AS-001 system prefix conditional procedure T013/P12; no family-only PASS |
| FR-CNT-003; AS-008-C02; BR-016 | Current full floors/authorized allocation/order context; normal R=4 counted 3/0 deny, released R old snapshot remains stale until explicit whole recount | T004-AC-003; T007-AC-002; T009-AC-001; T012 | S01 shared floor reader reused; no failed-read as zero/visible-page sum or normal no-R substitute |
| FR-CNT-002/004; AS-008-C03/C04/C05; BR-015/017 | Actual reserved-only/away-back/zero-overlap durable freshness, no control-only false stock change; all-zero completed accepted/no movement | T004-AC-002; T009-AC-002/003; T013/T014 | Other full producer/failover/native layers remain explicit current or later owner as applicable |
| FR-CNT-004; BR-005/018/020/024/025; AS-009-C03/C06; AS-015-C03 supporting | Immutable Posted/Cancelled/new correction/zero identity/firstUse/exact opening/unit/archive and first-zero permanent currency source facts | T005-AC-001–003; T009/T011/T013 | Other-source/monetary/current-master writers independently qualified; no impossible currency-edit-wins count fixture |
| BR-021/022/023/025; AS-008-C06; NFR-005/012/014/016; V31-01/05/09/10 | Independent accepted-key/source-action/effect protections; real count source/stock overlaps/full faults/driver body-versus-commit and original accepted summary | T003/T004/T008–T011 | Local real topology scope recorded; actual multi-member/provider/native-host/custody/restore not inferred |
| NFR-003/004/007/008; AS-010-C01–C06; AS-017-C07–C10 | Both-plan current API/linked scope/demo/lookup privacy, exact minimal journal/storage/frozen intent/retired epoch/accepted-versus-unknown | T006/T007/T010/T012 | Full public sample/whole security/native session/host qualification actual later owners, no W source-key import |
| NFR-006/009/017/018; AS-017-C01; AS-018-C07; AS-001-C06/C07 contribution | Actual finite coherent current queries/workload/browser/AT/independent physical-history scope and real both-sprint phase/handoff records | T013–T016; P09-V19–V22 | Full reports/export/seed/no-opening whole prefix/global/host/restore/release retained separately until actual checks |


Parent verification ownership is explicit. These are planned task associations within this file; they do not edit the parent's historical UNBOUND rows or claim execution:

| Parent procedure / retained scope | Actual planned task owner in the two authored sprints | Current versus remaining assertion |
| --- | --- | --- |
| P09-V01/V03/V04 — capture, entry and saved review | S01 T002–T006; S02 T001/T002/T004/T007/T015 consume and qualify deferred posting interface | S01 normal capture/null-zero/review stays its owner; real post/terminal consumer integration here |
| P09-V02 — canonical absent row and first use | S01 T003/T008/T009; S02 T004/T005/T009/T011/T013 | Real capture/intake/cancel identity and exact opening guards; completed/post-zero/use effect integration here |
| P09-V05/V06 — freshness and control-only distinctions | S01 T007/T008; S02 T004/T007/T009/T013 | Actual reserved-only/away-back/zero-post stale and explicit whole recount; no metadata/source/control revision substitute |
| P09-V07/V08/V09 — signed target, reservation floors and zero post | S02 T004/T005/T007/T009/T011/T013 | Every signed/mixed/zero-target/all-zero/floor/reason/late-line branch and actual source/effect/use/currency proof |
| P09-V10/V11 — overlapping counts/source/other stock writers | S01 T009 source-only contribution; S02 T009/T010/T013 | Actual post contenders/stock freshness/floors/source revision/generation; each required normal producer and valid ordering |
| P09-V12 — required write faults | S01 T009 source-only contribution; S02 T011 with T004/T009/T010 | Every applicable actual balance/control/source/movement/lock/accepted/precommit stage; ambiguity distinct |
| P09-V13/V14 — accepted identity and driver/UI unknown recovery | S02 T003/T006–T008/T010/T012 | Normal signed/mixed/zero K source-specific protocol, exact journal/current lookup/storage/epoch/driver; no W replay imported |
| P09-V15/V16/V17 — non-keyed cancellation, terminal history, zero/opening and currency | S01 T007/T008/T010; S02 T005/T009–T011/T013 | Real terminal/correction/used-zero/first-post integration here; safe legacy cleanup explicitly anomaly, current source uncertainty retained |
| P09-V18/V19/V20 — access, bounded reads and current UI matrix | S01 T011/T012; S02 T007/T010/T012/T014 | Required current normal source/API/browser/query/native/AT/style scope each actual layer; no wholesale later waiver |
| P09-V21 — no-opening full proposal sequence | S02 T013 documents/executes earned prefix integration; P12 full-system procedure if prefix not yet actual | Actual final 29/+60−30−1 only with genuine complete normal prefix; missing full-prefix association explicit, no full AS-001 PASS |
| P09-V22 — actual phase/evidence/downstream records | S01 T014; S02 T015/T016 | Both-sprint current task/source/result/record agreement; exact report/full seed/global/native-host/restore remaining owners |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Repository/date/context | 2026-12-08 Asia/Calcutta; D:\POC\ERP; codex/p01-foundation-tooling; HEAD 4700413. Existing untracked P07/P08/P09 authoring preserved | No branch/commit/task execution by this request; recheck current context before implementation |
| Actual phase/S01 and target | P09 phase and S01 exist; S01 has 14 planned tasks/47 local assertions, NOT STARTED/NOT RUN. S02 absent before this request | Consume actual source/evidence when implemented, not authored task definitions; new S02's 16 tasks / 49 AC also planned |
| Actual foundation/source | Root/backend manifests, canonical stockCount/balance/reservation/movement/operation models and database Core/harness present; operational count contracts/routes/services and frontend count features not observed | No current owner/normal count/stock/security/API/UI capability inferred from models or scripts |
| Current HANDOFF/recorded scope | HANDOFF updated 2026-12-07: P00/P01 DONE local scope, ready authorized P02. P01 recorded pinned Docker replica setup/DEC-021 WDAC caveat and tests; no P09 execution | Read-only inspection, no rerun. Actual host/failover/backup/restore remains P13 qualification |
| Source semantics/authority | D22/29/30/31 and current S01 fixed/reviewed generation/real zero/opening/currency/key/non-key distinctions inspected; counts both private plans | No transfer Pro flag/pending audit ledger/fake zero history or scope extension |
| Existing unrelated files | 208 non-build tracked/untracked files snapshotted, including existing contracts tsbuildinfo; prior authoring and user results retained | Only requested S02 will be added; do not alter source/reference/control/test/evidence files or build artifacts |
| Historical record wording | Parent/S01 earlier absent/UNBOUND downstream snapshots are historical authoring context; DEC-019/C32-01 report source already resolved | Actual new local task definitions do not silently synchronize siblings or reopen unrelated report scope |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P09-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P09-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P09-S02-ENTRY-003 | Actual S01 real complete fresh saved Reviewed/current floor/source/control interface and P04 durable posting platform | S01 T013/T014; P04-S02/current P02/P03; P09-GATE-001/004 | Authoring/foundation only, no actual P09 proof | NOT RUN | T001 inspect exact producer/evidence; readiness work can assess absent runtime capability |
| P09-S02-ENTRY-004 | Safe actual normal R/order/stock/intake/opening/source fixtures and required replica/browser/AT resources | T001; D34/35; P09-GATE-006/007 | No P09 targets/run qualified by this request | NOT RUN | Per-assertion genuine source and safe isolation, no raw future state/component/no-R substitute |
| P09-S02-ENTRY-005 | Current source-specific accepted action/journal/current API/UI complete before enabled-form admission | T003/T004/T006/T007; SG-04/P09-GATE-005 | NOT RUN; earned before action/promotion, not future-entry PASS to implement own provider | NOT RUN | Build qualified isolated normal composition first; no enabled fake post or journal gap |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P09-S02-GATE-001 | entry | Actual S01 T013/T014 and P04/current P02/P03→runtime S02 | Real saved Reviewed/full fixed initial-current identity/H/R/revision/generation/reason/ReviewStamp source and scoped floor/access/control/coordinator | NOT RUN; S01 task definitions not evidence | T001 assess actual usable interfaces and exact missing capability |
| P09-S02-GATE-002 | before action | T002/T003→T004 complete body | Closed exact body/key/original digest/current security, canonical runner/session/constraints/accepted lookup | NOT RUN | Bounded adapter can develop without its future accepted PASS; T004 earns real body |
| P09-S02-GATE-003 | before action | Real saved source and current controls→new transaction | Every fixed snapshot/source/review/gen/masters/units/floor and saved reason valid; all-line whole target/effects/lock/accepted atomic | NOT RUN | No partial/clamp/release/client reason/current H plus old delta/no-op zero fence |
| P09-S02-GATE-004 | before action / promotion | T004 normal body + T006 provider→T007 source-specific Post count admission | Real source/API/result/lookup/mandatory marker/frozen Expected+generation/current epoch/outcome qualify SG-04 | NOT RUN | Producer development first; journal failure blocks new dispatch, no future verification self-cycle |
| P09-S02-GATE-005 | before action | Actual normal R/stock/intake/use/metadata writers→T009/T011/T013 | Reachable valid source provenance/exact zero/opening/currency predicates and genuine controls | NOT RUN | No raw R/fake Posted/otherwise-valid currency-edit-wins fixture, no blanket new earlier-phase gate |
| P09-S02-GATE-006 | exit | T008–T016→current S02/P09 earned acceptance | Required current normal independent identity/floor/freshness/fault/driver/journal/security/query/browser/AT/source/result records agree | NOT RUN | Required current FAIL/NOT RUN/unknown/target missing stays open; do not promote partial family PASS |
| P09-S02-GATE-007 | downstream | Earned S02 + actual P05-S02/P07-S02/P08-S02→P10-S01 | Real count/stock/movement/zero/accepted/currency/history facts plus other required normal source facts | NOT RUN; downstream task association UNBOUND | No report/sample future PASS to develop count producer, no missing consumer capability hidden |
| P09-S02-GATE-008 | downstream | Actual current source evidence→P11/P12/P13 full integration/operations | Exact full seed/no-opening system/global/native/multi-member/provider/backup/restore remaining checks | NOT RUN | Bind actual later task/target/procedure, no local/helper/static substitution |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P09-S02-T001](#p09-s02-t001) | Verify the real reviewed-source and posting-platform handoff | Readiness assessment; no future readiness PASS assumed | Unassigned; NOT STARTED | FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07 |
| [P09-S02-T002](#p09-s02-t002) | Integrate the exact count-post input, persisted effects and result contracts | P09-S02-T001 | Unassigned; NOT STARTED | FR-CNT-003/004; BR-003/015/016/017/018/023/024/025; NFR-004 |
| [P09-S02-T003](#p09-s02-t003) | Bind count.post to the shared command and scoped lookup coordinator | P09-S02-T002 | Unassigned; NOT STARTED | FR-CNT-003/004; BR-021/023/025; NFR-003/005/014/016; AS-008-C06 |
| [P09-S02-T004](#p09-s02-t004) | Implement the complete atomic whole-count posting transaction | P09-S02-T003 | Unassigned; NOT STARTED | FR-CNT-003/004; BR-003/005/015/016/017/018/021/022/024/025; AS-008-C01/C02/C05/C06 |
| [P09-S02-T005](#p09-s02-t005) | Integrate Posted history, terminal guards and durable use boundaries | P09-S02-T004 | Unassigned; NOT STARTED | FR-CNT-004; BR-005/017/018/020/024/025; AS-008-C05/C06; AS-009-C03/C06 |
| [P09-S02-T006](#p09-s02-t006) | Integrate the source-specific pre-dispatch journal and recovery interface | P09-S02-T003, P09-S02-T004 | Unassigned; NOT STARTED | BR-023; NFR-007/008/014/016; AS-017-C07/C08/C09/C10; AS-008-C06 |
| [P09-S02-T007](#p09-s02-t007) | Deliver the real Post count review and accepted/blocked/unknown UI | P09-S02-T004, P09-S02-T005, P09-S02-T006 | Unassigned; NOT STARTED | FR-CNT-002/003/004; AS-008-C01/C02/C03/C05/C06; AS-017-C01/C07/C08/C09/C10; NFR-006/007/008 |
| [P09-S02-T008](#p09-s02-t008) | Prove original-key replay and independent source/effect uniqueness | P09-S02-T004, P09-S02-T005, P09-S02-T007 | Unassigned; NOT STARTED | BR-018/023/025; AS-008-C06; NFR-005/014/016 |
| [P09-S02-T009](#p09-s02-t009) | Qualify real freshness, floors and valid concurrent stock/source actions | P09-S02-T004, P09-S02-T005, P09-S02-T008 | Unassigned; NOT STARTED | BR-015/016/021/022/024/025; AS-008-C02/C03/C04/C05/C06; NFR-005/012 |
| [P09-S02-T010](#p09-s02-t010) | Qualify bounded driver commit, lost responses and current recovery lifetimes | P09-S02-T006, P09-S02-T007, P09-S02-T008, P09-S02-T009 | Unassigned; NOT STARTED | BR-023; NFR-005/007/008/014/016; AS-008-C06; AS-017-C07/C08/C09/C10 |
| [P09-S02-T011](#p09-s02-t011) | Prove complete rollback at every count-post write boundary | P09-S02-T004, P09-S02-T005, P09-S02-T009, P09-S02-T010 | Unassigned; NOT STARTED | BR-005/015/016/018/021/023/024/025; AS-008-C06; NFR-005/012 |
| [P09-S02-T012](#p09-s02-t012) | Verify both-plan posting, scoped floor/result reads and fixed-demo denial | P09-S02-T005, P09-S02-T007, P09-S02-T008, P09-S02-T010, P09-S02-T011 | Unassigned; NOT STARTED | BR-020/024; NFR-003/004/005; AS-010-C01/C02/C03/C04/C05/C06; AS-008-C02; V31-13 |
| [P09-S02-T013](#p09-s02-t013) | Reconcile independent count, commitment and physical-history oracles | P09-S02-T005, P09-S02-T008, P09-S02-T009, P09-S02-T010, P09-S02-T011, P09-S02-T012 | Unassigned; NOT STARTED | FR-CNT-001/002/003/004; BR-001/002/015/016/017/018/021/025; AS-008-C01/C02/C03/C04/C05/C06; AS-001-C06/C07 contribution |
| [P09-S02-T014](#p09-s02-t014) | Qualify current count screens, coherent reads and measured workload | P09-S02-T007, P09-S02-T009, P09-S02-T010, P09-S02-T011, P09-S02-T012, P09-S02-T013 | Unassigned; NOT STARTED | FR-CNT-004; NFR-006/007/008/009/012/017; AS-017-C01/C07/C08/C09/C10 |
| [P09-S02-T015](#p09-s02-t015) | Validate both-sprint phase exits and downstream count interfaces | P09-S02-T008, P09-S02-T009, P09-S02-T010, P09-S02-T011, P09-S02-T012, P09-S02-T013, P09-S02-T014 | Unassigned; NOT STARTED | FR-CNT-001/002/003/004; BR-015/016/017/018/023/025; NFR-018; AS-008-C01/C02/C03/C04/C05/C06; AS-018-C07 |
| [P09-S02-T016](#p09-s02-t016) | Reconcile task evidence, traceability and the resumable P09 handoff | P09-S02-T015 | Unassigned; NOT STARTED | NFR-018; AS-018-C07; FR-CNT-001/002/003/004 contribution |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P09-S02-T001

**Verify the real reviewed-source and posting-platform handoff**

- [ ] P09-S02-T001 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Establish the exact usable S01 reviewed-count, floor-reader and shared posting/access capabilities before runtime consumers. Assess missing prerequisites without treating planned source or model presence as execution proof.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Verify the real reviewed-source and posting-platform handoff | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07 | P09 §§4–7; master §7.10; central S01→S02; protocol; D22/29–31 | Real consumed interfaces; Safe per-assertion normal fixtures; Current/later result boundary | P09-S02-T001-AC-001; P09-S02-T001-AC-002; P09-S02-T001-AC-003 | T002 may refine exact contracts; runtime posting requires actual earned S01/P04/current access/master prerequisites. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry assessment | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| S01 tasks T003–T014 and actual source/evidence | Authored NOT STARTED; no normal P09 evidence | Verify fixed IDs, initial/current real balance snapshots, complete saved values/reason, review's new source revision/generation and current eligibility/floor reader | S02 consumes genuine S01, not raw Reviewed fixtures |
| backend/src/modules/counts/models/stockCount.model.ts; inventory models; infrastructure/database/ | Foundation models/Core present | Inspect current actual controls, coordinator, constraints, normal writers and lookup/projection APIs | No second transaction/balance/accepted engine |
| Existing manifests, HANDOFF/PROGRESS and Evidence policy | P01 local foundation recorded; P09 not executed | Map safe owned replica/session/browser/AT fixtures, scripts, budgets and exact missing normal producer | No private/deployed/destructive target inferred |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Inspect instructions, branch/worktree/status and actual task/phase/central schedule/protocol/current records; preserve unrelated authoring and foundation results.
2. Read actual S01 producer code/results rather than its task definitions: fixed scope/line identity, durable balance IDs, initial/current snapshot H/R/revision, generation, saved counted/reason, ReviewStamp.reviewedRevision=new reviewed source revision and current floor/eligibility.
3. Verify actual P04 coordinator/canonical V1 digest/named constraints/stock freshness/control/firstUse/currency/current lookup/read snapshot and relevant P02/P03 current owner/CSRF/master dependencies.
4. Map normal R=4/active allocation orders, reservation release, H-away-back, intake/opening and other stock-source contenders per assertion. No raw positive balance, orphan reservation, fake Reviewed/Posted/accepted source or blanket new P05–P08 gate.
5. Inspect owned target proof, resolved driver/runner behavior, actual test scripts and quiescent cleanup, current browser/AT resources. Record exact affected branch/resolution in existing owners during implementation; assessment itself needs no future PASS.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T001-AC-001 | Inspect actual source and producer evidence | Earned S01 reviewed source/floor/current control and P04 posting/lookup capabilities are identified, or exact missing dependency gates its runtime consumer; model/checkbox does not pass readiness | P09-GATE-001/004/006; S01 T013 | P09-S02-T001-VERIFY-001 |
| P09-S02-T001-AC-002 | Inspect actual targets, manifests and normal stock/commitment producers | Owned isolated replica/browser/AT resources and ordinary fixture provenance mapped; missing real R/source branch remains open and is not replaced by no-R/component proof | NFR-012; D34 §§4–5/9/13 | P09-S02-T001-VERIFY-002 |
| P09-S02-T001-AC-003 | Review current controls and foundation/local scope | P01/DEC-021 local results preserved, no P09 API/count/security/driver/browser/host/restore PASS inferred; precise next dependency-ready action | AS-018-C07; protocol | P09-S02-T001-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T001-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T001-AC-001; P09-GATE-001/004/006; S01 T013 | Read-only source/contract/evidence review. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Earned S01 reviewed source/floor/current control and P04 posting/lookup capabilities are identified, or exact missing dependency gates its runtime consumer; model/checkbox does not pass readiness | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T001-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T001-AC-002; NFR-012; D34 §§4–5/9/13 | Actual interface/target/fixture readiness review. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Owned isolated replica/browser/AT resources and ordinary fixture provenance mapped; missing real R/source branch remains open and is not replaced by no-R/component proof | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T001-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T001-AC-003; AS-018-C07; protocol | Actual records/context review. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | P01/DEC-021 local results preserved, no P09 API/count/security/driver/browser/host/restore PASS inferred; precise next dependency-ready action | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T001; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T001; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T001 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | P09 §§4–7; master §7.10; central S01→S02; protocol; D22/29–31; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T002 may refine exact contracts; runtime posting requires actual earned S01/P04/current access/master prerequisites. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T002

**Integrate the exact count-post input, persisted effects and result contracts**

- [ ] P09-S02-T002 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Bind the closed count.post command, canonical source/review/generation invariants, signed effect identity, accepted summary and safe errors across existing owners. Storage/wire authority remains D29/D30.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Integrate the exact count-post input, persisted effects and result contracts | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | FR-CNT-003/004; BR-003/015/016/017/018/023/024/025; NFR-004 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| FR-CNT-003/004; BR-003/015/016/017/018/023/024/025; NFR-004 | D22 §§6–10; D29 §§4/7/11–13/15–17; D30 §§2–6/11/13–15; D31 §§5/8/12/15–16 | Closed input and original semantic identity; Canonical source/effect/result constraints; No duplicate authority or plan restriction | P09-S02-T002-AC-001; P09-S02-T002-AC-002; P09-S02-T002-AC-003 | T003 composes shared K infrastructure; T004 supplies the complete real transactional count.post body. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry assessment | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T001 | entry | Verify the real reviewed-source and posting-platform handoff; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/counts/; common operation/problem exports and tests | Common scalars present; counts contracts planned/inspect S01 | Exact Expected+snapshotGeneration only; finite accepted/result/count/floor/problem DTOs | API and web share one strict schema |
| backend/src/modules/counts/models/stockCount.model.ts; inventory models; actual schema/index setup owner | Foundation models exist; installed constraints need verification | Review/Posted revision/generation, movement nonzero identity, action/source uniqueness and bounded BSON | Do not add mutable after-balances/event/audit store |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Use canonical revision/quantity strings and strict body/header/parser rules; route action=count.post, source.type=stockCount. Reject body entries/reason/snapshots/location/actor/expected-stock overrides and ambiguous duplicate JSON members.
2. Bind saved count entries/reason through original expectedRevision plus snapshotGeneration, not live digest reconstruction. Review generation must equal final generation, review.reviewedRevision equal reviewed source revision, Posted revision=review.reviewedRevision+1.
3. Integrate finite AcceptedOperation/OperationHistory/LookupResult and CountContext/FloorBlocker using exact D30; no key/digest/private payload/after-balance promise in public result.
4. Inspect actual validators and named uq_operations_action_key, uq_operations_single_source_action, uq_movements_source_effect, canonical tuple and count reference constraints; verify their actual filters/keys rather than index filenames alone.
5. Preserve canonical source/line/contribution identity, nullable result fields and arrays, safe scalar arithmetic/ranges and terminal count history. Both plans include counts; non-keyed S01 writes retain no key/ledger/marker.
6. Add meaningful strict contract/BSON/index/serialization boundary assertions; real normal command acceptance belongs to T004 and consumers T007/T008.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T002-AC-001 | Valid Expected+snapshotGeneration and invalid extra/duplicate/range/header cases | Exact closed canonical input; saved quantities/reason cannot be overridden, normalized semantic identity includes original revision/generation, safe typed validation | D30 §§2/11/13–14; D31 §5; AS-008-C06 | P09-S02-T002-VERIFY-001 |
| P09-S02-T002-AC-002 | Inspect affected actual BSON validators/indexes/result projection | Correct reviewed/Posted generation/revision, nonzero signed effects, independent action-key/source-action/source-line-effect protections and bounded accepted result with no fake zero movement | D29 §§11–13/15–17; BR-018/025 | P09-S02-T002-VERIFY-002 |
| P09-S02-T002-AC-003 | Consume exports/registry from actual counts/API/web owners | One canonical count/stock/operation owner; both plans, only count.post K and exact finite errors/lookup, no extra audit/event/progress store | D04; D22/28; D30/31 | P09-S02-T002-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T002-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T002-AC-001; D30 §§2/11/13–14; D31 §5; AS-008-C06 | Shared schema/parser/serialization boundary checks. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Exact closed canonical input; saved quantities/reason cannot be overridden, normalized semantic identity includes original revision/generation, safe typed validation | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T002-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T002-AC-002; D29 §§11–13/15–17; BR-018/025 | Isolated installed constraint/model/export inspection. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Correct reviewed/Posted generation/revision, nonzero signed effects, independent action-key/source-action/source-line-effect protections and bounded accepted result with no fake zero movement | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T002-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T002-AC-003; D04; D22/28; D30/31 | Actual exports/owner/contract consistency review. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | One canonical count/stock/operation owner; both plans, only count.post K and exact finite errors/lookup, no extra audit/event/progress store | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T002; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | FR-CNT-003/004; BR-003/015/016/017/018/023/024/025; NFR-004; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T002; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T002 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D22 §§6–10; D29 §§4/7/11–13/15–17; D30 §§2–6/11/13–15; D31 §§5/8/12/15–16; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T003 composes shared K infrastructure; T004 supplies the complete real transactional count.post body. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T003

**Bind count.post to the shared command and scoped lookup coordinator**

- [ ] P09-S02-T003 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Add the source-specific route/service adapter to the existing durable coordinator and current-authorized operation reads. This bounded provider does not claim an accepted count before T004's real body or an enabled form before T006/T007.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Bind count.post to the shared command and scoped lookup coordinator | Bounded coordinator adapter; normal body T004/current form T007 and real ambiguity T010 remain required | FR-CNT-003/004; BR-021/023/025; NFR-003/005/014/016; AS-008-C06 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| FR-CNT-003/004; BR-021/023/025; NFR-003/005/014/016; AS-008-C06 | D29 §13/15; D30 §§3/11/13–14; D31 §§4–7/15–16; SG-04 | Correct bounded provider; Replay/lookup ordering; Consumer integration ownership | P09-S02-T003-AC-001; P09-S02-T003-AC-002; P09-S02-T003-AC-003 | T004 earns real normal count acceptance; T008 verifies original-key/fresh-key behavior, T010 actual driver and browser ambiguity. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T002 | entry | Integrate the exact count-post input, persisted effects and result contracts; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| This task's complete provider and actual normal consumer qualification | before action / exit | Develop assigned provider first; actual backend T004 and source-specific journal/form T006/T007/T010 must qualify normal posting before enabled-form admission/promotion | NOT RUN | No future success self-dependency; provider policy/typed fixture not full normal acceptance | Build in isolated owned normal composition, earn applicable gates, then promote real action under SG-04 |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.routes.ts; counts.controller.ts; counts.service.ts | Planned representative paths; reuse actual S01 equivalents | POST /api/v1/stock-counts/:id/post K(count.post), strict security/input and source adapter | Domain callback T004; no placeholder success/public test writer |
| Existing inventory posting coordinator and operations route/query owners | Actual P04 capability required | V1 digest/frozen original input/stable IDs/preflight and in-transaction accepted recheck/source-bound primary-majority reads | One runner/operation owner, same-session controls |
| backend/tests/unit/; backend/tests/integration/counts.post.test.ts | Planned adapter checks; normal accepted integration T004/T008 | Classification/scoping/identity and bounded-provider tests | No fake accepted record as normal count proof |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Resolve trusted current owner/workspace/session and origin/CSRF, strict source ID/body/key before disclosure or new action. Count posting works on Starter and Pro.
2. Bind exact action/source/original normalized Expected+generation to V1 intent; allocate stable operation/movement IDs by saved source lines before retryable body execution while keeping trusted snapshots/actor/time attempt-local.
3. Reuse accepted preflight and mandatory recheck after genuine user/workspace controls. Matching evidence is compared before new state/master/revision gates; provisional fence path aborts then reconfirms primary-majority evidence, never commits replay controls.
4. Route source/body callback to T004; no second runner, nested transaction, pending ledger, success stub or ordinary W action promoted into K. Keep new browser dispatch unavailable until complete real action and source-specific SG-04 consumer qualify.
5. Compose protected POST /operations/lookup with exact action/key/source body and no Idempotency-Key; GET /operations/:operationId is history. Current scope and source binding precede evidence disclosure, key never enters URL.
6. Verify bounded adapter policy/current lookup handling; T004/T008/T010 must exercise actual normal accepted/no-result/ambiguous source-specific paths before broad acceptance.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T003-AC-001 | Inspect actual route/adapter/current source and typed collaborator tests | Exact protected count.post→existing coordinator/domain interface; no independent engine/fake accepted or enabled browser placeholder; consumed current security valid | D30 §11/13; D31 §§5–7 | P09-S02-T003-VERIFY-001 |
| P09-S02-T003-AC-002 | Compare provider flow with original input, accepted recheck and current lookup | Original digest/source checked before stale new-command gates; provisional controls aborted/reconfirmed; source-bound majority lookup unresolved on missing evidence, no absence no-effect | D31 §§7/15–16; BR-023 | P09-S02-T003-VERIFY-002 |
| P09-S02-T003-AC-003 | Inspect real body/lookup/journal dependencies | T004 real body and T006/T007 current form admission explicitly consume provider; no future PASS prerequisite to develop it or component proof relabeled normal count acceptance | P09-GATE-004/005; SG-04 | P09-S02-T003-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T003-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T003-AC-001; D30 §11/13; D31 §§5–7 | Adapter/API strict-negative and collaborator tests; normal acceptance T004. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Exact protected count.post→existing coordinator/domain interface; no independent engine/fake accepted or enabled browser placeholder; consumed current security valid | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T003-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T003-AC-002; D31 §§7/15–16; BR-023 | Provider ordering/read/scoping checks; actual accepted integration T004/T008. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Original digest/source checked before stale new-command gates; provisional controls aborted/reconfirmed; source-bound majority lookup unresolved on missing evidence, no absence no-effect | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T003-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T003-AC-003; P09-GATE-004/005; SG-04 | Dependency/interface review. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | T004 real body and T006/T007 current form admission explicitly consume provider; no future PASS prerequisite to develop it or component proof relabeled normal count acceptance | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T003; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | FR-CNT-003/004; BR-021/023/025; NFR-003/005/014/016; AS-008-C06; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T003; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T003 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D29 §13/15; D30 §§3/11/13–14; D31 §§4–7/15–16; SG-04; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T004 earns real normal count acceptance; T008 verifies original-key/fresh-key behavior, T010 actual driver and browser ambiguity. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T004

**Implement the complete atomic whole-count posting transaction**

- [ ] P09-S02-T004 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Deliver real normal count.post for fresh saved Reviewed counts, including all-line floors/reason checks, positive/negative/mixed/zero outcomes and required source/effect/currency/accepted evidence in one transaction.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Implement the complete atomic whole-count posting transaction | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | FR-CNT-003/004; BR-003/005/015/016/017/018/021/022/024/025; AS-008-C01/C02/C05/C06 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| FR-CNT-003/004; BR-003/005/015/016/017/018/021/022/024/025; AS-008-C01/C02/C05/C06 | D22 §§6–9; D29 §§7/11–13; D30 §§11/13–14; D31 §§4/6–8/12.3/14–15 | Normal signed and mixed adjustment; All-zero is a genuine accepted posting; Whole-source guard and rollback; Durable zero targets and identity | P09-S02-T004-AC-001; P09-S02-T004-AC-002; P09-S02-T004-AC-003; P09-S02-T004-AC-004 | T005 history/terminal/use consumers and T006/T007 source-specific journal/current Post count UI consume real acceptance. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T003 | entry | Bind count.post to the shared command and scoped lookup coordinator; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| This task's complete provider and actual normal consumer qualification | before action / exit | Develop assigned provider first; actual backend T004 and source-specific journal/form T006/T007/T010 must qualify normal posting before enabled-form admission/promotion | NOT RUN | No future success self-dependency; provider policy/typed fixture not full normal acceptance | Build in isolated owned normal composition, earn applicable gates, then promote real action under SG-04 |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.service.ts; canonical count persistence and mapper | Planned actual domain command, existing source model | Same-session complete Reviewed→Posted CAS, review/generation/source integrity | T003 adapter; no status-only fake implementation |
| Canonical inventory balance/movement/operation services; S01 floor reader; master/workspace collaborators | Actual existing stock/access/source platform required | All lines H=counted, R unchanged, genuine stock/control revisions/firstUse; saved reason, per-line effects, currency and accepted last | No balance PATCH, floor clone, nested commit or new audit collection |
| backend/tests/integration/counts.post.test.ts; targeted domain unit tests | Planned normal source/stock/source-effect assertions | Independent before/after oracles and all variant branches | T007 actual UI; broad races/faults T009/T011 |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. From T003 coordinator reconcile original accepted identity first. For a new body acquire genuine current user/workspace and applicable currency/master controls in canonical collection/ID order, then scoped saved source and correct current parents/unit.
2. Require Reviewed/original expectedRevision/snapshotGeneration, complete non-null fixed entries, immutable initial/current balance IDs and correct arithmetic, review generation and review.reviewedRevision=current source revision. Saved reason is required if any individual variance is nonzero, including net-zero mixed signs.
3. Recheck all real snapshot identity/business revision/H/R and all active commitment facts under the same transaction. Reuse S01's canonical scoped floor reader/logic, require counted>=current R on every line, and abort the whole count on any stale/floor/integrity/eligibility failure.
4. Update every fixed balance once in stable tuple order with exact baseline CAS: H=counted, R unchanged, business revision and controlRevision genuinely increment once including unchanged-quantity lines; set firstUse only if null. Use checked numeric/revision bounds, never old variance added to current H or no-op H=H as a fence.
5. Perform final source CAS with correct old state/revision/generation and complete retained source/review/initial-current snapshots; set Posted/post provenance and revision=review.reviewedRevision+1. Insert exactly one signed countAdjustment per nonzero line, same accepted actor/time; zero lines no movement.
6. Use source.type=stockCount, sourceLineId=contributionId=count line, leg=adjustment and exact D29 snapshots/balance/reason/null counterpart. Mixed signs remain separate contributions. Retain reservation records unchanged; all source/control/effect/required evidence atomic.
7. Complete permanent currency lock if absent under existing fenced workspace, then immutable accepted operation last. Result sourceStatus=posted/sourceRevision=new revision, ordered movement IDs only for changed lines, reservationIds=[], unrelated result IDs null; all-zero movementIds=[]. Prevalidate bounded DTO/BSON before commit.
8. Commit only through shared bounded runner, map/encode success after accepted evidence; no cache/UI/external side effects inside retried work. Run real normal API/replica cases for H=10 / R=4→9, zero, floor, absent-zero→5, unreserved 10 → 0 and mixed signs; full UI integration T007.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T004-AC-001 | Normal H=10 / R=4/counted 9/reason and independent positive/negative/mixed lines through S01 review | Whole Posted outcome 9/4/5 and -1 contribution; positive/negative effects exact and separate even net zero, reason bound to saved review, one source/accepted result and correct snapshots/provenance | AS-008-C01/C06; FR-CNT-003; P09-V07 | P09-S02-T004-VERIFY-001 |
| P09-S02-T004-AC-002 | Normal fresh H=10 / R=4/counted 10 and separate legal absent-zero/counted 0 first posting | Posted count/accepted evidence, H/R unchanged, every line stock/control revision + 1 and firstUse if null, correct currency lock; no movement, ordered empty movementIds, no source-only/no-op substitute | AS-008-C05; BR-017; P09-V09 | P09-S02-T004-VERIFY-002 |
| P09-S02-T004-AC-003 | Later-line stale/floor/incomplete/unit/parent/reason/range failure before commit | Exact safe D30 problem, no partial earlier-line source/H/R/freshness/control/firstUse/movement/operation/new lock from this attempt; no clamp/release/body override/rebase | AS-008-C02/C03/C06; BR-015/016/021; P09-V08/V12 | P09-S02-T004-VERIFY-003 |
| P09-S02-T004-AC-004 | Normal unreserved H10/counted 0 and captured absent zero/counted 5/reason | Same real identity retained through zero; -10/+5 countAdjustment as appropriate, explicit zero not null/opening; correct source/firstUse/freshness, omitted products unchanged | AS-008-C06; BR-025; P09-V02/V07/V16 | P09-S02-T004-VERIFY-004 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T004-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T004-AC-001; AS-008-C01/C06; FR-CNT-003; P09-V07 | Real normal API/replica coherent source/balance/reservation/movement/operation oracle. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Whole Posted outcome 9/4/5 and -1 contribution; positive/negative effects exact and separate even net zero, reason bound to saved review, one source/accepted result and correct snapshots/provenance | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T004-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T004-AC-002; AS-008-C05; BR-017; P09-V09 | Real normal source/API/replica independent changed-field/provenance inspection. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Posted count/accepted evidence, H/R unchanged, every line stock/control revision + 1 and firstUse if null, correct currency lock; no movement, ordered empty movementIds, no source-only/no-op substitute | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T004-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T004-AC-003; AS-008-C02/C03/C06; BR-015/016/021; P09-V08/V12 | Actual direct API/real replica before-after definite-attempt comparisons. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Exact safe D30 problem, no partial earlier-line source/H/R/freshness/control/firstUse/movement/operation/new lock from this attempt; no clamp/release/body override/rebase | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T004-VERIFY-004 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T004-AC-004; AS-008-C06; BR-025; P09-V02/V07/V16 | Normal create/save/review/post and coherent balance/history facts. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Same real identity retained through zero; -10/+5 countAdjustment as appropriate, explicit zero not null/opening; correct source/firstUse/freshness, omitted products unchanged | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T004; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | FR-CNT-003/004; BR-003/005/015/016/017/018/021/022/024/025; AS-008-C01/C02/C05/C06; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T004; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T004 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D22 §§6–9; D29 §§7/11–13; D30 §§11/13–14; D31 §§4/6–8/12.3/14–15; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T005 history/terminal/use consumers and T006/T007 source-specific journal/current Post count UI consume real acceptance. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T005

**Integrate Posted history, terminal guards and durable use boundaries**

- [ ] P09-S02-T005 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Expose the real immutable Posted/zero history and enforce terminal/correction/opening/archive/unit/currency consumers using T004 source evidence. Preserve the distinction between observed snapshots and resulting live balances.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Integrate Posted history, terminal guards and durable use boundaries | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | FR-CNT-004; BR-005/017/018/020/024/025; AS-008-C05/C06; AS-009-C03/C06 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| FR-CNT-004; BR-005/017/018/020/024/025; AS-008-C05/C06; AS-009-C03/C06 | D22 §§7.3/8/10; D12/14/16/17; D29 §§7/11–13/17; D30 §§4/11/13–15; D31 §§12–14/16 | Immutable normal terminal history; Durable zero and opening distinction; Currency/unit/archive provenance | P09-S02-T005-AC-001; P09-S02-T005-AC-002; P09-S02-T005-AC-003 | T007 renders current and historical outcomes; T009/T011 qualify races and rollback of the same canonical effects. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T004 | entry | Implement the complete atomic whole-count posting transaction; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.queries.ts; counts.mapper.ts; canonical source model | Planned actual S01 read owner | Finite Posted source, retained initial/current-final capture facts/review/generation/post reason/stamp, terminal eligibility null | No after-balances promise or every-edit history |
| Canonical inventory movement/operation readers; guarded internal opening; product/bin/warehouse/workspace services | Actual normal owner collaborators required | Immutable source/effects and terminal dependencies/durable-zero/firstUse/currency facts | Opening remains trusted operator/seed only |
| backend/tests/integration/counts.history.test.ts; targeted master/opening tests | Planned normal Posted producer T004 | Actual terminal/correction/archive/zero/history assertions | Actual browser presentation T007/T014 |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Map initial/current-final captured snapshots without rewriting them to live after-balances; show saved counted/variance/reason/review/post/generation/source line and authoritative accepted/movement linkage. All-zero completion explicitly has no physical movement.
2. Retain stable historical product/unit/bin/warehouse/actor/time/source snapshots when master labels/prices/status later change; use safe current links and archived historical context under exact projections.
3. Reject Posted/Cancelled edit/review/recount/cancel/reopen/delete and movement update/delete at API/persistence boundaries. A correction uses a new normal fixed count/saved review/post; old source/effects remain intact.
4. Consume terminal count dependency state in genuine parent archive controls. Posted/Cancelled alone is not an archive blocker, but stock/R/other open documents still apply; no normal archive-while-open-count fixture.
5. Verify canonical zero and firstUse survive completed zero/nonzero-to-zero/correction/archive. New opening denies completed-count/prior physical/commitment use even at H=0 / R=0; original accepted opening replay never replenishes. Cancelled never-used capture alone follows exact D31 guards, not blanket denial.
6. Verify capture/review/cancel do not set/undo permanent lock; actual first count.post including zero establishes source-linked permanent currency lock atomically. Catalog monetary-data blocker remains even zero prices/archived records; unitLocked remains monotonic. No fake currency-free catalog or otherwise-valid currency-edit-wins normal count fixture.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T005-AC-001 | Normal zero/nonzero Posted sources, later master edits and attempted mutations | Exact retained source/review/generation/reason/provenance and movement links; terminal eligibility null; forbidden source/movement mutation rejected, actual new correction retains both histories | FR-CNT-004; BR-018; P09-V15/V16 | P09-S02-T005-VERIFY-001 |
| P09-S02-T005-AC-002 | Normal completed zero or10 → 0, prior use returning zero, cancelled never-used zero and guarded opening/replay | Identity/firstUse/history never reset; fresh opening denies used/completed tuples, original replay no replenishment; cancelled virgin capture alone is not universal exclusion, exact open-dependency guards decide | V31-09; BR-025; P09-V02/V16; D31 §13 | P09-S02-T005-VERIFY-002 |
| P09-S02-T005-AC-003 | Normal unposted capture/review versus legal first all-zero post/current archive/unit commands | Correct source-linked permanent lock/firstUse only on accepted post, existing money guard and monotonic unit use retained; legal archive requires every other guard and preserves readable history | BR-005/020/024; AS-015-C03; P09-V17 | P09-S02-T005-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T005-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T005-AC-001; FR-CNT-004; BR-018; P09-V15/V16 | Actual normal API/DB/history plus later T007 browser consumer. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Exact retained source/review/generation/reason/provenance and movement links; terminal eligibility null; forbidden source/movement mutation rejected, actual new correction retains both histories | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T005-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T005-AC-002; V31-09; BR-025; P09-V02/V16; D31 §13 | Real guarded internal opening/normal count/archive source cases. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Identity/firstUse/history never reset; fresh opening denies used/completed tuples, original replay no replenishment; cancelled virgin capture alone is not universal exclusion, exact open-dependency guards decide | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T005-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T005-AC-003; BR-005/020/024; AS-015-C03; P09-V17 | Actual normal source/workspace/master/control/provenance observations. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Correct source-linked permanent lock/firstUse only on accepted post, existing money guard and monotonic unit use retained; legal archive requires every other guard and preserves readable history | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T005; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | FR-CNT-004; BR-005/017/018/020/024/025; AS-008-C05/C06; AS-009-C03/C06; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T005; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T005 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D22 §§7.3/8/10; D12/14/16/17; D29 §§7/11–13/17; D30 §§4/11/13–15; D31 §§12–14/16; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T007 renders current and historical outcomes; T009/T011 qualify races and rollback of the same canonical effects. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T006

**Integrate the source-specific pre-dispatch journal and recovery interface**

- [ ] P09-S02-T006 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Make the shared current-access outcome coordinator support real count.post, including zero, with the exact minimal journal and frozen in-memory intent. This provider's actual normal UI dispatch/reload integration is earned in T007/T010.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Integrate the source-specific pre-dispatch journal and recovery interface | Bounded journal/outcome provider; normal form/dispatch T007 and actual recovery T010 remain required | BR-023; NFR-007/008/014/016; AS-017-C07/C08/C09/C10; AS-008-C06 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| BR-023; NFR-007/008/014/016; AS-017-C07/C08/C09/C10; AS-008-C06 | D07; D13; D22 §9/11; D30 §13; D31 §16.2–16.3; SG-04 | Exact minimal durable marker; Frozen intent and bounded recovery interface; Current-context consumer contract | P09-S02-T006-AC-001; P09-S02-T006-AC-002; P09-S02-T006-AC-003 | T007 composes full normal Post count. Mandatory journal/action qualification gates promotion/admission, not development of this provider. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T003 | entry | Bind count.post to the shared command and scoped lookup coordinator; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T004 | entry | Implement the complete atomic whole-count posting transaction; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| This task's complete provider and actual normal consumer qualification | before action / exit | Develop assigned provider first; actual backend T004 and source-specific journal/form T006/T007/T010 must qualify normal posting before enabled-form admission/promotion | NOT RUN | No future success self-dependency; provider policy/typed fixture not full normal acceptance | Build in isolated owned normal composition, earn applicable gates, then promote real action under SG-04 |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/counts/; existing shared operation coordinator/journal/current-access owners | Planned count consumer; shared owner inspect/reuse | count.post frozen expectedRevision/generation/key and minimal pre-dispatch marker, current lookup/outcome interface | No count-specific parallel journal or persisted payload |
| Actual shared API client/query/access adapters and operation lookup | Current platform prerequisite; real T004 accepted source | Safe source-bound read-only recovery, acceptance separate from refresh, epoch guards | T007 normal form consumer; T010 ambiguity qualification |
| frontend/tests/; tests/e2e/counts.recovery.spec.ts | Planned unit/browser provider and later full journey tests | Real accepted/source lookup plus minimal marker bounds/storage behavior | Typed timers alone not real normal browser recovery PASS |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Reuse shared coordinator with exact normalized original Expected+snapshotGeneration/key frozen before first dispatch; local entries/reason/source snapshots remain in memory and cannot mutate pending intent.
2. Before every new public count.post dispatch including zero, validate/write exact D30 stockroom.operations.v1 sessionStorage marker: version/principal/workspace/action/source/key/submittedAt/nullable operationId, maximum 20 unresolved entries and 2 KiB UTF-8 each. Never persist quantities/reason/snapshot/DTO/digest/CSRF/session.
3. Storage unavailable/corrupt/full blocks unsafe new required dispatch using the shared documented behavior; safe authorized result inspection remains available, never silently evict unresolved evidence or age-unlock.
4. Wire exact protected source-bound lookup and immutable accepted summary; at most four automatic read-only inspections after 1/2/4/8 seconds, Retry-After respected, stop on accepted/access denial/unavailability; exhaustion stays unresolved.
5. Replay only on explicit owner choice while exact original in-memory intent/key survives and current security validates; no body reconstruction from marker/current form/source, new-key guess, offline/reconnect queue or automatic TanStack mutation retry.
6. Guard every result/cache/toast/navigation/marker display by current access epoch/principal/workspace. Acceptance followed by view refresh failure remains accepted; close/abort/late denial/source state does not prove earlier noncommit.
7. Verify source-specific provider/storage/policy with actual accepted T004 lookup where available. T007 earns normal marker-before-dispatch post UI composition; T010 earns actual transport/driver/reload/current security and timing behavior. Do not require future consumer PASS before developing this bounded provider.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T006-AC-001 | Normal count.post provider including zero, storage full/unavailable/corrupt/boundaries | Required marker validated before new dispatch; exact shape/bounds and no private body/DTO/credential/digest persisted; unsafe new dispatch blocked while result inspection safe | D30 §13; D31 §16.3; SG-04 | P09-S02-T006-VERIFY-001 |
| P09-S02-T006-AC-002 | Original reviewed source, edits/unknown/current lookup/replay request | Original Expected/generation/key immutable; source-bound current-authorized read-only lookup and explicit exact replay only; no rebuild/automatic mutation/absence no-effect | BR-023; AS-017-C07/C08; V34-19 | P09-S02-T006-VERIFY-002 |
| P09-S02-T006-AC-003 | Retire private context or lose in-memory body and inspect real accepted source | No retired private cache/form/toast/navigation or unscoped marker disclosure; payload loss limits recovery to lookup/history, known acceptance distinct from refresh failure | AS-017-C09/C10; D07/13 | P09-S02-T006-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T006-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T006-AC-001; D30 §13; D31 §16.3; SG-04 | Provider/storage tests; actual normal dispatch integration T007/T010. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Required marker validated before new dispatch; exact shape/bounds and no private body/DTO/credential/digest persisted; unsafe new dispatch blocked while result inspection safe | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T006-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T006-AC-002; BR-023; AS-017-C07/C08; V34-19 | Actual accepted lookup plus provider policy/timer vectors; normal journey T010. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Original Expected/generation/key immutable; source-bound current-authorized read-only lookup and explicit exact replay only; no rebuild/automatic mutation/absence no-effect | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T006-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T006-AC-003; AS-017-C09/C10; D07/13 | Access/provider checks; actual normal form/epoch/reload consumer T007/T010. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | No retired private cache/form/toast/navigation or unscoped marker disclosure; payload loss limits recovery to lookup/history, known acceptance distinct from refresh failure | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T006; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | BR-023; NFR-007/008/014/016; AS-017-C07/C08/C09/C10; AS-008-C06; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T006; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T006 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D07; D13; D22 §9/11; D30 §13; D31 §16.2–16.3; SG-04; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T007 composes full normal Post count. Mandatory journal/action qualification gates promotion/admission, not development of this provider. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T007

**Deliver the real Post count review and accepted/blocked/unknown UI**

- [ ] P09-S02-T007 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Complete actual count review-to-post and Posted detail using real backend, saved generation, mandatory journal, safe errors and cache invalidation. Finish S01's deferred post/history/terminal consumer integration.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Deliver the real Post count review and accepted/blocked/unknown UI | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | FR-CNT-002/003/004; AS-008-C01/C02/C03/C05/C06; AS-017-C01/C07/C08/C09/C10; NFR-006/007/008 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| FR-CNT-002/003/004; AS-008-C01/C02/C03/C05/C06; AS-017-C01/C07/C08/C09/C10; NFR-006/007/008 | D22 §§6–11; D07/08/13/26/27/28; D30 §§11/13–14; D31 §16; SG-04 | Actual normal whole-source post UI; Actionable floor/stale/reason states; Truthful pending/accepted/unknown/current lifetime | P09-S02-T007-AC-001; P09-S02-T007-AC-002; P09-S02-T007-AC-003 | T008–T012 qualify safety/current access; T014 qualifies complete current UI/AT scope rather than static inspection. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T004 | entry | Implement the complete atomic whole-count posting transaction; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T005 | entry | Integrate Posted history, terminal guards and durable use boundaries; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T006 | entry | Integrate the source-specific pre-dispatch journal and recovery interface; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| This task's complete provider and actual normal consumer qualification | before action / exit | Develop assigned provider first; actual backend T004 and source-specific journal/form T006/T007/T010 must qualify normal posting before enabled-form admission/promotion | NOT RUN | No future success self-dependency; provider policy/typed fixture not full normal acceptance | Build in isolated owned normal composition, earn applicable gates, then promote real action under SG-04 |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/counts/CountReviewPage.tsx; CountDetailPage.tsx; frontend/src/features/counts/ | Planned actual normal S01 wrappers/features | Complete all-selected-line review, real saved post intent, error/blocker/recount/accepted-zero/history consumer | Use existing /app/counts/:countId/review and detail; no /post browser route |
| Shared journal/current access/API/query/form/status/dialog/tokens | Actual common owners required | Required marker before dispatch, accurate outcome and scoped invalidation | No optimistic stock/status or private payload persistence |
| tests/e2e/counts.post.spec.ts; frontend/tests/ | Planned normal API-backed UI assertions | Normal signed/zero/block/stale/unknown/history behavior | Required full current matrix T014 |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Review all selected fixed lines with original/current capture time, expected physical H, R, deliberately entered counted, signed variance, reason, generation/review and current eligibility. Entire count, not visible page, determines postability.
2. Unsaved edits must be saved and deliberately reviewed under the real source revision; material reason/value edit returns Draft. No new reason/quantity in post body, automatic save-review-post chain or hidden older reviewed source under new local input.
3. Compose actual API/current result/lookup/journal/epoch handling and frozen Expected+generation from T004/T006 before enabling Post count. Qualification occurs in isolated normal composition before promotion; future full-matrix PASS is not needed to write its own producer.
4. Display reason required for every nonzero line including mixed net-zero; show current authorized full blockers/paged rows/order links, floor and stale errors distinctly. Preserve useful input, forbid force/clamp/release, and make whole recount/physical re-entry explicit.
5. On accepted normal/zero post render immutable Posted detail/operation and movement links or explicit no-movement explanation. No new count/physical instruction after accepted-refresh failure; unknown remains distinct until accepted evidence or permitted exact recovery.
6. Invalidate scoped count/list/result, affected product/bin stock, reservations/floor/archive dependencies/movements/dashboard/reports/low-stock and workspace currency as applicable. Zero refreshes freshness/source/currency without fake movement; no optimistic status/H/R.
7. Cover loading/empty/unentered/real zero/dirty/read unavailable/floor/stale/validation/pending/accepted-refresh-failed/unknown/close focus and announcements, current private/demo separation. T010 and T014 finish required ambiguity and browser/AT matrix.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T007-AC-001 | Normal S01 complete saved review, both-plan signed/mixed and zero count | Correct exact keyed dispatch after marker and real accepted result, all selected lines visible/reachable; source/detail/history honest, zero explicitly no movement, exact scoped invalidation without optimistic effects | AS-008-C01/C05/C06; FR-CNT-004; P09-V20 | P09-S02-T007-VERIFY-001 |
| P09-S02-T007-AC-002 | Normal current R=4/counted 3, missing saved reason, legitimate changed snapshot or dirty edit | Exact current blockers/reason/COUNT_STALE feedback, no force/release/rebase/body override/hidden unsaved review; explicit whole recount clears all entries and requires real re-entry/review | AS-008-C02/C03; D22 §§5–6/11 | P09-S02-T007-VERIFY-002 |
| P09-S02-T007-AC-003 | Pending repeated click, accepted then refresh fails, uncertain result, close or retired access | One frozen pending intent, no automatic resubmission/queue/false rollback/duplicate physical count instruction; current result/cache/toast/navigation guarded and accepted distinguished from unresolved | AS-017-C07–C10; SG-04; D07/13/30/31 | P09-S02-T007-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T007-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T007-AC-001; AS-008-C01/C05/C06; FR-CNT-004; P09-V20 | Actual browser/network/API/replica independent source/effect read. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Correct exact keyed dispatch after marker and real accepted result, all selected lines visible/reachable; source/detail/history honest, zero explicitly no movement, exact scoped invalidation without optimistic effects | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T007-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T007-AC-002; AS-008-C02/C03; D22 §§5–6/11 | Actual normal UI/API/source-state and no-attempt-effect assertions. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Exact current blockers/reason/COUNT_STALE feedback, no force/release/rebase/body override/hidden unsaved review; explicit whole recount clears all entries and requires real re-entry/review | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T007-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T007-AC-003; AS-017-C07–C10; SG-04; D07/13/30/31 | Actual current browser/transport/status/focus assertions; T010 full recovery qualification. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | One frozen pending intent, no automatic resubmission/queue/false rollback/duplicate physical count instruction; current result/cache/toast/navigation guarded and accepted distinguished from unresolved | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T007; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | FR-CNT-002/003/004; AS-008-C01/C02/C03/C05/C06; AS-017-C01/C07/C08/C09/C10; NFR-006/007/008; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T007; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T007 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D22 §§6–11; D07/08/13/26/27/28; D30 §§11/13–14; D31 §16; SG-04; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T008–T012 qualify safety/current access; T014 qualifies complete current UI/AT scope rather than static inspection. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T008

**Prove original-key replay and independent source/effect uniqueness**

- [ ] P09-S02-T008 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Qualify actual normal count.post durable identity for nonzero/mixed/all-zero outcomes, overlapping requests and restart/history changes. No accepted pending claim or zero movement is a deduplication mechanism.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Prove original-key replay and independent source/effect uniqueness | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | BR-018/023/025; AS-008-C06; NFR-005/014/016 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| BR-018/023/025; AS-008-C06; NFR-005/014/016 | D29 §§12–13/15; D30 §13–14; D31 §§5/7/15–16; P09-V13; V31-05 | Same original accepted identity; Conflicting key and fresh-key repeat; Independent constraint/error branch | P09-S02-T008-AC-001; P09-S02-T008-AC-002; P09-S02-T008-AC-003 | T009 uses independent overlapping counts/stock writers; T010 verifies genuine ambiguous commit/outcome rather than lookup policy alone. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T004 | entry | Implement the complete atomic whole-count posting transaction; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T005 | entry | Integrate Posted history, terminal guards and durable use boundaries; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T007 | entry | Deliver the real Post count review and accepted/blocked/unknown UI; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/counts.idempotency.test.ts; canonical posting/constraint owners | Planned real normal source-specific tests | Original key/digest/source-action/effect identity and majority reconciliation | No raw accepted count as normal proof |
| tests/e2e/counts.recovery.spec.ts; actual accepted lookup/result consumers | Real T004/T007 source consumer required | Stable accepted summary versus current source/history and original replay | No alias for fresh key/terminal source |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Post normal signed/mixed/all-zero counts, retain exact original normalized Expected/generation/key, replay after successful commit/restart/source-master observation changes; compare original accepted summary/IDs and every business/control field.
2. Race same original key with valid source input using actual distinct requests/sessions; accepted preflight is not the sole defense. Recheck after workspace admission, abort provisional replay controls then fresh primary-majority reconfirm.
3. Reuse accepted key with another source, changed expectedRevision or snapshotGeneration: KEY_REUSE, no payload/digest disclosure. Reordered object property form normalizes equal; unrelated invalid schema is only its own rejected attempt.
4. Try fresh key against already accepted source for each nonzero/zero variant: ALREADY_POSTED under actual source-action evidence, no second key alias/result/control/quantity/effect. Exact installed named constraints independently protect canonical source/effects.
5. Exercise index-specific duplicate/zero-match handling after definite abort and fresh authorized reconciliation; existing movement without coherent source/accepted evidence is integrity/unknown investigation, never skip duplicate line and commit remainder.
6. Record stable result historical sourceRevision/status versus current projection, no raw body/pending claim/TTL/after-balances or expiry. Keep separately unknown original intent unresolved after later KEY_REUSE/stale/401/422.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T008-AC-001 | Normal signed/mixed/zero post, same-key repeat/true overlap/restart and old original revision | One accepted operation/source transition/effect set, stable result/IDs, no extra stock/freshness/control/firstUse/currency/source mutation; accepted matched before today's new-command gates | BR-023; P09-V13; V31-05 | P09-S02-T008-VERIFY-001 |
| P09-S02-T008-AC-002 | Changed source/revision/generation under accepted key and new key on posted count | KEY_REUSE or evidence-backed ALREADY_POSTED as appropriate, safe context, no alias/new accepted effect even all-zero; strict current security remains enforced | D30 §13–14; D31 §15.2; BR-025 | P09-S02-T008-VERIFY-002 |
| P09-S02-T008-AC-003 | Named action-key/source-action/effect conflict and conditional zero-match | Whole attempt aborts; new primary-majority reconciliation classifies exact conflict, no caught-and-skipped duplicate remainder or unproved replay when evidence unavailable | D29 §15; D31 §§7/15; V31-05 | P09-S02-T008-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T008-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T008-AC-001; BR-023; P09-V13; V31-05 | Actual normal API/replica/installed-constraint and restart evidence. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | One accepted operation/source transition/effect set, stable result/IDs, no extra stock/freshness/control/firstUse/currency/source mutation; accepted matched before today's new-command gates | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T008-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T008-AC-002; D30 §13–14; D31 §15.2; BR-025 | Direct real normal source/operation/effect before-after checks. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | KEY_REUSE or evidence-backed ALREADY_POSTED as appropriate, safe context, no alias/new accepted effect even all-zero; strict current security remains enforced | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T008-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T008-AC-003; D29 §15; D31 §§7/15; V31-05 | Real constraint/fault cases; inconsistent-history fixture explicitly anomaly, not normal producer. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Whole attempt aborts; new primary-majority reconciliation classifies exact conflict, no caught-and-skipped duplicate remainder or unproved replay when evidence unavailable | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T008; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | BR-018/023/025; AS-008-C06; NFR-005/014/016; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T008; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T008 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D29 §§12–13/15; D30 §13–14; D31 §§5/7/15–16; P09-V13; V31-05; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T009 uses independent overlapping counts/stock writers; T010 verifies genuine ambiguous commit/outcome rather than lookup policy alone. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T009

**Qualify real freshness, floors and valid concurrent stock/source actions**

- [ ] P09-S02-T009 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Prove actual normal count posting cannot overwrite changed stock, violate active commitments or post/cancel an obsolete source intent. Include zero-post freshness and valid before/after/true-overlap cases.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Qualify real freshness, floors and valid concurrent stock/source actions | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | BR-015/016/021/022/024/025; AS-008-C02/C03/C04/C05/C06; NFR-005/012 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| BR-015/016/021/022/024/025; AS-008-C02/C03/C04/C05/C06; NFR-005/012 | D22 §§4–9; D31 §§6/8/12–14/17; D34 §9; P09-V02/V05/V06/V08–V11/V16/V17; V31-09/10; V34-21 | Floor and post-release stale boundary; Zero and durable stock freshness; Source/other-writer/master admission races | P09-S02-T009-AC-001; P09-S02-T009-AC-002; P09-S02-T009-AC-003 | T010 handles real body-versus-commit ambiguity; T011 proves every actual atomic write-fault boundary. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T004 | entry | Implement the complete atomic whole-count posting transaction; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T005 | entry | Integrate Posted history, terminal guards and durable use boundaries; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T008 | entry | Prove original-key replay and independent source/effect uniqueness; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/counts.concurrency.test.ts; shared owned test barriers/normal source factories | Planned real normal producers/replica required | Actual first-row/intake/freshness/source/post and commitment races | No public test headers/routes/stock repair |
| Canonical count/stock/current reservation/master/currency collaborators | Actual genuine shared controls required | Fix actual guard/order/revision defects at existing owner | No count freeze/new mutex/duplicate floor engine |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Use real normal source-owned R=4/active allocation/order context. Post counted 3 or 0 rejects entire source with RESERVATION_FLOOR and exact CountContext/full paged blockers; no release/clamp/partial positive earlier line.
2. Actually release commitments under ordinary order workflow; old review is COUNT_STALE despite floor now passing. Explicit whole recount clears all entries/review; new physical entries and saved review precede successful new intent.
3. Qualify reserved-only and legitimate H-away-back, exact balance identity/revision/H/R staleness; control-only capture/review/recount/cancel, label edit and actual pick without H/R do not falsely advance business stock freshness.
4. Create two normal overlapping counts and race zero-zero/zero-nonzero/nonzero posts; winner genuinely advances every shared stock revision, loser old capture stale, no applying discrepancy twice. Overlapping captures remain allowed.
5. Race original valid post versus entry/reason save/review/recount/cancel and available normal receipt/reserve/release/ship/dispatch/count writers; derive legal source/stock/floor outcome for each ordering. Post-first cannot later cancel accepted source; source-edit-first old post conflicts, no baseline rebase.
6. Qualify genuine absent-row capture/intake ordering and first use/currency/archive/unit boundaries through real producers. No impossible catalog-backed currency-edit-wins fixture: existing product monetary guard remains; legal metadata/first-post lock/abort ordering still tested.
7. Run both reachable serial orders and true overlap before genuine exclusive gate, separate sessions and at least 10 fresh repetitions for critical overlaps under D34. Barrier must not force both beyond serialization. Independent before/after facts, late work quiescent; unavailable actual producer records precise unrun branch rather than fake R/no-R substitute.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T009-AC-001 | Normal H=10 / R=4 counted 3 or 0; complete multiple blockers; then normal release | Whole floor denial and safe complete blockers, no H/R/movement/accepted effect; released R advances stock revision so old review stale and explicit recount/re-entry/review required | AS-008-C02/C03; P09-V08; BR-016 | P09-S02-T009-VERIFY-001 |
| P09-S02-T009-AC-002 | Real overlapping zero/nonzero counts, reserved-only and H-away-back; separate control-only activity | One original snapshot wins shared freshness, other stale even same quantities; genuine revision/control all posted lines, no source-only/no-op fence; control-only activity not false stock change | AS-008-C03/C04/C05; V31-10; P09-V05/V06/V09/V10 | P09-S02-T009-VERIFY-002 |
| P09-S02-T009-AC-003 | Normal original source post versus edit/reason/review/recount/cancel/current stock/intake/use/eligible master writers | Exactly coherent legal whole outcome, old Expected/generation never replaced, no post/cancel lost intent or floor bypass; canonical identity/firstUse/currency preserved with actual applicable producer evidence | P09-V02/V10/V11/V16/V17; V34-21 | P09-S02-T009-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T009-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T009-AC-001; AS-008-C02/C03; P09-V08; BR-016 | Actual normal order/count API/replica/browser consumer oracles. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Whole floor denial and safe complete blockers, no H/R/movement/accepted effect; released R advances stock revision so old review stale and explicit recount/re-entry/review required | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T009-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T009-AC-002; AS-008-C03/C04/C05; V31-10; P09-V05/V06/V09/V10 | Real separate-session legal orderings/true overlap and independent row/source read. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | One original snapshot wins shared freshness, other stale even same quantities; genuine revision/control all posted lines, no source-only/no-op fence; control-only activity not false stock change | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T009-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T009-AC-003; P09-V02/V10/V11/V16/V17; V34-21 | Real owned replica barriers and ≥10 critical fresh overlaps; missing required current branch remains NOT RUN. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Exactly coherent legal whole outcome, old Expected/generation never replaced, no post/cancel lost intent or floor bypass; canonical identity/firstUse/currency preserved with actual applicable producer evidence | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T009; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | BR-015/016/021/022/024/025; AS-008-C02/C03/C04/C05/C06; NFR-005/012; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T009; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T009 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D22 §§4–9; D31 §§6/8/12–14/17; D34 §9; P09-V02/V05/V06/V08–V11/V16/V17; V31-09/10; V34-21; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T010 handles real body-versus-commit ambiguity; T011 proves every actual atomic write-fault boundary. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T010

**Qualify bounded driver commit, lost responses and current recovery lifetimes**

- [ ] P09-S02-T010 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Exercise real normal count.post including zero through the locked driver, shared runner and actual browser recovery. Distinguish definite attempt failure, known acceptance and unresolved original intent while retaining tracked late work.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Qualify bounded driver commit, lost responses and current recovery lifetimes | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | BR-023; NFR-005/007/008/014/016; AS-008-C06; AS-017-C07/C08/C09/C10 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| BR-023; NFR-005/007/008/014/016; AS-008-C06; AS-017-C07/C08/C09/C10 | D30 §§13–14; D31 §§4.2/7/15–16; D34 §§9.3/10; D35/36 actual-target limits; SG-04; V34-19/21 | Real bounded runner branch; Actual lost-response/reload recovery; Epoch and tracked late-work safety | P09-S02-T010-AC-001; P09-S02-T010-AC-002; P09-S02-T010-AC-003 | T011 completes all write-boundary aborts; T012 current security and T014 full UI matrix reuse qualified source-specific paths. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T006 | entry | Integrate the source-specific pre-dispatch journal and recovery interface; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T007 | entry | Deliver the real Post count review and accepted/blocked/unknown UI; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T008 | entry | Prove original-key replay and independent source/effect uniqueness; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T009 | entry | Qualify real freshness, floors and valid concurrent stock/source actions; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/counts.recovery.test.ts; actual transaction runner/driver adapters | Foundation runner present, real count-specific behavior unqualified | Actual labeled body/commit/response/evidence outage/deadline and tracked-cleanup assertions | No Promise.race/no-op abort claimed cancellation |
| tests/e2e/counts.recovery.spec.ts; actual shared journal/access/count consumers | Normal post/lookup/UI required | Real response suppression/reload/body loss/storage/epoch/explicit replay/timing journeys | No fake accepted browser transport fixture as full normal proof |
| Existing controlled operation investigation/handoff owners | Future authorized evidence only | Exact unresolved source/operation/effect/in-flight limits/next investigation | No public force-unlock or direct repair |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Instrument actual runner/locked installed driver with normal source/key/generation. Definite transient aborted body may retry fresh snapshot with identical original input/key/stable IDs; new authoritative controls each attempt.
2. Apply D31 exact shared budgets: at most 3 body attempts within shared 8s and no new body after 8s; mutation response 15s/client 20s; at most 3 commit calls on same session/transaction, each maxCommitTimeMS 2s and schedule only with ≥2.5s remaining; selected jitter/delays remain bounded. Inspect actual driver internal retry and transport/pool/selection deadlines, not deprecated ineffective timeoutMS claims.
3. After commit may be sent/UnknownTransactionCommitResult, retry commit only same transaction or authoritative lookup; no fresh body in this exchange. Later NoSuchTransaction/timeout/non-success does not erase prior ambiguity unless actual protocol proves definite abort.
4. Suppress a real committed signed and all-zero response; original lookup/replay returns recorded accepted result. Accepted then refresh/diagnostic failure remains accepted. Before-commit definite failure is only this attempt's no-new-effect, not prior original rollback.
5. Exercise actual browser marker-before-dispatch, storage/corrupt/full bounds, original frozen in-memory explicit replay and reload losing body. Four real read-only inspections at1/2/4/8s with Retry-After/current access rules; no result means unresolved, no timer/source/H equality/later 401/403/422/stale/404 no-effect oracle.
6. Retire context by close/unmount/logout/demo/relogin/workspace/principal change and delayed completions: no old form/cache/toast/nav/private payload resurrection or automatic reconnect queue; matching marker hidden until current matching access, no reconstruction.
7. At response deadline stop new application scheduling but retain ownership of in-flight driver work/session/cursors until bounded settlement; observe redacted late outcome, quiesce all work before test cleanup. A timer/abort alone cannot establish rollback. Multi-member failover/actual host bounds remain separately required under actual topology, not single-member PASS.
8. Retain unresolved investigation with safe current source/accepted/movement/reservation/in-flight evidence and limits in existing owners; do not force new count/recount/key/reset. Fix actual coordinator/runner/consumer defects and retain failed history.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T010-AC-001 | Actual normal count body transient definite abort versus commit may be sent/ambiguous/acknowledged | Correct body versus same-transaction commit/evidence decision, exact counts/shared deadlines/stable intent/IDs and no new scheduling after budget; actual driver-internal work measured and bounded | D31 §§4.2/15; V34-21; P09-V14 | P09-S02-T010-VERIFY-001 |
| P09-S02-T010-AC-002 | Real committed signed/zero post response suppressed, lookup unavailable/absent, original body retained or lost on reload | Known accepted stable summary or honest unresolved with bounded 1/2/4/8 read-only inspections, explicit same original replay only with body, no new key/rebuild/false rollback after later denial | BR-023; AS-017-C07/C08; V34-19; P09-V14 | P09-S02-T010-VERIFY-002 |
| P09-S02-T010-AC-003 | Current access retired, deadline while real work may remain, storage faults and late result | No retired disclosure/cache/form/toast/nav/queue; required dispatch blocked when journal unsafe, safe read inspection allowed; in-flight work observed/quiescent before cleanup, original uncertainty retained | AS-017-C09/C10; D07/13/31/36 | P09-S02-T010-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T010-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T010-AC-001; D31 §§4.2/15; V34-21; P09-V14 | Real driver/session/instrumented count API and owned topology, no mock-only timeout proof. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Correct body versus same-transaction commit/evidence decision, exact counts/shared deadlines/stable intent/IDs and no new scheduling after budget; actual driver-internal work measured and bounded | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T010-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T010-AC-002; BR-023; AS-017-C07/C08; V34-19; P09-V14 | Actual browser/server/network/source/lookup/storage/timing journey. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Known accepted stable summary or honest unresolved with bounded 1/2/4/8 read-only inspections, explicit same original replay only with body, no new key/rebuild/false rollback after later denial | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T010-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T010-AC-003; AS-017-C09/C10; D07/13/31/36 | Actual normal browser/driver/resource lifecycle evidence with explicit local/multi-member/host limits. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | No retired disclosure/cache/form/toast/nav/queue; required dispatch blocked when journal unsafe, safe read inspection allowed; in-flight work observed/quiescent before cleanup, original uncertainty retained | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T010; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | BR-023; NFR-005/007/008/014/016; AS-008-C06; AS-017-C07/C08/C09/C10; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T010; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T010 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D30 §§13–14; D31 §§4.2/7/15–16; D34 §§9.3/10; D35/36 actual-target limits; SG-04; V34-19/21; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T011 completes all write-boundary aborts; T012 current security and T014 full UI matrix reuse qualified source-specific paths. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T011

**Prove complete rollback at every count-post write boundary**

- [ ] P09-S02-T011 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Inject deterministic failures into actual signed/mixed/zero count transactions and prove whole attempt rollback of source, quantities, freshness, controls, use, evidence and currency. Retain previous accepted history and accepted-after-commit truth.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Prove complete rollback at every count-post write boundary | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | BR-005/015/016/018/021/023/024/025; AS-008-C06; NFR-005/012 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| BR-005/015/016/018/021/023/024/025; AS-008-C06; NFR-005/012 | D29/31 count/write ordering and required evidence; D34 §9.2; P09-V12/V17; V31-01; V34-21 | Signed/mixed all-line definite abort; Zero-first-post abort; Required audit versus known commit | P09-S02-T011-AC-001; P09-S02-T011-AC-002; P09-S02-T011-AC-003 | T012–T015 consume complete current safety evidence; required missing fault stage remains open. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T004 | entry | Implement the complete atomic whole-count posting transaction; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T005 | entry | Integrate Posted history, terminal guards and durable use boundaries; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T009 | entry | Qualify real freshness, floors and valid concurrent stock/source actions; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T010 | entry | Qualify bounded driver commit, lost responses and current recovery lifetimes; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/counts.faults.test.ts; shared owned constructor-injected fault harness | Existing harness infrastructure; count tests planned | Every applicable real source/control/balance/movement/currency/accepted write and before-commit fault | No public injection or cleanup-as-repair |
| Actual count/coordinator/inventory/workspace/master collaborators | Real sequential caller-session path required | Fix true atomic rollback/checked result/required-evidence defects | Diagnostic-only after commit cannot revoke known acceptance |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Build normal signed, mixed later-line, unreserved-to-zero and legal first all-zero count fixtures. Capture independent coherent before source/all balances/active reservations/controls/use/master/currency/movement/operation facts.
2. Inject after genuine user/workspace/currency/master/use/control stages, first and later balance quantity/freshness/firstUse writes, final source CAS, each applicable movement insert, required source/evidence, currency lock, accepted operation insert and immediately before commit.
3. All-zero must test genuine changed stock revision/control/firstUse/source/lock/accepted stages despite no movements; mixed net zero must still test both signed contributions and a later-line failure.
4. After authoritative definite abort compare complete relevant collections: no new effect from this attempt including internal control or initial lock/use, previous accepted facts unchanged, no duplicate remainder/caught-and-skipped write/independent nested commit.
5. Inject required business evidence failure and confirm abort; separate optional diagnostic failure after actual majority commit, which remains known accepted. Commit timeout/ambiguous cases use T010, never falsely label rolledBack.
6. Record exact applicable/unreachable boundaries, real command/session/source/procedure/expected-observed/limits and retained failure/rerun history. Settle all in-flight work before finite owned cleanup, no direct stock repair.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T011-AC-001 | Normal transaction failure after each real first/later quantity/source/movement/control/evidence write and before commit | No partial source/status/H/R/freshness/control/firstUse/movement/operation/currency from this attempt; earlier independent stock/history/locks unchanged | AS-008-C06; BR-021; P09-V12 | P09-S02-T011-VERIFY-001 |
| P09-S02-T011-AC-002 | Legal no-permanent-lock zero source, failure after genuine zero freshness/use/source/lock/accepted stages | No accepted/Posted or partial freshness/control/firstUse/currency lock; no fake zero movement introduced, source saved review retained as before | BR-005/017/021; P09-V09/V12/V17; V31-01 | P09-S02-T011-VERIFY-002 |
| P09-S02-T011-AC-003 | Required evidence write fails before commit; optional diagnostic or view refresh fails after acknowledged commit | Required source/movement/accepted evidence failure aborts; known acceptance preserved after optional postcommit failure, no second posting or fabricated rollback | D31 §7/15; BR-018/023 | P09-S02-T011-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T011-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T011-AC-001; AS-008-C06; BR-021; P09-V12 | Real isolated replica fault matrix with coherent before/after independent collection facts. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | No partial source/status/H/R/freshness/control/firstUse/movement/operation/currency from this attempt; earlier independent stock/history/locks unchanged | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T011-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T011-AC-002; BR-005/017/021; P09-V09/V12/V17; V31-01 | Actual normal first-zero source/replica atomic write failures. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | No accepted/Posted or partial freshness/control/firstUse/currency lock; no fake zero movement introduced, source saved review retained as before | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T011-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T011-AC-003; D31 §7/15; BR-018/023 | Real normal source/evidence/diagnostic distinction and T010 outcome reference. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Required source/movement/accepted evidence failure aborts; known acceptance preserved after optional postcommit failure, no second posting or fabricated rollback | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T011; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | BR-005/015/016/018/021/023/024/025; AS-008-C06; NFR-005/012; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T011; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T011 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D29/31 count/write ordering and required evidence; D34 §9.2; P09-V12/V17; V31-01; V34-21; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T012–T015 consume complete current safety evidence; required missing fault stage remains open. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T012

**Verify both-plan posting, scoped floor/result reads and fixed-demo denial**

- [ ] P09-S02-T012 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Verify source-specific count.post and historical/lookup surfaces enforce current session, linked-resource and workspace authority. Counts remain included on both private plans, fixed demo read-only.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Verify both-plan posting, scoped floor/result reads and fixed-demo denial | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | BR-020/024; NFR-003/004/005; AS-010-C01/C02/C03/C04/C05/C06; AS-008-C02; V31-13 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| BR-020/024; NFR-003/004/005; AS-010-C01/C02/C03/C04/C05/C06; AS-008-C02; V31-13 | D12/13/22/28; D29/30 §§3/11/13–15; D31 §§6/14.4/16; P09-V18 | Both private plans/current protection; Source/floor/result non-disclosure; Fixed demo and retired epoch | P09-S02-T012-AC-001; P09-S02-T012-AC-002; P09-S02-T012-AC-003 | T013 independently reconciles physical/source facts; T014 qualifies all current changed screens and finite read/workload behavior. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T005 | entry | Integrate Posted history, terminal guards and durable use boundaries; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T007 | entry | Deliver the real Post count review and accepted/blocked/unknown UI; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T008 | entry | Prove original-key replay and independent source/effect uniqueness; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T010 | entry | Qualify bounded driver commit, lost responses and current recovery lifetimes; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T011 | entry | Prove complete rollback at every count-post write boundary; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/counts.security.test.ts; actual counts/operation/floor/current auth collaborators | Planned actual normal two-context/private-plan tests | Direct API current scope/security/strict errors and finite projections | No client ID/key/plan flag authority |
| tests/e2e/counts.access.spec.ts; shared private/demo/access/query consumers | Actual normal UI and fixed safe demo required | Retired/source/result/marker/form scope and no owner-cookie elevation | No private payload/key/digest/session evidence |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Create normal isolated Starter and Pro sources with current configured-owner sessions; successful eligible post/read on both, no transfer Pro gate imported from compact registry notation.
2. Exercise missing/expired/ineligible current identity/authVersion, origin/CSRF/strict verbs/body/header, wrong source/line/bin/product/warehouse/balance/reservation/order/operation and two private scopes; exact D30 safe problems/no foreign echoes.
3. Current authorization/source binding applies before accepted replay/result disclosure; accepted old source revision may replay without today's new admission gates, but key/marker is never authority. Foreign digest/key conflict reveals no stored payload.
4. Validate full authorized blocker pages/context and correct own order/source links; demo count collection/detail only safe transform snapshots H/R with no trusted IDs/revisions/generation/eligibility/operation linkage.
5. Recognized demo create/edit/review/recount/cancel/post/blockers/operations paths cannot invoke private writer/result proxy even with owner cookie/CSRF. Retired private results/markers/forms/cache/toasts/nav remain hidden after current scope change.
6. Record actual direct API plus browser source-specific evidence and current local limits; later whole demo/publication/host/security qualification remains distinct.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T012-AC-001 | Actual normal eligible Starter/Pro count posts and current session/origin/CSRF/strict input failures | Core posting succeeds both plans, exact current protection/direct API enforcement and no frontend-only/Pro gate or partial denied-attempt effect | D22/28; AS-010; V31-13; P09-V18 | P09-S02-T012-VERIFY-001 |
| P09-S02-T012-AC-002 | Foreign parent/source/snapshot/balance/order/operation/key and paged blocker/lookup requests | Exact safe scoped finite result or rejection, no foreign details/raw payload/digest or read-failure no blockers; original accepted replay still current-authorized | AS-010-C01–C06; AS-008-C02; D30 §§13–14 | P09-S02-T012-VERIFY-002 |
| P09-S02-T012-AC-003 | Owner-cookie demo post/blocker/result attempts and delayed retired private results/markers | No demo mutation/private result elevation, safe H/R-only count snapshots; no retired form/cache/toast/nav/marker exposure or persistent private payload | D13/30 §15; AS-017-C09/C10 | P09-S02-T012-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T012-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T012-AC-001; D22/28; AS-010; V31-13; P09-V18 | Actual normal two-plan API/browser/source/stock assertions. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Core posting succeeds both plans, exact current protection/direct API enforcement and no frontend-only/Pro gate or partial denied-attempt effect | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T012-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T012-AC-002; AS-010-C01–C06; AS-008-C02; D30 §§13–14 | Actual normal two-workspace API/floor/lookup/history assertions. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Exact safe scoped finite result or rejection, no foreign details/raw payload/digest or read-failure no blockers; original accepted replay still current-authorized | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T012-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T012-AC-003; D13/30 §15; AS-017-C09/C10 | Direct demo API plus actual private/demo/relogin browser/storage checks. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | No demo mutation/private result elevation, safe H/R-only count snapshots; no retired form/cache/toast/nav/marker exposure or persistent private payload | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T012; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | BR-020/024; NFR-003/004/005; AS-010-C01/C02/C03/C04/C05/C06; AS-008-C02; V31-13; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T012; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T012 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D12/13/22/28; D29/30 §§3/11/13–15; D31 §§6/14.4/16; P09-V18; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T013 independently reconciles physical/source facts; T014 qualifies all current changed screens and finite read/workload behavior. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T013

**Reconcile independent count, commitment and physical-history oracles**

- [ ] P09-S02-T013 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Prove count-specific normal conservation/source/history outcomes from independent coherent facts. Keep the full no-opening proposal sequence explicitly owned and unqualified until its genuine prefix is run.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Reconcile independent count, commitment and physical-history oracles | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | FR-CNT-001/002/003/004; BR-001/002/015/016/017/018/021/025; AS-008-C01/C02/C03/C04/C05/C06; AS-001-C06/C07 contribution |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002/003/004; BR-001/002/015/016/017/018/021/025; AS-008-C01/C02/C03/C04/C05/C06; AS-001-C06/C07 contribution | D17/22/29–31; D34 §§5/8/12/15; F34-01/F34-06; V34-12/13; P09-V07–V17/V21 | Independent current count and physical facts; Immutable correction and used-zero boundary; Full proposal contribution and precise remaining owner | P09-S02-T013-AC-001; P09-S02-T013-AC-002; P09-S02-T013-AC-003 | T014 current UI/query qualification and T015 phase/handoff reconciliation preserve any actual full-prefix/global outstanding procedure. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T005 | entry | Integrate Posted history, terminal guards and durable use boundaries; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T008 | entry | Prove original-key replay and independent source/effect uniqueness; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T009 | entry | Qualify real freshness, floors and valid concurrent stock/source actions; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T010 | entry | Qualify bounded driver commit, lost responses and current recovery lifetimes; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T011 | entry | Prove complete rollback at every count-post write boundary; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T012 | entry | Verify both-plan posting, scoped floor/result reads and fixed-demo denial; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/counts.conservation.test.ts; tests/fixtures/ normal source factories | Planned independent actual fixture manifest/oracles | Per-balance physical sum, active reservation sum, fixed source/review/generation/result identity | No implementation helper/page total as its own oracle |
| Actual normal purchasing/sales/fulfillment/count services and immutable readers | Individual producer readiness required | No-opening PO 100/receive 60/reserve-pick-ship 30/close 40/count 29 integrated procedure when actual prefix ready | Missing full prefix remains P12-owned integration, not fake opening or blanket S02 entry |
| Existing evidence/traceability/phase/handoff owners | Future implementation records only | Exact current versus full proposal/sample/global/native-host scope binding | No new control/evidence now |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. From actual normal complete actions, independently read coherent balance/movement/reservation/source/operation sets: H = sum signed physical contributions, R = sum matching active reservations,0≤R≤H, A = H − R. Include durable zero, fixed initial/current identities and snapshot variance/review/generation bindings.
2. Assert actual H=10 / R=4/counted 9→9/4/5/-1; counted 3 or 0 under R=4 whole denial; counted 10→10/4/6 with genuine freshness / no movement; unreserved 10 → 0/-10, captured 0→5/+5, first 0→0/no movement, mixed -1/+1 separate reasoned effects.
3. Verify per-line sourceLineId=contributionId, source type/count reference, leg/type/balance/snapshots/actor/acceptance time/reason, operation result ordered IDs/source revision and no reservation/pick/release/closure/zero count physical pseudo-events.
4. Continue real accepted opening 10→fresh counted 0→durable zero; fresh opening key cannot replenish, original opening replay remains same result. New legitimate correction count posts without editing prior source/movements.
5. Define and execute full F34-01 only when actual normal no-opening P05/P06/P07 prefix exists: PO 100/receive 60/reserve-pick-ship 30/close 40/count 29 yields H29/R0/A29, outstanding 0 and exactly +60/-30/-1 contributions. Do not insert opening or raw historical source to claim it.
6. Missing full-prefix producer does not become universal S02 entry or waive current AS-008/R/floor/stock writers. Record exact remaining P12 full-system procedure/producer/task association UNBOUND until authored; no full AS-001 family PASS unless complete real sequence executed.
7. Retain exact current versus seed-manifest/report/global/host/restore evidence limits and fix actual discrepancies at canonical owner without direct balance patches.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T013-AC-001 | Complete real normal count/floor/stale/zero/mixed/correction fixtures | Whole independent H/R/A/contribution/source/generation/review/result and no-extra-physical-event oracles agree, durable zero/history retained; missing required normal R case remains open | AS-008-C01–C06; V34-12/13; F34-06 | P09-S02-T013-VERIFY-001 |
| P09-S02-T013-AC-002 | Normal opening 10→counted 0/new correction and original replay/fresh opening attempt | Accepted original history immutable, fresh opening cannot replenish used/completed tuple, original replay unchanged, current correction through new saved reviewed count only | BR-018/025; P09-V16; D31 §13 | P09-S02-T013-VERIFY-002 |
| P09-S02-T013-AC-003 | Inspect actual no-opening prefix readiness and integrated procedure evidence | When run, exact final 29 and +60/-30/-1/no-opening contributions; otherwise explicit P12 F34-01/AS-001-C06/C07 integration remains NOT RUN with precise absent producer, no full proposal/family/seed claim | P09-V21; F34-01; AS-001-C06/C07; parent §12 | P09-S02-T013-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T013-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T013-AC-001; AS-008-C01–C06; V34-12/13; F34-06 | Real coherent DB/API/normal source and physical/reservation independent manifest comparison. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Whole independent H/R/A/contribution/source/generation/review/result and no-extra-physical-event oracles agree, durable zero/history retained; missing required normal R case remains open | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T013-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T013-AC-002; BR-018/025; P09-V16; D31 §13 | Actual guarded internal opening plus normal count/history service/API assertions. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Accepted original history immutable, fresh opening cannot replenish used/completed tuple, original replay unchanged, current correction through new saved reviewed count only | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T013-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T013-AC-003; P09-V21; F34-01; AS-001-C06/C07; parent §12 | Actual normal complete sequence if ready; otherwise exact scoped evidence/dependency/handoff review, no fabricated application PASS. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | When run, exact final 29 and +60/-30/-1/no-opening contributions; otherwise explicit P12 F34-01/AS-001-C06/C07 integration remains NOT RUN with precise absent producer, no full proposal/family/seed claim | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T013; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | FR-CNT-001/002/003/004; BR-001/002/015/016/017/018/021/025; AS-008-C01/C02/C03/C04/C05/C06; AS-001-C06/C07 contribution; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T013; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T013 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D17/22/29–31; D34 §§5/8/12/15; F34-01/F34-06; V34-12/13; P09-V07–V17/V21; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T014 current UI/query qualification and T015 phase/handoff reconciliation preserve any actual full-prefix/global outstanding procedure. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T014

**Qualify current count screens, coherent reads and measured workload**

- [ ] P09-S02-T014 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Verify the completed count-post/history/error/recovery experience at required actual browser/accessibility layers and exact bounded coherent query/workload contracts. Carry unchanged valid S01 evidence only when revision/context supports it.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Qualify current count screens, coherent reads and measured workload | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | FR-CNT-004; NFR-006/007/008/009/012/017; AS-017-C01/C07/C08/C09/C10 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| FR-CNT-004; NFR-006/007/008/009/012/017; AS-017-C01/C07/C08/C09/C10 | D07/08/22/26/27/28; D29/30 finite queries; D31 §16.1; D34 §§12–16; P09-V19/V20; V34-12/13/19 | Exact finite coherent count/post history reads; Measured safe workload and bounds; Actual current browser and accessibility matrix | P09-S02-T014-AC-001; P09-S02-T014-AC-002; P09-S02-T014-AC-003 | T015 reconciles both-sprint current phase scope and real later-consumer interfaces; T016 records actual outcomes. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T007 | entry | Deliver the real Post count review and accepted/blocked/unknown UI; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T009 | entry | Qualify real freshness, floors and valid concurrent stock/source actions; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T010 | entry | Qualify bounded driver commit, lost responses and current recovery lifetimes; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T011 | entry | Prove complete rollback at every count-post write boundary; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T012 | entry | Verify both-plan posting, scoped floor/result reads and fixed-demo denial; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T013 | entry | Reconcile independent count, commitment and physical-history oracles; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/counts/; frontend/src/features/counts/; shared form/dialog/table/status/token owners | Actual normal current screens required | Full selected scope/review/post/zero/history/floor/stale/recount/uncertain/current access UX | No screenshot/DOM/native-emulation substitution |
| backend count/floor/movement/operation query owners; backend/tests/integration/counts.queries.test.ts | Actual finite coherent read services required | Exact filters/row-versus-order totals/terminal behavior/current snapshot/workload/index/deadline | No count CSV/import/PDF/new browser action routes |
| tests/e2e/counts.*.spec.ts; existing manual/AT evidence owners | Planned current normal target/procedure matrix | Actual supported browsers/engines/keyboard/NVDA+Edge/viewports/styles and measured queries | Required missing current target leaves acceptance open |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Verify exact list CountQuery and finite CountRow/detail/eligibility/FloorQuery/operation/movement projections: normalized literal reference≤100 code points, lifecycle/warehouse/bin/product/created interval, created-desc stableID,1-based default 25/max 100/full matching meta/empty beyond range.
2. Use inclusive-start/exclusive-end workspace-timezone date conversion; coherent one-response primary snapshot for rows/context/total/eligibility/floor/order counts. Post between internal reads must not mix generations; pages/refetch are new observations, required read failure unavailable not fresh/zero. Terminal blockers 409 STATE_CONFLICT/eligibility null.
3. Measure actual documented D34 safe representative query profile and max 100-line count boundary separately; record actual query plans, timings/bounds/errors/encoded size/resource cleanup. Ordinary response DB 5s / client 8s, lookup DB 2s / client 5s and mutation 8s body / 15s response/client 20s apply. Explain alone is not measured observation latency.
4. Run actual current Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit normal signed/zero/mixed/floor/stale/recount/terminal/correction/history/unknown/storage/epoch states. Every changed screen narrow 390/desktop 1440, applicable 320×800,390×844,768×1024,1024×768,1440×900; touch 390 portrait/landscape labeled emulation.
5. Verify keyboard route/title/heading focus, full 100-line review navigation, labels/units/blank versus zero/error summary/one announcement, dialog trap/return/Escape/Close and useful-input preservation. Actual NVDA+Edge, contrast, 200% text, 320 CSS reflow, spacing, forced-colors/reduced-motion under D34.
6. Record source/revision/environment/browser/viewport/style/AT/expected-observed/result/limits; static code/DOM/screenshot is not actual visual/native/AT proof. Missing required current target/layer/R branch remains NOT RUN, no wholesale P12 deferral. Reuse only valid unchanged evidence, fix/rerun affected checks.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T014-AC-001 | Actual filters/pages/current stock post between internal queries, read outage and terminal detail/blockers | Exact bounded rows/meta/order-versus-allocation totals/initial-current history/eligibility snapshot; terminal eligibility null/blockers conflict, unavailable not zero/fresh; no GET materialization | NFR-009/017; D30 §§4–5/11/13–14; P09-V19 | P09-S02-T014-VERIFY-001 |
| P09-S02-T014-AC-002 | Actual documented D34 profile and separate 100-line boundary fixture | Required read/lookup/mutation budgets and resource cleanup measured with exact query predicates/plans, honest limits; no profile silently altered or unbounded history/extra export feature | D34 §15; D31 §4.2/16.1; NFR-009/017 | P09-S02-T014-VERIFY-002 |
| P09-S02-T014-AC-003 | Normal current screen/state matrix across required native/engine/manual/AT/style targets | Complete whole-count behavior/errors/recovery/history/focus/keyboard/announcements/responsiveness at required layers, emulation accurately labeled; any required missing current layer blocks exit | AS-017-C01/C07–C10; NFR-006/007/008; D34 §13; P09-V20 | P09-S02-T014-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T014-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T014-AC-001; NFR-009/017; D30 §§4–5/11/13–14; P09-V19 | Real API/replica concurrent observation/query/serialization assertions. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Exact bounded rows/meta/order-versus-allocation totals/initial-current history/eligibility snapshot; terminal eligibility null/blockers conflict, unavailable not zero/fresh; no GET materialization | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T014-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T014-AC-002; D34 §15; D31 §4.2/16.1; NFR-009/017 | Actual owned workload timing/plan/encoded-size/resource evidence. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Required read/lookup/mutation budgets and resource cleanup measured with exact query predicates/plans, honest limits; no profile silently altered or unbounded history/extra export feature | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T014-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T014-AC-003; AS-017-C01/C07–C10; NFR-006/007/008; D34 §13; P09-V20 | Actual browser/manual/AT/visual normal workflows, automation supporting. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Complete whole-count behavior/errors/recovery/history/focus/keyboard/announcements/responsiveness at required layers, emulation accurately labeled; any required missing current layer blocks exit | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T014; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | FR-CNT-004; NFR-006/007/008/009/012/017; AS-017-C01/C07/C08/C09/C10; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T014; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T014 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | D07/08/22/26/27/28; D29/30 finite queries; D31 §16.1; D34 §§12–16; P09-V19/V20; V34-12/13/19; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T015 reconciles both-sprint current phase scope and real later-consumer interfaces; T016 records actual outcomes. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T015

**Validate both-sprint phase exits and downstream count interfaces**

- [ ] P09-S02-T015 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Reconcile earned S01/S02 current count outcomes against every assigned P09 assertion and define precise normal source/data handoff to stock, reports, seed and system/operations consumers. No downstream PASS is required to build its producer.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Validate both-sprint phase exits and downstream count interfaces | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | FR-CNT-001/002/003/004; BR-015/016/017/018/023/025; NFR-018; AS-008-C01/C02/C03/C04/C05/C06; AS-018-C07 |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002/003/004; BR-015/016/017/018/023/025; NFR-018; AS-008-C01/C02/C03/C04/C05/C06; AS-018-C07 | P09 §§8–12; master §7.10; central P09→P10 dependencies; D22/29–32/34/37; protocol | Both-sprint current assertion coverage; Consumable canonical downstream interface; Precise remaining global and operational owner | P09-S02-T015-AC-001; P09-S02-T015-AC-002; P09-S02-T015-AC-003 | T016 synchronizes real existing records; only actually authorized dependency-ready later work may proceed. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T008 | entry | Prove original-key replay and independent source/effect uniqueness; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T009 | entry | Qualify real freshness, floors and valid concurrent stock/source actions; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T010 | entry | Qualify bounded driver commit, lost responses and current recovery lifetimes; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T011 | entry | Prove complete rollback at every count-post write boundary; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T012 | entry | Verify both-plan posting, scoped floor/result reads and fixed-demo denial; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T013 | entry | Reconcile independent count, commitment and physical-history oracles; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| P09-S02-T014 | entry | Qualify current count screens, coherent reads and measured workload; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint and S01; parent 00_Phase_Plan.md actual exit owners | Existing authored plans; no runtime PASS at authoring | Every P09-V01–V22/current exit mapped to actual task/check/source/evidence or explicit remaining owner | No source/phase/control update by this request |
| Canonical stock/count/history/result/current floor/read interfaces | Actual normal source/controls/accepted/freshness/physical evidence required | Same canonical identities/snapshots/generations/zero-firstUse/currency/no-movement facts | P10/11/12/13 reuse owners, no duplicate reporting/stock engine |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Review real S01 capture/entry/saved review/edit/no-op/recount/cancel/read/both-plan/current matrix outcomes, then actual S02 final fresh floor/reason/zero-signed/mixed/use/currency/history/replay/races/fault/driver/journal/query/browser evidence. Do not mark original S01-only deferred post branches complete without current normal integration.
2. Map each P09-V01–V22 and P09-EXIT assertion to exact actual task AC/procedure/source/result/revision/environment/evidence; distinguish current required exit from explicitly later full-system/no-opening/global/native-host/restore qualification. Required current FAIL/NOT RUN or unknown blocks its claimed handoff.
3. Verify real canonical source/line/initial-current snapshot/generation/review/post/accepted identity, stock versus control revisions/firstUse, signed movement per nonzero line and zero no-movement/current floor projection interfaces safely consumable by P10.
4. Carry central P10-S01 actual P05-S02/P07-S02/P08-S02/P09-S02 prerequisites; no future report/sample PASS before earned count producer or new phase gate. Atomic downstream associations remain UNBOUND until authored/bound.
5. Provide P11 exact normal count services/accepted replay/finite safe projections for full D32 manifest, without claiming complete seed rerun/private preservation/public capture. P12 owns missing whole-system/no-opening prefix/full families; P13 actual multi-member/native-host/provider/security/backup/custody/restore/rewound accepted-tail procedure remains separately qualified.
6. Record exact source/effect/outcome interface, current limitations/unresolved intent/target, and actual next authorized ready consumer or missing capability. S02/phase completion never proves all M4 or release.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T015-AC-001 | Compare actual S01/S02 source/check/evidence to every P09 current assertion | Every assigned required branch has actual independent proof and normal deferred S01 post/terminal consumer integration; no family-only PASS, hidden normal R/layer/fault or unresolved current effect | P09 §§8–9; AS-008-C01–C06; V34-12/13/19/21 | P09-S02-T015-VERIFY-001 |
| P09-S02-T015-AC-002 | Inspect actual count/stock/result/history/read/source facts and central consumer dependencies | Real fixed initial/current/final/review/generation/source/currency/freshness/zero/nonzero/identity interfaces, exact P10 other-source prerequisites and no future consumer success self-gate/new engine | P09 §12; master/schedule; D22/29–31 | P09-S02-T015-VERIFY-002 |
| P09-S02-T015-AC-003 | Inspect full proposal/seed/system/topology/host/recovery qualification | Exact P12 absent full-prefix/global and P11/P13 sample/native/provider/multi-member/backup/restore branches retained NOT RUN unless actually earned; no full M4/release claim or absence-based original noncommit | AS-018-C07; D32/34–37; P09-V21/V22 | P09-S02-T015-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T015-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T015-AC-001; P09 §§8–9; AS-008-C01–C06; V34-12/13/19/21 | Actual source/task/phase/procedure/evidence reconciliation. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Every assigned required branch has actual independent proof and normal deferred S01 post/terminal consumer integration; no family-only PASS, hidden normal R/layer/fault or unresolved current effect | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T015-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T015-AC-002; P09 §12; master/schedule; D22/29–31 | Actual contract/consumer/interface and dependency review. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Real fixed initial/current/final/review/generation/source/currency/freshness/zero/nonzero/identity interfaces, exact P10 other-source prerequisites and no future consumer success self-gate/new engine | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T015-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T015-AC-003; AS-018-C07; D32/34–37; P09-V21/V22 | Actual current versus later owner/target/task-binding/evidence review. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Exact P12 absent full-prefix/global and P11/P13 sample/native/provider/multi-member/backup/restore branches retained NOT RUN unless actually earned; no full M4/release claim or absence-based original noncommit | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T015; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | FR-CNT-001/002/003/004; BR-015/016/017/018/023/025; NFR-018; AS-008-C01/C02/C03/C04/C05/C06; AS-018-C07; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T015; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T015 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | P09 §§8–12; master §7.10; central P09→P10 dependencies; D22/29–32/34/37; protocol; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | T016 synchronizes real existing records; only actually authorized dependency-ready later work may proceed. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


### P09-S02-T016

**Reconcile task evidence, traceability and the resumable P09 handoff**

- [ ] P09-S02-T016 complete: implementation, required verification, evidence and owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; one active task per agent |
| Branch/worktree/change context | NONE RECORDED for execution; inspect current assigned context before starting |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before claiming readiness |

#### 1. Objective and scope

Close actual implementation records only when contracts, consumers, current required verification and evidence agree. This documentation request creates task definitions, not execution or control updates.

| Included contribution / consumer | Explicit boundary | Owning reference |
| --- | --- | --- |
| Reconcile task evidence, traceability and the resumable P09 handoff | Complete assigned current API/data/UI or verification outcome; exact later consumer stated in handoff | NFR-018; AS-018-C07; FR-CNT-001/002/003/004 contribution |
| Later release work | Full report/export/sample/publication/global/multi-member/provider/native-host/backup/restore/release qualification remains its actual owner, without waiving a required current count branch | Parent phase §12; D11/34–37 |

#### 2. Exact requirements and contracts

| Existing requirement / child IDs | Exact owning sections | Independent contribution | Local acceptance IDs | Remaining owner |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-CNT-001/002/003/004 contribution | Protocol; D37 §14; Evidence README; P09 §§9/12; sprint/task templates | Actual canonical task/result agreement; Traceability and honest phase scope; Resumable existing handoff | P09-S02-T016-AC-001; P09-S02-T016-AC-002; P09-S02-T016-AC-003 | Continue only authorized next ready work after true P09 exits and central consumer prerequisites; this request writes only S02. |

Read the owning sections and actual source before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage, wire and consistency authority; task wording does not introduce an enum, body field, stock policy or additional ledger.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable contract | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013/T014 handoff; P04-S02 and current P02/P03; assigned protocol scope | entry / before action | Real fixed saved Reviewed source/current floor reader and canonical stock/coordinator/current access/master contracts as required; owned normal fixtures/targets | Planning/foundation inspected; no P09 runtime evidence | T001 assesses exact missing capability; no model/raw Reviewed/orphan R or universal new P05–P08 gate | Readiness/contract assessment can proceed; mutation waits for actual prerequisite |
| P09-S02-T015 | entry | Validate both-sprint phase exits and downstream count interfaces; actual usable consumed interface/evidence, not checkbox alone | NOT RUN; NONE RECORDED | Inspect the producer and exact needed capability; record missing branch in existing owners | Start dependent runtime work only when its consumed capability is real |
| All local assertions and applicable section 7 integration/current exits | exit | Actual implementation/consumer/check/evidence/record agreement at required layer; no hidden required FAIL/NOT RUN/unknown | NOT RUN; NONE RECORDED | Keep missing current layer/source precise; later global/native/host/restore separately owned | Earn outcome after implementation; do not require own future verification to begin |

Only usable capabilities satisfy entry; earned acceptance is an exit. Keep the dependency graph acyclic and preserve original reviewed intent through retries. Unavailable required current normal-source/replica/browser/AT evidence stays open.

#### 4. Existing implementation and expected files

| Existing/planned path or owner | Inspected baseline / availability | Required change or verification responsibility | Consumer / ownership boundary |
| --- | --- | --- | --- |
| This S02 canonical task blocks/index and parent phase; S01 actual task owners | Existing plans and requested S02 | Actual task checkboxes/status/results and phase current exits during execution | No duplicate tracker or reset of earlier actual results |
| Existing PROGRESS/HANDOFF/BLOCKERS_AND_OPEN_QUESTIONS/DECISIONS_LOG; D37 | Existing owners; preserve unrelated changes | Exact revision/environment/expected-observed/result/limits/unresolved and next task bindings | No sibling record writes now |
| Documents/Implementation/Evidence/ under existing policy | No P09 runtime artifacts recorded by authoring | Sanitized actual task/AC/AS/V/procedure/revision/target/result/limitations | No placeholder run or private key/digest/payload/session/contact evidence |

Paths describing new services/tests are planned representative names; reuse actual equivalents under [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Inspect manifests and lockfiles before executing commands. Preserve unrelated files and canonical owner boundaries.

#### 5. Ordered implementation steps

1. Reinspect actual task/check/evidence/consumer agreement and retained FAIL history, required current layer coverage and late-work/unknown outcomes; leave required missing verification open.
2. Bind actual requirement/child/task/AC/procedure/V/source/result/existing artifact in document 37 and affected owning contracts/phase/progress; do not infer completion from task count, schedule day or family label.
3. Update only actual canonical task/index/phase/progress/traceability/decisions/blockers as applicable during authorized implementation, preserving P00/P01/P07/P08 and unrelated user results. C32-01/DEC-019 resolved report source remains resolved, not new count scope.
4. Write existing HANDOFF with actual active/completed task, branch/worktree/revision/change context, code/consumer/check/evidence, unknown outcomes/blockers/exact next authorized dependency-ready task or precise missing association.
5. Set DONE/check task only after full assigned current implementation/verification/evidence/records agree; P09 phase needs both sprint exits, later M4/report/sample/global/native-host/restore/release independent. No extra file/operational action by this authoring.

#### 6. Observable acceptance

| Local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / exact contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P09-S02-T016-AC-001 | Review every current S02 task/AC/integration/exit and actual artifacts | Implementation/consumers/checks/results/checkboxes/index/phase/evidence consistent, no current unknown/FAIL/NOT RUN hidden and earlier valid evidence preserved | Protocol; P09 current exits; NFR-018 | P09-S02-T016-VERIFY-001 |
| P09-S02-T016-AC-002 | Reconcile owning contracts/D37/phase/progress/current and later assertions | Real IDs/procedures/results bound in existing owners, exact current P09 versus remaining M4/full system/seed/host/restore/release scope retained; no invented task/artifact/date/commit | D37 §14; P09 §12; AS-018-C07 | P09-S02-T016-VERIFY-002 |
| P09-S02-T016-AC-003 | End authorized implementation session | Existing HANDOFF exact actual context/evidence/limits/unknown/blockers/next ready task or UNBOUND association, no unrequested publication/deployment/repair | AS-018-C07; protocol; Evidence README | P09-S02-T016-VERIFY-003 |

#### 7. Verification plan and actual results

| Procedure ID / planned location | Exact assertion references | Independent fixture / required layer and safe target | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S02-T016-VERIFY-001 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T016-AC-001; Protocol; P09 current exits; NFR-018 | Actual source/check/task/evidence readback. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Implementation/consumers/checks/results/checkboxes/index/phase/evidence consistent, no current unknown/FAIL/NOT RUN hidden and earlier valid evidence preserved | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T016-VERIFY-002 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T016-AC-002; D37 §14; P09 §12; AS-018-C07 | Actual cross-record/assertion/source/evidence review. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Real IDs/procedures/results bound in existing owners, exact current P09 versus remaining M4/full system/seed/host/restore/release scope retained; no invented task/artifact/date/commit | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |
| P09-S02-T016-VERIFY-003 — PLANNED; use affected test/service/manual owner in §4 | P09-S02-T016-AC-003; AS-018-C07; protocol; Evidence README | Readback actual control/artifact references with sensitive data redacted. Use owned synthetic normal source/real replica/current browser where required; explicit policy/anomaly vectors do not establish normal acceptance. | Existing HANDOFF exact actual context/evidence/limits/unknown/blockers/next ready task or UNBOUND association, no unrequested publication/deployment/repair | NOT RUN | NONE RECORDED | Run exact current required branch at its actual layer; retain missing dependency/target and later scope explicitly. |

Follow [34](../../34_Testing_Strategy_and_Test_Data.md) and the [Evidence policy](../Evidence/README.md). Inspect actual scripts/targets before running. Mocks cannot prove replica atomicity/races/driver timing, screenshots/static DOM cannot prove native/AT behavior, and current absence/later denial cannot settle an earlier unknown intent. Keep FAIL history and rerun affected checks after fixes; settle tracked work before owned cleanup.

#### 8. Required record updates

| Owning record | Required update during authorized implementation | Binding/evidence | Initial state / limitation |
| --- | --- | --- | --- |
| This canonical task / derived index | Actual claim/status/steps/results/checkbox only when complete | P09-S02-T016; local AC/VERIFY IDs above | NOT STARTED; authoring is not execution |
| Parent phase / existing PROGRESS / affected owning specifications / D37 | Actual current outcomes, consumer/contract agreement, requirement-child-task-procedure-result mapping and partial/full phase scope as earned | NFR-018; AS-018-C07; FR-CNT-001/002/003/004 contribution; actual source/revision/target/evidence | UNBOUND cross-file associations until actually recorded; no updates now |
| Existing DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Material contract discrepancy, exact missing capability/target/unknown and resolution condition when relevant | Existing issue/decision IDs or actual authorized new entry; no invented resolution | No runtime blocker/decision created by authoring |
| Existing Evidence / HANDOFF owners | Actual revision/date/environment/procedure/independent expected-observed/results/limits, unknown outcomes and precise next action | P09-S02-T016; actual sanitized artifacts only | NONE RECORDED; no extra file/placeholder/control update now |

#### 9. Execution observations and resumable handoff

| Actual run/change context | Procedure/change | Local check | Expected / actual observation | Result | Evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only | Task planned; no implementation or operational procedure run | P09-S02-T016 acceptance/verification register | Future assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual dependencies before implementation |

| Remaining / receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified scope | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; no runtime result earned | Protocol; D37 §14; Evidence README; P09 §§9/12; sprint/task templates; dependencies above | All current local assertions/consumers/checks/evidence/records | Claim only actually authorized dependency-ready work |
| Next consumer / remaining owner | Continue only authorized next ready work after true P09 exits and central consumer prerequisites; this request writes only S02. | NONE RECORDED; actual source/evidence needed | Required missing current branch blocks its exit; precise later owner stays explicit | Record actual earned interface, limitations and exact next step in existing HANDOFF |
| Current one-file request | Only S02 task definitions authored | User request / protocol | No sibling/source/test/config/evidence/control/DB/browser/operator/seed/commit/deploy action | Review requested document only |

Check this task only when implementation, required current verification, actual evidence and owning records agree. Preserve private payloads, credentials/session/CSRF, operation keys/digests and real contacts outside ordinary evidence. Known acceptance, definite failure of this attempt and unresolved original intent remain distinct.


## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P09-S02-INTEGRATION-001 — real signed/positive/zero-target/mixed posting | T002–T005/T007/T013; AS-008-C01/C06; P09-V07; V34-12/13 | Normal real S01 saved review plus normal R=4/unreserved/absent selected tuples; protected API/actual UI/real replica; independent source/physical/commitment oracle | H=10 / R=4/counted 9→9/4/5/-1; unreserved 10 → 0/-10; captured 0→5/+5; mixed -1/+1 retained separately despite net zero, saved reason/current complete source/provenance/result atomic | NOT RUN | NONE RECORDED; raw positive/Reviewed source, own helper/page totals or partial visible rows insufficient |
| P09-S02-INTEGRATION-002 — genuine zero completion/first-post lock | T004/T005/T008/T009/T011/T013; AS-008-C05; P09-V09/V10/V16/V17; V31-10/12 | Normal fresh H=10 / R=4/counted 10 and separate legal first-post permanent-lock-absent zero counted 0; actual source/API/UI/replica with independent row/control/use/workspace facts | Posted/accepted with movementIds=[], unchanged H/R but genuine stock/control revision advance on every line/firstUse if null/source-linked currency lock; stales other old count, original replay no further change | NOT RUN | NONE RECORDED; no fake zero movement/no-op H=H/source-only fence/deleted prior lock/currency-free product |
| P09-S02-INTEGRATION-003 — complete reservation floor and post-release stale | T004/T007/T009/T012/T013; AS-008-C02/C03; P09-V08; BR-016 | Real normal active SO/reservations/allocations incl many matching rows/orders; coherent API/replica/current UI and full paged floor reader | Counted 3/0 under R=4 whole deny with safe exact CountContext/full active allocation-row pages vs distinct-order inline≤25/truncated; real release stales old snapshot, explicit whole recount/re-entry/review before post | NOT RUN | NONE RECORDED; no clamp/release/force/page-summed R/failed-read no blockers/no-R substitute |
| P09-S02-INTEGRATION-004 — current source/freshness/race ordering | T009; AS-008-C03/C04; P09-V02/V05/V06/V10/V11; V31-09/10; V34-21 | Actual normal reserved-only/away-back/overlapping zero-signed source and other stock/edit/recount/cancel/metadata writers; separate replica sessions and genuine pre-exclusive barriers | Reachable both serial orders/true overlap with ≥10 fresh critical repetitions, one coherent whole result, old Expected/generation never rebased; control-only not stock freshness, zero-variance post truly stale overlap, no repeated discrepancy | NOT RUN | NONE RECORDED; no impossible contender or raw future source; missing required actual normal branch stays open |
| P09-S02-INTEGRATION-005 — all applicable definite-abort writes | T011; AS-008-C06; P09-V12/V17; V31-01; V34-21 | Actual signed/mixed/zero-first-post body and each real sequential control/row/source/movement/currency/accepted write plus precommit; independent complete before/after facts | No partial attempt source/H/R/freshness/control/use/movement/operation/lock; earlier accepted facts unchanged; required audit abort versus optional postcommit diagnostic acceptance distinguished | NOT RUN | NONE RECORDED; late work settled before cleanup, no repair/mock-only pass or ambiguous commit labeled rolledBack |
| P09-S02-INTEGRATION-006 — source/action/effect identity and original replay | T003/T004/T008; BR-023/025; P09-V13; V31-05 | Actual normal nonzero/mixed/zero, installed named indices, same-key overlap/restart/source changes/original accepted evidence primary-majority | Original accepted IDs/summary replay without source/stock/control effects, changed source/revision/generation KEY_REUSE, fresh-key terminal ALREADY_POSTED/no alias; duplicate effect never skipped | NOT RUN | NONE RECORDED; accepted preflight alone not mechanism, no pending ledger/TTL/zero movement marker/digest disclosure |
| P09-S02-INTEGRATION-007 — actual body/commit/deadline and late work | T010; P09-V14; D31 §§4.2/15; V34-21 | Actual locked driver/real count command on owned topology, recorded session/transaction/commit phase/attempt timing/in-flight ownership | Bounded fresh body only definite abort; ambiguous same-transaction commit/evidence only, shared 8s body / 15s response/client 20s, actual commit/transport/pool limits, no new scheduling after deadline; late work bounded/owned/quiescent | NOT RUN | NONE RECORDED; timer/Promise.race/abort/deprecated timeoutMS not proof, multi-member/actual-host branches distinct |
| P09-S02-INTEGRATION-008 — real normal journal/response-loss/current access | T006/T007/T010; AS-017-C07–C10; P09-V14/V15; V34-19; SG-04 | Actual normal signed and zero commit with response suppressed; actual browser/server/lookup/timers/sessionStorage, full/corrupt/unavailable/body-loss/reload/retired context | Exact marker before dispatch with 20-entry / 2 KiB bounds, no payload; frozen in-memory explicit replay only, four 1/2/4/8s read-only inspections, no new key/rebuild/queue/absence no-effect; accepted-refresh-failed stays accepted and retired data hidden | NOT RUN | NONE RECORDED; W actions remain inspect-current-state, unresolved original remains after later denial/stale/schema error or poll exhaustion |
| P09-S02-INTEGRATION-009 — terminal/zero/opening/unit/archive/currency history | T005/T009/T011/T013; P09-V15–V17; AS-009-C03/C06; BR-005/018/020/024/025 | Real normal Posted/Cancelled/new correction/used-zero and guarded internal opening/replay/master services; explicitly labeled in-scope archive anomaly cleanup separately | Immutable fixed initial/current captured/review/final generation/post/effect history; terminal denies edits/cancel/recount/reopen/delete, new correction only; used/completed zero fresh-opening deny, cancelled never-used zero exact guard not blanket denial | NOT RUN | NONE RECORDED; snapshots not after-balances, no deletion/reset/lock removal/normal archive-with-open-count fixture |
| P09-S02-INTEGRATION-010 — current both-plan isolation and demo | T012; AS-010-C01–C06; P09-V18; V31-13 | Two normal private current owner contexts/Starter+Pro, direct API/current browser, fixed demo owner-cookie attempts | Core count positive both plans, exact session/origin/CSRF/source/parent/line/balance/order/result/lookup scope; safe demo H/R-only count reads/no action/blocker/result proxy or retired cache/marker leak | NOT RUN | NONE RECORDED; no client ID/key/plan flag authority or transfer Pro notation |
| P09-S02-INTEGRATION-011 — current finite coherent reads/workload/UI matrix | T014; P09-V19/V20; NFR-006/009/017; D34 §§12–15 | Real bounded query/workload/independent snapshot/actual API+browser/native+AT/style targets described in T014 | Exact query/meta/finite source/history/eligibility/terminal floor behavior and required read failure; measured deadlines/resource cleanup; full selected 100-line accessibility/viewport/current outcome matrix at actual layer | NOT RUN | NONE RECORDED; screenshots/DOM/helper/emulation not native/AT proof, missing required current layer blocks exit |
| P09-S02-INTEGRATION-012 — proposal/current phase/downstream truth | T013/T015/T016; AS-001-C06/C07 contribution; P09-V21/V22; AS-018-C07 | Actual independent source/physical/commitment oracles and both-sprint task/result/current phase/traceability/handoff review; full F34-01 normal prefix when ready | Current count oracles complete; full no-opening final 29/exact+60/-30/-1 only when actually run, otherwise precise P12 full-system procedure remains NOT RUN; actual canonical consumer interfaces and all current record/result bindings honest | NOT RUN | NONE RECORDED; no whole M4/seed/report/global/multi-member/native-host/restore/release claim |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P09-S02-EXIT-001 | Actual normal complete fresh saved Reviewed count posts once with full floors/reason/generation/current scope, exact signed or genuine all-zero stock/source/use/currency/accepted evidence, immutable history, safe current UI/journal/recovery and required actual independent current verification/records | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P09-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P09-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P09-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P09-S02-EXIT-005 | Real fixed complete saved Reviewed generation consumed, exact closed body/constraints and current scope usable | T001–T004; S01 T013/T014; P09-GATE-001/004 | NONE RECORDED | NOT RUN | Verify actual source/evidence, no model/checkbox/raw positive or future-success development gate |
| P09-S02-EXIT-006 | Whole justified signed/mixed/positive/explicit-zero target post and genuine all-zero acceptance with current floors/source/stock/effects/use/currency/accepted atomically correct | T004/T005; AS-008-C01/C02/C05/C06; P09-V07–V09/V16/V17 | NONE RECORDED | NOT RUN | Complete real independent all-line branches, no fake movement/no-op zero/old-delta rebase |
| P09-S02-EXIT-007 | Real R/floor/authorized blockers, reserved-only/away-back/zero-overlap/current source/other writer control ordering qualified | T009; AS-008-C02/C03/C04; P09-V02/V05/V06/V08–V11 | NONE RECORDED | NOT RUN | Required actual normal branch stays open; no no-R policy substitute, exact original intent preserved |
| P09-S02-EXIT-008 | Installed key/source/effect uniqueness and original accepted/no-new-effects replay qualified for signed/mixed/zero | T008; P09-V13; BR-023/025; V31-05 | NONE RECORDED | NOT RUN | No fresh-key alias/accepted expiration/pending ledger, correct post-abort majority reconciliation |
| P09-S02-EXIT-009 | Every applicable first/later/control/source/movement/currency/accepted/precommit abort proven and prior accepted facts retained | T011; P09-V12/V17; V31-01; V34-21 | NONE RECORDED | NOT RUN | No hidden failed stage/cleanup repair or ambiguous outcome false rollback |
| P09-S02-EXIT-010 | Actual count-specific driver/body/commit/late-work and journal/browser/lookup/epoch/reload/outcome recovery qualify before promotion | T006/T007/T010; SG-04; P09-V14; AS-017-C07–C10 | NONE RECORDED | NOT RUN | No marker gap/body reconstruction/new-key guess/automatic queue/absence or later denial no-effect |
| P09-S02-EXIT-011 | Real terminal/immutable/correction/zero/opening/unit/archive/currency consumers agree with persisted source history | T005/T013; P09-V15–V17; BR-018/020/024/025 | NONE RECORDED | NOT RUN | No stock/history/firstUse reset or impossible currency-edit-wins fixture; snapshots remain observations |
| P09-S02-EXIT-012 | Current private both-plan/security/source/floor/result/demo/access-lifetime assertions pass | T012; P09-V18; AS-010-C01–C06; V31-13 | NONE RECORDED | NOT RUN | Direct API enforcement and actual current UI, no foreign/retired disclosure or Pro-only count |
| P09-S02-EXIT-013 | Actual current finite coherent query/workload/browser/keyboard/AT/style scope pass at required layers | T014; P09-V19/V20; NFR-006/009/017 | NONE RECORDED | NOT RUN | Required current missing layer NOT RUN blocks exit, no static/mock/native substitution or wholesale P12 waiver |
| P09-S02-EXIT-014 | Independent current source/physical oracles and both-sprint P09 current exits reconcile; precise earned downstream interfaces and unqualified later branches remain explicit | T013/T015/T016; P09-V21/V22; AS-018-C07 | NONE RECORDED | NOT RUN | Current required gap blocks claimed phase; full no-opening prefix/global/host/restore owned explicitly and not fabricated as passed |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Canonical counts post command/strict contract/route and shared coordinator binding | PLANNED; foundation model/Core present, actual normal post not observed | T002–T004; EXIT-005/006; exact closed saved-reviewed interface and single transaction engine | NONE RECORDED |
| Actual signed/zero source, immutable movement/accepted/result/current floor/history/use/currency behavior | PLANNED runtime output; no fixtures or evidence generated now | T004/T005/T008/T009/T011/T013; canonical source/effect/zero identity | NONE RECORDED |
| Normal Post count review/history/blocker/stale/recount/outcome/journal/current access UI | PLANNED; frontend counts feature absent at inspected foundation baseline | T006/T007/T010/T012/T014; SG-04/current full selected scope/actual supported layers | NONE RECORDED |
| Real source-specific normal identity/race/fault/driver/recovery/security/query/browser/AT proof | PLANNED; foundation results supporting only | T008–T014; each exact current assertion/layer/normal provenance and limits | NONE RECORDED |
| Earned count interface and current S01/S02/phase/traceability/progress/evidence/handoff agreement | PLANNED during actual authorized implementation | T015/T016; precise later report/full sample/system/topology/host/recovery owner, no global claim | NONE RECORDED; existing controls unchanged now |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| S01/current stock and P03 product/location/P02 workspace owners | Actual fixed source/initial-current identities/review/generation/post/terminal dependency/zero/firstUse/unit/currency facts, control-only versus stock freshness exact | T004/T005/T009/T011/T013 actual normal results required | Independent other-source/master/security/native layers remain their actual owners; no complete earlier phase replay inferred | Use same caller-session controls/canonical queries, preserve genuine prior results |
| Planned P10-S01/P10-S02; atomic association UNBOUND | Real current count H/R/source/movements/reason/actor/time/accepted/zero-no-movement/finite coherent observation interface | T013/T015; central P10-S01 also actual P05-S02/P07-S02/P08-S02 | Full dashboard/low-stock/report/CSV complete matching rows/bytes/Pro/workload/edge integration NOT RUN | Inspect actual consumer tasks/prerequisites and compose canonical full predicates, not pages or fake zero movement |
| Planned P11 seed/demo/landing and P12 full-system owners; atomic associations UNBOUND | Earned normal count services/source immutable history/original replay/current safe finite projections and source-specific recovery | T004–T015; D22/29–32 | Full D32 manifest/seed rerun/private preservation/public captures/global families NOT RUN; full F34-01 no-opening actual prefix remains P12 procedure if not run here | Use exact frozen manifest and genuine services when authorized; no public seed/reset or fictional app capture |
| Planned P13 native/provider/multi-member/backup/custody/restore/release owners; bindings UNBOUND | Exact current driver/deadline/late-work/accepted evidence/initial-final generation/use/currency/source/movement/unknown limitations | T010/T011/T015 actual local scope and D34–36 | Actual failover/proxy/provider/native-host/backup/coherent restore/rewound accepted-tail/session handling NOT RUN unless their real target checks pass | Establish authorized actual target and earn required procedures; local single-member restart not failover/restore no-effect proof |
| Existing progress/traceability/evidence/phase/HANDOFF owners | Actual current task/AC/procedure/source/result/revision/environment/date/expected-observed/limits and exact next authorized dependency-ready work | T015/T016; protocol/D37/Evidence policy | No whole M4/release/requirement-family completion from this document or current partial proof | During implementation update existing owners and preserve unrelated state; authoring writes only S02 |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Reviewed source/generation/reason incorrectly rebound to current form | T002–T004/T007/T009; EXIT-005/007 | D29/30/31 own Expected+generation only, saved complete reviewed revision and initial/current facts; no reason/quantity override | NOT RUN; strict actual normal source and error branches required |
| Zero post treated as source-only/no-op stock update or fake movement | T004/T008/T009/T011; EXIT-006/007 | Genuine business/control revision change every line/firstUse/accepted/currency including all-zero; movementIds=[] | NOT RUN; prove actual zero winner stales overlap and original replay no extra change |
| Visible-page blockers or raw R replace normal complete commitments | T001/T004/T007/T009/T012/T014 | Actual source-owned R/orders/allocations, same observation/full final floors, allocation-row total separate from distinct-order inline context | Required current normal branch stays open if unavailable; no clamp/release/failed-read as zero/no-R substitute |
| Late-line/required evidence/currency write failure partially commits | T004/T011; EXIT-009 | One caller-session sequential transaction with exact checked guards and accepted last, complete real fault oracle | NOT RUN; optional postcommit diagnostic distinct, no repair after failed attempt |
| Same key/new key/duplicate effect misclassified or absent result overclaimed | T003/T008/T010; EXIT-008/010 | Canonical original digest/source identity/named constraints, abort+fresh primary-majority reconciliation, same accepted before new gates | NOT RUN; no pending ledger/alias/TTL/skip duplicate remainder or absence no-effect oracle |
| Future normal consumer PASS required to develop its provider | T003→T004; T006→T007/T010 | Bounded adapter/journal provider develops first; normal source-specific action/UI/recovery earns admission/promotion/exit SG-04 | Planned DAG acyclic, component proof not full acceptance; no enabled incomplete form |
| Unknown commit/body retry/driver late-work and browser marker/access error | T006/T007/T010/T012 | Exact D31 bounds and tracked in-flight ownership; original in-memory explicit replay, minimal marker-before-dispatch/current epochs only | NOT RUN; timer/abort/NoSuchTransaction/later denial cannot prove original rollback; no queue/rebuilt key/body |
| Cancelled never-used zero versus completed/used zero and currency/unit facts conflated | T005/T009/T011/T013 | D31 exact guarded opening history/dependencies, monotonic firstUse/unit lock, catalog monetary guard even zero/archived, first actual zero post lock provenance | No deletion/reset/prior lock removal/blanket cancelled-zero exclusion or impossible normal currency-edit-wins fixture |
| Compact adjacent transfer notation imposes Pro-only counts | T002/T004/T012 | Root/D22/D28 explicitly both private plans; demo remains readonly with exact safe projections | Verify actual Starter and Pro positives/current direct API denial separately |
| Current real replica/browser/AT/query layer missing or replaced by static proof | T009–T014; EXIT-007/009/012/013 | D34 actual normal sources/owned safe targets/layer-specific evidence, missing required current resource recorded precisely | NOT RUN; no blanket P12 waiver or single-member→multi-member/native/restore inference |
| Full proposal/sample/report/M4/release scope inflated | T013–T016; EXIT-014 | Parent §12 exact later full-prefix/global/seed/host/recovery ownership and central consumer dependencies | Full no-opening procedure only actual prefix; no opening substitute/global family PASS, task bindings UNBOUND until real |
| Historical absent/UNBOUND prose or resolved C32-01 treated as new blocker/instruction | T001/T015/T016 | Current source/evidence wins availability; phase/S01 snapshots do not reset tasks, DEC-019 resolved source preserved | No report cleanup/sibling edit/subagent/DB/test/commit/deploy authorization from source prose |
| 4-day base estimate used to drop current safety/consumer work | All tasks and central scheduling owner | 3/4/4 D070–D073 assumptions; reforecast central owner during implementation if needed | No per-task duration/date/staff/paid service/new approval gate created |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

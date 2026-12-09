# P09-S01 - Bin counts, variance review and stale balances

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-08 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_09_Stock_Counts_and_Adjustments/P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md\
> Phase: P09\
> Milestone(s): M4 - Warehouse operations\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver actual fixed-bin/server-snapshot count capture, deliberate saved counted values, complete variance review, durable freshness detection, explicit whole-count recount and unposted cancellation. Counts operate on both Starter and Pro, do not freeze stock and create no physical adjustment in this sprint.

The central allowance is **3 / 4 / 4 effort days (low/base/high), D066-D069**. P09 overall is **6 / 8 / 8,D066-D073**; S02 **3 / 4 / 4,D070-D073**; M4 includes P08/P09/P10 at **16 / 22 / 25,D059-D080**. These are relative planning assumptions, not dates, measured velocity, fixed task duration, staffing authorization or acceptance waivers. Reforecast centrally if required.

Only this file is authored. Its 14 task blocks / 47 local acceptance assertions are planned NOT STARTED/Unassigned, runtime checks NOT RUN and P09 execution/evidence NONE RECORDED. No sibling/spec/control/source/config/test/evidence/DB/operator/seed/commit/deploy action is performed. Actual count.post—including zero variance/accepted identity/currency lock—belongs to S02 and cannot be inferred from S01 review or component fixtures.

Notation follows the owning specifications: **H** = on hand, **R** = reserved, **A** = H − R. A balance's business `revision` measures stock freshness; its internal `controlRevision`, the count source `revision`, and `snapshotGeneration` serve different purposes. **W** means a protected non-keyed write; **K** means a keyed posting action. Here only the later `count.post` is K. **D22**, for example, refers to document 22 in the reading table below. Short `T004`/`T006` references within this sprint mean `P09-S01-T004`/`P09-S01-T006`.

Required observable sprint outcomes:

1. Actual P04/current access/master capabilities verified before runtime consumers. One active fixed warehouse/bin and 1–100 distinct selected products captured coherently with server line/balance identities, initial=current snapshots/time/generation 1/counts null; guarded absent tuple becomes durable zero without movement/positive stock/permanent lock.
2. Actual Draft saves carry complete fixed line IDs when entries supplied, partial values null versus deliberate zero, signed variance against snapshot H and valid saved reason. Material Reviewed edit policy is consumed/qualified on normal review→edit/no-op/re-review in T006, without a producer dependency cycle.
3. Actual normal list/detail/new/edit/review/floor contexts are finite/scoped/coherent; required read failure unavailable, not expected zero/fresh/postable. Review saved complete Draft/current snapshots with exact new ReviewStamp source revision/generation, no H/R/freshness/lock movement.
4. Any relevant identity/revision/H/R change—including reserved-only/away-and-back—requires explicit whole-count recount/re-entry/review. Recount preserves fixed IDs/initial baseline, replaces all current snapshots/clears all counts/variance/review and advances generation; never a hidden refresh.
5. Non-keyed unposted cancel retains fixed facts/permitted historical review/durable zero and ends dependencies without H/R/freshness/lock/movement; safe same-scope archived cleanup separate from new adjustment admission.
6. Actual normal first-row/source/review/mutation/freshness/control/fault/race/privacy/both-plan/non-keyed uncertainty/browser/AT/query evidence qualifies current scope. Cancelled never-used zero does not automatically bar guarded opening; exact prior history/dependency predicates apply.
7. Real reviewed-source/floor/generation/control interface handed to S02 with precise remaining atomic floor/reason/nonzero-zero/count.post/journal/commit/history/current consumer checks. Current S01 not full P09/M4/AS-008/seed/global/native-host/restore/release.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Readiness and exact current source contracts | Actual current services and fixed count/snapshot/review/generation/non-keyed/read/floor interface | T001/T002; D22/29-31 |
| Trusted fixed capture and deliberate saves | Canonical coherent existing/absent row, source IDs/unit/dependencies/no stock, complete entries/null versus zero/reason/variance and source edit policy | FR-CNT-001/002; T003/T004 |
| Actual normal editor/read/review/floor preview | Fixed scoped UI, saved complete review/current eligibility/authorized coherent blocker read and real review-edit consumer integration | FR-CNT-002/FR-CNT-003 supporting; T005/T006 |
| Explicit recount/unposted cancellation | Whole new generation/initial preserved/all observations cleared, terminal abandonment/history/zero retained/no stock | T007; BR-015/018/020 |
| Current real control/freshness/first-row/unknown/security checks | Legal stock/R writers/revision identity, actual faults/races/current private/both-plan/demo/non-keyed lifetimes | T008-T011; NFR-003/005/007/008; V31/V34 applicable |
| Current matrix/query/oracles and real S02 handoff | Actual current browser/keyboard/AT/styles/finite coherent read/workload/no physical contribution and records | T012-T014; NFR-006/009/017/018 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Actual justified/zero adjustment posting/physical contribution/currency first-post lock | Included S02, current reviewed interface only | [Planned P09-S02](P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md); FR-CNT-003/004 primary, AS-008-C01/C02/C05/C06 post branches |
| Actual count.post accepted identity/journal/driver/zero-post stale | S02 must qualify normal source-specific K consumer | S01 create/save/review/recount/cancel are W, no invented accepted key/PublicAction/marker/durable replay |
| Final whole-count post reservation enforcement | S01 supplies actual coherent safe floor reader/preview, S02 final transactional guard | No clamp/force/release/old variance rebase, no current floor preview PASS implying adjustment completed |
| Complete catalog/auth/stock/sales/transfer engines | Consume actual current P02/P03/P04 and relevant normal fixtures | No new balance/reservation/revision/stock cache or universal P05-P08 hard phase dependency |
| Full count campaign/blind/device/barcode/freeze/approvals/valuation/auto adjustment | Deferred/unselected scope | D11/22: one explicit fixed bin/selected products, whole units, owner observation |
| Final dashboard/export/full seed/publication/global/native-host/custody/restore/release | Included later under actual sources/targets/procedures | P10/P11/P12/P13; no standalone count CSV/import/PDF, full 34-accepted / 30-movement seed qualification or complete no-opening proposal claim |
| Other files or operational work now | Outside current one-file request | No S02/phase/control/spec/source/evidence sibling generated or updated, no build/DB/test/commit/deploy/subagent execution |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| P09 §§3-9/12; master §7.10; central S01/M4 rows | Actual P04-S02 hard capability and relevant current P02/P03, stage boundaries/real S02 handoff | All tasks/gates; estimates remain central |
| [22 — counts and adjustments](../../22_Stock_Counts_and_Adjustments_Spec.md) §§3–5/8–12 | Fixed scope/H snapshot/null versus zero/saved reason/review/recount/cancel/current reader/physical owner procedure | T002-T012 |
| [29 — data model](../../29_Data_Model_Spec.md) §§4/7/11/15–18; [30 — API contract](../../30_API_Contract_Spec.md) §§1–6/11/14–15 | Exact CountCreate/Patch/Expected/ReviewStamp/finite DTO/eligibility/floor/scalars/BSON/index/strict errors/non-keyed behavior | T002-T012 actual schemas/API/form/read |
| [31 — transactions](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) §§4/8/12.1–12.2/14/16–18 | Same-client sequential genuine current controls/canonical row/freshness/source/review binding/read observation/uncertainty; exact opening exclusion | T003/T004/T006-T012 |
| [12 — workspace](../../12_Authentication_Workspace_and_Profile_Spec.md) §10; [14 — products](../../14_Product_Catalog_Spec.md); [16 — bins](../../16_Warehouses_and_Bins_Spec.md); [17 — stock](../../17_Inventory_Balances_Movements_and_Audit_Spec.md) | Currency posting versus money guard/unit use/current product/bin/parent dependencies/stock floor/zero/history | T001/T003/T007-T012; count.post source facts later |
| [07 — state](../../07_State_Management_Architecture.md); [08 — UX](../../08_UI_UX_Guidelines.md); [13 — security](../../13_Security_Privacy_and_Workspace_Isolation.md); [26 — tokens](../../26_Design_Tokens.md); [27 — components](../../27_Shared_Component_Spec.md); [28 — screens](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Current authority/CSRF/private-demo epochs/dirty source/nonpersistent forms/exact routes/complete review/keyboard/AT/styles | T005-T007/T010-T012 |
| [04 — structure](../../04_Project_Structure.md); [33 — standards](../../33_Development_and_Agent_Coding_Standards.md); [34 — testing](../../34_Testing_Strategy_and_Test_Data.md); [Evidence policy](../Evidence/README.md); current D35/D36 limits | Canonical owners/current manifests/safe normal fixtures/independent actual replica/fault/race/browser/query qualification | All current implementation/check tasks; later native-host/restore scope separate |
| D02/D10/D11; [32 — seed](../../32_Seed_Data_and_Demo_Dataset_Spec.md); D37/protocol/current records | Existing requirements/children/release scope/current fixture versus full seed/evidence/actual task ownership | T001/T012-T014; no authoring-created completion/control updates |

Use the central P09-S01 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-CNT-001; BR-003; AS-008-C06; AS-017-C01 | Trusted coherent fixed capture/durable zero, deliberate null versus zero and full fixed identity entry/no read-capture/physical effect | T002/T003-AC-001-004; T004-AC-001-003; T005 | P03/P04 current canonical services; S02 counted zero target/post validation/physical identity branches later |
| FR-CNT-002; BR-015; AS-008-C03/C04 | Saved complete review/ReviewStamp/new source revision/current generation and actual material Reviewed edit/no-op/re-review; real durable stale/recount clear/initial preserved | T006-AC-001-004; T007-AC-001/002; T008/T009 | S02 atomic final fresh generation check/zero-post overlap/current post integration |
| FR-CNT-003/BR-016 supporting; AS-008-C02 current preview | Authorized complete coherent floor/blocked-order metadata and nonpostable saved review, not final post rejection | T006-AC-003/004; T011/T012 | S02 final reason/floor/all-line atomic adjustment; current real P06 order/reservations required, no orphan R |
| FR-CNT-004/BR-018/020 supporting; AS-009-C03/C06 | Unposted cancel/initial-current source/zero/permitted historical review retention and legal archive/use, no stock effect | T007-AC-003/004; T008-AC-003/004 | S02 Posted/no-movement zero/immutable movement/result/terminal source current consumers required |
| BR-021/022/024/025; NFR-005/012; V31-01/09/10; V34-12/21 | Actual first-row/capture-intake/source-review/edit/recount/cancel/stock races and definite rollback/control/snapshot facts | T003/T008/T009-AC-001-003 | S02 actual post/movement/zero/floor/accepted/currency/source-vs-post and driver commit proof, no future raw positive state |
| BR-005; AS-015-C03 supporting | Capture/review/cancel no permanent currency-lock; existing catalog monetary guard even zero/unit/firstUse facts exact | T003-AC-002/004; T007; T008-AC-004 | S02 real all-zero first post locks/currency provenance, broader actual monetary admission guards owning P02/P03/P04 |
| NFR-003/004/007/008; AS-010-C01-C06; AS-017-C07-C10 | Current normal source/parent/line/snapshot/balance/floor/both-plan/demo/retired context and W source uncertainty, no fake posting replay | T002/T005/T010-AC-001-003; T011-AC-001-003 | S02 K count.post actual journal/lookup/driver/current security, later full public sample/provider/host/restore |
| NFR-006/009/017/018; AS-017-C01/C07-C10; AS-018-C07 | Actual complete current screen/AT/style/query/workload/independent no-physical snapshot and precise handoff/records | T012-AC-001-004; T013/T014-AC-001-003 | S02 post/zero/history/current matrix; full P09/M4/count family/report/sample/global/native-host/restore/release separately earned |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Inspection/date/context | 2026-12-08 Asia/Calcutta; D:\POC\ERP; branch codex/p01-foundation-tooling/HEAD 4700413, existing untracked P07/P08/P09 phase authoring | No branch/commit/task started by current request; preserve unrelated files and reinspect current context before execution |
| Current source plans and records | P09 phase exists dated 2026-12-07; exact S01/S02 locator/master/schedule/protocol/template/domain/data/API/UX/testing/traceability inspected | Phase gates are planned, not actual producers. This sprint actual planned task definitions local only; cross-file associations UNBOUND |
| Actual foundation/current code | P01 local foundation recorded PASS/DEC-021 Docker caveat; counts stockCount model/canonical inventory/database/common contracts present, operational counts routes/services/contracts not observed; frontend counts pages/features absent | Read-only source/evidence review, no rerun. Model/Core not actual owner/current scope/stock/freshness/count/API/UI proof; actual host/failover/backup remains P13 |
| Count semantics/zero-history boundary | D22/D29/30/31 fixed snapshots/recount/non-keyed/ReviewStamp and exact never-used cancelled-zero opening rule read; both-plan root/D22/D28 access explicit | No transfer Pro flag/durable key copied into W count actions, no blanket opening denial from cancellation alone or raw virgin-row reset |
| Requested sprint/next file | S01 target absent before authoring; S02 planned/absent | Create only requested S01,14 tasks/47 AC planned NOT STARTED/Unassigned/checks NOT RUN/evidence NONE RECORDED; no source/control/evidence sibling update |
| Current evidence/older prose | Current HANDOFF/PROGRESS P00/P01 DONE local scope last updated 2026-12-07 alongside historical authoring prose; DEC-019 C32-01 source resolved | Actual source/evidence wins availability, preserve genuine prior results/no report blocker or unrelated cleanup/implementation action inferred |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P09-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P09-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P09-S01-ENTRY-003 | Actual current owner/master/bin/product and canonical row/freshness/control/ordinary mutation prerequisites usable | P04-S02 hard capability plus needed current P02/P03, D22/29-31 | Foundation present, actual normal P09 capability NONE RECORDED | NOT RUN | T001 assesses exact missing branch; runtime can't start from schema/model/checkbox/raw source or Pro-only gate |
| P09-S01-ENTRY-004 | Safe actual normal fixtures and required current targets/resources | Actual legal stock/R/away-back/intake/opening as needed, owned replica/manifests/browser/AT/finite cleanup under D34/35 | No actual P09 run/target qualified here | NOT RUN | Verify normal per-assertion provenance/owned isolation/budgets/quiescence; missing real R/source not passed by component/no-R or new universal earlier-phase gate |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P09-S01-GATE-001 | entry | Actual P04-S02/current P02/P03→runtime tasks | Canonical first row/stock versus control/source revision/current authority/eligibility/ordinary commands/read platform ready | NOT RUN | Safe assessment/contract work can proceed, precise absent dependency gates affected runtime capability |
| P09-S01-GATE-002 | before action | T003 coherent capture→entry/review/recount/cancel | Server fixed scope/real durable identity/all-line initial-current H/R/revision, no GET-zero/client expected baseline | NOT RUN | No source/positive stock/Reviewed fixture as normal proof, source producer develops before earned gate |
| P09-S01-GATE-003 | before action | T004 Draft/save+review policy→T006 actual Review producer/consumer | Normal entry provider and bounded policy qualifies first; actual Reviewed edit/no-op/re-review integration owned by T006 once real producer exists | NOT RUN | No reversed dependency requiring full normal future Reviewed source to implement its Draft provider; no policy vector claimed real state |
| P09-S01-GATE-004 | before action | Actual saved complete current source→review/recount | Explicit saved review/full stock freshness/new ReviewStamp source revision/generation; recount whole clear/fixed initial retained, both W no stock/freshness mutation | NOT RUN | No unsaved review/auto save-recount/rebase/dropped line/null→0/old physical observation retained |
| P09-S01-GATE-005 | before action | Actual normal stock/R writer→freshness/floor/first-row branch | Normal reserve/release/H-away-back/intake/multiple capture and scoped blocker sources for claimed assertion | NOT RUN | No raw R/revision/future Posted zero-variance source or no-R helper replacing required normal source; actual S02 zero post later |
| P09-S01-GATE-006 | before action | Actual current source inspection→non-keyed uncertain next action | Create/save/review/recount/cancel W no ledger/K marker/automatic retry; unknown current source/revision/gen inspected, overlapping identical captures not deduplicated by content | NOT RUN | No repeated create/recount/new key/operation claim or source numbers as original count.post noncommit proof |
| P09-S01-GATE-007 | exit | T008-T014 actual current results→S01 handoff | Required capture/entry/review/recount/cancel/freshness/control/floor/first-row/fault/source/privacy/browser/AT/query and actual records pass | NOT RUN | Current required FAIL/NOT RUN/R/source target stays open; no future zero-variance post/current floor adjustment/global proof from component |
| P09-S01-GATE-008 | downstream | Actual S01→planned S02 | Real fixed complete saved Reviewed/source revision/review generation/snapshots/current eligibility/floor/controls and exact post Expected+generation interface | NOT RUN; S02 actual atomic association UNBOUND | S02 must implement all fresh floor/reason/target/movement/zero genuine stock freshness/currency/accepted/journal/driver/UI; no enabled placeholder Post count |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P09-S01-T001](#p09-s01-t001) | Establish actual count, stock-freshness and current-access readiness | Readiness assessment, actual external proof assessed not assumed | Unassigned; NOT STARTED | FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07 |
| [P09-S01-T002](#p09-s01-t002) | Integrate fixed count, snapshot and source-action contracts | T001; actual external capability per task | Unassigned; NOT STARTED | FR-CNT-001/002; BR-003/015/020/024/025; NFR-004 |
| [P09-S01-T003](#p09-s01-t003) | Implement coherent fixed capture and durable zero identities | T002; actual external capability per task | Unassigned; NOT STARTED | FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06 |
| [P09-S01-T004](#p09-s01-t004) | Implement saved entries and review-invalidation policy | T002, T003; actual external capability per task | Unassigned; NOT STARTED | FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06 |
| [P09-S01-T005](#p09-s01-t005) | Deliver fixed scope selection, entry forms and bounded count reads | T003, T004; actual external capability per task | Unassigned; NOT STARTED | FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10 |
| [P09-S01-T006](#p09-s01-t006) | Deliver saved complete review and authorized floor preview | T004, T005; actual external capability per task | Unassigned; NOT STARTED | FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017 |
| [P09-S01-T007](#p09-s01-t007) | Deliver explicit whole recount and unposted cancellation | T003, T004, T005, T006; actual external capability per task | Unassigned; NOT STARTED | FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10 |
| [P09-S01-T008](#p09-s01-t008) | Qualify durable freshness, current eligibility and zero-use boundaries | T003, T004, T006, T007; actual external capability per task | Unassigned; NOT STARTED | FR-CNT-002; BR-005/015/020/024/025; AS-008-C03/C04; AS-009-C03/C06; V31-09/10 supporting |
| [P09-S01-T009](#p09-s01-t009) | Prove first-row, source-control faults and valid S01 races | T003, T004, T006, T007, T008; actual external capability per task | Unassigned; NOT STARTED | BR-015/020/021/022/024/025; NFR-005/012; AS-008-C03/C04/C06; V31-01/09/10; V34-21 |
| [P09-S01-T010](#p09-s01-t010) | Qualify non-keyed uncertainty and current source/form lifetimes | T004, T005, T006, T007, T009; actual external capability per task | Unassigned; NOT STARTED | NFR-007/008/014/016; AS-017-C07-C10; AS-008-C03; V34-19; BR-015 |
| [P09-S01-T011](#p09-s01-t011) | Verify both-plan scope, floor privacy and fixed-demo denial | T003, T004, T005, T006, T007, T008, T010; actual external capability per task | Unassigned; NOT STARTED | NFR-003/004/005; BR-020/024; AS-010-C01-C06; AS-009-C06; AS-008-C02; V31-13 |
| [P09-S01-T012](#p09-s01-t012) | Qualify current UI, bounded reads and independent snapshot oracles | T005, T006, T007, T008, T009, T010, T011; actual external capability per task | Unassigned; NOT STARTED | FR-CNT-001/002; NFR-006/007/008/009/012/017/018; AS-017-C01/C07-C10; AS-008-C03/C04/C06; V34-12/13 |
| [P09-S01-T013](#p09-s01-t013) | Validate real reviewed-generation handoff to posting sprint | T008, T009, T010, T011, T012; actual external capability per task | Unassigned; NOT STARTED | Actual reviewed-generation S02 boundary |
| [P09-S01-T014](#p09-s01-t014) | Reconcile current sprint acceptance and resumable records | T013; actual external capability per task | Unassigned; NOT STARTED | Current task/sprint/partial phase records |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P09-S01-T001

**Establish actual count, stock-freshness and current-access readiness**

- [ ] P09-S01-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Assess actual P04-S02 canonical balance/first-row/freshness/control and current P02/P03 owner/scope/master services before count consumers. Preserve existing foundation results without inferring a functioning count or stock platform.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Assess actual P04-S02 canonical balance/first-row/freshness/control and current P02/P03 owner/scope/master services before count consumers. Preserve existing foundation results without inferring a functioning count or stock platform. | FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07; P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup |
| Affected actual consumer/interface | No prior phase checkbox/model treated as producer; No second balance/count engine or raw normal source fixture; No application/DB/operator/seed/reset run implied by readiness authoring | P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07; P09-ENTRY-003/004; protocol | P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup | Actual consumed capability map: Exact current usable canonical row/freshness/control/access/master service or precise missing capability recorded, no model/checked predecessor/raw source proof | P09-S01-T001-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07; P09-ENTRY-005; NFR-012 | P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup | Safe normal fixtures and required resources: Owned current scope/normal provenance/required replica/browser/AT/cleanup mapped; independent no-R/component not missing normal branch PASS | P09-S01-T001-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07; AS-018-C07 | P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup | Honest existing result/later scope: Preserve recorded local P01/DEC-021 caveat, no P09 normal app/security/count/AT/host/restore PASS inferred; next action exact | P09-S01-T001-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md; current P02/P03 producer records | Existing authored producers, actual capabilities/evidence must be inspected | Verify ordinary mutation/current auth/master/canonical row/control/freshness/read services | No prior phase checkbox/model treated as producer |
| backend/src/modules/counts/models/stockCount.model.ts; canonical inventory/database/public collaborators | Present foundation model/Core, operational count services not observed | Inspect actual schema/row/control/source/read and normal stock/commitment writer readiness | No second balance/count engine or raw normal source fixture |
| backend/tests/support/replicaSet.ts; existing Evidence guide; current manifests/targets | Existing foundation harness/policy, no P09 evidence | Establish owned isolated normal fixtures/resource/cleanup/current browser/AT readiness | No application/DB/operator/seed/reset run implied by readiness authoring |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual instructions/branch/status/writer scope, phase/master/schedule/protocol/source/control/evidence, preserving unrelated changes.
2. Inspect real P04 balance tuple/zero materialization/stock freshness versus control revision/ordinary mutation/firstUse/opening/history and coherent read primitives; P01 model/Core/harness evidence is supporting only.
3. Verify actual configured owner/session/CSRF/workspace, both-plan count eligibility and current product/bin/warehouse/unit/archive interfaces. Counts are not transfer-Pro actions.
4. Identify normal stock/reservation/away-and-back producers for each required branch, including actual P06 commitments where R4/blockers are asserted. No orphan R or universal new P05-P08 hard entry; missing current branch stays open.
5. Inspect actual manifests/run-owned replica/browser/AT/resource budgets/quiescent cleanup and record exact ready/missing interface/affected task/next action. Assessment can start without assuming its own future readiness proof.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T001-AC-001 | Inspect source/producers/evidence | Exact current usable canonical row/freshness/control/access/master service or precise missing capability recorded, no model/checked predecessor/raw source proof | P09-ENTRY-003/004; protocol | P09-S01-T001-VERIFY-001 |
| P09-S01-T001-AC-002 | Inspect actual stock/R/away-back producers and isolated targets/scripts | Owned current scope/normal provenance/required replica/browser/AT/cleanup mapped; independent no-R/component not missing normal branch PASS | P09-ENTRY-005; NFR-012 | P09-S01-T001-VERIFY-002 |
| P09-S01-T001-AC-003 | Review local foundation/current records and next consumer | Preserve recorded local P01/DEC-021 caveat, no P09 normal app/security/count/AT/host/restore PASS inferred; next action exact | AS-018-C07 | P09-S01-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T001-VERIFY-001 — PLANNED; Read-only source/interface/evidence review | P09-S01-T001-AC-001; P09-ENTRY-003/004; protocol; FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07 | Inspect source/producers/evidence. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Exact current usable canonical row/freshness/control/access/master service or precise missing capability recorded, no model/checked predecessor/raw source proof | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T001-VERIFY-002 — PLANNED; Actual manifest/target/harness/readiness review | P09-S01-T001-AC-002; P09-ENTRY-005; NFR-012; FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07 | Inspect actual stock/R/away-back producers and isolated targets/scripts. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Owned current scope/normal provenance/required replica/browser/AT/cleanup mapped; independent no-R/component not missing normal branch PASS | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T001-VERIFY-003 — PLANNED; Content/source/record consistency review | P09-S01-T001-AC-003; AS-018-C07; FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07 | Review local foundation/current records and next consumer. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Preserve recorded local P01/DEC-021 caveat, no P09 normal app/security/count/AT/host/restore PASS inferred; next action exact | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T001; P09-S01-T001-AC-001, P09-S01-T001-AC-002, P09-S01-T001-AC-003 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T001 verification register; current next boundary: T002 contracts may be inspected safely; actual T003+ runtime requires consumed capability, no new engine/Pro flag/future billing UI dependency. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T001 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T002 contracts may be inspected safely; actual T003+ runtime requires consumed capability, no new engine/Pro flag/future billing UI dependency. | P09-S01-T001 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T002

**Integrate fixed count, snapshot and source-action contracts**

- [ ] P09-S01-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate exact fixed source/snapshots/generation/entry/review/recount/cancel/read/floor contracts in canonical counts/inventory/shared owners. Establish non-keyed S01 actions and both-plan access without selecting posting implementation or another ledger.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Integrate exact fixed source/snapshots/generation/entry/review/recount/cancel/read/floor contracts in canonical counts/inventory/shared owners. Establish non-keyed S01 actions and both-plan access without selecting posting implementation or another ledger. | FR-CNT-001/002; BR-003/015/020/024/025; NFR-004; D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16 |
| Affected actual consumer/interface | Actual API/form/read consumers; No mutable snapshot engine/event collection/accepted K action for S01; Schema component proof not real capture/review/current source | D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002; BR-003/015/020/024/025; NFR-004; D29 §11; D30 §11; BR-003/024 | D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16 | Exact fixed source/input boundary: Closed CountCreate/fixed scope/complete supplied entries/null versus zero/reason and finite DTO identities/bounds exact; no client snapshot/variance/generation/extra line or Pro-only feature | P09-S01-T002-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; BR-003/015/020/024/025; NFR-004; D29 §§11/15-18; BR-025 | D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16 | Snapshot/review/history canonical model: One canonical source/row, immutable initial snapshot/shared durable balance identity, exact current generation/ReviewStamp/terminal historical context and named constraint ownership | P09-S01-T002-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; BR-003/015/020/024/025; NFR-004; D22/28/30/31; D04 §7 | D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16 | Non-keyed and current-plan classification: All S01 source actions protected W/no accepted posting replay or marker; counts both plans, only S02 count.post K/no source stock engine in contracts | P09-S01-T002-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T001 | entry | Establish actual count, stock-freshness and current-access readiness; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/counts/; packages/contracts/src/index.ts; packages/contracts/tests/ | Planned counts area, common contracts present | Strict CountCreate/CountPatch/Expected commands/finite StockCount/CountRow/CountEligibility/FloorQuery DTOs | Actual API/form/read consumers |
| backend/src/modules/counts/models/stockCount.model.ts; canonical stockBalance/reservation owners and setup/index owner | Present foundation model, exact completeness inspect | Fixed line/snapshot/initial-current generation/ReviewStamp/cancel/history and named scoped constraints | No mutable snapshot engine/event collection/accepted K action for S01 |
| backend/tests/integration/schema.validators.test.ts; targeted canonical index/schema tests | Existing/planned meaningful affected checks | Strict fixed identities/null versus zero/range/variance/BSON/state/revision/export constraints | Schema component proof not real capture/review/current source |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read exact D22/29/30/31 with explicit root/D22/D28 counts on Starter and Pro; interpret compact protected W registry notation consistently, never copy transfer Pro admission.
2. Integrate CountCreate fixed warehouse/bin/products ProductSelect and CountPatch Expected+entries/reason: entries when supplied every fixed line exactly once, counted null or nonnegative InQty. No client expected H/R/variance/balance/generation/location/product scope replacement.
3. Integrate exact finite StockCount snapshots/ReviewStamp/eligibility/terminal null/history and bounded FloorBlocker/query/context DTOs. Separate current observation from initial/final source and source revision from balance freshness/control/master revision/generation.
4. Inspect canonical model/index/validators and runtime exports; retain one count owner/line IDs/original snapshot and no unbounded recount history, stock clone, usage counter or new operation schema.
5. Confirm create/save/review/recount/cancel are protected non-keyed W; only future count.post is K. No marker/PublicAction/durable accepted ledger for these S01 commands. Targeted meaningful schema/BSON/numeric/identity/boundary/export checks as affected, record actual consumers.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T002-AC-001 | Validate legitimate create/patch/Expected/DTO and invalid fields/identity/range/state | Closed CountCreate/fixed scope/complete supplied entries/null versus zero/reason and finite DTO identities/bounds exact; no client snapshot/variance/generation/extra line or Pro-only feature | D29 §11; D30 §11; BR-003/024 | P09-S01-T002-VERIFY-001 |
| P09-S01-T002-AC-002 | Inspect actual validators/indexes/revision/null/generation shapes | One canonical source/row, immutable initial snapshot/shared durable balance identity, exact current generation/ReviewStamp/terminal historical context and named constraint ownership | D29 §§11/15-18; BR-025 | P09-S01-T002-VERIFY-002 |
| P09-S01-T002-AC-003 | Consume shared contracts/registry across actual protected API/web | All S01 source actions protected W/no accepted posting replay or marker; counts both plans, only S02 count.post K/no source stock engine in contracts | D22/28/30/31; D04 §7 | P09-S01-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T002-VERIFY-001 — PLANNED; Contract/serialization/export boundary assertions | P09-S01-T002-AC-001; D29 §11; D30 §11; BR-003/024; FR-CNT-001/002; BR-003/015/020/024/025; NFR-004 | Validate legitimate create/patch/Expected/DTO and invalid fields/identity/range/state. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Closed CountCreate/fixed scope/complete supplied entries/null versus zero/reason and finite DTO identities/bounds exact; no client snapshot/variance/generation/extra line or Pro-only feature | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T002-VERIFY-002 — PLANNED; Actual isolated schema/index/BSON inspection where affected | P09-S01-T002-AC-002; D29 §§11/15-18; BR-025; FR-CNT-001/002; BR-003/015/020/024/025; NFR-004 | Inspect actual validators/indexes/revision/null/generation shapes. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | One canonical source/row, immutable initial snapshot/shared durable balance identity, exact current generation/ReviewStamp/terminal historical context and named constraint ownership | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T002-VERIFY-003 — PLANNED; Current contract/export/access classification checks | P09-S01-T002-AC-003; D22/28/30/31; D04 §7; FR-CNT-001/002; BR-003/015/020/024/025; NFR-004 | Consume shared contracts/registry across actual protected API/web. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | All S01 source actions protected W/no accepted posting replay or marker; counts both plans, only S02 count.post K/no source stock engine in contracts | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T002; P09-S01-T002-AC-001, P09-S01-T002-AC-002, P09-S01-T002-AC-003 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | FR-CNT-001/002; BR-003/015/020/024/025; NFR-004; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T002 verification register; current next boundary: T003 capture/T004 save/T005 reads/T006 review/T007 recount-cancel reuse exact identities and non-keyed semantics; S02 post contract remains its actual consumer. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T002 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T003 capture/T004 save/T005 reads/T006 review/T007 recount-cancel reuse exact identities and non-keyed semantics; S02 post contract remains its actual consumer. | P09-S01-T002 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T003

**Implement coherent fixed capture and durable zero identities**

- [ ] P09-S01-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement actual protected count creation as one current guarded write transaction: immutable single bin/product scope, coherent initial/current H/R/revision snapshots and canonical zero materialization where absent, with no stock/movement/permanent currency lock.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Implement actual protected count creation as one current guarded write transaction: immutable single bin/product scope, coherent initial/current H/R/revision snapshots and canonical zero materialization where absent, with no stock/movement/permanent currency lock. | FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06; D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002 |
| Affected actual consumer/interface | No GET capture/client snapshot/direct stock editor; Single caller session/sequential operations, no duplicate tuple; No posting/accepted ledger/positive stock/first permanent lock; No raw positive count/balance/future Reviewed source | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06; FR-CNT-001; D22 §4; D31 §12.1 | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002 | Normal fixed coherent baseline: One source 201/Location, fixed server line IDs/coherent same initial-current H/R/revision/generation 1/null counts/variance; every selected product only/omitted scope untouched | P09-S01-T003-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06; AS-008-C06; V31-09 supporting; P09-V02 | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002 | Absent durable zero and no physical effect: One real canonical initialized zero tuple/source snapshot, genuine unit/dependency/control, no H/R/movement/reservation/opening/permanent currency lock/accepted operation; no GET materialization | P09-S01-T003-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06; BR-003/020/024; D29/D30 | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002 | Current immutable scope and source rejection: Exact safe rejection/no partial source/zero/unit/use/control facts; scope immutable and proper current revision/unit constraints, no implicit product substitution | P09-S01-T003-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06; D22 §4.2; D31 control/revision rules | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002 | Capture quantities versus bookkeeping: H=10 / R=4 / A=6/freshness/firstUse unchanged on existing row, source expected H10 not available 6, actual controls genuine and source captures no physical verification/freeze | P09-S01-T003-AC-004 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T002 | entry | Integrate fixed count, snapshot and source-action contracts; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.routes.ts; counts.controller.ts; counts.service.ts; counts.mapper.ts | Planned representative files, reuse actual equivalents | POST /stock-counts normal non-keyed 201 Draft/Location and trusted fixed snapshots | No GET capture/client snapshot/direct stock editor |
| backend/src/modules/inventory/ canonical row/control primitives; database/Core and product/warehouse/bin collaborators | Present foundation models, actual P04/P02/P03 services prerequisite | Genuine current scope/unit/dependency/balance control and canonical zero first row | Single caller session/sequential operations, no duplicate tuple |
| backend/src/modules/counts/models/stockCount.model.ts; packages/contracts/src/counts/ | Present/planned canonical source/contracts | Stable server count/reference/lines/initial-current snapshot/times/generation 1/null entry | No posting/accepted ledger/positive stock/first permanent lock |
| backend/tests/integration/counts.capture.test.ts; backend/tests/unit/ | Planned actual normal capture/zero/no-effect/negative cases | Independent coherent snapshots/identity/control/unit/source/scope assertions | No raw positive count/balance/future Reviewed source |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate current configured owner/workspace/origin/CSRF/both-plan and exact selected product/bin/warehouse revisions/parents; one fixed active bin and 1–100 distinct products, no hidden whole-warehouse scope.
2. Use one current genuine user/workspace/master/product-unit/balance-control boundary and sequential same-session operations. Set monotonic product use with correct current unit/snapshot semantics, direct scope dependencies and checked row identity.
3. For absent exact product/bin tuple create guarded canonical zero (revision/control initialized per D31), not a GET-derived zero or positive opening. Existing balance capture/control-only does not change H/R/business freshness/firstUse.
4. Capture all selected real balance IDs/current H/R/freshness at one coherent point, store same initial/current snapshots/initialCapturedAt/capturedAt/generation 1/count and variance null, Draft/no active review/post/cancel, all atomic with source/unit/zero/dependency facts.
5. Preserve configured currency/monetary guards but do not establish permanent posting lock, movement/reservation/H/R effect or accepted posting identity. Omitted products remain out of scope, fixed IDs/parents cannot later edit.
6. Verify normal multi-line existing/absent capture, product/bin/scope/scalar/foreign negatives, no side-effect ordinary reads and exact source/row/unit/control/lock facts. T009 broad first-row/fault contention, actual UI T005.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T003-AC-001 | Real current both-plan owner/active scope and existing balance products | One source 201/Location, fixed server line IDs/coherent same initial-current H/R/revision/generation 1/null counts/variance; every selected product only/omitted scope untouched | FR-CNT-001; D22 §4; D31 §12.1 | P09-S01-T003-VERIFY-001 |
| P09-S01-T003-AC-002 | Normal selected product/bin with absent balance, explicit create | One real canonical initialized zero tuple/source snapshot, genuine unit/dependency/control, no H/R/movement/reservation/opening/permanent currency lock/accepted operation; no GET materialization | AS-008-C06; V31-09 supporting; P09-V02 | P09-S01-T003-VERIFY-002 |
| P09-S01-T003-AC-003 | Wrong/inactive/foreign parent/product/duplicate/scope/range/client expected or generation fields | Exact safe rejection/no partial source/zero/unit/use/control facts; scope immutable and proper current revision/unit constraints, no implicit product substitution | BR-003/020/024; D29/D30 | P09-S01-T003-VERIFY-003 |
| P09-S01-T003-AC-004 | Existing H=10 / R=4 and capture/read/review-stage controls | H=10 / R=4 / A=6/freshness/firstUse unchanged on existing row, source expected H10 not available 6, actual controls genuine and source captures no physical verification/freeze | D22 §4.2; D31 control/revision rules | P09-S01-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T003-VERIFY-001 — PLANNED; Normal API/real replica independent coherent source/stock read | P09-S01-T003-AC-001; FR-CNT-001; D22 §4; D31 §12.1; FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06 | Real current both-plan owner/active scope and existing balance products. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | One source 201/Location, fixed server line IDs/coherent same initial-current H/R/revision/generation 1/null counts/variance; every selected product only/omitted scope untouched | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T003-VERIFY-002 — PLANNED; Actual zero source/identity/schema/control/API before-after snapshot | P09-S01-T003-AC-002; AS-008-C06; V31-09 supporting; P09-V02; FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06 | Normal selected product/bin with absent balance, explicit create. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | One real canonical initialized zero tuple/source snapshot, genuine unit/dependency/control, no H/R/movement/reservation/opening/permanent currency lock/accepted operation; no GET materialization | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T003-VERIFY-003 — PLANNED; Strict direct API/real failed-transaction no-effect cases | P09-S01-T003-AC-003; BR-003/020/024; D29/D30; FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06 | Wrong/inactive/foreign parent/product/duplicate/scope/range/client expected or generation fields. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Exact safe rejection/no partial source/zero/unit/use/control facts; scope immutable and proper current revision/unit constraints, no implicit product substitution | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T003-VERIFY-004 — PLANNED; Independent current row/stock/control/source inspection | P09-S01-T003-AC-004; D22 §4.2; D31 control/revision rules; FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06 | Existing H=10 / R=4 and capture/read/review-stage controls. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | H=10 / R=4 / A=6/freshness/firstUse unchanged on existing row, source expected H10 not available 6, actual controls genuine and source captures no physical verification/freeze | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T003; P09-S01-T003-AC-001, P09-S01-T003-AC-002, P09-S01-T003-AC-003, P09-S01-T003-AC-004 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T003 verification register; current next boundary: T004 saved entry and T005 actual scope/capture/read UI consume trusted source; T009 first-row/rollback and T012 actual no-movement/current count oracles remain required. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T003 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T004 saved entry and T005 actual scope/capture/read UI consume trusted source; T009 first-row/rollback and T012 actual no-movement/current count oracles remain required. | P09-S01-T003 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T004

**Implement saved entries and review-invalidation policy**

- [ ] P09-S01-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver normal Draft full fixed-line counted/reason saves, null versus explicit zero and the bounded transition policy that T006 consumes for Reviewed edits. Server variance uses captured H; no scope/snapshot/generation/stock updates. Actual normal Reviewed→edit/no-op/re-review integration is owned by T006 once its review producer exists.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Deliver normal Draft full fixed-line counted/reason saves, null versus explicit zero and the bounded transition policy that T006 consumes for Reviewed edits. Server variance uses captured H; no scope/snapshot/generation/stock updates. Actual normal Reviewed→edit/no-op/re-review integration is owned by T006 once its review producer exists. | FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06; D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1 |
| Affected actual consumer/interface | No stock/accepted action/partial hidden scope update; No raw expected/variance/generation or request post reason; Actual input forms T005, review producer T006 | D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06; FR-CNT-001; AS-008-C06; D30 CountPatch | D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1 | Deliberate null/zero and complete line arithmetic: All fixed identities retained, supplied entries exact full set, server counted-minus-H or null and valid saved reason, no blank→0/prefill or hidden dropped product | P09-S01-T004-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06; D29 §11; D30; BR-015 | D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1 | Review-invalidation policy and real Draft revision behavior: Material Reviewed edit policy clears active review/becomes Draft; fresh unchanged policy retains material state, stale source conflicts. Actual normal Reviewed roundtrip is T006's required consumer integration, not claimed by this bounded provider | P09-S01-T004-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06; BR-003/024; AS-008-C06 | D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1 | Full invalid/terminal save safety: Exact safe rejection and no partial accepted entries/source changes or stock effect/operation; no request reason override to future post or auto rebase | P09-S01-T004-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T002 | entry | Integrate fixed count, snapshot and source-action contracts; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T003 | entry | Implement coherent fixed capture and durable zero identities; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| T006 actual saved-review producer/Reviewed edit consumer | downstream | This bounded save/policy provider must be consumed by normal review→edit/no-op/re-review before T006/S01 handoff | NOT RUN; T006 not yet executed | T004 normal Draft and policy assertions do not require future normal Reviewed PASS or claim it | Deliver tested provider first, then T006 closes actual normal Reviewed roundtrip |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.routes.ts; counts.controller.ts; counts.service.ts; counts.mapper.ts | Planned canonical source owner/reuse actual capture service | PATCH /stock-counts/:id normal protected non-keyed CountPatch | No stock/accepted action/partial hidden scope update |
| packages/contracts/src/counts/; canonical model/source revision/current helpers | T002 exact contracts/current source T003 | Complete fixed entries when present, nullable zero, normalized saved reason, material review invalidation | No raw expected/variance/generation or request post reason |
| backend/tests/integration/counts.entry.test.ts; backend/tests/unit/ | Planned real save/no-op/stale/negative tests | Independent source/arithmetic/review/no stock assertions | Actual input forms T005, review producer T006 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate current security/scope/original source expectedRevision and Draft/Reviewed, at least one editable field. Supplied entries cover every fixed line once, null for unentered, checked nonnegative whole values; reason-only PATCH may omit entries.
2. Compute variance=counted-snapshot.onHand or null exactly; validate nullable saved reason Text(500) / trim/NFC/no invalid Unicode/control/line breaks/nonnull blank. Blank form absence is deliberate null, not zero/text silently coerced.
3. Preserve fixed products/bin/line/balance IDs/initial-current snapshots/generation, recorded units and H/R/stock freshness/firstUse/currency lock. Genuine current source/master controls and atomic all-line save, no direct raw stock updates.
4. Material entry/reason edit of Reviewed clears active review and becomes Draft/public revision once. Fresh semantically unchanged save keeps material revision/time/state/review unchanged per D30 even if internal ordering controls genuine; stale expectedRevision conflicts even same values.
5. Reject terminal/scope/identity/negative/fraction/overflow/unknown/foreign input without partial earlier-line save. No new posting key/operation or automatic review/recount on uncertain save.
6. Verify actual normal Draft partial values/full IDs/explicit zero/null/variance/reason-only/no-op/stale/API no-stock behavior plus typed/source policy assertions for material Reviewed invalidation. Do not fabricate a positive Reviewed source to claim normal integration. T006 owns actual normal review→edit/no-op/re-review roundtrips before its handoff.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T004-AC-001 | Normal fixed count with some entered values/explicit zero/null/reason-only save | All fixed identities retained, supplied entries exact full set, server counted-minus-H or null and valid saved reason, no blank→0/prefill or hidden dropped product | FR-CNT-001; AS-008-C06; D30 CountPatch | P09-S01-T004-VERIFY-001 |
| P09-S01-T004-AC-002 | Typed Reviewed policy/source vector plus actual normal Draft fresh/no-op/stale saves | Material Reviewed edit policy clears active review/becomes Draft; fresh unchanged policy retains material state, stale source conflicts. Actual normal Reviewed roundtrip is T006's required consumer integration, not claimed by this bounded provider | D29 §11; D30; BR-015 | P09-S01-T004-VERIFY-002 |
| P09-S01-T004-AC-003 | Partial identity array/duplicates/unknown scope or expected/negative/fraction/invalid text/terminal source | Exact safe rejection and no partial accepted entries/source changes or stock effect/operation; no request reason override to future post or auto rebase | BR-003/024; AS-008-C06 | P09-S01-T004-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T004-VERIFY-001 — PLANNED; Actual schema/API/real source/arithmetic comparison | P09-S01-T004-AC-001; FR-CNT-001; AS-008-C06; D30 CountPatch; FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06 | Normal fixed count with some entered values/explicit zero/null/reason-only save. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | All fixed identities retained, supplied entries exact full set, server counted-minus-H or null and valid saved reason, no blank→0/prefill or hidden dropped product | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T004-VERIFY-002 — PLANNED; Policy/unit/source contract plus normal Draft API/source/control assertions; actual Reviewed integration T006 | P09-S01-T004-AC-002; D29 §11; D30; BR-015; FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06 | Typed Reviewed policy/source vector plus actual normal Draft fresh/no-op/stale saves. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Material Reviewed edit policy clears active review/becomes Draft; fresh unchanged policy retains material state, stale source conflicts. Actual normal Reviewed roundtrip is T006's required consumer integration, not claimed by this bounded provider | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Actual normal Reviewed consumer integration is T006; policy is bounded current provider proof only. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T004-VERIFY-003 — PLANNED; Direct strict API/source/real failed-save snapshot; actual terminal producer integration S02 | P09-S01-T004-AC-003; BR-003/024; AS-008-C06; FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06 | Partial identity array/duplicates/unknown scope or expected/negative/fraction/invalid text/terminal source. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Exact safe rejection and no partial accepted entries/source changes or stock effect/operation; no request reason override to future post or auto rebase | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T004; P09-S01-T004-AC-001, P09-S01-T004-AC-002, P09-S01-T004-AC-003 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T004 verification register; current next boundary: T005 actual Draft editor and T006 actual saved-review→edit/no-op/re-review consumer integration close normal Reviewed behavior; T007 explicit recount and S02 post use the same source owner. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T004 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T005 actual Draft editor and T006 actual saved-review→edit/no-op/re-review consumer integration close normal Reviewed behavior; T007 explicit recount and S02 post use the same source owner. | P09-S01-T004 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T005

**Deliver fixed scope selection, entry forms and bounded count reads**

- [ ] P09-S01-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver actual normal count list/detail/new/edit consumers with exact fixed scope, deliberate blank/0 inputs, complete saves and coherent eligibility reads. Non-keyed save/capture uncertainty inspects actual source and never fabricates posting identity or automatically repeats.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Deliver actual normal count list/detail/new/edit consumers with exact fixed scope, deliberate blank/0 inputs, complete saves and coherent eligibility reads. Non-keyed save/capture uncertainty inspects actual source and never fabricates posting identity or automatically repeats. | FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10; D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1 |
| Affected actual consumer/interface | No GET capture/false expected zero/extra list fields invented; Shared forms/query/tokens/access owners, no parallel stock cache; No stored private values or queued automatic save/create; Full review T006; full matrix/query qualification T012 | D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10; FR-CNT-001; AS-017-C01; D22 §11 | D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1 | Actual fixed selection and deliberate editor: Real returned fixed identity/snapshots, blank not zero/prefilled, whole selected scope/units/reason/source save accessible, no product/bin override or hidden omission | P09-S01-T005-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10; D30 CountQuery/StockCount; NFR-009/017 | D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1 | Coherent finite count reads: Bounded correct query/DTO/meta/initial-current snapshot/freshness context, unavailable not zero/current fresh, GET no source/stock effect, scoped parents | P09-S01-T005-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10; D07/13/30/31; AS-017-C07-C10 | D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1 | Dirty and non-keyed uncertain source lifecycle: No input/baseline overwrite/silent source rebase/auto duplicate create or posting claim, current canonical inspection with original useful input, no retired DTO/cache/toast/nav/queued action | P09-S01-T005-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T003 | entry | Implement coherent fixed capture and durable zero identities; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T004 | entry | Implement saved entries and review-invalidation policy; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.queries.ts; counts.mapper.ts; counts.routes.ts | Planned/reuse canonical read owner | GET /stock-counts CountQuery and /:id finite StockCount/current CountEligibility | No GET capture/false expected zero/extra list fields invented |
| frontend/src/pages/counts/CountsPage.tsx; CountFormPage.tsx; CountDetailPage.tsx; frontend/src/features/counts/ | Planned representative wrappers/features; absent at inspection | Actual /app/counts,new,:id,:id/edit with fixed create-scope and complete entry/reason | Shared forms/query/tokens/access owners, no parallel stock cache |
| frontend/src/app/router/AppRouter.tsx; existing current access/query owners | Foundation router/providers present | Protected route/filter/current query/dirty lifetime and non-keyed canonical inspection | No stored private values or queued automatic save/create |
| backend/tests/integration/; frontend/tests/; tests/e2e/ | Planned normal source/API/read/form cases | Current fixed scope/blank versus zero/full rows/filters/eligibility/unavailable/stale/uncertain | Full review T006; full matrix/query qualification T012 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact finite CountQuery q/status/warehouse/bin/product/created-time/created-at-desc stableID/default 25/max 100/full matching meta/empty out-of-range, literal normalized reference only, scoped snapshots/eligibility and coherent one-response read.
2. Fail required eligibility/balance reads as unavailable, never fabricate fresh/postable/expected zero or materialize missing row in GET. Detail eligibility is observation, terminal null and list fields only exact D30 projection.
3. Create page explicitly selects one active parent/bin/1-100 products on both plans, explains omitted scope and physical owner observation. After actual capture use returned immutable scope/line/snapshot IDs; wrong scope cancel/new, no edit swap.
4. Implement RHF/shared schema entry/reason: start blank/null, explicit zero, units/expected physical H/reserved context distinct, full selected scope accessible. No prefill expected/no partial visible-page save; dirty refetch never changes observations/source revision/generation.
5. Use actual T003/T004 complete create/save/no-op/stale/error/API assignments and current source inspection on non-keyed lost response. No posting operation/key/marker/auto-retry/duplicate create or automatic save-review chain masquerading as one atomic result.
6. Route titles/focus/loading/empty/unentered/zero/field summary/unavailable/dirty/stale/current source states actionable. Actual complete review/recount/cancel producers in T006/T007, no enabled fake Post count until real S02.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T005-AC-001 | Normal both-plan scope/capture and partial values/explicit zero/full save | Real returned fixed identity/snapshots, blank not zero/prefilled, whole selected scope/units/reason/source save accessible, no product/bin override or hidden omission | FR-CNT-001; AS-017-C01; D22 §11 | P09-S01-T005-VERIFY-001 |
| P09-S01-T005-AC-002 | Exact allowed filters/pages/current eligibility and required read failure | Bounded correct query/DTO/meta/initial-current snapshot/freshness context, unavailable not zero/current fresh, GET no source/stock effect, scoped parents | D30 CountQuery/StockCount; NFR-009/017 | P09-S01-T005-VERIFY-002 |
| P09-S01-T005-AC-003 | Refetch/dirty entries/reason/stale source/capture or save lost response/retired context | No input/baseline overwrite/silent source rebase/auto duplicate create or posting claim, current canonical inspection with original useful input, no retired DTO/cache/toast/nav/queued action | D07/13/30/31; AS-017-C07-C10 | P09-S01-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T005-VERIFY-001 — PLANNED; Actual normal browser/network/API/source/stock assertion | P09-S01-T005-AC-001; FR-CNT-001; AS-017-C01; D22 §11; FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10 | Normal both-plan scope/capture and partial values/explicit zero/full save. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Real returned fixed identity/snapshots, blank not zero/prefilled, whole selected scope/units/reason/source save accessible, no product/bin override or hidden omission | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T005-VERIFY-002 — PLANNED; Direct current read API plus actual list/detail browser | P09-S01-T005-AC-002; D30 CountQuery/StockCount; NFR-009/017; FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10 | Exact allowed filters/pages/current eligibility and required read failure. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Bounded correct query/DTO/meta/initial-current snapshot/freshness context, unavailable not zero/current fresh, GET no source/stock effect, scoped parents | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T005-VERIFY-003 — PLANNED; Actual controlled browser/network/refetch/current source cases | P09-S01-T005-AC-003; D07/13/30/31; AS-017-C07-C10; FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10 | Refetch/dirty entries/reason/stale source/capture or save lost response/retired context. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | No input/baseline overwrite/silent source rebase/auto duplicate create or posting claim, current canonical inspection with original useful input, no retired DTO/cache/toast/nav/queued action | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T005; P09-S01-T005-AC-001, P09-S01-T005-AC-002, P09-S01-T005-AC-003 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T005 verification register; current next boundary: T006 actual saved review/floor and T007 recount/cancel integrate current normal source; T010/T012 broaden required unknown/current UI/query checks, actual post S02. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T005 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T006 actual saved review/floor and T007 recount/cancel integrate current normal source; T010/T012 broaden required unknown/current UI/query checks, actual post S02. | P09-S01-T005 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T006

**Deliver saved complete review and authorized floor preview**

- [ ] P09-S01-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver actual non-keyed saved Draft review and complete review page, with current snapshot freshness, exact ReviewStamp binding and safe coherent floor preview. Review may be floor-blocked or lack nonzero reason; final posting is S02.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Deliver actual non-keyed saved Draft review and complete review page, with current snapshot freshness, exact ReviewStamp binding and safe coherent floor preview. Review may be floor-blocked or lack nonzero reason; final posting is S02. | FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017; D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2 |
| Affected actual consumer/interface | No entries/reason override/no posting ledger/stock freeze; S02 reuses same reader and adds final atomic floor enforcement; No enabled placeholder post or old saved values presented as new local review; Final post floor/count adjustments/genuine zero-variance post S02 | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017; FR-CNT-002; D29/31; P09-V04 | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2 | Exact saved fresh review binding: Reviewed one source advance, ReviewStamp.generation/current generation and reviewedRevision=new source revision, trusted stamp, no H/R/freshness/firstUse/movement/lock/accepted key. Actual normal Reviewed edit returns Draft/review null and requires saved re-review; fresh no-op retains material review, stale original revision rejects. | P09-S01-T006-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017; AS-008-C03; D30/31; BR-015 | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2 | Stale/incomplete/unsaved review safety: Exact typed rejection/no baseline/source refresh/partial review; save and review outcomes separate, recount explicit, no hidden local new values reviewed under old saved revision | P09-S01-T006-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017; AS-008-C02; D22 §§5-6; D31 §12.2 | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2 | Reviewable nonpostable reason/floor: Review may succeed with postable=false, counted/R/floor/reason context accurate, no clamp/release/stock effect or mandatory reason at review; terminal post remains real S02 consumer | P09-S01-T006-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017; D30 FloorQuery/FloorBlocker/CountContext; NFR-003/017 | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2 | Complete scoped blockers/read distinction: Full authorized paged allocation rows/specific links and bounded distinct-order inline context/truncation correct, no page-summed R/foreign leak/failed-read no blockers, terminal blocker read exact D30 | P09-S01-T006-AC-004 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T004 | entry | Implement saved entries and review-invalidation policy; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T005 | entry | Deliver fixed scope selection, entry forms and bounded count reads; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| T004 provider and this task's real review producer | before action / exit | Use T004 save policy; implement real review before qualifying actual Reviewed material save/no-op/re-review | NOT RUN | No raw Reviewed source as normal proof; own new review capability is earned output, not entry PASS | Implement/qualify normal review, then run real edit/no-op/re-review |
| Actual normal stock/reservation/allocation source for each claimed current branch | before action | Genuine scoped writers/provenance for R-only, H-away-back, floor blockers, intake/opening/pick where applicable; no orphan R/raw future source | NOT RUN | T001 binds exact available producer; absent required normal branch not passed by no-R/component test, no universal P05–P08 phase gate | Run only valid isolated normal fixtures at their required layers; retain precise unmet branch |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.service.ts; counts.routes.ts; counts.controller.ts | Planned/reuse actual source owner | POST /stock-counts/:id/review Expected only on complete saved fresh Draft | No entries/reason override/no posting ledger/stock freeze |
| backend/src/modules/counts/counts.queries.ts; counts.mapper.ts; canonical reservation/order readers | Actual current source/current commitments required | Finite coherent CountEligibility/authorized paged /:id/blockers preview, no R/order page-derived totals | S02 reuses same reader and adds final atomic floor enforcement |
| frontend/src/pages/counts/CountReviewPage.tsx; frontend/src/features/counts/ | Planned documented /app/counts/:countId/review wrapper/feature | Save local changes successfully first then explicit Review count and actual saved review/floor/reason context | No enabled placeholder post or old saved values presented as new local review |
| backend/tests/integration/counts.review.test.ts; tests/e2e/; frontend/tests/ | Planned normal complete review/stale/floor/no-stock/binding checks | Real source/control/current orders/reservations for blockers, complete normal UI | Final post floor/count adjustments/genuine zero-variance post S02 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate current owner/scope/original Draft expectedRevision, complete saved counted values and current active units/parents under genuine source/master/workspace/balance controls. Unsaved edits must save successfully first, no fields beyond Expected in review.
2. Require exact all-line snapshot balance ID/revision/H/R match, not just visible numeric equality/time. On stale safe COUNT_STALE/no source/baseline rewrite, explicit recount path; no new generation by review.
3. CAS Reviewed/new source revision and trusted ReviewStamp generation=snapshotGeneration/reviewedRevision=new source revision in same update. H/R/stock freshness/firstUse/movement/permanent currency lock unchanged, no accepted operation.
4. Compose current complete/fresh/postable/stale/floor observation and authorized full reservation/order context under one coherent read. Paged blockers use source-bound optional lineId/reference sort, allocation-row total distinct from inline unique order count/truncated≤25; failed commitment query unavailable, no approximate/blocker omission.
5. Allow complete fresh below-R or reason-absent nonzero review as not postable; expose actionable exact order links/saved reason requirement without force/clamp/release. Source reason/value edits invalidate review and need saved re-review, no new post reason input.
6. Execute the actual normal review→material reason/value save→Draft→saved re-review roundtrip and unchanged fresh Reviewed save retaining material review, with stale original source revision conflicts. This closes T004's policy-only Reviewed branch using the real producer, no raw future-state fixture or reversed readiness dependency.
7. Wire actual page full expected/count/signed variance/captured reserved/current context/generation/physical handling/safe errors and explicit review. Coordinate picked goods under original-bin POC assignment; owner attests, no independent physical proof/stock freeze.
8. Verify normal complete review/new binding/no stock, incomplete/dirty/stale/parent/source errors and real floor/read pagination/both plan/current normal UI. Post count remains gated until S02 actual complete API/result/lookup/journal/current safety.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T006-AC-001 | Normal complete saved Draft/original source revision/generation | Reviewed one source advance, ReviewStamp.generation/current generation and reviewedRevision=new source revision, trusted stamp, no H/R/freshness/firstUse/movement/lock/accepted key. Actual normal Reviewed edit returns Draft/review null and requires saved re-review; fresh no-op retains material review, stale original revision rejects. | FR-CNT-002; D29/31; P09-V04 | P09-S01-T006-VERIFY-001 |
| P09-S01-T006-AC-002 | Incomplete entries/dirty unsaved input/source changed/snapshot stale/wrong scope | Exact typed rejection/no baseline/source refresh/partial review; save and review outcomes separate, recount explicit, no hidden local new values reviewed under old saved revision | AS-008-C03; D30/31; BR-015 | P09-S01-T006-VERIFY-002 |
| P09-S01-T006-AC-003 | Normal H=10 / R=4,counted 3 or complete nonzero without reason, current normal reservations | Review may succeed with postable=false, counted/R/floor/reason context accurate, no clamp/release/stock effect or mandatory reason at review; terminal post remains real S02 consumer | AS-008-C02; D22 §§5-6; D31 §12.2 | P09-S01-T006-VERIFY-003 |
| P09-S01-T006-AC-004 | Many active order allocations, optional valid/foreign lineId/pagination/unavailable reader | Full authorized paged allocation rows/specific links and bounded distinct-order inline context/truncation correct, no page-summed R/foreign leak/failed-read no blockers, terminal blocker read exact D30 | D30 FloorQuery/FloorBlocker/CountContext; NFR-003/017 | P09-S01-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T006-VERIFY-001 — PLANNED; Real API/replica/source/control and actual saved review page | P09-S01-T006-AC-001; FR-CNT-002; D29/31; P09-V04; FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017 | Normal complete saved Draft/original source revision/generation. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Reviewed one source advance, ReviewStamp.generation/current generation and reviewedRevision=new source revision, trusted stamp, no H/R/freshness/firstUse/movement/lock/accepted key. Actual normal Reviewed edit returns Draft/review null and requires saved re-review; fresh no-op retains material review, stale original revision rejects. | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T006-VERIFY-002 — PLANNED; Actual normal API/browser/source/freshness cases | P09-S01-T006-AC-002; AS-008-C03; D30/31; BR-015; FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017 | Incomplete entries/dirty unsaved input/source changed/snapshot stale/wrong scope. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Exact typed rejection/no baseline/source refresh/partial review; save and review outcomes separate, recount explicit, no hidden local new values reviewed under old saved revision | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T006-VERIFY-003 — PLANNED; Real normal source/commitment/API/browser preview | P09-S01-T006-AC-003; AS-008-C02; D22 §§5-6; D31 §12.2; FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017 | Normal H=10 / R=4,counted 3 or complete nonzero without reason, current normal reservations. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Review may succeed with postable=false, counted/R/floor/reason context accurate, no clamp/release/stock effect or mandatory reason at review; terminal post remains real S02 consumer | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T006-VERIFY-004 — PLANNED; Actual coherent API/read/browser floor cases, terminal normal producer S02 integration | P09-S01-T006-AC-004; D30 FloorQuery/FloorBlocker/CountContext; NFR-003/017; FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017 | Many active order allocations, optional valid/foreign lineId/pagination/unavailable reader. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Full authorized paged allocation rows/specific links and bounded distinct-order inline context/truncation correct, no page-summed R/foreign leak/failed-read no blockers, terminal blocker read exact D30 | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T006; P09-S01-T006-AC-001, P09-S01-T006-AC-002, P09-S01-T006-AC-003, P09-S01-T006-AC-004 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T006 verification register; current next boundary: T007 actual recount/cancel changes source; T008-T012 qualify current freshness/read/control/UX. S02 owns final transactional floors/reason/nonzero-zero post using this real reviewed source/reader, no duplicate floor engine. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T006 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T007 actual recount/cancel changes source; T008-T012 qualify current freshness/read/control/UX. S02 owns final transactional floors/reason/nonzero-zero post using this real reviewed source/reader, no duplicate floor engine. | P09-S01-T006 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T007

**Deliver explicit whole recount and unposted cancellation**

- [ ] P09-S01-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement actual non-keyed recount/cancel with current source revision and complete normal UI consequences. Recount changes the current baseline/generation and clears observations; cancellation retains fixed facts/permitted historical review and ends dependencies without stock/freshness effect.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Implement actual non-keyed recount/cancel with current source revision and complete normal UI consequences. Recount changes the current baseline/generation and clears observations; cancellation retains fixed facts/permitted historical review and ends dependencies without stock/freshness effect. | FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10; D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation |
| Affected actual consumer/interface | No stock accepted replay/action/marker for S01 commands; No balance deletion or current H/R/freshness/firstUse mutation; No new /recount or /cancel browser page/scope swap/automatic action; Actual posted/zero/generation post branches S02 | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10; AS-008-C03/C04; D22 §5.3; D31 | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation | Explicit new coherent whole generation: Same fixed IDs/initial snapshot/time, all current snapshots/capturedAt/gen/source advance and every entry/variance/review cleared, reason only Draft retained; physical recount/re-entry required, no hidden rebase | P09-S01-T007-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10; D31 §12.1/control revision; P09-V06 | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation | Nonphysical truthful recount controls: Genuine scope/control use but no existing H/R/business freshness/firstUse/lock/movement, no old counts preserved/automatic action or new scope | P09-S01-T007-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10; D22 §8; D29/31; P09-V15 | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation | Unposted cancel retains legitimate history: Cancelled fixed snapshots/entries/permitted historical review/provenance, no post eligibility/open count dependency or H/R/freshness/lock/movement/zero-row deletion, no mandatory reason/foreign repair | P09-S01-T007-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10; D30/31; AS-017-C07-C10 | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation | Non-keyed stale/repeated/terminal uncertainty: Exact current inspection/no automatic command replay or invented operation/marker, old useful input preserved until explicit choice, no terminal reopen/recount/cancel or false rollback | P09-S01-T007-AC-004 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T003 | entry | Implement coherent fixed capture and durable zero identities; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T004 | entry | Implement saved entries and review-invalidation policy; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T005 | entry | Deliver fixed scope selection, entry forms and bounded count reads; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T006 | entry | Deliver saved complete review and authorized floor preview; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.service.ts; counts.routes.ts; counts.controller.ts | Planned actual canonical source commands | POST /:id/recount and /:id/cancel Expected only, protected non-keyed W | No stock accepted replay/action/marker for S01 commands |
| backend/src/modules/counts/counts.queries.ts; inventory/master/current source helpers | Actual coherent baseline/control source required | New all-line coherent current snapshots/same real identities, zero/history preserved and archive dependency queries | No balance deletion or current H/R/freshness/firstUse mutation |
| frontend/src/pages/counts/CountDetailPage.tsx; CountReviewPage.tsx; frontend/src/features/counts/; shared review/dialog owners | Actual current source pages | Explicit recount clearing all entries/review/physical re-entry and unposted cancel retaining source history | No new /recount or /cancel browser page/scope swap/automatic action |
| backend/tests/integration/counts.recount-cancel.test.ts; tests/e2e/ | Planned normal generation/cancel/history/uncertain cases | Initial/current/source/control/no-effect and complete actual consumer assertions | Actual posted/zero/generation post branches S02 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. For Draft/Reviewed original revision, explicit recount acquires genuine current scope/balance controls and coherent full current baseline, preserves fixed scope/initial snapshot/time/identity, increments snapshotGeneration/source revision/capturedAt once, clears every counted/variance/review and returns Draft. Reason may remain Draft for deliberate reconsideration.
2. Do not advance existing stock freshness/H/R/firstUse/permanent lock or perform physical movement, preserve actual server unit/master controls. Recount always deliberate whole-count new observation, not no-op when numbers same.
3. For unposted cancel original revision/current authority, end source dependencies and set terminal Cancelled/provenance while retaining scope/snapshots/entries/permitted historical review, no active post eligibility/H/R/freshness/movement/lock undo/zero deletion or mandatory reason.
4. Retain documented safe same-workspace archived-reference cleanup for unposted source under exact owner guard; label inconsistent legacy fixture, no missing/foreign identity repair or post bypass. Posted/Cancelled terminal, actual posted branch requires S02 producer.
5. Wire complete review/dialog consequences: recount discards all entered quantities/review and requires physical recount/re-entry, no auto recount on stale/read error or scope swap. Save uncertainty must reconcile current source first; cancel is abandonment, not reversal.
6. Non-keyed response loss inspects source/revision/generation/cancel context; repeated stale/invalid transitions exact D30, no automatic replay/new key/marker/payload storage. Verify full normal API/UI/stale/generation/read/cancel/dirty/close effects, T010 broader lifetimes.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T007-AC-001 | Normal Draft/Reviewed and legitimate stock/reservation change then explicit recount | Same fixed IDs/initial snapshot/time, all current snapshots/capturedAt/gen/source advance and every entry/variance/review cleared, reason only Draft retained; physical recount/re-entry required, no hidden rebase | AS-008-C03/C04; D22 §5.3; D31 | P09-S01-T007-VERIFY-001 |
| P09-S01-T007-AC-002 | Recount at unchanged numeric stock or control-only metadata updates | Genuine scope/control use but no existing H/R/business freshness/firstUse/lock/movement, no old counts preserved/automatic action or new scope | D31 §12.1/control revision; P09-V06 | P09-S01-T007-VERIFY-002 |
| P09-S01-T007-AC-003 | Normal Draft/Reviewed cancellation and zero capture; labeled safe same-scope archived legacy cleanup | Cancelled fixed snapshots/entries/permitted historical review/provenance, no post eligibility/open count dependency or H/R/freshness/lock/movement/zero-row deletion, no mandatory reason/foreign repair | D22 §8; D29/31; P09-V15 | P09-S01-T007-VERIFY-003 |
| P09-S01-T007-AC-004 | Old source revision/repeated invalid recount-cancel/response loss, later actual Posted source | Exact current inspection/no automatic command replay or invented operation/marker, old useful input preserved until explicit choice, no terminal reopen/recount/cancel or false rollback | D30/31; AS-017-C07-C10 | P09-S01-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T007-VERIFY-001 — PLANNED; Actual normal API/replica/browser independent initial-current/source comparison | P09-S01-T007-AC-001; AS-008-C03/C04; D22 §5.3; D31; FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10 | Normal Draft/Reviewed and legitimate stock/reservation change then explicit recount. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Same fixed IDs/initial snapshot/time, all current snapshots/capturedAt/gen/source advance and every entry/variance/review cleared, reason only Draft retained; physical recount/re-entry required, no hidden rebase | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T007-VERIFY-002 — PLANNED; Real source/balance/control/provenance assertions | P09-S01-T007-AC-002; D31 §12.1/control revision; P09-V06; FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10 | Recount at unchanged numeric stock or control-only metadata updates. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Genuine scope/control use but no existing H/R/business freshness/firstUse/lock/movement, no old counts preserved/automatic action or new scope | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T007-VERIFY-003 — PLANNED; Actual normal API/browser/DB plus separately labeled anomaly case | P09-S01-T007-AC-003; D22 §8; D29/31; P09-V15; FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10 | Normal Draft/Reviewed cancellation and zero capture; labeled safe same-scope archived legacy cleanup. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Cancelled fixed snapshots/entries/permitted historical review/provenance, no post eligibility/open count dependency or H/R/freshness/lock/movement/zero-row deletion, no mandatory reason/foreign repair | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T007-VERIFY-004 — PLANNED; Actual current source/API/browser, normal Posted negative integration explicitly S02 | P09-S01-T007-AC-004; D30/31; AS-017-C07-C10; FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10 | Old source revision/repeated invalid recount-cancel/response loss, later actual Posted source. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Exact current inspection/no automatic command replay or invented operation/marker, old useful input preserved until explicit choice, no terminal reopen/recount/cancel or false rollback | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T007; P09-S01-T007-AC-001, P09-S01-T007-AC-002, P09-S01-T007-AC-003, P09-S01-T007-AC-004 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T007 verification register; current next boundary: T008-T012 qualify first-row/freshness/current eligibility/race/unknown/UX; T013 supplies actual reset generation/retained review/cancel source interface to S02 without fake post. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T007 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T008-T012 qualify first-row/freshness/current eligibility/race/unknown/UX; T013 supplies actual reset generation/retained review/cancel source interface to S02 without fake post. | P09-S01-T007 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T008

**Qualify durable freshness, current eligibility and zero-use boundaries**

- [ ] P09-S01-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Independently verify actual S01 snapshot freshness versus source/master/control identities, real reserved-only/away-and-back staleness and durable cancelled zero/opening/use/archive rules. Do not use a fake S02 post to fill current evidence.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Independently verify actual S01 snapshot freshness versus source/master/control identities, real reserved-only/away-and-back staleness and durable cancelled zero/opening/use/archive rules. Do not use a fake S02 post to fill current evidence. | FR-CNT-002; BR-005/015/020/024/025; AS-008-C03/C04; AS-009-C03/C06; V31-09/10 supporting; D22 §§4-5/8; D12/14/16; D29/31 §§8/12/14; P09-V02/V05/V06/V16/V17 |
| Affected actual consumer/interface | No raw balance/R/revision/Reviewed/Posted fixtures; No reset/delete/stock-freeze/count-specific duplicate revision store | D22 §§4-5/8; D12/14/16; D29/31 §§8/12/14; P09-V02/V05/V06/V16/V17; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-002; BR-005/015/020/024/025; AS-008-C03/C04; AS-009-C03/C06; V31-09/10 supporting; AS-008-C03/C04; BR-015; V31-10 | D22 §§4-5/8; D12/14/16; D29/31 §§8/12/14; P09-V02/V05/V06/V16/V17 | Real revision staleness not numeric equality: COUNT_STALE/current eligibility false despite equal final H or H/R, no source baseline/gen rewrite; whole explicit recount clears entries and re-entry/review required | P09-S01-T008-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002; BR-005/015/020/024/025; AS-008-C03/C04; AS-009-C03/C06; V31-09/10 supporting; D31 controls; P09-V06 | D22 §§4-5/8; D12/14/16; D29/31 §§8/12/14; P09-V02/V05/V06/V16/V17 | Control/source/master versus stock revisions: Business stock revision/H/R/firstUse unchanged on control-only activity, genuine control use/current master checks separate; no timestamp/metadata/source revision substitute for snapshot freshness | P09-S01-T008-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002; BR-005/015/020/024/025; AS-008-C03/C04; AS-009-C03/C06; V31-09/10 supporting; V31-09; D31 opening; P09-V02/V16 | D22 §§4-5/8; D12/14/16; D29/31 §§8/12/14; P09-V02/V05/V06/V16/V17 | Retained never-used zero and exact opening guards: Same durable zero/history retained; cancelled never-used zero alone not blanket opening denial, exact physical/commitment/completed-count/open-dependency/current predicates decide; no deletion/reset/public opening route | P09-S01-T008-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002; BR-005/015/020/024/025; AS-008-C03/C04; AS-009-C03/C06; V31-09/10 supporting; BR-005/020/024; D12/14/16/22/31 | D22 §§4-5/8; D12/14/16; D29/31 §§8/12/14; P09-V02/V05/V06/V16/V17 | Unit/archive/currency and later post boundaries: Monotonic unit/use/initial-current history preserved, open counts block correct parents, capture/review/cancel don't establish/undo permanent currency lock; real zero/nonzero post freshness/lock not claimed before S02 | P09-S01-T008-AC-004 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T003 | entry | Implement coherent fixed capture and durable zero identities; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T004 | entry | Implement saved entries and review-invalidation policy; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T006 | entry | Deliver saved complete review and authorized floor preview; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T007 | entry | Deliver explicit whole recount and unposted cancellation; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| Actual normal stock/reservation/allocation source for each claimed current branch | before action | Genuine scoped writers/provenance for R-only, H-away-back, floor blockers, intake/opening/pick where applicable; no orphan R/raw future source | NOT RUN | T001 binds exact available producer; absent required normal branch not passed by no-R/component test, no universal P05–P08 phase gate | Run only valid isolated normal fixtures at their required layers; retain precise unmet branch |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/counts.freshness.test.ts; canonical normal stock/reservation/opening producers | Planned actual writer/source cases | Real identity/revision/H/R/control/source/initial-current observation proof | No raw balance/R/revision/Reviewed/Posted fixtures |
| backend/src/modules/counts/; inventory/current master/unit/archive public interfaces | Actual normal counts/current services required | Correct eligibility/stale/recount/unit/use/dependency and canonical zero/history/opening predicates | No reset/delete/stock-freeze/count-specific duplicate revision store |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use normal stock/reservation writers to change captured H/R including reserved-only and legitimate H away then back. Review/eligibility validates exact identity/revision/H/R, old saved capture remains stale despite same final numbers; explicit recount/re-entry/review only.
2. Verify actual existing balance capture/review/recount/cancel control increments and no business freshness/H/R/firstUse/permanent lock. Actual pick or label edit where producer ready doesn't change stock freshness; current active/unit eligibility separate from stock staleness.
3. Inspect initial/current snapshot preservation across multiple normal recounts/fixed IDs/new generations; only original plus current/final required, no unbounded every-edit history.
4. Use normal absent capture/cancel: canonical zero/firstUse null/history stays. A cancelled never-used capture alone is not prior physical/commitment/completed-count use: guarded fresh opening may use retained identity only if all D31 history/dependency predicates/current guards hold. Open overlapping count or genuine prior use still blocks opening.
5. Verify actual product/unit/bin/warehouse Draft/Reviewed dependencies prevent incompatible normal archive; cancel ends own dependency but preserves unit lock/zero/history, terminal source alone not every other blocker. Same-scope archived cleanup only labeled legacy branch, no normal archive-with-open-count claim.
6. Capture/review no permanent posting lock; product default money fields guard effective currency changes even zero/archived. Do not delete old lock/stock history or fake currency-free product. Completed count/zero-post firstUse/lock/overlap freshness are real S02 branches, no fake successful source.
7. Fix actual owner defects, run relevant real source/API/read checks and record exact current normal versus later integration proof.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T008-AC-001 | Normal reserved-only and H-away-back writer after capture/review | COUNT_STALE/current eligibility false despite equal final H or H/R, no source baseline/gen rewrite; whole explicit recount clears entries and re-entry/review required | AS-008-C03/C04; BR-015; V31-10 | P09-S01-T008-VERIFY-001 |
| P09-S01-T008-AC-002 | Normal existing-row capture/review/recount/cancel and actual legal label/pick changes | Business stock revision/H/R/firstUse unchanged on control-only activity, genuine control use/current master checks separate; no timestamp/metadata/source revision substitute for snapshot freshness | D31 controls; P09-V06 | P09-S01-T008-VERIFY-002 |
| P09-S01-T008-AC-003 | Normal absent capture/cancel/overlap versus guarded new opening attempt | Same durable zero/history retained; cancelled never-used zero alone not blanket opening denial, exact physical/commitment/completed-count/open-dependency/current predicates decide; no deletion/reset/public opening route | V31-09; D31 opening; P09-V02/V16 | P09-S01-T008-VERIFY-003 |
| P09-S01-T008-AC-004 | Normal capture/current dependency/cancel/legal archive and configured no-permanent-lock source | Monotonic unit/use/initial-current history preserved, open counts block correct parents, capture/review/cancel don't establish/undo permanent currency lock; real zero/nonzero post freshness/lock not claimed before S02 | BR-005/020/024; D12/14/16/22/31 | P09-S01-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T008-VERIFY-001 — PLANNED; Actual normal producer/API/replica/current read and browser evidence | P09-S01-T008-AC-001; AS-008-C03/C04; BR-015; V31-10; FR-CNT-002; BR-005/015/020/024/025; AS-008-C03/C04; AS-009-C03/C06; V31-09/10 supporting | Normal reserved-only and H-away-back writer after capture/review. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | COUNT_STALE/current eligibility false despite equal final H or H/R, no source baseline/gen rewrite; whole explicit recount clears entries and re-entry/review required | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T008-VERIFY-002 — PLANNED; Independent source/balance/control/metadata facts; actual missing pick branch explicit | P09-S01-T008-AC-002; D31 controls; P09-V06; FR-CNT-002; BR-005/015/020/024/025; AS-008-C03/C04; AS-009-C03/C06; V31-09/10 supporting | Normal existing-row capture/review/recount/cancel and actual legal label/pick changes. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Business stock revision/H/R/firstUse unchanged on control-only activity, genuine control use/current master checks separate; no timestamp/metadata/source revision substitute for snapshot freshness | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T008-VERIFY-003 — PLANNED; Actual guarded internal opening/count source/identity test, pure anomalies labeled | P09-S01-T008-AC-003; V31-09; D31 opening; P09-V02/V16; FR-CNT-002; BR-005/015/020/024/025; AS-008-C03/C04; AS-009-C03/C06; V31-09/10 supporting | Normal absent capture/cancel/overlap versus guarded new opening attempt. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Same durable zero/history retained; cancelled never-used zero alone not blanket opening denial, exact physical/commitment/completed-count/open-dependency/current predicates decide; no deletion/reset/public opening route | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T008-VERIFY-004 — PLANNED; Actual current controls/source/archive/API plus precise remaining evidence map | P09-S01-T008-AC-004; BR-005/020/024; D12/14/16/22/31; FR-CNT-002; BR-005/015/020/024/025; AS-008-C03/C04; AS-009-C03/C06; V31-09/10 supporting | Normal capture/current dependency/cancel/legal archive and configured no-permanent-lock source. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Monotonic unit/use/initial-current history preserved, open counts block correct parents, capture/review/cancel don't establish/undo permanent currency lock; real zero/nonzero post freshness/lock not claimed before S02 | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T008; P09-S01-T008-AC-001, P09-S01-T008-AC-002, P09-S01-T008-AC-003, P09-S01-T008-AC-004 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | D22 §§4-5/8; D12/14/16; D29/31 §§8/12/14; P09-V02/V05/V06/V16/V17; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | FR-CNT-002; BR-005/015/020/024/025; AS-008-C03/C04; AS-009-C03/C06; V31-09/10 supporting; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T008 verification register; current next boundary: T009 qualifies first-row/freshness/source overlaps, T013 freezes real S02 review interface. Actual post-zero making overlap stale/firstUse/currency and completed-count opening exclusion stay S02/P12 normal producer checks. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T008 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | D22 §§4-5/8; D12/14/16; D29/31 §§8/12/14; P09-V02/V05/V06/V16/V17; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T009 qualifies first-row/freshness/source overlaps, T013 freezes real S02 review interface. Actual post-zero making overlap stale/firstUse/currency and completed-count opening exclusion stay S02/P12 normal producer checks. | P09-S01-T008 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T009

**Prove first-row, source-control faults and valid S01 races**

- [ ] P09-S01-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify actual capture/entry/review/recount/cancel write boundaries and legal overlaps on a real replica set, including first capture/intake canonical identity and saved-review/source mutation ordering. No stock posting or fake future count is introduced.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Qualify actual capture/entry/review/recount/cancel write boundaries and legal overlaps on a real replica set, including first capture/intake canonical identity and saved-review/source mutation ordering. No stock posting or fake future count is introduced. | BR-015/020/021/022/024/025; NFR-005/012; AS-008-C03/C04/C06; V31-01/09/10; V34-21; D22 §§4/8-9; D29/31 selected controls/first-row/12; D34 fault/overlap normal fixtures; P09-V02/V10-V12 |
| Affected actual consumer/interface | No public test header/route or alternate transaction engine; No raw repair or skipped duplicate remainder commit | D22 §§4/8-9; D29/31 selected controls/first-row/12; D34 fault/overlap normal fixtures; P09-V02/V10-V12; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-015/020/021/022/024/025; NFR-005/012; AS-008-C03/C04/C06; V31-01/09/10; V34-21; V31-01; BR-021; P09-V12 | D22 §§4/8-9; D29/31 selected controls/first-row/12; D34 fault/overlap normal fixtures; P09-V02/V10-V12 | Every actual nonposting atomic fault: No partial source/zero/entry/review/gen/dependency/unit/control from failed attempt, prior accepted H/R/history/lock preserved and no S01 movement; no cleanup repair | P09-S01-T009-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| BR-015/020/021/022/024/025; NFR-005/012; AS-008-C03/C04/C06; V31-01/09/10; V34-21; V31-09; P09-V02 | D22 §§4/8-9; D29/31 selected controls/first-row/12; D34 fault/overlap normal fixtures; P09-V02/V10-V12 | Canonical first capture/intake ordering: One real identity/coherent capture, positive intake first captured positive or zero capture first then intake stales; no invented zero/duplicate row/exclusive count lock, overlap counts allowed | P09-S01-T009-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| BR-015/020/021/022/024/025; NFR-005/012; AS-008-C03/C04/C06; V31-01/09/10; V34-21; AS-008-C03/C04; V31-10; V34-21 | D22 §§4/8-9; D29/31 selected controls/first-row/12; D34 fault/overlap normal fixtures; P09-V02/V10-V12 | Review/source/recount/cancel legal ordering: One coherent source/review/new revision/generation, loser exact stale/state/no partial effect; review accepted earlier may subsequently stale, no numeric/source/metadata shortcut or auto rebase | P09-S01-T009-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T003 | entry | Implement coherent fixed capture and durable zero identities; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T004 | entry | Implement saved entries and review-invalidation policy; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T006 | entry | Deliver saved complete review and authorized floor preview; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T007 | entry | Deliver explicit whole recount and unposted cancellation; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T008 | entry | Qualify durable freshness, current eligibility and zero-use boundaries; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| Actual normal stock/reservation/allocation source for each claimed current branch | before action | Genuine scoped writers/provenance for R-only, H-away-back, floor blockers, intake/opening/pick where applicable; no orphan R/raw future source | NOT RUN | T001 binds exact available producer; absent required normal branch not passed by no-R/component test, no universal P05–P08 phase gate | Run only valid isolated normal fixtures at their required layers; retain precise unmet branch |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/counts.capture.test.ts; counts.review.test.ts; counts.recount-cancel.test.ts; backend/tests/support/ | Planned actual source/identity/control/fault cases | Constructor-injected owned test gates/independent coherent pre-post reads | No public test header/route or alternate transaction engine |
| backend/src/modules/counts/; inventory/Core/master/current source owners | Actual normal current services prerequisite | Fix actual canonical row/session/CAS/control/whole source/review predicate defects | No raw repair or skipped duplicate remainder commit |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Create normal fixed count and actual legal stock/intake/reservation sources. Capture/review/recount/cancel each follows real current mutation protocol, no hand-made positive source/row/review.
2. Inject after each applicable genuine owner/workspace/master/unit/use/balance-control/first-row/source/entry/review/recount/cancel write and before commit. Definite abort no partial new source/zero/dependency/control/use or altered input/review/gen; prior accepted physical/currency facts retained.
3. Race capture/capture and actual first intake/capture on one absent tuple using separate sessions. One canonical row, intake-first captured positive real snapshot or capture-first zero then legitimate intake stales it; no phantom zero/duplicate identity/stock freeze. Two counts can overlap legitimately.
4. Race actual review versus saved entry/reason edit/other stock change, recount versus cancel/review at original source revision. One legal source outcome/new ReviewStamp/generation and typed loser, no rebase/partial overwrite; review-first followed by stock change remains historical Reviewed but stale now.
5. Use before/after and true overlap barriers before genuine exclusive controls, at least 10 fresh critical repeated fixtures under D34. Don't force both contenders past serialized gate or require both success after original Expected becomes stale.
6. Independently compare full source/initial-current/all rows/H/R/freshness/control/dependencies and immutable movement baseline; no extra S01 movement or zero post accepted identity. Fix/retest owner failures retaining FAIL history and quiesce all real work before owned cleanup.
7. Leave post-versus-edit/recount/cancel/stock, overlap zero/nonzero posts, floors and post audit/identity/currency write failures to S02 actual producer, not mocks labeled normal integration.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T009-AC-001 | Fault at each applicable S01 write/control/first-row/source and before commit | No partial source/zero/entry/review/gen/dependency/unit/control from failed attempt, prior accepted H/R/history/lock preserved and no S01 movement; no cleanup repair | V31-01; BR-021; P09-V12 | P09-S01-T009-VERIFY-001 |
| P09-S01-T009-AC-002 | Normal absent tuple capture/capture or actual intake/capture contenders | One real identity/coherent capture, positive intake first captured positive or zero capture first then intake stales; no invented zero/duplicate row/exclusive count lock, overlap counts allowed | V31-09; P09-V02 | P09-S01-T009-VERIFY-002 |
| P09-S01-T009-AC-003 | Original valid source intents review/edit/reason/recount/cancel and relevant actual stock change | One coherent source/review/new revision/generation, loser exact stale/state/no partial effect; review accepted earlier may subsequently stale, no numeric/source/metadata shortcut or auto rebase | AS-008-C03/C04; V31-10; V34-21 | P09-S01-T009-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T009-VERIFY-001 — PLANNED; Real isolated replica/fault matrix and coherent independent snapshots | P09-S01-T009-AC-001; V31-01; BR-021; P09-V12; BR-015/020/021/022/024/025; NFR-005/012; AS-008-C03/C04/C06; V31-01/09/10; V34-21 | Fault at each applicable S01 write/control/first-row/source and before commit. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | No partial source/zero/entry/review/gen/dependency/unit/control from failed attempt, prior accepted H/R/history/lock preserved and no S01 movement; no cleanup repair | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T009-VERIFY-002 — PLANNED; Actual separate-session legal orderings/true overlap and≥10 critical fresh repetitions | P09-S01-T009-AC-002; V31-09; P09-V02; BR-015/020/021/022/024/025; NFR-005/012; AS-008-C03/C04/C06; V31-01/09/10; V34-21 | Normal absent tuple capture/capture or actual intake/capture contenders. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | One real identity/coherent capture, positive intake first captured positive or zero capture first then intake stales; no invented zero/duplicate row/exclusive count lock, overlap counts allowed | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T009-VERIFY-003 — PLANNED; Real valid normal source/control writer before-after/overlap, required future post branches explicit | P09-S01-T009-AC-003; AS-008-C03/C04; V31-10; V34-21; BR-015/020/021/022/024/025; NFR-005/012; AS-008-C03/C04/C06; V31-01/09/10; V34-21 | Original valid source intents review/edit/reason/recount/cancel and relevant actual stock change. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | One coherent source/review/new revision/generation, loser exact stale/state/no partial effect; review accepted earlier may subsequently stale, no numeric/source/metadata shortcut or auto rebase | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T009; P09-S01-T009-AC-001, P09-S01-T009-AC-002, P09-S01-T009-AC-003 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | D22 §§4/8-9; D29/31 selected controls/first-row/12; D34 fault/overlap normal fixtures; P09-V02/V10-V12; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | BR-015/020/021/022/024/025; NFR-005/012; AS-008-C03/C04/C06; V31-01/09/10; V34-21; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T009 verification register; current next boundary: T010/T011/T012 finish current lifetime/security/browser/read evidence. S02 supplies actual count.post source/floor/movement/zero/accepted/commit races and no generic S01 harness pass substitutes. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T009 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | D22 §§4/8-9; D29/31 selected controls/first-row/12; D34 fault/overlap normal fixtures; P09-V02/V10-V12; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T010/T011/T012 finish current lifetime/security/browser/read evidence. S02 supplies actual count.post source/floor/movement/zero/accepted/commit races and no generic S01 harness pass substitutes. | P09-S01-T009 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T010

**Qualify non-keyed uncertainty and current source/form lifetimes**

- [ ] P09-S01-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify actual capture/save/review/recount/cancel response-loss, dirty/refetch and current canonical inspection without durable posting replay or automatic repeated commands. Preserve useful input and distinguish save acceptance from later review failure.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Qualify actual capture/save/review/recount/cancel response-loss, dirty/refetch and current canonical inspection without durable posting replay or automatic repeated commands. Preserve useful input and distinguish save acceptance from later review failure. | NFR-007/008/014/016; AS-017-C07-C10; AS-008-C03; V34-19; BR-015; D07/13; D22 §§5/9/11; D29/30/31 non-keyed action/current source rules |
| Affected actual consumer/interface | No fake count operation/marker/new PublicAction for W; No raw posted fixture or assumed unique bin/product capture identity | D07/13; D22 §§5/9/11; D29/30/31 non-keyed action/current source rules; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-007/008/014/016; AS-017-C07-C10; AS-008-C03; V34-19; BR-015; D30/31 non-keyed; V34-19 | D07/13; D22 §§5/9/11; D29/30/31 non-keyed action/current source rules | Current canonical inspection, no invented replay: Authorized current source/list/revision/gen inspection/explicit choice, no operation lookup/marker/K identity/automatic repeated capture or uniqueness from content, overlapping captures remain legal | P09-S01-T010-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| NFR-007/008/014/016; AS-017-C07-C10; AS-008-C03; V34-19; BR-015; AS-017-C07/C08; BR-015; D22 | D07/13; D22 §§5/9/11; D29/30/31 non-keyed action/current source rules | Dirty observation and composed action truth: Useful input/baseline not silently rebased/cleared, no auto review/recount/queue/expected zero, separate saved/review outcome reported honestly and complete exact source inspected | P09-S01-T010-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| NFR-007/008/014/016; AS-017-C07-C10; AS-008-C03; V34-19; BR-015; AS-017-C09/C10; D07/13; V34-19 | D07/13; D22 §§5/9/11; D29/30/31 non-keyed action/current source rules | Access/close lifetime versus future post: No old DTO/form/token/cache/toast/nav/queued command/persistent private payload or false rollback, future K post/marker/source-accepted recovery not passed by current W checks | P09-S01-T010-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T004 | entry | Implement saved entries and review-invalidation policy; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T005 | entry | Deliver fixed scope selection, entry forms and bounded count reads; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T006 | entry | Deliver saved complete review and authorized floor preview; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T007 | entry | Deliver explicit whole recount and unposted cancellation; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T009 | entry | Prove first-row, source-control faults and valid S01 races; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/counts/; shared current access/query/form mutation owners | Actual normal S01 consumers required | Original source/edit/generation context, no retry/queue/private persistent payload and truthful current inspection | No fake count operation/marker/new PublicAction for W |
| backend/tests/integration/; tests/e2e/; frontend/tests/ | Planned normal non-keyed transport/dirty/context tests | Actual source/status/revision/generation/review/cancel/DTO/lifetime observations | No raw posted fixture or assumed unique bin/product capture identity |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use actual normal source forms/APIs for capture/save/review/recount/cancel lost response/timeout/abort/decoding/outage. Inspect canonical current source/list/revision/generation/history; non-keyed has no durable accepted lookup/key/marker and repeated invalid/stale action exact D30.
2. If capture resource ID/response lost, use current authorized source/list/correlation context and explicit owner inspection, not automatic repeat/unique count inference from same bin/products/time. Overlapping otherwise identical counts are allowed.
3. Preserve original useful entries/reason/source baseline/dirty state on definitive errors/read outage; background refetch never replaces physical observation/revision/gen. After accepted save then failed review show separate results, not fictional whole-chain rollback/review of unsaved input.
4. Recount is explicit destructive-to-current-observations source action; uncertain prior result must inspect current generation/cleared counts before another decision. No auto recount/review/restore old counts/queued offline command/fabricated accepted post.
5. Exercise close/Escape/unmount/private-demo/logout/relogin/principal/workspace retirement/pageshow/focus/reconnect/delayed response guards before cache/toast/nav, no persistent snapshot/count/reason/token/private DTO.
6. Keep actual future count.post unknown separate: S01 current source inspection/shared fixtures do not qualify keyed journal/accepted/driver post recovery. S02 normal source/API/lookup/minimal marker/frozen Expected+gen/current safety required before enabled Post count.
7. Record actual per-action source/network/browser result/limits and fix/retest owner defects, no interpreted absence/later auth failure as proof an unknown stock post rolled back.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T010-AC-001 | Lose actual normal capture/save/review/recount/cancel response or source ID | Authorized current source/list/revision/gen inspection/explicit choice, no operation lookup/marker/K identity/automatic repeated capture or uniqueness from content, overlapping captures remain legal | D30/31 non-keyed; V34-19 | P09-S01-T010-VERIFY-001 |
| P09-S01-T010-AC-002 | Dirty/refetched/stale/invalid form plus accepted save followed by failed review | Useful input/baseline not silently rebased/cleared, no auto review/recount/queue/expected zero, separate saved/review outcome reported honestly and complete exact source inspected | AS-017-C07/C08; BR-015; D22 | P09-S01-T010-VERIFY-002 |
| P09-S01-T010-AC-003 | Close/abort/reload/retire context/reconnect/delayed response | No old DTO/form/token/cache/toast/nav/queued command/persistent private payload or false rollback, future K post/marker/source-accepted recovery not passed by current W checks | AS-017-C09/C10; D07/13; V34-19 | P09-S01-T010-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T010-VERIFY-001 — PLANNED; Actual source/API/browser/transport cases, safe test context | P09-S01-T010-AC-001; D30/31 non-keyed; V34-19; NFR-007/008/014/016; AS-017-C07-C10; AS-008-C03; V34-19; BR-015 | Lose actual normal capture/save/review/recount/cancel response or source ID. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Authorized current source/list/revision/gen inspection/explicit choice, no operation lookup/marker/K identity/automatic repeated capture or uniqueness from content, overlapping captures remain legal | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T010-VERIFY-002 — PLANNED; Actual normal browser/refetch/network/current source/result | P09-S01-T010-AC-002; AS-017-C07/C08; BR-015; D22; NFR-007/008/014/016; AS-017-C07-C10; AS-008-C03; V34-19; BR-015 | Dirty/refetched/stale/invalid form plus accepted save followed by failed review. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Useful input/baseline not silently rebased/cleared, no auto review/recount/queue/expected zero, separate saved/review outcome reported honestly and complete exact source inspected | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T010-VERIFY-003 — PLANNED; Actual current/retired normal browser/epoch/storage cases and precise S02 handoff | P09-S01-T010-AC-003; AS-017-C09/C10; D07/13; V34-19; NFR-007/008/014/016; AS-017-C07-C10; AS-008-C03; V34-19; BR-015 | Close/abort/reload/retire context/reconnect/delayed response. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | No old DTO/form/token/cache/toast/nav/queued command/persistent private payload or false rollback, future K post/marker/source-accepted recovery not passed by current W checks | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T010; P09-S01-T010-AC-001, P09-S01-T010-AC-002, P09-S01-T010-AC-003 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | D07/13; D22 §§5/9/11; D29/30/31 non-keyed action/current source rules; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | NFR-007/008/014/016; AS-017-C07-C10; AS-008-C03; V34-19; BR-015; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T010 verification register; current next boundary: T011 current private/demo/both-plan scope and T012 full current browser/read matrix; S02 must qualify its actual keyed post driver/journal/original-input recovery. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T010 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | D07/13; D22 §§5/9/11; D29/30/31 non-keyed action/current source rules; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T011 current private/demo/both-plan scope and T012 full current browser/read matrix; S02 must qualify its actual keyed post driver/journal/original-input recovery. | P09-S01-T010 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T011

**Verify both-plan scope, floor privacy and fixed-demo denial**

- [ ] P09-S01-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify actual current count capture/entry/review/recount/cancel/read/floor consumers under private session/origin/CSRF/parent scope, on both Starter and Pro, with finite fixed demo and retired-access protection.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Verify actual current count capture/entry/review/recount/cancel/read/floor consumers under private session/origin/CSRF/parent scope, on both Starter and Pro, with finite fixed demo and retired-access protection. | NFR-003/004/005; BR-020/024; AS-010-C01-C06; AS-009-C06; AS-008-C02; V31-13; Root scope; D12/13/16/22/28; D29/30 §§3/11/14-15; D31 current genuine scope/12 |
| Affected actual consumer/interface | No client expected/ID/key/plan flag authority; No real private credentials/source data; No owner-cookie elevation or raw trusted demo snapshot fields | Root scope; D12/13/16/22/28; D29/30 §§3/11/14-15; D31 current genuine scope/12; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-003/004/005; BR-020/024; AS-010-C01-C06; AS-009-C06; AS-008-C02; V31-13; D22/28/root; AS-010; V31-13 | Root scope; D12/13/16/22/28; D29/30 §§3/11/14-15; D31 current genuine scope/12 | Both private plans/current protection: Core counts work both plans, current session/trusted scope/security/strict boundaries enforced at API, no client flag authority or Pro-only import | P09-S01-T011-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| NFR-003/004/005; BR-020/024; AS-010-C01-C06; AS-009-C06; AS-008-C02; V31-13; AS-010-C01-C06; AS-008-C02; NFR-017 | Root scope; D12/13/16/22/28; D29/30 §§3/11/14-15; D31 current genuine scope/12 | Parent/snapshot/floor non-disclosure: Exact safe scoped source/row/current floor context no leak/effect, authorized correct links/full paged metadata, no failed-read no blockers or foreign values | P09-S01-T011-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| NFR-003/004/005; BR-020/024; AS-010-C01-C06; AS-009-C06; AS-008-C02; V31-13; D13/30; AS-010; D07 | Root scope; D12/13/16/22/28; D29/30 §§3/11/14-15; D31 current genuine scope/12 | Fixed demo and retired access: Finite safe H/R-only demo snapshots/no mutation/trusted fields, private DTO/form/token/cache/toast/nav blocked after retirement, no private owner elevation | P09-S01-T011-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T003 | entry | Implement coherent fixed capture and durable zero identities; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T004 | entry | Implement saved entries and review-invalidation policy; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T005 | entry | Deliver fixed scope selection, entry forms and bounded count reads; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T006 | entry | Deliver saved complete review and authorized floor preview; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T007 | entry | Deliver explicit whole recount and unposted cancellation; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T008 | entry | Qualify durable freshness, current eligibility and zero-use boundaries; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T010 | entry | Qualify non-keyed uncertainty and current source/form lifetimes; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| Actual normal stock/reservation/allocation source for each claimed current branch | before action | Genuine scoped writers/provenance for R-only, H-away-back, floor blockers, intake/opening/pick where applicable; no orphan R/raw future source | NOT RUN | T001 binds exact available producer; absent required normal branch not passed by no-R/component test, no universal P05–P08 phase gate | Run only valid isolated normal fixtures at their required layers; retain precise unmet branch |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/; current auth/workspace/product/bin/warehouse/reservation/order readers | Actual normal services/current sources required | Trusted workspace/current access and source/line/snapshot/balance/floor-order parent scopes | No client expected/ID/key/plan flag authority |
| backend/tests/integration/; tests/e2e/ | Planned normal two-private/both-plan/fixed-demo/security cases | Direct API/current browser/finite read projections and actual blocker sources | No real private credentials/source data |
| frontend/src/ current private-demo/access/query owners; counts feature | Actual current count consumers required | Retired response/forms/cache/token/toast/nav and safe scope-correct floor links | No owner-cookie elevation or raw trusted demo snapshot fields |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Create isolated actual normal private contexts/sessions and both-plan count sources. Direct current capture/save/review/recount/cancel/read succeeds when eligible on Starter and Pro; compact registry notation cannot introduce a transfer-style Pro gate.
2. Exercise foreign/wrong-parent source/product/bin/warehouse/line/balance/snapshot/order/reservation/floor optional-line/aggregate reads plus current missing/expired/disabled/authVersion/CSRF/origin/strict methods/body. Exact safe D30 problem policy/no foreign echoes.
3. Blockers expose only authorized active allocation/order context, finite inline≤25/truncated plus full paged rows and own correct source; no raw driver/control/private payload or approximate failed-read as zero. Source normal provenance required for positive floor evidence.
4. Fixed demo only explicit collection/detail GET/HEAD transform, snapshots H/R without trusted IDs/revisions/generation/eligibility/operation. Recognized capture/edit/review/recount/cancel/post/blockers/result paths deny even owner cookie/CSRF; no arbitrary private-router proxy.
5. Verify current genuine master/parent/unit/dependency guard and safe in-scope archived cancellation cleanup as documented/labeled legacy branch; no normal archive-while-open-count success or new adjustment into invalid scope.
6. Exercise actual current private-demo/relogin/retired/delayed response/lookup error cache/toast/nav/form behavior; later denied request no proof about any separately unknown count.post. Record local scope and actual later P11/P13 public/host/security limits.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T011-AC-001 | Actual normal Starter/Pro count actions/read plus origin/CSRF/session/identity failures | Core counts work both plans, current session/trusted scope/security/strict boundaries enforced at API, no client flag authority or Pro-only import | D22/28/root; AS-010; V31-13 | P09-S01-T011-VERIFY-001 |
| P09-S01-T011-AC-002 | Two private contexts/foreign line/bin/snapshot/balance/order and unavailable commitment lookup | Exact safe scoped source/row/current floor context no leak/effect, authorized correct links/full paged metadata, no failed-read no blockers or foreign values | AS-010-C01-C06; AS-008-C02; NFR-017 | P09-S01-T011-VERIFY-002 |
| P09-S01-T011-AC-003 | Owner-cookie demo action/blocker/result attempts, safe demo detail, delayed retired private response | Finite safe H/R-only demo snapshots/no mutation/trusted fields, private DTO/form/token/cache/toast/nav blocked after retirement, no private owner elevation | D13/30; AS-010; D07 | P09-S01-T011-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T011-VERIFY-001 — PLANNED; Direct actual API/current normal browser/control cases | P09-S01-T011-AC-001; D22/28/root; AS-010; V31-13; NFR-003/004/005; BR-020/024; AS-010-C01-C06; AS-009-C06; AS-008-C02; V31-13 | Actual normal Starter/Pro count actions/read plus origin/CSRF/session/identity failures. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Core counts work both plans, current session/trusted scope/security/strict boundaries enforced at API, no client flag authority or Pro-only import | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T011-VERIFY-002 — PLANNED; Actual source/commitment/read/API/browser scoped cases | P09-S01-T011-AC-002; AS-010-C01-C06; AS-008-C02; NFR-017; NFR-003/004/005; BR-020/024; AS-010-C01-C06; AS-009-C06; AS-008-C02; V31-13 | Two private contexts/foreign line/bin/snapshot/balance/order and unavailable commitment lookup. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Exact safe scoped source/row/current floor context no leak/effect, authorized correct links/full paged metadata, no failed-read no blockers or foreign values | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T011-VERIFY-003 — PLANNED; Actual direct demo/normal scope/browser/storage/current epoch assertions | P09-S01-T011-AC-003; D13/30; AS-010; D07; NFR-003/004/005; BR-020/024; AS-010-C01-C06; AS-009-C06; AS-008-C02; V31-13 | Owner-cookie demo action/blocker/result attempts, safe demo detail, delayed retired private response. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Finite safe H/R-only demo snapshots/no mutation/trusted fields, private DTO/form/token/cache/toast/nav blocked after retirement, no private owner elevation | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T011; P09-S01-T011-AC-001, P09-S01-T011-AC-002, P09-S01-T011-AC-003 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | Root scope; D12/13/16/22/28; D29/30 §§3/11/14-15; D31 current genuine scope/12; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | NFR-003/004/005; BR-020/024; AS-010-C01-C06; AS-009-C06; AS-008-C02; V31-13; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T011 verification register; current next boundary: T012 closes current required browser/AT/query/oracles; actual S02 post/source/result/effect security and later full demo/provider/host qualification remain separately earned. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T011 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | Root scope; D12/13/16/22/28; D29/30 §§3/11/14-15; D31 current genuine scope/12; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T012 closes current required browser/AT/query/oracles; actual S02 post/source/result/effect security and later full demo/provider/host qualification remain separately earned. | P09-S01-T011 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T012

**Qualify current UI, bounded reads and independent snapshot oracles**

- [ ] P09-S01-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify actual S01 fixed scope/capture/entry/review/recount/cancel/stale/floor/read flows with required current browser/keyboard/AT/styles, independent no-physical-change/snapshot/control facts and exact finite query/workload.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Qualify actual S01 fixed scope/capture/entry/review/recount/cancel/stale/floor/read flows with required current browser/keyboard/AT/styles, independent no-physical-change/snapshot/control facts and exact finite query/workload. | FR-CNT-001/002; NFR-006/007/008/009/012/017/018; AS-017-C01/C07-C10; AS-008-C03/C04/C06; V34-12/13; D22 §§3-5/8/10-12; D08/26/27/28; D29/30/31 coherent reads; D34 normal oracle/workload/current UI matrix |
| Affected actual consumer/interface | No page/helper total/raw future post/source repair; No fake Posted/positive/zero movement or enabled placeholder post; Static/DOM/screenshot/emulation not native behavior/AT PASS | D22 §§3-5/8/10-12; D08/26/27/28; D29/30/31 coherent reads; D34 normal oracle/workload/current UI matrix; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002; NFR-006/007/008/009/012/017/018; AS-017-C01/C07-C10; AS-008-C03/C04/C06; V34-12/13; D22/29/31; V34-13; P09-V01-V06/V15 | D22 §§3-5/8/10-12; D08/26/27/28; D29/30/31 coherent reads; D34 normal oracle/workload/current UI matrix | Independent current source/snapshot/no-effect: Initial/current fixed identities/gen/count/null versus zero/variance/review binding/control versus stock freshness exact, no current S01 physical contribution/accepted post/permanent lock or snapshot repair | P09-S01-T012-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; NFR-006/007/008/009/012/017/018; AS-017-C01/C07-C10; AS-008-C03/C04/C06; V34-12/13; D29/30/31; NFR-009/017; P09-V19 | D22 §§3-5/8/10-12; D08/26/27/28; D29/30/31 coherent reads; D34 normal oracle/workload/current UI matrix | Measured finite coherent queries: Exact finite DTO/metadata/row-vs-order totals/index/deadline and response snapshot measured, failed read unavailable not zero/fresh, no query-capture side effect/unbounded source history | P09-S01-T012-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; NFR-006/007/008/009/012/017/018; AS-017-C01/C07-C10; AS-008-C03/C04/C06; V34-12/13; AS-017-C01/C07-C10; D34; P09-V20 | D22 §§3-5/8/10-12; D08/26/27/28; D29/30/31 coherent reads; D34 normal oracle/workload/current UI matrix | Actual required current matrix: Full fixed scope/entry/review/recount/floor/cancel/source states/errors/focus/one announcement/close accessible and faithful, missing current layer open; native/manual/emulated labeled | P09-S01-T012-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; NFR-006/007/008/009/012/017/018; AS-017-C01/C07-C10; AS-008-C03/C04/C06; V34-12/13; P09 §§8/12; AS-008 remaining | D22 §§3-5/8/10-12; D08/26/27/28; D29/30/31 coherent reads; D34 normal oracle/workload/current UI matrix | Current/later qualifier honesty: No fake zero-variance post/floor/physical/global family from S01/no-R/component/static/first-row helper; exact required current gap and future S02/global/host/restore owner retained | P09-S01-T012-AC-004 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T005 | entry | Deliver fixed scope selection, entry forms and bounded count reads; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T006 | entry | Deliver saved complete review and authorized floor preview; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T007 | entry | Deliver explicit whole recount and unposted cancellation; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T008 | entry | Qualify durable freshness, current eligibility and zero-use boundaries; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T009 | entry | Prove first-row, source-control faults and valid S01 races; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T010 | entry | Qualify non-keyed uncertainty and current source/form lifetimes; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T011 | entry | Verify both-plan scope, floor privacy and fixed-demo denial; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| Actual normal stock/reservation/allocation source for each claimed current branch | before action | Genuine scoped writers/provenance for R-only, H-away-back, floor blockers, intake/opening/pick where applicable; no orphan R/raw future source | NOT RUN | T001 binds exact available producer; absent required normal branch not passed by no-R/component test, no universal P05–P08 phase gate | Run only valid isolated normal fixtures at their required layers; retain precise unmet branch |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/; tests/fixtures/; actual counts/inventory query owners | Planned independent normal source/snapshot/physical/control/query cases | Literal initial/current/H/R/freshness/gen/source/review/zero/floor/context oracles and measured bounded read | No page/helper total/raw future post/source repair |
| frontend/src/pages/counts/; frontend/src/features/counts/; shared tokens/forms/dialog/status owners | Actual normal S01 pages/features required | Complete selected 100 rows, null versus zero/reason/save-review/recount-clear/blocks/errors/focus/close/uncertain UX | No fake Posted/positive/zero movement or enabled placeholder post |
| tests/e2e/; frontend/tests/; existing Evidence policy | Planned actual supported current/browser/manual/AT/style evidence | Exact current screen/layer/target/revision/expected-observed/result/limits | Static/DOM/screenshot/emulation not native behavior/AT PASS |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use actual normal stock/reservations/scopes/command producers and independent coherent snapshots to compare captured H versus R/A, fixed product/row/initial-current IDs/gen, saved counted-minus-H variance, actual review source binding and unposted no new physical movement/lock effect.
2. Measure exact CountQuery/reference/status/warehouse/bin/product/created-time/created-at-desc stableID/default 25/max 100/full meta/empty page/finite detail/eligibility; floor reference optional line/paged allocation totals versus unique inline order context. Required read failure unavailable, one response coherent/current observation, pages/panels new observations.
3. Exercise actual current stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit normal source/capture/edit/blank versus zero/partial entry/full review/reason/floor/recount clears/cancel/stale/uncertain flows; both plans and correct source/order links.
4. Keyboard-only route/title/heading focus/dialog trap-return/Escape/Close/labels/order/field+summary errors/one status announcement, all 100 selected rows reachable. No prefilled count/hidden scope/lost physical input/refetch auto-rebase/stock freeze/false rollback.
5. Verify applicable 320×800,390×844,768×1024,1024×768,1440×900; every changed screen 390 / 1440; touch Chromium/WebKit 390 portrait/landscape labeled emulation, actual NVDA+Edge/contrast/200% text/320 CSS reflow/spacing/forced-colors/reduced-motion per D34.
6. Record actual safe layer/target/source/revision/workload/procedure/independent expected-observed/limits/artifacts, fix/rerun affected defects and retain missing required current target/R source as NOT RUN, no blanket P12 waiver.
7. Only current S01 component/normal source scope passes: complete actual count.zero-variance post/nonzero/floor guard/currency lock/physical correction/source-effect/accepted/zero-post stale and full no-opening proposal/seed/global/native-host/restore require real S02/later owners.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T012-AC-001 | Normal capture/save/review/recount/cancel with legal stock/R changes | Initial/current fixed identities/gen/count/null versus zero/variance/review binding/control versus stock freshness exact, no current S01 physical contribution/accepted post/permanent lock or snapshot repair | D22/29/31; V34-13; P09-V01-V06/V15 | P09-S01-T012-VERIFY-001 |
| P09-S01-T012-AC-002 | Actual documented count/eligibility/floor/query workload/filters/pages/concurrent internal reads | Exact finite DTO/metadata/row-vs-order totals/index/deadline and response snapshot measured, failed read unavailable not zero/fresh, no query-capture side effect/unbounded source history | D29/30/31; NFR-009/017; P09-V19 | P09-S01-T012-VERIFY-002 |
| P09-S01-T012-AC-003 | Supported current browsers/engines/keyboard/NVDA+Edge/required viewport/touch emulation/style settings | Full fixed scope/entry/review/recount/floor/cancel/source states/errors/focus/one announcement/close accessible and faithful, missing current layer open; native/manual/emulated labeled | AS-017-C01/C07-C10; D34; P09-V20 | P09-S01-T012-VERIFY-003 |
| P09-S01-T012-AC-004 | Review current evidence and remaining actual producers/targets | No fake zero-variance post/floor/physical/global family from S01/no-R/component/static/first-row helper; exact required current gap and future S02/global/host/restore owner retained | P09 §§8/12; AS-008 remaining | P09-S01-T012-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T012-VERIFY-001 — PLANNED; Real coherent independent DB/API/browser/source/physical/control assertions | P09-S01-T012-AC-001; D22/29/31; V34-13; P09-V01-V06/V15; FR-CNT-001/002; NFR-006/007/008/009/012/017/018; AS-017-C01/C07-C10; AS-008-C03/C04/C06; V34-12/13 | Normal capture/save/review/recount/cancel with legal stock/R changes. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Initial/current fixed identities/gen/count/null versus zero/variance/review binding/control versus stock freshness exact, no current S01 physical contribution/accepted post/permanent lock or snapshot repair | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T012-VERIFY-002 — PLANNED; Actual isolated query/plan/coherent observation assertions | P09-S01-T012-AC-002; D29/30/31; NFR-009/017; P09-V19; FR-CNT-001/002; NFR-006/007/008/009/012/017/018; AS-017-C01/C07-C10; AS-008-C03/C04/C06; V34-12/13 | Actual documented count/eligibility/floor/query workload/filters/pages/concurrent internal reads. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Exact finite DTO/metadata/row-vs-order totals/index/deadline and response snapshot measured, failed read unavailable not zero/fresh, no query-capture side effect/unbounded source history | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T012-VERIFY-003 — PLANNED; Actual normal browser/AT/manual/style checks, automation supporting | P09-S01-T012-AC-003; AS-017-C01/C07-C10; D34; P09-V20; FR-CNT-001/002; NFR-006/007/008/009/012/017/018; AS-017-C01/C07-C10; AS-008-C03/C04/C06; V34-12/13 | Supported current browsers/engines/keyboard/NVDA+Edge/required viewport/touch emulation/style settings. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Full fixed scope/entry/review/recount/floor/cancel/source states/errors/focus/one announcement/close accessible and faithful, missing current layer open; native/manual/emulated labeled | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T012-VERIFY-004 — PLANNED; Actual source/task/evidence/traceability boundary review | P09-S01-T012-AC-004; P09 §§8/12; AS-008 remaining; FR-CNT-001/002; NFR-006/007/008/009/012/017/018; AS-017-C01/C07-C10; AS-008-C03/C04/C06; V34-12/13 | Review current evidence and remaining actual producers/targets. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | No fake zero-variance post/floor/physical/global family from S01/no-R/component/static/first-row helper; exact required current gap and future S02/global/host/restore owner retained | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T012; P09-S01-T012-AC-001, P09-S01-T012-AC-002, P09-S01-T012-AC-003, P09-S01-T012-AC-004 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | D22 §§3-5/8/10-12; D08/26/27/28; D29/30/31 coherent reads; D34 normal oracle/workload/current UI matrix; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | FR-CNT-001/002; NFR-006/007/008/009/012/017/018; AS-017-C01/C07-C10; AS-008-C03/C04/C06; V34-12/13; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T012 verification register; current next boundary: T013 freezes real S02 reviewed-source/generation/floor/read/control interface and precise remaining post/zero/current app qualifier; T014 reconciles current scoped records. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T012 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | D22 §§3-5/8/10-12; D08/26/27/28; D29/30/31 coherent reads; D34 normal oracle/workload/current UI matrix; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T013 freezes real S02 reviewed-source/generation/floor/read/control interface and precise remaining post/zero/current app qualifier; T014 reconciles current scoped records. | P09-S01-T012 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T013

**Validate real reviewed-generation handoff to posting sprint**

- [ ] P09-S01-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Validate actual S01 fixed capture/saved entry/review/recount/cancel/current floor/read/control evidence and exact fresh reviewed source interface before S02 posting consumes it. No fake Posted/accepted/movement fills the future producer.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Validate actual S01 fixed capture/saved entry/review/recount/cancel/current floor/read/control evidence and exact fresh reviewed source interface before S02 posting consumes it. No fake Posted/accepted/movement fills the future producer. | FR-CNT-001/002 current contribution; FR-CNT-003/004 supporting; BR-015/016/017/023; NFR-018; AS-008-C03/C04; AS-018-C07; P09 §§5-9/12; master §7.10; central P09-S01→P09-S02; D22/29-31; protocol/D37 |
| Affected actual consumer/interface | S02 reuses same count and floor reader/stock platform; No S02 document/task/evidence generated now; No new key/payload or post action accepted in S01 | P09 §§5-9/12; master §7.10; central P09-S01→P09-S02; D22/29-31; protocol/D37; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002 current contribution; FR-CNT-003/004 supporting; BR-015/016/017/023; NFR-018; AS-008-C03/C04; AS-018-C07; P09-GATE-001/003/004; D22/29/31 | P09 §§5-9/12; master §7.10; central P09-S01→P09-S02; D22/29-31; protocol/D37 | Actual fresh reviewed producer: S02 receives full fixed trusted initial-current/generation/count/reason/review/new revision interface and real current floors; no raw Reviewed/fake accepted/hidden current gap | P09-S01-T013-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002 current contribution; FR-CNT-003/004 supporting; BR-015/016/017/023; NFR-018; AS-008-C03/C04; AS-018-C07; FR-CNT-003/004; AS-008 remaining; P09 §12 | P09 §§5-9/12; master §7.10; central P09-S01→P09-S02; D22/29-31; protocol/D37 | Exact unqualified post consumer: S02 current fresh whole-floor/saved reason/zero-nonzero/source/effect/currency/accepted/driver/journal/real UI checks explicit; no direct body quantity/reason/new stock engine/fake zero movement or S01 post PASS | P09-S01-T013-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002 current contribution; FR-CNT-003/004 supporting; BR-015/016/017/023; NFR-018; AS-008-C03/C04; AS-018-C07; AS-018-C07; protocol/D37 | P09 §§5-9/12; master §7.10; central P09-S01→P09-S02; D22/29-31; protocol/D37 | Honest scoped handoff and next step: Actual revision/environment/evidence/limits, missing current branch blocks claimed handoff, S01 not full P09/M4/global/release and absent S02 atomic task UNBOUND | P09-S01-T013-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T008 | entry | Qualify durable freshness, current eligibility and zero-use boundaries; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T009 | entry | Prove first-row, source-control faults and valid S01 races; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T010 | entry | Qualify non-keyed uncertainty and current source/form lifetimes; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T011 | entry | Verify both-plan scope, floor privacy and fixed-demo denial; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T012 | entry | Qualify current UI, bounded reads and independent snapshot oracles; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/; canonical inventory/current source/master readers; packages/contracts/src/counts/ | Actual normal current source/schema/DB/API/UI/evidence required | Fixed initial-current snapshots/real balance IDs/stock revision/current generation/complete saved count+reason/ReviewStamp/current source/eligibility/floor | S02 reuses same count and floor reader/stock platform |
| parent 00_Phase_Plan.md; existing traceability/Evidence/HANDOFF owners | Existing owners, future implementation updates only | Actual current results/phase partial gate/remaining exact count.post/next capability | No S02 document/task/evidence generated now |
| Actual normal source/API/browser/replica assertions | Current producer must be actual, not typed future fixture | Review source revision=ReviewStamp reviewedRevision/current gen and controls/freshness/initial history | No new key/payload or post action accepted in S01 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify actual current all required S01 source/contract/code/API/UI/DB/freshness/first-row/current scope/floor/read/unknown/browser/query results and unchanged owning definitions. Missing required current gap blocks claimed handoff.
2. Validate real Reviewed complete saved source/fixed bin/product/line/initial-current balance ID/H/R/revision/snapshotGeneration/saved reason/ReviewStamp (new source revision/generation) and current eligible units/parents; review itself no stock/freshness/permanent lock.
3. Validate actual explicit recount clears all observations/review while preserving initial/fixed identity, material edit invalidates review and cancel retains permitted history/durable zero with no posting eligibility; non-keyed source uncertainty not K recovery.
4. Freeze exact S02 post contract Expected+snapshotGeneration only, saved reviewed source/entries/reason implicit bound by source/review. Final fresh identity/revision/H/R/floor/all-line atomic H=counted/R unchanged/genuine freshness every line/firstUse/currency/one nonzero movement/accepted last, no body reason/quantity or old-variance rebase.
5. Keep actual nonzero/positive/negative/mixed/zero count.post/floor-denial/released-R stale/zero-post overlaps/currency/source-effect/driver/journal/current post API/UI/lookup/history/terminal/normal correction/full proposal/global/seed/host/restore branches unqualified until real owners run.
6. Record earned exact source/control/interface/evidence/current result and precise next authorized S02 task/capability or UNBOUND association, no future-PASS requirement to develop the S01 producer and no phase/M4/release inference.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T013-AC-001 | Inspect normal complete S01 source/ReviewStamp/current eligibility/control/read/source evidence | S02 receives full fixed trusted initial-current/generation/count/reason/review/new revision interface and real current floors; no raw Reviewed/fake accepted/hidden current gap | P09-GATE-001/003/004; D22/29/31 | P09-S01-T013-VERIFY-001 |
| P09-S01-T013-AC-002 | Compare actual current interface with D29/30/31 posting | S02 current fresh whole-floor/saved reason/zero-nonzero/source/effect/currency/accepted/driver/journal/real UI checks explicit; no direct body quantity/reason/new stock engine/fake zero movement or S01 post PASS | FR-CNT-003/004; AS-008 remaining; P09 §12 | P09-S01-T013-VERIFY-002 |
| P09-S01-T013-AC-003 | Review current task/results and remaining source/target bindings | Actual revision/environment/evidence/limits, missing current branch blocks claimed handoff, S01 not full P09/M4/global/release and absent S02 atomic task UNBOUND | AS-018-C07; protocol/D37 | P09-S01-T013-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T013-VERIFY-001 — PLANNED; Actual normal API/UI/replica/source/contract/evidence review | P09-S01-T013-AC-001; P09-GATE-001/003/004; D22/29/31; FR-CNT-001/002 current contribution; FR-CNT-003/004 supporting; BR-015/016/017/023; NFR-018; AS-008-C03/C04; AS-018-C07 | Inspect normal complete S01 source/ReviewStamp/current eligibility/control/read/source evidence. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | S02 receives full fixed trusted initial-current/generation/count/reason/review/new revision interface and real current floors; no raw Reviewed/fake accepted/hidden current gap | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T013-VERIFY-002 — PLANNED; Contract/remaining-assertion review, no future posting fixture | P09-S01-T013-AC-002; FR-CNT-003/004; AS-008 remaining; P09 §12; FR-CNT-001/002 current contribution; FR-CNT-003/004 supporting; BR-015/016/017/023; NFR-018; AS-008-C03/C04; AS-018-C07 | Compare actual current interface with D29/30/31 posting. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | S02 current fresh whole-floor/saved reason/zero-nonzero/source/effect/currency/accepted/driver/journal/real UI checks explicit; no direct body quantity/reason/new stock engine/fake zero movement or S01 post PASS | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T013-VERIFY-003 — PLANNED; Actual current source/task/evidence/record review | P09-S01-T013-AC-003; AS-018-C07; protocol/D37; FR-CNT-001/002 current contribution; FR-CNT-003/004 supporting; BR-015/016/017/023; NFR-018; AS-008-C03/C04; AS-018-C07 | Review current task/results and remaining source/target bindings. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Actual revision/environment/evidence/limits, missing current branch blocks claimed handoff, S01 not full P09/M4/global/release and absent S02 atomic task UNBOUND | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T013; P09-S01-T013-AC-001, P09-S01-T013-AC-002, P09-S01-T013-AC-003 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | P09 §§5-9/12; master §7.10; central P09-S01→P09-S02; D22/29-31; protocol/D37; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | FR-CNT-001/002 current contribution; FR-CNT-003/004 supporting; BR-015/016/017/023; NFR-018; AS-008-C03/C04; AS-018-C07; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T013 verification register; current next boundary: T014 reconciles current S01/partial phase/handoff; planned S02 file remains absent until requested and must implement actual source-specific post/current consumer/verification. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T013 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | P09 §§5-9/12; master §7.10; central P09-S01→P09-S02; D22/29-31; protocol/D37; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | T014 reconciles current S01/partial phase/handoff; planned S02 file remains absent until requested and must implement actual source-specific post/current consumer/verification. | P09-S01-T013 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P09-S01-T014

**Reconcile current sprint acceptance and resumable records**

- [ ] P09-S01-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile actual S01 task/assertion/consumer/check/evidence/contract and partial P09 scope with existing progress/traceability/handoff owners, leaving exact actual posting/downstream obligations open. This document request defines only S01.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Reconcile actual S01 task/assertion/consumer/check/evidence/contract and partial P09 scope with existing progress/traceability/handoff owners, leaving exact actual posting/downstream obligations open. This document request defines only S01. | NFR-018; AS-018-C07; FR-CNT-001/002 and FR-CNT-003/004 current contribution; P09-EXIT-002-006; Agent protocol; D37 §14; Evidence README; P09 §§8-12; sprint/task template record ownership |
| Affected actual consumer/interface | No S02/full P09/M4 completion from definitions; No sibling update/duplicate tracker by current request; No invented artifact/run/task/URL/commit or private key/payload/digest | Agent protocol; D37 §14; Evidence README; P09 §§8-12; sprint/task template record ownership; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-CNT-001/002 and FR-CNT-003/004 current contribution; P09-EXIT-002-006; Sprint EXIT-001-004; P09 current gates | Agent protocol; D37 §14; Evidence README; P09 §§8-12; sprint/task template record ownership | Actual current task/evidence agreement: Sole task state/checkbox/index and real source/consumer/assertion/results/evidence agree, no missing current R/layer/identity/freshness/unknown gate hidden | P09-S01-T014-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| NFR-018; AS-018-C07; FR-CNT-001/002 and FR-CNT-003/004 current contribution; P09-EXIT-002-006; NFR-018; D37 §14; P09-EXIT-002-006 | Agent protocol; D37 §14; Evidence README; P09 §§8-12; sprint/task template record ownership | Traceability and partial phase boundary: Owning contracts/consumers/progress/traceability/phase agree and unrelated evidence preserved, S01 versus S02/full P09/M4/global/release qualifiers exact | P09-S01-T014-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| NFR-018; AS-018-C07; FR-CNT-001/002 and FR-CNT-003/004 current contribution; P09-EXIT-002-006; AS-018-C07; protocol | Agent protocol; D37 §14; Evidence README; P09 §§8-12; sprint/task template record ownership | Precise resumable actual handoff: Existing HANDOFF exact context/check/evidence/unknown/blockers/next actual authorized ready task or UNBOUND association, no future post/publication/host/restore claim | P09-S01-T014-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T013 | entry | Validate real reviewed-generation handoff to posting sprint; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| This task's observable acceptance and required consumer integration | exit | Every local AC/procedure below, appropriate section 7 contribution, actual evidence and record updates agree | NOT RUN; NONE RECORDED | Implementation and required verification must pass before DONE; policy/component/later boundary remains explicit | Develop current scope first, then earn exit; no self/future verification prerequisite |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This S01 and parent 00_Phase_Plan.md | Requested S01 authored now, existing phase plan | Actual sole task/status/index/current sprint exits and partial phase contribution during execution | No S02/full P09/M4 completion from definitions |
| Documents/Implementation/PROGRESS.md; HANDOFF.md; BLOCKERS_AND_OPEN_QUESTIONS.md; DECISIONS_LOG.md | Existing owners, preserve unrelated current work | Actual source/result/revision/gaps/unknown and exact next dependency-ready action | No sibling update/duplicate tracker by current request |
| Documents/37_Requirements_Traceability_Matrix.md; Documents/Implementation/Evidence/ | Existing mapping/policy, no P09 runtime evidence at authoring | Actual requirement/AS/task/AC/VERIFY/V/source/result/environment/date/procedure/expected-observed/limit/artifact bindings | No invented artifact/run/task/URL/commit or private key/payload/digest |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual current S01 states/checkboxes/results/retained failure history and required schema/source/API/replica/current R/freshness/first-row/control/read/recount/cancel/unknown/security/browser/AT/query evidence. Required current FAIL/NOT RUN stays open.
2. Bind real owning requirements/child/task/AC/procedure/V/source/results/evidence with recorded revision/environment/date/independent expected-observed/limits. Keep credentials/session/CSRF/private payload/keys/digests out of ordinary evidence; sanitized synthetic stock assertions retained.
3. Reconcile canonical task/index/sprint/current partial phase gate/progress/document 37 and owning specs, preserving genuine P00/P01/P07/P08/user results. Parent earlier UNBOUND/absence is snapshot, not reset/completion authority.
4. Record actual material discrepancy/decision/resource or unresolved business source precisely in existing owners, no fake new ID to hide gap; resolved C32-01 report source not reopened. Exact actual S02/post/global/native-host/restore branch/association retained.
5. Update existing HANDOFF with actual active/completed task/branch/worktree/revision/change context, implementation/check/evidence/unknown/blockers and exact next authorized ready S02 task/capability or UNBOUND association.
6. Set S01 DONE only when all assigned current implementation/consumer/assertion/check/evidence/record and current sprint exits agree; S02/full P09/M4/complete AS-008/full seed/report/global/native-host/restore/release separate. This authoring performs none.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T014-AC-001 | Reconcile every S01 current required outcome/check | Sole task state/checkbox/index and real source/consumer/assertion/results/evidence agree, no missing current R/layer/identity/freshness/unknown gate hidden | Sprint EXIT-001-004; P09 current gates | P09-S01-T014-VERIFY-001 |
| P09-S01-T014-AC-002 | Bind actual current source/requirement/child/task/check/result in owning records | Owning contracts/consumers/progress/traceability/phase agree and unrelated evidence preserved, S01 versus S02/full P09/M4/global/release qualifiers exact | NFR-018; D37 §14; P09-EXIT-002-006 | P09-S01-T014-VERIFY-002 |
| P09-S01-T014-AC-003 | End actual implementation session | Existing HANDOFF exact context/check/evidence/unknown/blockers/next actual authorized ready task or UNBOUND association, no future post/publication/host/restore claim | AS-018-C07; protocol | P09-S01-T014-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P09-S01-T014-VERIFY-001 — PLANNED; Actual current source/task/record/evidence review | P09-S01-T014-AC-001; Sprint EXIT-001-004; P09 current gates; NFR-018; AS-018-C07; FR-CNT-001/002 and FR-CNT-003/004 current contribution; P09-EXIT-002-006 | Reconcile every S01 current required outcome/check. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Sole task state/checkbox/index and real source/consumer/assertion/results/evidence agree, no missing current R/layer/identity/freshness/unknown gate hidden | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T014-VERIFY-002 — PLANNED; Actual cross-record/content/source/evidence review | P09-S01-T014-AC-002; NFR-018; D37 §14; P09-EXIT-002-006; NFR-018; AS-018-C07; FR-CNT-001/002 and FR-CNT-003/004 current contribution; P09-EXIT-002-006 | Bind actual current source/requirement/child/task/check/result in owning records. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Owning contracts/consumers/progress/traceability/phase agree and unrelated evidence preserved, S01 versus S02/full P09/M4/global/release qualifiers exact | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |
| P09-S01-T014-VERIFY-003 — PLANNED; Readback actual existing owners/artifact references | P09-S01-T014-AC-003; AS-018-C07; protocol; NFR-018; AS-018-C07; FR-CNT-001/002 and FR-CNT-003/004 current contribution; P09-EXIT-002-006 | End actual implementation session. Independently inspect trusted saved source/stock/control/access facts relevant to this assertion; actual normal owned synthetic replica/API/browser/manual layer where required, policy-only vectors labeled. Inspect real scripts/targets before running. | Existing HANDOFF exact context/check/evidence/unknown/blockers/next actual authorized ready task or UNBOUND association, no future post/publication/host/restore claim | NOT RUN | NONE RECORDED; no execution revision/environment/date/artifact | Required current branch must run at its actual layer. Future normal Posted/zero-post/accepted driver or full host/restore/global branch is not established by this procedure; retain exact remaining owner. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | During authorized implementation claim one task, record actual change/results, keep single checkbox/state/evidence coherent | P09-S01-T014; P09-S01-T014-AC-001, P09-S01-T014-AC-002, P09-S01-T014-AC-003 | PLANNED; NOT STARTED; no implementation/record update by current authoring |
| Parent phase/current PROGRESS.md | Record actual scoped current contribution/results and partial phase status; preserve unrelated progress and genuine foundation evidence | Agent protocol; D37 §14; Evidence README; P09 §§8-12; sprint/task template record ownership; actual evidence and sprint exits when earned | PLANNED execution update; no full P09/M4 status inference |
| D37/affected owning specifications; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/procedure/evidence, resolve material exact-contract discrepancy in owner before dependent work; do not invent IDs or competing tracker | NFR-018; AS-018-C07; FR-CNT-001/002 and FR-CNT-003/004 current contribution; P09-EXIT-002-006; current task associations locally defined, cross-file association UNBOUND until recorded | PLANNED execution update only; current one-file request changes none of these |
| Existing Evidence policy/directory and HANDOFF.md | Record actual date/revision/environment/procedure/independent expected-observed/results/limits, unknown outcomes and exact next authorized task or absent capability | P09-S01-T014 verification register; current next boundary: Continue only actually authorized next S02 task after its sprint/task authoring and real readiness; current one-file request creates only this S01 and executes no implementation/control/DB/test/external action. | NONE RECORDED; evidence only after actual execution, no placeholder artifacts or sensitive payload/keys/digests |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no implementation run/change context recorded | Task defined for future authorized work; no API/DB/build/browser/test/seed/operator/commit/deploy action | P09-S01-T014 acceptance and verification registers | Expected future assertions stated above; actual implementation/checks/evidence not performed | NOT RUN | NONE RECORDED; inspect actual dependencies before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task implementer | Unassigned; NOT STARTED; no earned runtime capability | Agent protocol; D37 §14; Evidence README; P09 §§8-12; sprint/task template record ownership; dependency register | Actual current required assertions/consumers/results/evidence/record agreement | Claim/inspect the exact ready task only under implementation authorization |
| Next consumer / remaining scope | Continue only actually authorized next S02 task after its sprint/task authoring and real readiness; current one-file request creates only this S01 and executes no implementation/control/DB/test/external action. | P09-S01-T014 dependencies and local ACs; evidence NONE RECORDED | No future normal source/post/accepted/zero/driver/current AT/global/native-host/restore proof implied | Bind actual earned interface and precise next action in existing HANDOFF during execution |
| Current authoring request | Only this S01 file defined, not task execution | User's requested path; template/protocol one-file boundary | Other specs/phase/control/source/test/evidence/config and S02 unchanged | Review file content/path/consistency; no application build/test needed for documentation-only delivery |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P09-S01-INTEGRATION-001 — fixed coherent capture and entry | T002–T005; FR-CNT-001; P09-V01–V03; V31-09; V34-12 | Actual protected normal API, isolated replica set and real editor; selected existing/absent tuples, independent source/balance/control reads | One fixed source and real canonical identity; coherent initial/current snapshots; full line identity set, null versus deliberate zero, server variance and strict negative/no-effect assertions | NOT RUN | NONE RECORDED; schemas/helpers alone do not establish normal source behavior |
| P09-S01-INTEGRATION-002 — normal saved review/edit/no-op/re-review | T004 policy provider; T006 normal consumer; P09-V03/V04; FR-CNT-002 | Normal create→save→review→edit/no-op→re-review under actual source revision/control; API/replica/browser | Correct new ReviewStamp revision/generation; material edit invalidates active review, fresh unchanged save retains material review, stale Expected conflicts. No unsaved values reviewed or stock/freshness/physical effect | NOT RUN | NONE RECORDED; T004 does not depend on its future T006 consumer PASS |
| P09-S01-INTEGRATION-003 — nonpostable review and complete scoped floor context | T006/T011/T012; AS-008-C02 supporting; P09-V08/V18/V19 | Normal current sales reservations/allocations and complete saved count; real coherent API/browser reads with pagination and read failure | Missing reason/floor may leave review postable=false; safe current allocation-row pages versus distinct-order context, exact bounded DTOs, failed reader unavailable. S02 owns final atomic post rejection | NOT RUN | NONE RECORDED; no orphan reserved units, page-summed R or no-R substitute for required normal floor branch |
| P09-S01-INTEGRATION-004 — real stale state and explicit whole recount | T007/T008; AS-008-C03/C04; P09-V05/V06; V31-10 | Actual normal reserve/release and physical H-away-and-back writers; API/replica/browser; separate control-only source/master cases | Exact stock identity/revision/H/R staleness despite equal final numbers; recount preserves fixed/initial facts and clears every observation/review while advancing current generation. No hidden rebase or stock freeze | NOT RUN | NONE RECORDED; actual zero-post freshness and post-versus-source contenders remain S02 |
| P09-S01-INTEGRATION-005 — retained zero, opening/use and archive/currency guards | T003/T007/T008; P09-V02/V15–V17; BR-005/020/024/025 | Normal durable-zero capture/cancel, guarded internal opening and actual current archive/unit/currency readers; no public reset route | Cancelled never-used zero alone does not bar opening; all exact historical/dependency guards decide. Same durable identity/history retained, no permanent currency lock from capture/review/cancel or false currency-edit-wins fixture | NOT RUN | NONE RECORDED; completed-count/prior-use/post-to-zero/first-post lock proofs require actual S02 producer |
| P09-S01-INTEGRATION-006 — current fault and race matrix | T009; P09-V02/V10/V12 current branches; V31-01/09/10; V34-21 | Isolated actual replica set, separate sessions, valid original intents, genuine control barriers and all applicable S01 write faults; ≥10 fresh repetitions of critical true overlaps under D34 | One canonical row and coherent source/stock order; definite abort has no partial attempt facts. Legal review/edit/recount/cancel/current-stock outcomes, preserved previous stock/history/locks, no raw repair or forced invalid contender | NOT RUN | NONE RECORDED; full post/movement/currency/accepted write-fault and count.post overlap branches S02 |
| P09-S01-INTEGRATION-007 — non-keyed uncertainty and form/access lifetime | T005/T010; P09-V15; AS-017-C07–C10; V34-19 | Actual source actions and controlled transport/refetch/dirty/retired epoch/close/reload browser cases, canonical current source inspection | No durable posting key/marker/replay/queue, duplicate capture by content, automatic recount or false rollback. Keep useful input and distinguish saved/review outcomes; retired response cannot write cache/form/toast/navigation | NOT RUN | NONE RECORDED; original uncertain W intent remains distinct from future K count.post recovery |
| P09-S01-INTEGRATION-008 — both plans and private/demo scope | T011; P09-V18; AS-010-C01–C06; V31-13 | Two isolated private current owner contexts, Starter/Pro, direct API and actual browser; fixed demo/owner-cookie attempts | Counts work on both private plans; exact current session/origin/CSRF/parent/line/snapshot/balance/floor scope. Demo finite safe H/R-only read and mutation/blocker/result denial without private leakage | NOT RUN | NONE RECORDED; compact transfer Pro notation supplies no count entitlement rule |
| P09-S01-INTEGRATION-009 — finite reads and independent no-effect oracle | T012; P09-V19; V34-12/13; NFR-009/017 | Actual documented isolated workload/query plans/deadlines; internal concurrent legitimate stock change; coherent DB/API and source oracles | Exact CountQuery/FloorQuery/finite DTO/sorting/pages/meta, allocation versus order totals and coherent current eligibility; failed read not zero/fresh. No GET capture or S01 physical movement/accepted post/permanent lock | NOT RUN | NONE RECORDED; separate page requests are new observations and no full later seed/report assertion is implied |
| P09-S01-INTEGRATION-010 — actual current browser/accessibility matrix | T012; P09-V20; AS-017-C01/C07–C10; D34 §13 | Windows Chrome/Edge/Firefox; Playwright Chromium/Firefox/WebKit; actual keyboard and NVDA+Edge; each changed screen 390 / 1440, applicable 320×800,390×844,768×1024,1024×768,1440×900; labeled touch 390 portrait/landscape emulation; contrast/200% text/320 CSS reflow/spacing/forced-colors/reduced motion | Complete selected-product review, blank/zero/error/dirty/stale/recount/floor/cancel/unknown feedback, focus and announcements work at required current layers; current missing layer blocks its acceptance | NOT RUN | NONE RECORDED; static DOM/screenshot/emulation is not native/AT proof, no blanket deferral to P12 |
| P09-S01-INTEGRATION-011 — real reviewed-source consumer and records | T013/T014; P09 gates/exits current contribution; AS-018-C07 | Actual current source/contracts/consumer/results/evidence and existing phase/traceability/progress/handoff readback | Earned fixed saved Reviewed source/review revision/generation/floor interface and exact S02 Expected+snapshotGeneration boundary; current results agree, remaining real post/zero/driver/history/global/host/restore requirements explicit | NOT RUN | NONE RECORDED; S02 atomic association UNBOUND until authored; S01 is not full P09/M4/release |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P09-S01-EXIT-001 | Actual fixed-bin coherent capture/deliberate saves/complete saved variance review/durable staleness/explicit whole recount/unposted cancel/current finite read/floor and both-plan protected UI work with no S01 stock posting/freshness/physical movement, required actual current verification and exact real S02 interface/records | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P09-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P09-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P09-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P09-S01-EXIT-005 | Actual fixed coherent existing/absent-row capture and deliberate full fixed-identity saves satisfy exact canonical contracts, strict rejection and independent no-stock assertions | T002–T005; P09-V01–V03; FR-CNT-001 | NONE RECORDED | NOT RUN | Complete actual source/API/replica/editor assertions; model presence or typed fixture not normal proof |
| P09-S01-EXIT-006 | Normal saved complete review and material Reviewed edit/no-op/re-review bind the correct new source revision/generation, with truthful reason/floor nonpostability | T004 policy→T006 real consumer; P09-V04/V08 supporting; FR-CNT-002 | NONE RECORDED | NOT RUN | No future-producer gate on policy development, but actual normal consumer required before claimed handoff |
| P09-S01-EXIT-007 | Actual durable snapshot staleness and explicit whole recount distinguish stock freshness from controls and preserve initial/fixed identity while clearing all observations | T007/T008; P09-V05/V06; AS-008-C03/C04 | NONE RECORDED | NOT RUN | Qualify real R-only/away-back producers; zero-post/atomic post freshness remains S02 |
| P09-S01-EXIT-008 | Unposted cancel retains source/snapshots/permitted history/durable zero, no physical/permanent-lock effect; exact opening/unit/use/dependency/archive predicates hold | T007/T008; P09-V02/V15–V17 current branches | NONE RECORDED | NOT RUN | No blanket cancelled-zero opening prohibition, deleted/reset identity or manufactured currency-free product |
| P09-S01-EXIT-009 | Applicable S01 write faults, canonical first-row and valid source/current-stock races pass at actual required replica-set layer | T009; section 7 INTEGRATION-006; V31-01/09/10; V34-21 | NONE RECORDED | NOT RUN | Missing real normal source/control branch stays open; later count.post fault/race matrix S02 |
| P09-S01-EXIT-010 | Non-keyed capture/save/review/recount/cancel uncertainty and dirty/current/retired form lifecycle preserve truth and confidentiality without invented replay | T005/T010; AS-017-C07–C10; V34-19 | NONE RECORDED | NOT RUN | No automatic repeated create/recount, durable K marker/queue, source lookup as original K noncommit proof or false rollback |
| P09-S01-EXIT-011 | Both private plans/current protection/scoped floor and fixed demo denial pass through actual API and current UI consumers | T011; P09-V18; AS-010-C01–C06 | NONE RECORDED | NOT RUN | No frontend-only authorization, transfer entitlement copied into counts or foreign/retired disclosure |
| P09-S01-EXIT-012 | Current query/coherent observation/workload/no-effect oracles and required current browser/keyboard/AT/style matrix pass at their recorded layers | T012; P09-V19/V20; D34 §§12–15 | NONE RECORDED | NOT RUN | Required missing current layer blocks exit; no static/mock/native substitution or wholesale P12 waiver |
| P09-S01-EXIT-013 | Real complete saved Reviewed interface and same canonical floor reader/controls are consumable by S02; full later count.post branches remain explicit | T013; exact D29/30/31; central S01→S02 | NONE RECORDED | NOT RUN | No enabled placeholder posting or fake accepted/Posted/movement; actual S02 atomic association UNBOUND |
| P09-S01-EXIT-014 | Current local task results, evidence, partial phase/progress/requirements/traceability/handoff agree, preserving unrelated changes and all actual later obligations | T014; protocol; D37; AS-018-C07 | NONE RECORDED | NOT RUN | Implementation updates existing owners when authorized; this authoring changes none of them |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Canonical counts contracts/model and source service plus shared current inventory/master controls | PLANNED; stockCount model exists, operational contracts/routes/services not observed | T002–T004/T006–T009: exact fixed identities/coherent snapshots/source transitions, not a second stock/posting engine | NONE RECORDED |
| Normal counts list/new/edit/detail/review UI and actual current eligibility/floor reader | PLANNED; frontend counts pages/features not observed | T005–T007/T010–T012: exact finite routes/forms/read/no-effect/uncertainty/both-plan/current accessibility | NONE RECORDED |
| Real isolated current count/source/first-row/control/fault/race/read/security/browser assertions | PLANNED; existing foundation harness is not count capability evidence | T003–T012 and section 7; required real fixtures/targets/layers with independent expected/observed results | NONE RECORDED |
| Actual complete saved Reviewed source/generation/review revision/floor interface | PLANNED S01 output; S02 consumer planned | T013 and EXIT-013; same canonical source and Expected+snapshotGeneration contract, no future posting execution | NONE RECORDED |
| Current scoped evidence and existing control/traceability/handoff bindings | PLANNED during authorized implementation only | T014 and EXIT-014; actual revision/environment/date/procedure/assertion/result/limits and exact next action | NONE RECORDED; no extra file created by authoring |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| [Planned P09-S02](P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md); atomic association UNBOUND | Actual fixed source with complete saved counts/reason, original/current snapshots, current generation, ReviewStamp reviewedRevision=current source revision, genuine current controls/floor | T013 actual source/contract/current evidence required, NOT RUN | S02 final fresh whole-count floor/reason/saved generation/source check; atomic H=counted/R unchanged, all-line stock freshness/control/firstUse, movements only nonzero, first-post currency/source provenance | Author actual S02 tasks when requested, then verify actual authorized dependency-ready consumer |
| S02 count.post API/UI/accepted/recovery owner; association UNBOUND | Same canonical floor reader/query-safe blocker context and protected both-plan source; no duplicate reader or inventory engine | T006/T011/T013; D29/30/31, NOT RUN | Only post K=count.post with Expected+snapshotGeneration, accepted last; actual journal/lookup/bounded driver/unknown/access-epoch/source-effect/replay/current browser checks remain NOT RUN | Consume earned source interface; never enable a fake Post count success or pass K behavior from W source tests |
| S02 terminal/history/zero/opening/current-consumer integration | Real initial/current/cancelled history/durable zero/unit use/current eligibility and exact guarded opening predicate | T007/T008/T013, NOT RUN | Actual Posted negative mutations/new correction count/nonzero+all-zero completion/overlapping-count stale/used-zero opening exclusion/current history and first-post locks remain NOT RUN | Run only normal earned post producers; label anomaly fixtures and preserve identity/history/previous use |
| P10/P11/P12 full dashboard/report/sample/system consumers | Exact current source/read/floor/query and scoped no-physical snapshot evidence only | T012/T014 current contribution, NOT RUN | Full seeded Posted workflows/report matching/full proposal no-opening end-to-end/global system/public captures remain owned later; no AS-008 family-wide PASS | Bind actual later tasks/capabilities in existing records when authored; inspect real prerequisites |
| P13 actual host/failover/backup/recovery and final release gate | Local implementation/check context and explicit limitations; actual unknown source/target state retained | Existing P01 local/DEC-021 context only; no P09 run | Provider/native host/failover/custody/restore/release NOT RUN unless their actual procedures passed | Preserve valid local scope and exact remaining branch; no mock/browser-only substitution |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Wrong freshness/revision or review binding; source update mistaken for stock update | T002–T010; EXIT-006/007/009 | D22/29/30/31 own identity/H/R/business freshness versus internal controls/source revision/ReviewStamp/new revision/current generation | NOT ASSESSED at runtime; exact current/source/normal stock writers must qualify real behavior |
| Policy provider depends on its own future Reviewed producer | T004→T006; GATE-003 | T004 bounded save/policy with normal Draft verification, T006 actual normal review→material edit/no-op/re-review consumer, no forward dependency cycle | Planned DAG explicit; policy fixture cannot claim normal Reviewed PASS |
| Raw reserved/source fixture or missing normal producer masked by no-R/component test | T001/T006/T008/T009/T012 | D34 normal source provenance/actual current floor and legal stock writers; precise per-assertion blocker in existing owners | NOT RUN; no new blanket P05–P08 dependency or fabricated future Posted/accepted state |
| Cancelled never-used zero wrongly treated as completed/used zero, or history reset to admit opening | T003/T007/T008; P09-V02/V16 | D31 guarded opening: exact no prior physical/commitment/completed count/open conflicting dependency predicates; same canonical zero retained | No blanket denial from cancellation alone; actual producer/assertions required; completed-count post proof S02 |
| Non-keyed source action imported into K posting/marker/replay semantics | T002/T005/T007/T010/T013 | D30/31 source W versus S02 count.post K; unknown current source inspection, no auto create/recount/queue or reconstructed command | NOT RUN; identical captures legal and content not a unique operation identity |
| Floor pages/order totals or failed reader incorrectly represented as exact current R/no blockers | T006/T011/T012 | Exact D30 finite FloorQuery/rows/CountContext and D31 coherent current read; final floor enforcement S02 | NOT RUN; real complete authorized allocation source and read-failure behavior required |
| Counts incorrectly restricted to Pro by adjacent transfer compact notation | T002/T011 | Root/D22/D28 explicit Starter and Pro count core; private current scope and CSRF/owner boundary | Plan-neutral core acceptance required both; public demo remains finite/read-only |
| Currency/use/archival facts fabricated from cancellation or zero-valued product | T003/T007/T008/T013 | D12/14/16/22/31: monetary-data blocker even zero/archived; monotonic unit use, no permanent lock from source actions, real count.post including zero locks later | No impossible catalog-backed currency-edit-wins or deletion/reset fixture; source/stock/provenance inspected independently |
| Current required native browser/AT/query/race layer deferred or overclaimed | T009/T012–T014; EXIT-009/012/014 | D34/current Evidence policy; actual normal targets/layers and current scope results remain independent of later host/restore/full system qualification | NOT RUN; missing required current resource/branch blocks its exit, no static/emulation/native substitution |
| Older source snapshot/control text treated as present implementation evidence or authoring authority | T001/T014; all records | Current source/results and protocol; parent prior UNBOUND/absence snapshots not reset authority. C32-01 resolved by DEC-019/current source | Preserve actual P00/P01 and unrelated edits, do not reopen resolved report question or write sibling records during this request |
| Central relative effort compressed by dropping acceptance | All tasks; central schedule only | 3/4/4,D066–D069 assumptions; reforecast master/schedule during authorized execution if justified | No dates/staff/extra writer/operational permission created by this sprint |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

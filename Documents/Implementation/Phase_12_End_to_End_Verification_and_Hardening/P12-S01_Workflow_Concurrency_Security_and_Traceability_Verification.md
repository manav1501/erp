# P12-S01 - Workflow, concurrency, security and traceability verification

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-08 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_12_End_to_End_Verification_and_Hardening/P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md\
> Phase: P12 — End-to-end verification and hardening\
> Milestone(s): M5 — Portfolio release\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Qualify integrated Stockroom normal workflows and their current consistency/security/recovery contracts using independent source oracles, actual protected APIs, real replica-set faults/races and functional browser journeys. Fix defects in their normal owning modules and map earned results to exact requirements/acceptance branches.

The central estimate is **4 / 5 / 6 effort days (low/base/high), D091–D095**, within P12 **7 / 9 / 11, D091–D099** and M5 **18 / 25 / 29, D081–D105**. These are relative assumptions, not calendar dates, measured velocity, staffing authorization or per-task estimates. The hard predecessor pair is **P11-S01 + P11-S03**; P11-S03 already consumes P11-S02's verified sample. P12-S02 follows this sprint; P13-S01 follows P12-S02 and its actual staged readiness gates.

**Execution-mode precedence:** current [AGENTS.md §3](../../../AGENTS.md) and [development-first rule](../../../.cursor/rules/development-first.mdc) override routine template/protocol cadence. Ordinary coding implements features and fixes necessary compile/type errors; it does not automatically run suites, expand matrices, write evidence or close AC/VERIFY/D37/HANDOFF/PROGRESS. The procedures here apply only when the actual assignment explicitly includes qualification/evidence/reconciliation. Authoring this plan neither runs them nor re-enables full-test cadence. Missing browser/AT/host lanes leave qualification NOT RUN while independent authorized feature development continues. No further permission is needed for already assigned scope.

**Git precedence:** follow root [task-wise commit/phase merge rule](../../../.cursor/rules/task-wise-commits.mdc) for later actually completed authorized implementation tasks or tightly coupled slices: task-ID Conventional Commit locally, and merge an actually completed authorized phase into main with a merge commit after inspecting integration state. No PR/push/force/delete is inferred. This one-file authoring request completes no implementation task or phase and performs no commit/merge.

This file defines **18 planned tasks, 81 independent local ACs and 81 corresponding VERIFY procedures**. All runtime state is NOT STARTED / NOT RUN / NONE RECORDED. Only this requested file is generated; no source, tests, fixtures, control/evidence records, images, configuration, database, account, branch, publication, deployment, backup or restore is created or changed by authoring.

Required observable sprint outcomes:

1. Normal proposal receive→reserve→pick→ship→close→count and independent purchasing/sales/cancellation/transfer/count/master/currency branches have literal intermediate/final source/stock/effect oracles.
2. All participating genuine shared controls, actual write-boundary rollback, competing requests, driver/commit ambiguity and accepted-operation identity survive real owned replica-set procedures.
3. Actual browser recovery preserves minimal markers, original intent, current principal/epoch and truthful accepted/unknown/refresh outcomes without mutation queues.
4. Current private scope, owner/session/HTTP protection, Starter/Pro plans/downgrade and finite read-only sample projections/direct denials hold at the server boundary.
5. Reports, coherent per-response observations, full local CSV bytes/checkpoints, exact seed preservation and actual public capture claims agree with normal source facts.
6. Current build/runtime/privacy boundaries and branch-aware forward/reverse traceability yield a precise S02/P13 handoff, with no global release readiness claim.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Integrated normal workflows and historical contracts | Actual protected API/domain/browser/source consumers; no second posting engine | [D14](../../14_Product_Catalog_Spec.md)–[D22](../../22_Stock_Counts_and_Adjustments_Spec.md); [D29](../../29_Data_Model_Spec.md)–[D31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md); T002–T010/T017 |
| Real consistency, identity and recovery | Genuine caller-session controls, overlap, faults, original accepted intent, current authority/epochs | [D07](../../07_State_Management_Architecture.md); [D12](../../12_Authentication_Workspace_and_Profile_Spec.md); [D13](../../13_Security_Privacy_and_Workspace_Isolation.md); [D31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md); T011/T012 |
| Current scope, plans and public surface | Normal private/foreign/sample APIs and functional consumers; server checks independent of UI visibility | [D24](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md); [D25](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md); [D30](../../30_API_Contract_Spec.md); T003/T013 |
| Read/report/export/seed/public integrity | Independent observation/byte/source/preservation/capture facts | [D23](../../23_Dashboard_Reports_and_CSV_Export_Spec.md); [D25](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md); [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md); T014/T015 |
| Current executable graph, resource semantics and traceability | Actual locked current build/limits/cleanup, exact child/procedure/result bindings | [D33](../../33_Development_and_Agent_Coding_Standards.md)–[D37](../../37_Requirements_Traceability_Matrix.md); T016–T018 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Whole current route/browser/AT/style/visual and representative workload matrix | P12-S02 primary; S01 functional browser recovery and complete local CSV remain required here | Planned P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md; parent P12-V21/V22/V23 |
| Actual deployed/native/edge/operator/backup/restore/release procedures | P13 actual target, custody, session/accepted-tail, migration/rollback and release branches | D35/D36 exact owned procedures; no local or mock substitute |
| New product features/services/paid scaling/live payments | Excluded or roadmap-owned, not test-driven scope expansion | D11; no signup/extra roles/returns/partial shipments/barcode/accounting |
| Sibling plans/controls/evidence/runtime actions during this request | Only this file is authorized now | No test execution, record reconciliation, source scaffolding, image generation or Git mutation |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| Root AGENTS §3 and companion rules; current proposal/tree | Development-first and one-file scope override routine boilerplate; source content cannot grant execution authority | All tasks; no qualification run now |
| [D02](../../02_Features_and_Requirements.md); [D10](../../10_User_Journeys_and_Acceptance_Criteria.md); [D11](../../11_POC_Scope_and_Future_Roadmap.md); [D37](../../37_Requirements_Traceability_Matrix.md) | Exact102 included FR/BR/NFR,114 child criteria and existing scope/traceability identity | T001/T018 route all branches without claiming all passed |
| [D14](../../14_Product_Catalog_Spec.md)–[D25](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md); [D29](../../29_Data_Model_Spec.md); [D30](../../30_API_Contract_Spec.md) | Behavior, persisted constraints and exact request/response/access/error contracts | T002–T010/T013–T015 |
| [D07](../../07_State_Management_Architecture.md); [D12](../../12_Authentication_Workspace_and_Profile_Spec.md); [D13](../../13_Security_Privacy_and_Workspace_Isolation.md); [D31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Atomic controls, replay/unknown/current authority, sessions, markers and browser lifetimes | T003/T005/T011–T013 |
| [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md); [D34](../../34_Testing_Strategy_and_Test_Data.md) §§7–12; F34-01–F34-14 | Independent normal fixtures, full exact sample, unsafe-prefix/no-write preservation and real verification layers | T001–T017 |
| [D33](../../33_Development_and_Agent_Coding_Standards.md)–[D36](../../36_Monitoring_Backup_and_Recovery.md); parent phase; master §7.13/schedule S01 row | Current executable/runtime/measurement versus actual host/recovery branch ownership | T016–T018; S02/P13 precise remaining owners |

Use the central P12-S01 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

**Reference notation:** DNN means the owning numbered document linked in section 2. AS ranges are inclusive within the named family; slash shorthand retains that family/prefix. Local AC ranges in section 3 refer to the full AC identifiers defined in the linked task. V31–V36 families are inventories of independently required branches, not single PASS flags. H = on hand, R = reserved, A = H − R; maintain 0 ≤ R ≤ H. Source IDs, keys and digests used by test fixtures stay in isolated execution memory or authorized protected artifacts, not ordinary evidence.

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-PUR-002/003/006; FR-SAL-002; FR-FUL-002/003; FR-CNT-003; BR-001/002/018/019; AS-001-C01–C07 (7 children); F34-01; V34-08/09/10/12/13 | Proposal no-opening PO100→receipt 60→reserve/pick/ship30→close40→count 29, H29/R0/A29/open0, exactly+60/−30/−1 with full source/event trace | P12-S01-T006 (P12-S01-T006-AC-001–004); P12-S01-T007 (P12-S01-T007-AC-001–004); P12-S01-T008 (P12-S01-T008-AC-001–004); P12-S01-T010 (P12-S01-T010-AC-001–004); P12-S01-T017 (P12-S01-T017-AC-001–004) | S01; S02 user/review/source views; Full exact public sample is separate F34-11; actual host claims P13 |
| FR-PUR-001–FR-PUR-006; BR-007/008/021/022/024; AS-002-C01–C06 (6 children); F34-04; V31-01/04; V34-08/21 | Partial/remaining 40 bounds valid 40/invalid 41, foreign/inactive/wrong bins, competing receipts/close/cancel/edit and full fault rollback, historical ordered/closed facts retained | P12-S01-T006 (P12-S01-T006-AC-001–004); P12-S01-T011 (P12-S01-T011-AC-001–005) | S01; Required current API/replica branches earned here; no snapshot/source rewrite |
| FR-SAL-001/002/004; BR-009/024; AS-003-C01–C04 (4 children); F34-02/03; V31-02/03; V34-09/13/21 | Complete one-warehouse greedy reservations or full Draft shortage/no reserve; all candidate/review/bin/balance versions/phantoms validated, no partial/fallback allocation | P12-S01-T007 (P12-S01-T007-AC-001–004); P12-S01-T011 (P12-S01-T011-AC-001–005) | S01; S02 whole usable form/shortage/review/plan/details |
| FR-SAL-002; FR-TRF-002; BR-022; NFR-005; AS-004-C01–C03 (3 children); F34-03; V31-02; V34-09/21 | Distinct normal spenders contend for last unit under genuine controls; one winner and no negative/orphan state, actual overlap/legal orders and prescribed fresh repetitions | P12-S01-T007 (P12-S01-T007-AC-001–004); P12-S01-T009 (P12-S01-T009-AC-001–004); P12-S01-T011 (P12-S01-T011-AC-001–005) | S01; Single-member real overlap is not multi-member election evidence |
| BR-023; FR-APP-003; NFR-007/008; AS-005-C01–C08 (8 children); F34-12/14; V31-05/06/16; V34-01/19/21 | All public keyed actions/internal opening exact accepted identity/replay, conflicting/new-key/source misuse, real committed response loss, accepted-refresh warning, marker/reload/access/no queued mutation | P12-S01-T002 (P12-S01-T002-AC-001–004); P12-S01-T011 (P12-S01-T011-AC-001–005); P12-S01-T012 (P12-S01-T012-AC-001–005) | S01; S02 actual UI/lifetime; Actual process/driver scope distinguished; restored accepted-tail identity P13 |
| FR-FUL-001–FR-FUL-004; FR-SAL-003; BR-010/011/012; AS-006-C01–C06 (6 children); F34-02; V31-07; V34-10/21 | Own reservations pick/no physical, unpicked/picked cancel with exact return acknowledgements, full ship/terminal winner and other-order commitments preserved | P12-S01-T008 (P12-S01-T008-AC-001–004); P12-S01-T011 (P12-S01-T011-AC-001–005) | S01; Partial shipments/returns remain deferred; S02 pick/return/review UX |
| FR-TRF-001–FR-TRF-004; BR-002/013/014/026; AS-007-C01–C06 (6 children); F34-05; V31-08; V34-11/16/21 | SourceH12/R2,destH3 transfer5→source7/R2/transit5→dest8/transit0, exact legs/replay/parent/Pro/available guards, no after-dispatch cancel | P12-S01-T009 (P12-S01-T009-AC-001–004); P12-S01-T011 (P12-S01-T011-AC-001–005); P12-S01-T013 (P12-S01-T013-AC-001–006) | S01; S02 source/bin/transit/history and direct-denial presentation; no mixed-unit conservation |
| FR-CNT-001–FR-CNT-004; BR-015/016/017/021; AS-008-C01–C06 (6 children); F34-06; V31-10; V34-12/13/21 | Freshness/reserved-only/away-back/generation/recount/full stale-floor rollback; H10/R4 count 9 or floor3/zero 10, blank vs0/reason/range/absent-row/zero freshness source proof | P12-S01-T010 (P12-S01-T010-AC-001–004); P12-S01-T011 (P12-S01-T011-AC-001–005) | S01; S02 accessible reviewed variance/floor links/stale/unknown UI |
| FR-CAT-001–FR-CAT-003; FR-CON-001/002; FR-WHS-001/002; BR-006/018/019/020/024/025; AS-009-C01–C06 (6 children); F34-07; V31-11; V34-05/06/13/21 | Saved 1250 versus later 1500/address edit/archive preserve snapshots; unsupported posted edits deny; exact stock/open/child/use/archive/key-reuse controls/races, legal archives/history | P12-S01-T002 (P12-S01-T002-AC-001–004); P12-S01-T004 (P12-S01-T004-AC-001–004); P12-S01-T005 (P12-S01-T005-AC-001–004); P12-S01-T011 (P12-S01-T011-AC-001–005) | S01; S02 every actual master/contact/location form/detail/archive states, no activation/restore feature invented |
| FR-ACC-004; FR-DEM-001–FR-DEM-003; NFR-001/002/003/004/014; AS-010-C01–C06 (6 children); F34-08/11/14; V31-13/16; V34-01/03/17/19 | Every route/link/aggregate/export/result foreign-scope/wrong-parent/current identity, exact finite public fields/aliases/direct writes+CSV deny with owner cookie, retired epochs/marker privacy | P12-S01-T003 (P12-S01-T003-AC-001–005); P12-S01-T012 (P12-S01-T012-AC-001–005); P12-S01-T013 (P12-S01-T013-AC-001–006) | S01; S02 real transitions; Actual HTTPS/proxy/cookie/edge/cache target behavior explicitly P13 |
| FR-WHS-001; FR-TRF-001–FR-TRF-004; FR-REP-003; FR-PLN-001/002; BR-026; AS-011-C01–C05 (5 children); F34-08; V31-12; V34-06/16/21 | Starter core/four reports positive; current Pro new transfers/CSV/cap1/3; real final-slot Starter 0/Pro 2 and plan/warehouse/source coordination, no client/cached counter authority | P12-S01-T004 (P12-S01-T004-AC-001–004); P12-S01-T011 (P12-S01-T011-AC-001–005); P12-S01-T013 (P12-S01-T013-AC-001–006) | S01; No warehouse activation operation added by generic scenario wording; S02 current plan feedback |
| FR-PLN-003/004; BR-027; BR-023; AS-012-C01–C06 (6 children); F34-08; V31-05/12; V34-16/21 | Effective downgrade exactly one active/noDraft-InTransit/all categories+bounds, zero-active denial, legitimate receipt/clear/archive→downgrade and original accepted history before new guards | P12-S01-T009 (P12-S01-T009-AC-001–004); P12-S01-T011 (P12-S01-T011-AC-001–005); P12-S01-T012 (P12-S01-T012-AC-001–005); P12-S01-T013 (P12-S01-T013-AC-001–006) | S01; Unfinished-only one-active labeled pure-policy/anomaly, not reachable ordinary archive flow; S02 reviewed/non-keyed uncertainty |
| FR-INV-001–FR-INV-003; FR-DSH-001/002; FR-REP-001–FR-REP-003; NFR-010/017; AS-013-C01–C07 (7 children); F34-09/10/13; V31-14; V34-14/15/22 | Canonical known-zero/low/group totals/cards/incoming 9/transit/date/DST/read observations; exact matching26/page25+1/full CSV 26, safe byte/parser/import/row-byte/permit/checkpoint/failure behavior | P12-S01-T014 (P12-S01-T014-AC-001–006) | S01; S02 actual download/filters/workloads; Actual uncompressed edge Content-Length/negotiation/disconnect and deployed capacity P13; local complete bytes still required |
| FR-ACC-001/002/004; NFR-001/002/003; AS-014-C01–C06 (6 children); F34-08/14; V34-03/17/19/23 | Real Argon2/configured provisioning preservation/current access, absolute session+CSRF/login/logout/token/rate/store/restart/authVersion races, keyboard password-manager/autocomplete/paste | P12-S01-T003 (P12-S01-T003-AC-001–005); P12-S01-T012 (P12-S01-T012-AC-001–005) | S01; S02 actual sign-in/AT; Native Linux/actual HTTPS/proxy/spoofed forwarding/IP/cookie-host branches P13, local security negatives not deferred |
| FR-ACC-003; FR-CAT-001; BR-003/004/005/006; AS-015-C01–C06 (6 children); F34-07/08/12; V31-12/15; V34-01/04/05/12/21 | Independent profile/settings/plan revisions, pre-first-post monetary-data guard evenzero/archive/Draft, first-post/zero-count permanent lock race, exact currencies/minor units/1250 history and range errors | P12-S01-T002 (P12-S01-T002-AC-001–004); P12-S01-T005 (P12-S01-T005-AC-001–004); P12-S01-T011 (P12-S01-T011-AC-001–005) | S01; S02 settings/cards/options/lock explanation and dirty/accepted-refresh/unknown states |
| FR-SED-001/002; FR-INV-004; NFR-015; AS-016-C01–C05 (5 children); F34-11; V32-01–V32-12 applicable; V34-07/20/23 | Full D32 stock/source/34accepted30movements23balances25rows, exact rerun no write/original prefix/private credentials/legitimate edits/unprovable metadata preserved; unsafe target/startup/no reset | P12-S01-T015 (P12-S01-T015-AC-001–005) | S01; S02 actual safe read/public capture; Actual V32-12 restore branch/P13; separately authorized synthetic reset V36-12 only, no current implicit deletion |
| FR-APP-001–FR-APP-003; FR-CAT-001–FR-CAT-003; FR-CON-001/002; FR-PUB-001–FR-PUB-003; FR-DEM-001/002; FR-PLN-001; NFR-006/007/008; AS-017-C01–C14 (14 children); F34-11/14 and every D28 route; V34-14/15/17/18/19/24 | Actual navigation/grouping/search/CRUD/master/address/location/order/review/source/filter/cards, loading-empty-error-stale-dirty-rejected-accepted-refresh-unknown, keyboard/AT/reflow/contrast, real WebP/public entries/demo/settings/download | P12-S01-T012 (P12-S01-T012-AC-001–005); P12-S01-T013 (P12-S01-T013-AC-001–006); P12-S01-T014 (P12-S01-T014-AC-001–006); P12-S01-T015 (P12-S01-T015-AC-001–005) | S02; S01 source/security/outcome assertions; Native extensions unqualified until actually run; current required Windows/engine/AT layers stay open rather than waived |
| NFR-005/011/012/013/014/015/016/017/018; AS-018-C01–C07 (7 children); V33-01–V33-08; V34-02/22/23/24; D35/D36 exact carried branches | Current built exports/strict graph/native/local-target/private logs/schema/no repair/current workload and forward-reverse evidence mapping; separately identify every actual deployment/restore/resource/security/tail target branch | P12-S01-T001 (P12-S01-T001-AC-001–004); P12-S01-T002 (P12-S01-T002-AC-001–004); P12-S01-T016 (P12-S01-T016-AC-001–004); P12-S01-T017 (P12-S01-T017-AC-001–004); P12-S01-T018 (P12-S01-T018-AC-001–005) | S01/S02 current acceptance, actual tasks UNBOUND; C02 actual HTTPS/host, C03 restore/session/tail, C04 deployed/recovery, C05 provider/custody, C06 actual migration/rollback, C07 final release dispositions remain precise P13 obligations |

The 18 family rows cover all 114 AS children; T018 routes all 102 requirements and all 95 V checks at exact branch scope. AS-017's whole current UI/AT and AS-018's deployed/recovery branches remain S02/P13 obligations, never blanket S01 passes.

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Authority snapshot | Proposal, root instructions/companion rules, agreed tree, D01–D37, P12 phase, templates and relevant controls were inspected on 2026-12-08 | Current documented behavior is not runtime qualification; D03/DEC-020 record local toolchain variance—inspect actual pins/lockfile rather than reinstating older aspirational versions |
| Concurrent checkout observation | Initial read: codex/p03-catalog-contacts-locations at 9d3a9d2; subsequent read: main at 3e9c827 with unrelated in-progress P03 source and additional P03/P04 local plans | Branch/HEAD may advance concurrently; these are read contexts, not a pinned S01 candidate or authorization to stage/reset/merge |
| Existing status/evidence | Latest HANDOFF/PROGRESS headlines record P00/P01/P02 local scope DONE; P01/P02 merge recorded. Desktop Firefox/NVDA+Edge and P13 host/TLS/backup/operator remain open | Preserve valid scoped evidence and current development-first mode. Older historical bodies/earlier D37 availability statements do not erase actual source |
| Actual producer readiness | Source/tests/local evidence exist for earlier scope; complete integrated P11/P12 candidate not established by this authoring | P11-S01/S03 real hard prerequisites remain to inspect; no assumed full workflow/plan/demo capability |
| P12 availability | 00_Phase_Plan.md exists. This file is the requested first sprint; P12-S02 remains planned/missing at inspection | Do not create sibling/control files or change parent UNBOUND statements as a side effect |
| Runtime procedure result | No application/test/browser/seed/DB/host procedure executed in this authoring | All S01 checks NOT RUN; no test/build/visual verification claimed |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P12-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P12-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P12-S01-ENTRY-003 | Real hard-predecessor product/public capabilities usable | P11-S01 + P11-S03; exact normal sample consumed through P11-S02 | NONE RECORDED for S01 | NOT RUN | Inspect real current source/evidence; missing atomic associations UNBOUND |
| P12-S01-ENTRY-004 | Safe own synthetic target and independent fixture lifecycle | T001; D34 replica/test ownership and F34 fixtures | NONE RECORDED | NOT RUN | No private/deployed fallback, prefix deletion or unsettled cleanup |
| P12-S01-ENTRY-005 | Selected procedure explicitly within actual qualification assignment | Root AGENTS §3/current user scope | This request authors a document only | NOT RUN | Do not execute or auto-reconcile from this plan; ordinary feature work continues |
| P12-S01-ENTRY-006 | Exact current contracts/IDs and active writer context known | D29/D30/D31/D34/D37 and task-specific owners | NONE RECORDED for execution | NOT RUN | Inspect actual changes, scripts, revision, linked services and constraints |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| Central predecessor pair | Entry | P11-S01 + P11-S03 → P12-S01 | Integrated normal private plan/domain/public sample/screens producer | Planned S01 check NOT RUN | Do not invent dependency on all future S02/P13 successes |
| P11 sample/captures chain | Before selected action | P11-S02 → P11-S03 → S01 | Actual same verified sample identity/captures, current public projections | No S01 producer evidence recorded | No extra full billing-UI hard dependency imported into the central chain |
| Safe procedure ownership | Before setup/fault/cleanup | T001 → T002–T018 | Owned replica/app/fixtures and independent source oracles | NOT RUN | No action before safe target prerequisites; no future-success self-gate |
| Local earned verification | Exit | T002–T017 → T018 | Current required local correctness/security/recovery/report/seed/build results | NOT RUN | A current product safety gap cannot be hidden as generic host work |
| Current matrix and final candidate | Downstream | S01 → planned P12-S02 | Functional inputs/real source and exact gaps; S02 full current route/browser/AT/workload/final review | Planned receiving atomic association UNBOUND | Keep unqualified current matrix open; missing lane does not stop coding |
| Actual target/recovery/release | Downstream | P12-S02 → P13-S01 plus SG07/SG08 applicable readiness | Actual host/operator/custody/backup/restore/session/accepted-tail/rollout qualification | NOT RUN; external atomic associations UNBOUND | Read master/D35/D36 before later procedure; no deploy/reset/restore now |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P12-S01-T001](#p12-s01-t001) | Establish explicit qualification scope and safe independent fixtures | Actual scope, P11-S01 + P11-S03 and safe current producer inspection | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T001-AC-001–004; exact section6 branches |
| [P12-S01-T002](#p12-s01-t002) | Qualify strict contracts, numeric fidelity and stored constraints | P12-S01-T001 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T002-AC-001–004; exact section6 branches |
| [P12-S01-T003](#p12-s01-t003) | Qualify current owner, session and protected HTTP behavior | P12-S01-T001; P12-S01-T002 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T003-AC-001–005; exact section6 branches |
| [P12-S01-T004](#p12-s01-t004) | Qualify masters, location archives and historical snapshots | P12-S01-T001; P12-S01-T002; P12-S01-T003 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T004-AC-001–004; exact section6 branches |
| [P12-S01-T005](#p12-s01-t005) | Qualify settings, exact money and permanent currency/use guards | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T005-AC-001–004; exact section6 branches |
| [P12-S01-T006](#p12-s01-t006) | Qualify purchasing and the independent receive-to-ship oracle | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T006-AC-001–004; exact section6 branches |
| [P12-S01-T007](#p12-s01-t007) | Qualify whole-order greedy reservation and last-unit behavior | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T007-AC-001–004; exact section6 branches |
| [P12-S01-T008](#p12-s01-t008) | Qualify picking, own-reservation shipment and cancellation | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T007 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T008-AC-001–004; exact section6 branches |
| [P12-S01-T009](#p12-s01-t009) | Qualify transfer legs, transit and allowed state boundaries | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T007 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T009-AC-001–004; exact section6 branches |
| [P12-S01-T010](#p12-s01-t010) | Qualify count freshness, reservation floors and zero completions | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T007 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T010-AC-001–004; exact section6 branches |
| [P12-S01-T011](#p12-s01-t011) | Prove complete real overlap, abort and driver-outcome boundaries | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005; P12-S01-T006; P12-S01-T007; P12-S01-T008; P12-S01-T009; P12-S01-T010 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T011-AC-001–005; exact section6 branches |
| [P12-S01-T012](#p12-s01-t012) | Qualify accepted identity and real browser recovery lifetimes | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T006; P12-S01-T007; P12-S01-T008; P12-S01-T009; P12-S01-T010; P12-S01-T011 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T012-AC-001–005; exact section6 branches |
| [P12-S01-T013](#p12-s01-t013) | Qualify workspace isolation, entitlements and public API privacy | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T009; P12-S01-T011; P12-S01-T012 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T013-AC-001–006; exact section6 branches |
| [P12-S01-T014](#p12-s01-t014) | Qualify report observations, filters and complete local CSV boundaries | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T006; P12-S01-T007; P12-S01-T009; P12-S01-T010; P12-S01-T011; P12-S01-T013 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T014-AC-001–006; exact section6 branches |
| [P12-S01-T015](#p12-s01-t015) | Qualify deterministic seed preservation and honest public captures | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005; P12-S01-T006; P12-S01-T007; P12-S01-T008; P12-S01-T009; P12-S01-T010; P12-S01-T012; P12-S01-T013; P12-S01-T014 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T015-AC-001–005; exact section6 branches |
| [P12-S01-T016](#p12-s01-t016) | Qualify current build boundaries, runtime limits and private diagnostics | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T011; P12-S01-T012; P12-S01-T013; P12-S01-T014 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T016-AC-001–004; exact section6 branches |
| [P12-S01-T017](#p12-s01-t017) | Reconcile independent conservation oracles and close current defects | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005; P12-S01-T006; P12-S01-T007; P12-S01-T008; P12-S01-T009; P12-S01-T010; P12-S01-T011; P12-S01-T012; P12-S01-T013; P12-S01-T014; P12-S01-T015; P12-S01-T016 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T017-AC-001–004; exact section6 branches |
| [P12-S01-T018](#p12-s01-t018) | Bind forward and reverse traceability and hand off exact remaining scope | P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005; P12-S01-T006; P12-S01-T007; P12-S01-T008; P12-S01-T009; P12-S01-T010; P12-S01-T011; P12-S01-T012; P12-S01-T013; P12-S01-T014; P12-S01-T015; P12-S01-T016; P12-S01-T017 | Unassigned; NOT STARTED; checks NOT RUN | P12-S01-T018-AC-001–005; exact section6 branches |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P12-S01-T001

**Establish explicit qualification scope and safe independent fixtures**

- [ ] P12-S01-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Establish the actual candidate, exact requested verification scope and usable owned fixture lifecycle before S01 procedures. This task authors no new product feature or live tracker. Ordinary feature work continues under development-first; this file request itself runs no qualification.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: T002–T018 use this candidate/lifecycle. A valid harness alone does not qualify any domain invariant or browser/host branch.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| NFR-005/012/018; AS-018-C01/C06/C07; V33-01; V34-02/21; P12-V01 | AGENTS §3; D34 §§3–6/16; master§7.13; phase entry/gates | P12-S01-T001-AC-001 through P12-S01-T001-AC-004; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| No earlier local task | Entry | Actual selected candidate and normal producer source must be available | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T001 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/tests/support/replicaSet.ts; existing app/owner/HTTP test helpers | Existing, inspect current source/evidence | Exact run/DB/app/port/credential/clock ownership, constraints and settled cleanup ports | All planned S01 qualification |
| tests/fixtures/ and actual existing fixture modules | Planned additions only if missing; use D34 F34 definitions | Independent literal input/state/ID/oracle manifests separate from production helpers | Actual domain/API/browser cases |
| This sprint; D37/phase/control record consumers | Existing owners; no sibling changed now | Exact actual producer/child/procedure/layer route during requested reconciliation | No second task/defect tracker |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Inspect current user scope/AGENTS/companion rules, branch/status/active writer and actual P11-S01/P11-S03 capability, not checked planning records.
2. Confirm a request explicitly includes the checks/evidence/reconciliation before running them; no extra approval is needed for already assigned scope and ordinary feature fixes remain development-first.
3. Inspect actual scripts/lockfile/runtime/replica/index/session setup and define exact run-owned synthetic DB/app/private+foreign+demo bindings/ports/credentials before setup or cleanup.
4. Reuse D34 F34-01–F34-14 with independent literal expected states/IDs. Positive setup uses normal guarded services; labeled negative/anomaly/encoder vectors stay separate.
5. Use one stateful worker, runner retries0, event-based bounded synchronization, separate sessions for deliberate contention; settle in-flight work and verify target ownership before cleanup.
6. Record actual candidate/procedure/target/missing producer route only within assigned record scope; no test run/claim from plan authoring.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T001-AC-001 | Ordinary feature request versus explicit S01 check/evidence assignment | Development-first overrides routine test/record cadence; actual qualification scope clear, no auto-suite/record closure or unavailable-tool development stop | AGENTS §3; AS-018-C07 | P12-S01-T001-VERIFY-001 |
| P12-S01-T001-AC-002 | Actual product/public producer and own fixture target inspected | Real P11-S01/S03 and consumed normal service capability/evidence identified; missing precise prerequisite open, no mock/model/file-count readiness | P12 entry; AS-018-C07 | P12-S01-T001-VERIFY-002 |
| P12-S01-T001-AC-003 | Setup/cleanup target and fixture identity deliberately wrong or in-flight outcome unresolved | Fail before unsafe writes/delete; exact run ownership/private exclusions required, no prefix-wide/private/deployed fallback; preserve unsettled evidence | AS-018-C06; D34 §4 | P12-S01-T001-VERIFY-003 |
| P12-S01-T001-AC-004 | Valid normal isolated fixture starts and ends | Actual selected replica constraints/app bindings/normal producers, independent initial/expected states and bounded resource lifecycle; no fixture/helper self-oracle | NFR-005/012; D34 §§3–5 | P12-S01-T001-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T001-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T001-AC-001; AGENTS §3; AS-018-C07 | Source/scope inspection then only assigned procedures; owned synthetic target | Exactly P12-S01-T001-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T001-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T001-AC-002; P12 entry; AS-018-C07 | Actual source/evidence/target inspection; owned synthetic target | Exactly P12-S01-T001-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T001-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T001-AC-003; AS-018-C06; D34 §4 | Owned real harness guard/cleanup assertions; owned synthetic target | Exactly P12-S01-T001-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T001-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T001-AC-004; NFR-005/012; D34 §§3–5 | Actual owned replica/API/browser fixtures; owned synthetic target | Exactly P12-S01-T001-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T001 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T001; evidence NONE RECORDED | T002–T018 use this candidate/lifecycle. A valid harness alone does not qualify any domain invariant or browser/host branch. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T002

**Qualify strict contracts, numeric fidelity and stored constraints**

- [ ] P12-S01-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify exact wire/scalar/canonical and real persistence boundaries independently. Fix actual contract/mapper/repository defects without weakening schemas or treating a valid-shaped admin rewrite as impossible.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: All subsequent normal workflows consume these exact boundaries. Actual host parser/native/platform claims remain separate P13 branches.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| NFR-004/011; BR-003/004/025; AS-015-C04; AS-018-C01/C06; V31-15; V34-01/02 | D29; D30 §§2–6/14; D31 §§5–6; D34 §7 | P12-S01-T002-AC-001 through P12-S01-T002-AC-004; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T002 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| packages/contracts/tests/; backend/tests/unit/ canonical/money/quantity cases | Existing tests and planned relevant cases | Literal valid/invalid schema/byte/numeric expectations, exact emitted DTOs | All API/web domain consumers |
| backend/tests/integration/schema.validators.test.ts; planned contracts.persistence.test.ts | Existing schema setup cases, additional domain assertions planned | Installed validator/index/null/Long/ID/embedded/provenance uniqueness and runtime serialization | Normal source/database boundary |
| packages/contracts/src/; owning API mappers/repositories/schema setup | Existing/planned actual producers | Fix precise validated boundary/checked arithmetic/import defects and affected consumers | No duplicate schema/stock truth |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Expand exact D30 routes/methods/access/input/output/header/query/meta/problem register and independent boundary corpus before claiming coverage.
2. Exercise string numeric forms/null/unknowns/enums/Unicode/revision exhaustion/decimal conversion/Long arithmetic/BSON/JSON bounds with exact negative adjacent cases.
3. Use D31's independent 157-byte canonical vector/digest plus object order versus meaningful array/revision/source changes, duplicate decoded JSON members and malformed/media/header raw requests.
4. Inspect actual named D29 indexes/options/partial/TTL/validators/raw BSON and normal positive services; direct invalid schema writes are labeled rejection tests only.
5. Cover canonical balance/SKU/source/operation/effect/event/seed/embedded identities and valid same-contact names/parent-scoped bin codes. Check supported history edit/delete surface, not false administrator-tamper-proof schema claims.
6. Fix owning production contracts/validators/mappers/arithmetic and affected consumers, run assigned independent assertions and record actual scope/limits.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T002-AC-001 | Strict scalar/input/response/problem corpus including adjacent valid-invalid limits | Exact D30 finite shapes/normalization/null/string numeric/Unicode/media/meta/no-store; no invalid/foreign echo, silent coercion/overflow/Number precision loss | AS-015-C04; V31-15; V34-01 | P12-S01-T002-VERIFY-001 |
| P12-S01-T002-AC-002 | Canonical bytes/equality and duplicate JSON member/raw request tested | Independent 157-byte golden input/digest correct; reordered keys equal but meaningful ordered payload changes conflict; duplicate decoded members/media/target limits reject | V31-15; D31 §5; D34 §7.1 | P12-S01-T002-VERIFY-002 |
| P12-S01-T002-AC-003 | Actual indexes/validators and negative identity/type/null/provenance cases | Exact named keys/options/unique/partial/TTL and raw BSON; invalid writes rejected unchanged, positive canonical identity rules exercised through services | BR-025; AS-018-C06; V34-02 | P12-S01-T002-VERIFY-003 |
| P12-S01-T002-AC-004 | Hydrated/lean/aggregate outputs and supported history mutation surface | Canonical exact strings/types/snapshots, no raw Long wrappers or floating totals; no ordinary posted edit/delete, no false schema-admin immutability claim | NFR-004; AS-009-C02; AS-018-C01 | P12-S01-T002-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T002-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T002-AC-001; AS-015-C04; V31-15; V34-01 | Literal/schema/raw HTTP/actual API and BSON serialization; owned synthetic target | Exactly P12-S01-T002-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T002-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T002-AC-002; V31-15; D31 §5; D34 §7.1 | Independent byte oracle and actual parser requests; owned synthetic target | Exactly P12-S01-T002-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T002-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T002-AC-003; BR-025; AS-018-C06; V34-02 | Real owned replica metadata/constraints, not mocked exception; owned synthetic target | Exactly P12-S01-T002-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T002-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T002-AC-004; NFR-004; AS-009-C02; AS-018-C01 | Real stored/DTO/HTTP representations and actual supported routes; owned synthetic target | Exactly P12-S01-T002-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T002 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T002; evidence NONE RECORDED | All subsequent normal workflows consume these exact boundaries. Actual host parser/native/platform claims remain separate P13 branches. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T003

**Qualify current owner, session and protected HTTP behavior**

- [ ] P12-S01-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Complete independent local qualification of the real provision/hash/session/CSRF/login/logout/access/store/expiry/restart contract, reusing only valid scoped P01/P02 evidence. Local DONE labels do not fill remaining negative/fault assertions or prove actual HTTPS/proxy/native host behavior.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: T013 extends every-route scope/demo/privacy. S02 owns full current UI/AT matrix, P13 actual host security/native runtime.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-ACC-001/002/004; NFR-001/002/003; AS-014-C01–C06; V34-03; V35-05/06/12 local | D12/D13; D30 §§3/7/14; D31 §14.4; D34 §11.1 | P12-S01-T003-AC-001 through P12-S01-T003-AC-005; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T003 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/tests/integration/owner.access.test.ts; runtime.restart.test.ts; session.store.test.ts and planned access fault cases | Existing scoped tests/evidence | Normal provision/current access/session/store/login/logout/credential invalidation and failure matrix | Configured synthetic private apps |
| backend/src/modules/auth/; workspaces current access; http/accessSecurity.ts; session adapter | Existing local implementation, inspect current source | Fix actual current-session/version/protection/expiry/store defects at owner | All private business admission |
| tests/e2e/ existing owner access/lifecycle consumers | Existing scoped browser cases | Real current login/logout/session integration, password-manager/paste semantics where relevant | Full AT/current matrix remains S02 |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Read existing local evidence/code and enumerate exact unproved D12/D13 branches; do not reset valid P02 results or infer complete security from 17-case run.
2. Provision only synthetic explicit owner/workspace then verify rerun/collision/fault preservation and actual Argon2id/dummy generic failure/password Unicode/no-trim behavior.
3. Exercise anonymous/auth absolute deadline, bootstrap reuse/HEAD no allocation, regeneration/save-before-success, store read-save-destroy faults and concurrent touch/resave/logout/authVersion invalidation.
4. Test origin/Referer/fetch metadata/CSRF/method/protected lookup/export and configured login/bootstrap rate identity behavior with independent expected windows.
5. Run real compiled local restart/current cookie/session cases; distinguish loopback development cookie from actual secure HTTPS/proxy/IP native host qualification.
6. Fix actual owner/access/store/HTTP consumers; retain exact unknown logout/admitted earlier action semantics and secret-free evidence.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T003-AC-001 | Real synthetic provisioning/rerun/credential recovery or hash paths | One proper configured pair, accepted private plan/credentials/profile preserved on ordinary rerun, real hash/verify and generic invalid credentials without echo | AS-014-C01/C02; AS-016-C04; V34-03 | P12-S01-T003-VERIFY-001 |
| P12-S01-T003-AC-002 | Session expiry/regeneration/bootstrap/store/touch/logout/restart matrix | Absolute deadlines authoritative even retained TTL rows; saved regenerated login, no destroyed-session resurrection, correct current authVersion, restart persistence at tested scope | AS-014-C02/C03/C04; D12 | P12-S01-T003-VERIFY-002 |
| P12-S01-T003-AC-003 | Origin/CSRF/HTTP/rate/current eligibility violations | Exact safe denials/retry rules, no bypass from old token/cached status/forward claims, current security rechecked before new admission | AS-014-C04/C05; V31-13 | P12-S01-T003-VERIFY-003 |
| P12-S01-T003-AC-004 | Uncertain logout or access change races prior admitted business action | New requests denied after appropriate order, previous admitted/unknown action not falsely rolled back, current client masked/retired correctly without command replay | AS-014-C03; AS-010-C05/C06 | P12-S01-T003-VERIFY-004 |
| P12-S01-T003-AC-005 | Local evidence versus required current UI/actual host boundary reviewed | Exact current local scope credited, required current S02 keyboard/AT and P13 native/HTTPS/proxy/IP/cookie outcomes stay open until earned | AS-014-C06; AS-018-C02 | P12-S01-T003-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T003-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T003-AC-001; AS-014-C01/C02; AS-016-C04; V34-03 | Actual native local hash/normal CLI-services/replica; restricted secrets; owned synthetic target | Exactly P12-S01-T003-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T003-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T003-AC-002; AS-014-C02/C03/C04; D12 | Actual persisted adapter/API/browser/process and faults; owned synthetic target | Exactly P12-S01-T003-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T003-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T003-AC-003; AS-014-C04/C05; V31-13 | Direct local API/current sessions/limiter and actual genuine controls; owned synthetic target | Exactly P12-S01-T003-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T003-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T003-AC-004; AS-014-C03; AS-010-C05/C06 | Real normal private action/server/browser lifetime; owned synthetic target | Exactly P12-S01-T003-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T003-VERIFY-005 — planned; use section 4 owner after actual script inspection | P12-S01-T003-AC-005; AS-014-C06; AS-018-C02 | Actual evidence/source/target boundary review; owned synthetic target | Exactly P12-S01-T003-AC-005 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T003 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T003; evidence NONE RECORDED | T013 extends every-route scope/demo/privacy. S02 owns full current UI/AT matrix, P13 actual host security/native runtime. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T004

**Qualify masters, location archives and historical snapshots**

- [ ] P12-S01-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify normal product/contact/location CRUD/search/archive/use/history and cross-reference rules. Use real referenced sources and stock, preserve historical identities/amounts/addresses and exercise exact eligible versus blocked archival without raw cleanup or invented restore/activation.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: T011 expands complete cross-writer contention/fault coverage; S02 covers every actual CRUD/detail/archive screen/validation state.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-CAT-001–FR-CAT-003; FR-CON-001/002; FR-WHS-001/002; BR-006/018/019/020/024/025; AS-009-C01–C06 | D14/D15/D16/D17; D29/D30 §8; D31 §14.1; F34-07 | P12-S01-T004-AC-001 through P12-S01-T004-AC-004; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T004 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ planned masters.history-archive.test.ts; existing normal domain suites | Planned current qualification over required P03–P11 producers | Independent normal source/master/location/history/archive identities and races | Actual products/contacts/warehouses/bins |
| backend/src/modules/ products, suppliers, customers and warehouses owners (separate modules; resolve actual paths) and source snapshot consumers | Actual producer paths inspect first | Fix use/parent/snapshot/blocker/uniqueness defects through existing public service interfaces | Normal forms/API/history; no copied models |
| tests/e2e/ existing master/source flows | Prior producers required | Minimal actual feature/source verification; comprehensive UI matrix later S02 | Readable historical links |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Construct normal referenced master/contact/location/source fixtures using F34-07, including same bin code under distinct warehouses, same valid contact names and preserved addresses.
2. Check canonical workspace SKU/code identity, stable parent/line/address IDs, permitted updates/search/eligible archive and exact unit-use boundary under genuine controls.
3. Change catalog default after saved 1250 line and remove/change an address while retaining required snapshots; verify current versus historical values separately.
4. Test full stock/reservation/open-operation/active-child archive blockers including H>0 with A0 and cross-workspace/wrong-parent/inactive selections.
5. Exercise reference/create/removal/stock/use versus archive legal orderings with real master/workspace controls, leaving exact matrix extension T011.
6. Prove unsupported posted edit/delete and retained archived/zero/history reads without direct stock patch, identity reuse or activation feature; fix actual production owners.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T004-AC-001 | Normal master/contact/location create/edit/search/identity and usage | Canonical per-workspace/parent uniqueness, valid same-name contacts, stable relationships and monotonic unit-use lock; exact allowed fields only | BR-020/024/025; AS-009-C04/C05 | P12-S01-T004-VERIFY-001 |
| P12-S01-T004-AC-002 | Saved order value1250 or historical address then later default 1500/contact edits | Exact saved line money/quantities/currency/party/location snapshots and actor history preserved; current master facts may differ | AS-009-C01/C05; BR-006 | P12-S01-T004-VERIFY-002 |
| P12-S01-T004-AC-003 | Blocked stock/open-work/child archive then separate legitimately cleared eligible archive | All applicable scoped blocker totals/links accurate, no hidden physical/reserved stock, cascade cleanup/orphan; eligible historical identities remain readable | AS-009-C03/C04/C05; D16 | P12-S01-T004-VERIFY-003 |
| P12-S01-T004-AC-004 | Use/reference/removal/child creation versus archive race or unsupported posted edit | One allowed current-control ordering, no active orphan/reused code/unit rewrite or ordinary history mutation; no schema-admin tamper-proof overclaim | AS-009-C02/C06; V31-11 | P12-S01-T004-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T004-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T004-AC-001; BR-020/024/025; AS-009-C04/C05 | Actual normal services/API/replica, literal ID/parent expectations; owned synthetic target | Exactly P12-S01-T004-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T004-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T004-AC-002; AS-009-C01/C05; BR-006 | Independent saved source fields versus current master; owned synthetic target | Exactly P12-S01-T004-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T004-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T004-AC-003; AS-009-C03/C04/C05; D16 | Normal domain source-backed fixtures/complete state projection; owned synthetic target | Exactly P12-S01-T004-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T004-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T004-AC-004; AS-009-C02/C06; V31-11 | Real separate-session normal services and direct route checks; owned synthetic target | Exactly P12-S01-T004-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T004 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T004; evidence NONE RECORDED | T011 expands complete cross-writer contention/fault coverage; S02 covers every actual CRUD/detail/archive screen/validation state. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T005

**Qualify settings, exact money and permanent currency/use guards**

- [ ] P12-S01-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify whole-save settings/profile/revision/money/currency semantics across real monetary data and first-use/posting. Keep public plan/settings/freshness/internal controls distinct, and preserve recorded snapshots without conversions or revision resets.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: T011 includes complete shared predicate fault/overlap. S02 qualifies lock/settings/dirty/review/error/AT presentation; actual host operational migration remains P13.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-ACC-003; BR-003/004/005/006; AS-015-C01–C06; V31-12/15; V34-04 | D12/D14/D18/D19; D29/D30; D31 §§6/14.2; F34-07/08/12 | P12-S01-T005-AC-001 through P12-S01-T005-AC-004; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T005 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ planned settings.currency-money.test.ts; existing settings/schema tests | Existing local scope plus planned cross-domain cases | Independent current settings/plan/source/money/currency/control state/race assertions | All monetary source admissions/first posting |
| backend/src/modules/ workspaces, products, purchasing, sales, counts and inventory owners (separate modules; resolve actual paths) | Required actual normal services | Fix true shared currency/firstUse/lock/CAS/checked arithmetic consumers | No direct currency/history patch |
| frontend actual settings/review/source consumers | Existing P02 settings source; normal operation readers required | Truthful field/revision/lock/error/accepted-refresh integration | Full current UI/AT in S02 |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Reuse real configured synthetic current owner and independent profile/settings/plan revisions; inspect current P02 evidence and additional domain gaps.
2. Verify supported currencies/exponents/exact minor conversion, whole stock signs/ranges and raw Long arithmetic through real source snapshots/DTOs.
3. Create monetary products/Drafts including zero/archived/cancelled facts before posting; effective currency edit obeys canonical data guard with no partial whole-card save.
4. Race currency edit against monetary creation and actual first posting/zero-count lock under genuine user/workspace/currency controls; preserve original reviewed intent.
5. Verify permanent currencyLock source/time/actor and product unitLocked/firstUse after cancellations/zero/archive; no repricing/unlock/revision/control reconstruction.
6. Test accepted/no-op/stale/definite-abort/unknown setting outcomes and whole-save faults, historical 1250 price after default changes; S02 expands full forms/matrix.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T005-AC-001 | Allowed profile/workspace name/timezone/currency save with independent revisions | Exact whole-card accepted/no-op/stale semantics and authoritative context; planRevision not settings/profile revision, no privilege/email/password editor or partial save | AS-015-C01; D12/D30 | P12-S01-T005-VERIFY-001 |
| P12-S01-T005-AC-002 | Pre-first-post monetary products/Drafts zero/archive/cancel branches exist | Canonical currency data guard holds, no silent money conversion/discard/reprice or partial card update; initial allowed setup still works | AS-015-C06; BR-005 | P12-S01-T005-VERIFY-002 |
| P12-S01-T005-AC-003 | Effective currency edit competes with data/first posting including zero count | One compatible current-control ordering and permanent valid original source lock, no mixed currency/firstUse reset or lost provenance | AS-015-C02/C03; V31-12 | P12-S01-T005-VERIFY-003 |
| P12-S01-T005-AC-004 | Fractional/negative/out-of-range/overflow money or historical default changes | Exact safe bounds reject no partial effect, saved 1250 quantities/value/currency remain despite later defaults, integer serialization exact | AS-015-C04/C05; BR-003/004/006 | P12-S01-T005-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T005-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T005-AC-001; AS-015-C01; D12/D30 | Actual API/replica plus current settings consumer; owned synthetic target | Exactly P12-S01-T005-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T005-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T005-AC-002; AS-015-C06; BR-005 | Normal domain fixtures and complete material before-after; owned synthetic target | Exactly P12-S01-T005-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T005-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T005-AC-003; AS-015-C02/C03; V31-12 | Real separate-session normal services/replica and independent source/currency facts; owned synthetic target | Exactly P12-S01-T005-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T005-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T005-AC-004; AS-015-C04/C05; BR-003/004/006 | Independent scalar/expression and actual normal API/source cases; owned synthetic target | Exactly P12-S01-T005-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T005 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T005; evidence NONE RECORDED | T011 includes complete shared predicate fault/overlap. S02 qualifies lock/settings/dirty/review/error/AT presentation; actual host operational migration remains P13. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T006

**Qualify purchasing and the independent receive-to-ship oracle**

- [ ] P12-S01-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify full purchasing source/progress/placement/expectation semantics and the proposal's real no-opening end-to-end arithmetic using existing normal domain capabilities. Do not substitute the multi-bin public seed or repair stock to satisfy the literal oracle.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: T007–T010 independently qualify sales/fulfillment/transfer/count branches. Public seed30 and matching26 remain separate oracles.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-PUR-001–FR-PUR-006; BR-007/008/021; AS-001-C01–C07; AS-002-C01–C06; V31-01/04 | D18/D17/D19/D20/D22; D31 §9; D34 §8; F34-01/04 | P12-S01-T006-AC-001 through P12-S01-T006-AC-004; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T006 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ planned purchasing.qualification.test.ts; tests/e2e/receive-to-ship.spec.ts | Planned test locations; normal producer suites inspect first | Exact PO/receipt/closure/cancel/recorded cost and independent full proposal assertions | Normal real API/browser/replica |
| Actual purchasing/sales/count/inventory public services and UI consumers | P05–P09 producers required | Fix actual transaction/source/history/progress/scope defects at owner | No alternate posting engine |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Build F34-01 without opening using actual PO100/issue/receipt 60, SO30 confirm/pick/full ship, close40 and fresh count 29 normal services.
2. Independently assert each H/R/A/open step and exactly receipt+60/shipment−30/count−1 physical contributions, linked immutable source/actor/time/result history.
3. Build separate F34-04 remaining 40 valid 40/invalid 41, multi-line/bin placement, inactive/foreign/wrong parent and original source revision cases.
4. Exercise eligible unreceived cancellation, partial remainder closure and issue-versus-Draft edit/receipt/close/cancel transitions without received+closed double use.
5. Run real required transaction failures after intermediate writes, competing source operations and independent complete rollback/source/movement snapshots; T011 broadens required write-boundary matrix.
6. Fix actual API/service/consumer defects and retain UI/browser source/review evidence, without changing fixture quantities or old ordered/received history.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T006-AC-001 | Real proposal full no-opening sequence completes | Every documented intermediate quantity correct, finalH29/R0/A29/open0 and exactly 3 contributions+60/−30/−1, issue/reserve/pick/close only proper nonphysical events | AS-001-C01–C07; F34-01 | P12-S01-T006-VERIFY-001 |
| P12-S01-T006-AC-002 | Remaining 40 valid 40 versus invalid 41 and wrong/inactive/foreign receiving bins | Exact accepted bound/placements or intended rejection with no partial source/receipt/stock/accepted effect; current scope/revisions validated | AS-002-C01/C02/C03 | P12-S01-T006-VERIFY-002 |
| P12-S01-T006-AC-003 | Eligible unreceived cancel/partial close and competing source transitions | Historical ordered/received/closed retained, expectation lifecycle correct, no physical closure/cancel or overreceive; one allowed original-revision ordering | AS-002-C04/C06; V31-04 | P12-S01-T006-VERIFY-003 |
| P12-S01-T006-AC-004 | Failure after actual intermediate receipt/source/effect writes | Definite failed attempt leaves no partial quantities/status/receipt/movement/accepted/currency/use/control state; prior committed history preserved | AS-002-C05; V31-01 | P12-S01-T006-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T006-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T006-AC-001; AS-001-C01–C07; F34-01 | Actual normal services/API/browser/replica and literal independent steps; owned synthetic target | Exactly P12-S01-T006-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T006-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T006-AC-002; AS-002-C01/C02/C03 | Normal F34-04/direct API/current transaction; owned synthetic target | Exactly P12-S01-T006-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T006-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T006-AC-003; AS-002-C04/C06; V31-04 | Real separate-session normal producer branches; owned synthetic target | Exactly P12-S01-T006-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T006-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T006-AC-004; AS-002-C05; V31-01 | Real replica fault hooks and independent full before-after; owned synthetic target | Exactly P12-S01-T006-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T006 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T006; evidence NONE RECORDED | T007–T010 independently qualify sales/fulfillment/transfer/count branches. Public seed30 and matching26 remain separate oracles. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T007

**Qualify whole-order greedy reservation and last-unit behavior**

- [ ] P12-S01-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify complete same-warehouse greedy allocation over current full candidates with no partial reserve on shortage. Observe real last-unit and earlier-bin/stock phantom contention, preserving original reviewed source/bin/balance plans and exact source/event identities.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: T011 owns complete required overlap/fault qualification; T008 qualifies picked/shipped/cancelled commitments.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-SAL-001/002/004; BR-009/022/024; AS-003-C01–C04; AS-004-C01–C03; V31-02/03 | D19; D29/D30 §10; D31 §§6/8/10.1; F34-02/03 | P12-S01-T007-AC-001 through P12-S01-T007-AC-004; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T007 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ planned sales.confirmation-qualification.test.ts; actual preview/confirm browser flow | Planned added independent assertions | Literal full allocation/shortage/complexity/phantom/one-winner outcomes | Normal sales/current inventory services |
| Actual sales/inventory/warehouse/product public admission and read ports | P06/P04 normal producers required | Fix canonical candidate/control/whole-source/CAS/revision defects and affected consumers | Current API/pick-list/source views |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Use valid F34-02/03 source-backed stock and distinct Draft SOs, full expected greedy bin-code/ID order and independent expected IDs/quantities.
2. Exercise complete sufficient/short multi-line plans in one selected warehouse; old bin/balance/source revisions, inactive/foreign selections and complexity bound failures.
3. Confirm exact all-or-nothing reservation/document/timeline atomicity with no physical movement and no alternative-warehouse fallback.
4. Contend confirmations and dispatch for last available unit under genuine user/workspace/master/balance controls, both legal orders and pre-exclusive overlap.
5. Introduce an earlier-bin/stock candidate during admission; require full current plan recomputation and proper old-review stale/shortage outcome, no silent rebase.
6. Fix actual producer/consumer defects and run independent API/replica/source assertions; T011 completes matrix repetitions/faults, S02 full UI matrix.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T007-AC-001 | Sufficient complete order versus multi-line shortage | Entire deterministic reviewed plan reserved or source stays Draft/all H/R/allocations unchanged with actionable line shortage; no physical effect | AS-003-C01/C02/C04; D19 | P12-S01-T007-VERIFY-001 |
| P12-S01-T007-AC-002 | Inactive/foreign/wrong warehouse/bin/source/balance revision or plan complexity | Exact validation/eligibility/stale/complexity failure with no partial reservation and no other-warehouse/posted-bin subset fallback | AS-003-C03; V31-03 | P12-S01-T007-VERIFY-002 |
| P12-S01-T007-AC-003 | Two confirmations or confirm-versus-dispatch contend for one unit | Exactly one legal spender, loser actionable/unchanged Draft, totalH/R/A and own allocation/event/source/accepted records coherent | AS-004-C01/C02; V31-02 | P12-S01-T007-VERIFY-003 |
| P12-S01-T007-AC-004 | Earlier-code bin creation/stock change interleaves or critical race repeats | Current full greedy candidate policy re-evaluated in allowed ordering; original review not rebased, actual overlap/repetition evidence recorded without oversell | AS-004-C03; V31-03; D34 §9 | P12-S01-T007-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T007-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T007-AC-001; AS-003-C01/C02/C04; D19 | Actual normal services/real replica with literal full per-line/bin expected IDs; owned synthetic target | Exactly P12-S01-T007-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T007-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T007-AC-002; AS-003-C03; V31-03 | Direct API and normal source/control projections; owned synthetic target | Exactly P12-S01-T007-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T007-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T007-AC-003; AS-004-C01/C02; V31-02 | Real separate sessions/genuine pre-gate contention; owned synthetic target | Exactly P12-S01-T007-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T007-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T007-AC-004; AS-004-C03; V31-03; D34 §9 | Actual normal producer race with independent allowed-state oracles; owned synthetic target | Exactly P12-S01-T007-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T007 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T007; evidence NONE RECORDED | T011 owns complete required overlap/fault qualification; T008 qualifies picked/shipped/cancelled commitments. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T008

**Qualify picking, own-reservation shipment and cancellation**

- [ ] P12-S01-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify real preparation/full shipment/unpicked and picked cancellation over exact own reservations. Preserve other orders and immutable history; no public workflow or fake physical return substitutes for valid source acknowledgements.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: S02 qualifies whole pick/review/return/download/source UX and AT; original accepted replay/unknown outcomes are T012.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-FUL-001–FR-FUL-004; FR-SAL-003/004; BR-010/011/012; AS-006-C01–C06; V31-07 | D19/D20; D29/D30 §10; D31 §10; F34-02 | P12-S01-T008-AC-001 through P12-S01-T008-AC-004; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T007 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T008 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ planned fulfillment.qualification.test.ts; actual pick/ship/cancel browser consumers | Planned independent tests over real producer services | Exact source/allocation/acknowledgement/reservation/physical/timeline state | Sales order/pick queue/shipments |
| Actual sales/inventory/public workflow services and UI consumers | P06/P07 services required | Fix current state/quantity/ownership/terminal-CAS/event/effect defects | No second shipment or reservation model |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Build normal F34-02 H10/O1 reserve4/O2 reserve2 and independent branch fixtures through real services.
2. Verify complete pick list and exact pick acknowledgements, preparation only with H/R unchanged and correct source/event identity.
3. Cancel unpicked O1 and separately picked O1 after full original-bin return acknowledgement; only O1 commitment releases, no positive return/pick movement.
4. Ship O1 fully using exact active matching allocations/reservations and one shipment; preserve O2 and current recorded tracking/amount snapshots.
5. Probe wrong/partial/foreign/stale acknowledgements, after-shipped cancellation and new terminal repeats; distinguish accepted original-key replay from a new invalid action.
6. Race ship versus valid cancel/pick under real controls, inject required faults and verify complete independent legal state; T011/T012 expand full fault/identity cases.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T008-AC-001 | Unpicked cancel and independent pick branch | Cancel→H10/R2/A8, only O1 releases; pick→H10/R6/A4 with exact acknowledgements/source/timeline and no physical deduction | AS-006-C01/C02 | P12-S01-T008-VERIFY-001 |
| P12-S01-T008-AC-002 | Picked cancel with complete original-bin return versus missing/wrong acknowledgement | Required return enforced, only O1 releases and H unchanged; no pseudo movement or bypass through new bin/partial acknowledgment | AS-006-C03; D20 | P12-S01-T008-VERIFY-002 |
| P12-S01-T008-AC-003 | Full ship versus new repeat/after-shipped cancel | Ship→H6/R2/A4, one own-reservation consumption/shipment/effect, original history immutable; new invalid terminal action no additional effect | AS-006-C04/C05 | P12-S01-T008-VERIFY-003 |
| P12-S01-T008-AC-004 | Ship/cancel or pick/cancel overlap/failure | One complete valid transition wins, no mixed consumed/released/partial source/event/effects, previous accepted history retained | AS-006-C06; V31-07 | P12-S01-T008-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T008-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T008-AC-001; AS-006-C01/C02 | Real normal API/replica with independent O1/O2 contribution sets; owned synthetic target | Exactly P12-S01-T008-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T008-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T008-AC-002; AS-006-C03; D20 | Actual normal services/API/source and independent records; owned synthetic target | Exactly P12-S01-T008-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T008-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T008-AC-003; AS-006-C04/C05 | Real API/replica/source/balance/reservation/accepted projections; owned synthetic target | Exactly P12-S01-T008-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T008-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T008-AC-004; AS-006-C06; V31-07 | Real separate-session normal race and applicable transaction faults; owned synthetic target | Exactly P12-S01-T008-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T008 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T008; evidence NONE RECORDED | S02 qualifies whole pick/review/return/download/source UX and AT; original accepted replay/unknown outcomes are T012. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T009

**Qualify transfer legs, transit and allowed state boundaries**

- [ ] P12-S01-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify actual Pro transfer creation/full dispatch/full destination receipt, unavailable transit and terminal/Draft cancellation rules. Preserve distinct active parents, source available stock and exact immutable leg/source/contribution identity.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: T013 qualifies full plan/downgrade/history scope; S02 actual transfer/source presentation and all required current UI layers.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-TRF-001–FR-TRF-004; BR-002/013/014/026; AS-007-C01–C06; V31-08 | D21; D29/D30 §11; D31 §11; F34-05 | P12-S01-T009-AC-001 through P12-S01-T009-AC-004; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T007 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T009 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ planned transfers.qualification.test.ts; normal transfer browser/service cases | Planned current qualification | Literal per-bin/source/transit/conservation and direct permission/state assertions | Normal transfer/inventory services |
| Actual transfer/inventory/warehouse current public ports | P08/P04 services required | Fix real shared Pro/current-master/source/balance/full-leg/CAS defects | Canonical transfer history, no new reverse/partial workflow |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Build normal Pro F34-05 sourceH12/R2,destinationH3 and full transfer5 using legitimate upgrade/current warehouse setup.
2. Dispatch full available source to sourceH7/R2/A5, destination unchanged/transit5 unavailable at both warehouses; verify exact leg and counterpart/filter semantics.
3. Receive entire transfer to active destination bins once, destH8/transit0 with full product conservation15 and source/result/placement identity.
4. Test Draft cancel/no physical effect versus after-dispatch cancel/delete denial, same-warehouse/foreign/inactive/wrong-bin/shortage/partial receipt/source-revision cases.
5. Run equivalent direct Starter denials separately from valid Pro positives; preserve accepted original replay and readable history.
6. Apply source/race/fault current assertions with independent coherent product+transit arithmetic, leaving complete matrix T011 and post-downgrade plan/history T013.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T009-AC-001 | Full normal dispatch and destination receipt | Source7/R2/transit5/dest3 then dest8/transit0, complete exact opposite legs once and per-product physical+transit15, no destination availability before arrival | AS-007-C01/C02 | P12-S01-T009-VERIFY-001 |
| P12-S01-T009-AC-002 | Original accepted dispatch/receipt repeat or competing same transition | Existing result/effects stable, no extra deduction/intake/transit cleanup, current source history coherent | AS-007-C03; V31-08 | P12-S01-T009-VERIFY-002 |
| P12-S01-T009-AC-003 | Draft cancel versus dispatched cancel/delete/partial/invalid linked inputs | Draft no effect; invalid or after-dispatch requests deny atomically, transit retained, no reversal/write-off/partial source path | AS-007-C04/C05 | P12-S01-T009-VERIFY-003 |
| P12-S01-T009-AC-004 | Equivalent genuinely new action as Starter and valid current Pro | Current server entitlements enforced despite UI/cached plan, Pro follows normal guards and domain conservation; no public visitor permission from samplePro | AS-007-C06; BR-026 | P12-S01-T009-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T009-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T009-AC-001; AS-007-C01/C02 | Actual normal services/API/real replica and literal per-bin/source arithmetic; owned synthetic target | Exactly P12-S01-T009-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T009-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T009-AC-002; AS-007-C03; V31-08 | Real exact frozen original replay and source identity; owned synthetic target | Exactly P12-S01-T009-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T009-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T009-AC-003; AS-007-C04/C05 | Normal valid sources plus direct one-invalid-factor API cases; owned synthetic target | Exactly P12-S01-T009-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T009-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T009-AC-004; AS-007-C06; BR-026 | Actual direct API/current plan/normal controlled services; owned synthetic target | Exactly P12-S01-T009-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T009 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T009; evidence NONE RECORDED | T013 qualifies full plan/downgrade/history scope; S02 actual transfer/source presentation and all required current UI layers. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T010

**Qualify count freshness, reservation floors and zero completions**

- [ ] P12-S01-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify normal count capture/entry/review/recount/post/cancel generation and exact current stock freshness/floor checks, including absent balance materialization and genuine zero post. No current equality or count status label substitutes for durable revisions.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: S02 full stale/floor/review/recount UI/keyboard/AT; T011/T012 complete current concurrency/unknown/replay qualification.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-CNT-001–FR-CNT-004; BR-015/016/017/021; AS-008-C01–C06; V31-09/10 | D22; D29/D30 §11; D31 §12; F34-06 | P12-S01-T010-AC-001 through P12-S01-T010-AC-004; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T007 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T010 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ planned counts.qualification.test.ts; real count browser/service flows | Planned current assertions | Literal snapshot/generation/source/stock/reservation/zero/stale/floor observations | Normal count/inventory source services |
| Actual counts/inventory/current source and blocking-order read ports | P09/P04 producers required | Fix current snapshot/control/generation/full-source-CAS/range/reason/floor defects | No direct balance/review-generation repair |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Build normal H10/R4 F34-06 branches, exact original/current trusted snapshot and reviewed generation.
2. Post counted9 with valid reason→H9/R4/A5 and one−1; test counted3 floor block with authorized full blocking-order facts and no effect.
3. Change reserved-only or H away-and-back before post, independently overlap stock/post/edit/recount/cancel; durable freshness detects stale even equal current H.
4. Recount explicitly advances generation/clears entries/review; whole multi-line stale/floor failure aborts, no partial applied line.
5. Post zero variance on used and absent/unreserved tuples; real freshness/firstUse/currency-lock evidence without zero movement, overlapping older counts stale.
6. Verify blank versus0/invalid signs/fractions/reason/source-key and original replay cases, fixing actual owners; T011/T012 extend required faults/replay matrix.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T010-AC-001 | Fresh reviewed9 from H10/R4 and floor3 branch | Post9→H9/R4/A5 with one−1 movement/source/evidence; floor3 rejects with authorized blocking orders and full unchanged source/stock for attempt | AS-008-C01/C02 | P12-S01-T010-VERIFY-001 |
| P12-S01-T010-AC-002 | Reserved-only/away-back/overlapping change before post or explicit recount | Durable revisions/generation detect stale despite same H; explicit recount clears all relevant entries/review, multi-line stale/floor no partial apply | AS-008-C03/C04; V31-10 | P12-S01-T010-VERIFY-002 |
| P12-S01-T010-AC-003 | Zero variance existing row or true absent tuple completes | Real Posted count/freshness/firstUse/currency boundary exact without physical movement, one canonical balance identity and old overlapping count stale | AS-008-C05; V31-09/10 | P12-S01-T010-VERIFY-003 |
| P12-S01-T010-AC-004 | Blank/zero/negative/fraction/missing reason/new-key repeat/required write fault | Intended safe validation/terminal/replay behavior and atomic no-partial outcome, no counter/snapshot reset or fake zero movement | AS-008-C06 | P12-S01-T010-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T010-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T010-AC-001; AS-008-C01/C02 | Real normal service/API/replica with independent literal states; owned synthetic target | Exactly P12-S01-T010-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T010-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T010-AC-002; AS-008-C03/C04; V31-10 | Normal competing services/current snapshot and source assertions; owned synthetic target | Exactly P12-S01-T010-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T010-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T010-AC-003; AS-008-C05; V31-09/10 | Actual raw source/accepted/balance identity/revision and contribution absence; owned synthetic target | Exactly P12-S01-T010-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T010-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T010-AC-004; AS-008-C06 | Independent exact vectors plus real transaction/accepted evidence; owned synthetic target | Exactly P12-S01-T010-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T010 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T010; evidence NONE RECORDED | S02 full stale/floor/review/recount UI/keyboard/AT; T011/T012 complete current concurrency/unknown/replay qualification. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T011

**Prove complete real overlap, abort and driver-outcome boundaries**

- [ ] P12-S01-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Complete the existing D34 participating-writer/write-fault/driver matrix across real producer services, rather than declaring general transaction correctness from a runner stub or one happy path. Record actual topology and exact injected mechanism; unavailable claims remain unqualified while development continues.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: T012 consumes actual unknown/accepted source evidence; actual native/host/multi-member target branches are carried precisely, not generic product failures.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| BR-021/022/023; NFR-005/012; AS-002/AS-004/AS-006/AS-008/AS-009/AS-011/AS-012/AS-015; V31-01–V31-12; V34-21 | D31 §§4/6/15/17; D34 §9; phase P12-V10–V12 | P12-S01-T011-AC-001 through P12-S01-T011-AC-005; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005; P12-S01-T006; P12-S01-T007; P12-S01-T008; P12-S01-T009; P12-S01-T010 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T011 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ planned workflow.concurrency.test.ts; workflow.faults.test.ts; actual transaction.runner tests | Existing runner scope plus planned normal multi-consumer cases | Every applicable writer/control/source/balance/effect/accepted boundary and independent allowed states | Real owned replica/normal services |
| backend/tests/support/ existing fault/ownership/lifecycle helpers; actual driver/transactionRunner | Existing, inspect current pins/deadlines/actual behavior | Safe pre-exclusive barriers, observed fresh-body versus same-transaction commit identity and bounded cleanup | No production failpoint/header/test route |
| Actual defective owning modules and consumers | No source changes by authoring | Fix real race/fault defects at source, no test-only lock/repair/changed expectations | Source/stock/authorization/plan/current admission |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Expand D34 §9.1 matrix: last stock/candidate phantom, receipt/terminal, pick-ship-cancel, transfer/count, first tuple/opening/capture, archive/unit/reference/removal, currency/plan/warehouse/current access.
2. Use separate normal requests/sessions and a barrier before exclusive gate or pause first admitted while second attempts; never wait both past a gate correctly serialized.
3. Prove A-before-B/B-before-A and true overlap, ≥10 fresh critical repetitions with actual original reviewed revisions and independent final source/effect/control state.
4. Inject failure after every applicable actual intermediate write through source/effect/event/accepted/firstUse/lock and before commit. Definite abort leaves no partial attempt while previous commits persist.
5. Observe actual bounded runner body/commit counts/transaction identity: transient definite abort may retry original intent fresh; uncertain commit retries commit only on same transaction within existing budgets.
6. Commit for real/independently observe majority evidence then suppress ack at labeled isolated seam; separately test actual transport/process interruption, unavailable/pending evidence and resource/deadline exhaustion.
7. Run multi-member stepdown/majority assertions only on verified owned isolated topology if in claimed scope, never private Atlas. Identify precise P13 V35-09/V31-17 target branches, no single-member election PASS.
8. Fix and rerun affected failed assertions, retain first failures/seed/iteration/mechanism/topology; no lowered durability or manual cleanup to simulate rollback.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T011-AC-001 | All participating normal writer/control races exercised | Both legal orders/true pre-gate overlap and required fresh repetitions, original review retained; no oversell/phantom/overreceipt/orphan/invalid plan/currency/terminal combination | V31-02–V31-12; V34-21 | P12-S01-T011-VERIFY-001 |
| P12-S01-T011-AC-002 | Applicable intermediate/source/evidence/accepted/lock/control fault definitely aborts | No partial source/quantity/reservation/effect/event/provenance/control from this attempt; earlier history remains, no validator bypass/manual patch/delete | V31-01; AS-002-C05; D34 §9.2 | P12-S01-T011-VERIFY-002 |
| P12-S01-T011-AC-003 | Actual commit succeeds but ack/response lost or original outcome pending | Same-transaction bounded commit retry, no fresh body/replacement-key second effect; accepted once or honest unknown, absent/later denial/time not prior rollback proof | V31-06; AS-005-C02/C07/C08 | P12-S01-T011-VERIFY-003 |
| P12-S01-T011-AC-004 | Deadline/body/commit/pool/cleanup or counter limit hit | Existing monotonic budgets and exact classification/no new scheduling beyond deadline, resource settlement before owned cleanup, no per-retry timeout reset | D31 §4/15; V35-09 local | P12-S01-T011-VERIFY-004 |
| P12-S01-T011-AC-005 | Single versus multi-member/actual host evidence compared | Local single-member/seam proof scoped honestly; actual election/majority/target-native transport claim only when run on authorized matching topology, required current gap open rather than global pass | V31-17; D34 §9.3; D35 | P12-S01-T011-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T011-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T011-AC-001; V31-02–V31-12; V34-21 | Real separate-session normal services and independent allowed-state oracles; owned synthetic target | Exactly P12-S01-T011-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T011-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T011-AC-002; V31-01; AS-002-C05; D34 §9.2 | Actual real replica writes plus independent complete before-after; owned synthetic target | Exactly P12-S01-T011-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T011-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T011-AC-003; V31-06; AS-005-C02/C07/C08 | Real majority commit plus labeled seam and separate actual transport/process cases; owned synthetic target | Exactly P12-S01-T011-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T011-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T011-AC-004; D31 §4/15; V35-09 local | Actual runner/driver/session counts/deadline/resource observations; owned synthetic target | Exactly P12-S01-T011-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T011-VERIFY-005 — planned; use section 4 owner after actual script inspection | P12-S01-T011-AC-005; V31-17; D34 §9.3; D35 | Actual environment/procedure/remaining-owner review, no mock/election inference; owned synthetic target | Exactly P12-S01-T011-AC-005 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T011 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T011; evidence NONE RECORDED | T012 consumes actual unknown/accepted source evidence; actual native/host/multi-member target branches are carried precisely, not generic product failures. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T012

**Qualify accepted identity and real browser recovery lifetimes**

- [ ] P12-S01-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify all public keyed actions plus internal opening and their actual original-principal recovery path. Use real committed suppressed responses, exact frozen intent/current authorized evidence and app-lifetime coordination; non-keyed settings/plan/count-review uncertainty remains inspect-current-state.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: S02 broadens full current browser/AT/style/navigation/download scope. Restored session/accepted-tail recovery and actual target guarantees remain P13.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| BR-023; NFR-007/008; AS-005-C01–C08; AS-010-C05/C06; AS-017-C07/C08/C14; V31-05/06/16 | D07/D12/D13; D30 §13; D31 §§5–7/15–16; D34 §10 | P12-S01-T012-AC-001 through P12-S01-T012-AC-005; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T006; P12-S01-T007; P12-S01-T008; P12-S01-T009; P12-S01-T010; P12-S01-T011 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T012 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ planned accepted.identity-recovery.test.ts; actual operation lookup/replay suites | Required P04–P11 normal coordinator/services | Every 12 public K actions/internal opening old/new/conflicting/source/restart/lookup/provisional fence branches | Normal accepted-operation and domain source owners |
| tests/e2e/ planned operation.recovery-lifetimes.spec.ts; frontend coordinator tests | Prior actual recovery producer required; reuse existing valid scope | Real marker-before-dispatch/storage/4-lookups/reload/unmount/demo/logout/tab/late callback assertions | Private browser/API/accepted source consumers |
| Actual inventory coordinator/result lookup and client API/query/outcome/marker modules | Inspect actual paths/source first | Fix original identity/access/epoch/unknown classification defects, no lost-body reconstruction/queue | No public operation result proxy |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Exercise all 12 public keyed actions plus internal opening incl nonphysical issue/pick/cancel/closure and zero count with literal original keys/inputs/source/results retained in test-only memory.
2. Test same-key overlap/restart/old revision/current source advancement/legal downgrade exact replay, changed meaningful source/quantity/reason/order/revision conflict and fresh-key protected source repeat denial.
3. Require current authorized lookup/source binding and fresh majority reconfirmation if provisional fences abort; no key URL/raw payload retention/lookup 404 no-effect inference.
4. Suppress real committed operation response and separately create pre-dispatch denial/definite abort/accepted-refresh failure/unresolved cases; preserve exact business outcome.
5. Verify marker-before-dispatch and exact minimal 20-entry/2KiB limits, corrupt/full/unavailable storage, four 1/2/4/8-second read inspections with Retry-After/current access; elapsed polls remain unknown.
6. Reload losing full payload: only authorized result/source/history recovery, no rebuilding allocations/returns/reasons from current edited state. Exact replay only while original complete intent survives.
7. Test unmount/dirty close/logout start-failure/reauth/private-demo-private/tabs/pageshow/reconnect/late401/cache/toast/nav/CSV epochs; private server session preserved in demo, return current owner/CSRF and no mutation replay.
8. Fix real app/server consumers, prove independent original source/identity/effect facts on actual browser/server; full current route/AT matrix remains S02.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T012-AC-001 | Every public K/internal opening accepted replay and conflicting/fresh source reuse | Exact recorded result/IDs no new stock/source/control/evidence, old revision not false rejection, conflicting payload/key or new protected source repeats deny; genuine new receipts current bounds allowed | AS-005-C01/C03/C04; V31-05 | P12-S01-T012-VERIFY-001 |
| P12-S01-T012-AC-002 | Actual majority-committed response loss versus definite/unknown/accepted-refresh outcomes | UI/lookup truthful, accepted refresh warning separate; later 401/403/stale/422/absence/abort/timeout does not settle earlier intent, no replacement-key guess | AS-005-C02/C05/C07; V31-06 | P12-S01-T012-VERIFY-002 |
| P12-S01-T012-AC-003 | Marker storage/limits/lookups/reload loses body | Exact minimal marker only20 entries/2KiB, four bounded1/2/4/8 seconds reads, safe bad/full/unavailable storage; no payload/DTO/digest/token persistence/reconstructed lost command | AS-005-C06/C07; D31 §16 | P12-S01-T012-VERIFY-003 |
| P12-S01-T012-AC-004 | Logout/demo/relogin/tabs/unmount/late response or notification during intent | Every captured principal/epoch guarded, outgoing DTO/form/token/CSV retired and hidden original marker not exposed/resolved in demo; no queued offline/reconnect mutation | AS-005-C06/C08; AS-010-C05/C06 | P12-S01-T012-VERIFY-004 |
| P12-S01-T012-AC-005 | Non-keyed settings/plan/count review uncertainty and qualified scope reviewed | Inspect current canonical facts rather than invent stock ledger/marker/auto retry; navigation does not cancel server commit, current functional browser evidence not whole AT/native/host/restore proof | AS-017-C07/C08; D07/D24 | P12-S01-T012-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T012-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T012-AC-001; AS-005-C01/C03/C04; V31-05 | Real normal API/replica/majority original frozen identity and independent effects; owned synthetic target | Exactly P12-S01-T012-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T012-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T012-AC-002; AS-005-C02/C05/C07; V31-06 | Real committed server operation with suppressed transport and independent source evidence; owned synthetic target | Exactly P12-S01-T012-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T012-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T012-AC-003; AS-005-C06/C07; D31 §16 | Actual browser/storage/current authority/lookup timing; independent coordinator vectors separately labeled; owned synthetic target | Exactly P12-S01-T012-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T012-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T012-AC-004; AS-005-C06/C08; AS-010-C05/C06 | Real normal browser/server/private cookie/query/outcome lifecycle; owned synthetic target | Exactly P12-S01-T012-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T012-VERIFY-005 — planned; use section 4 owner after actual script inspection | P12-S01-T012-AC-005; AS-017-C07/C08; D07/D24 | Actual normal non-keyed and keyed independent branches plus exact S02/P13 handoff; owned synthetic target | Exactly P12-S01-T012-AC-005 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T012 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T012; evidence NONE RECORDED | S02 broadens full current browser/AT/style/navigation/download scope. Restored session/accepted-tail recovery and actual target guarantees remain P13. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T013

**Qualify workspace isolation, entitlements and public API privacy**

- [ ] P12-S01-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Prove current server-derived scope, real plan transitions and the exact fixed-sample public surface, including direct calls with an existing owner cookie. Couple boundary fixes to normal private and public consumers without adding billing or additional roles.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: Pass exact current server/functional boundary evidence to S02. Actual proxy/TLS/IP/cookie-host/cache behavior is still P13; local privacy or plan failures remain S01 defects.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-ACC-004; FR-PLN-001–FR-PLN-004; FR-DEM-001–FR-DEM-003; BR-026/027; AS-010-C01–C06; AS-011-C01–C05; AS-012-C01–C06; V31-12/13 | D12/D13/D24/D25; D29/D30 public projections and PlanInput; D31 workspace controls; D34 F34-08 | P12-S01-T013-AC-001 through P12-S01-T013-AC-006; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T009; P12-S01-T011; P12-S01-T012 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T013 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/src/modules/ authentication, workspaces, billing, warehouses, transfers and public-demo owners | Inspect actual module names before editing | Fix current principal/workspace/plan/control/projection branches in their owning services | No new payment provider, role, activation or alternate authorization path |
| backend/tests/integration/ planned access.plan-demo-boundaries.test.ts; reuse actual isolation/plan suites | Planned supplement to actual P02/P03/P08/P11 producers | Current private A, foreign B and fixed demo D; real normal race and downgrade fixtures | Do not create fake reachable business states |
| frontend/src/ actual plan, demo and API consumers | Reuse actual routes and current epoch coordinator | Consume exact blockers and finite public DTOs; show historical readable results after downgrade | P12-S02 owns full route/AT/style matrix |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Enumerate every D30 private route, lookup, aggregate, linked-resource resolver and export with private A/foreign B/demo D; include wrong-parent and current-session changes, not only missing authentication.
2. Exercise Starter core operations/four reports and Pro-only new transfer mutations/CSV. Count canonical active warehouses including empty/binless, excluding archived and other workspaces; race final slots at Starter zero and Pro two.
3. Verify expected planRevision, fresh same-plan changed:false and stale matching-target/away-back conflicts; no new material timestamps/provenance for a true no-op, while genuine internal controls remain allowed.
4. Attempt effective downgrade with zero active, multiple active, Draft transfers and In Transit transfers; report all documented bounded blocker categories, at most ten groups/twenty-five examples, with no automatic cleanup.
5. Use lawful dispatch/full receipt, empty/archive extra warehouse under all guards, then downgrade. Replay accepted original transfer actions before fresh plan/state/revision gates without rolling current Received source backward. Label unfinished-only/one-active fixtures pure-policy anomalies.
6. Enumerate the finite public GET/HEAD allowlist and recursive projections. Test aliases/search, synthetic actors, no contact PII/revisions/control/operation/reservation/balance IDs or seed/schema/key/digest metadata; use displayKey where specified.
7. Call every recognized public write and CSV GET/HEAD/POST directly, including owner-cookie and guessed-private-ID variants. Prove no private fallback, repair, auth/session bootstrap write or public operation-result proxy.
8. Fix real boundaries and affected consumers, rerun only affected assertions under explicit qualification scope, and preserve precise S02/P13 branches.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T013-AC-001 | Private/foreign/sample IDs across every recognized current route and nested lookup | Server derives authorized private workspace; foreign/wrong-parent inputs and aggregates/results/exports cannot expose or mutate another workspace | AS-010-C01/C02/C03; D13/D30 | P12-S01-T013-VERIFY-001 |
| P12-S01-T013-AC-002 | Starter and Pro final warehouse slots, new transfer/export calls, fresh/stale plan changes | Server caps one/three active warehouses and required Pro actions under real overlap; core/four reports remain usable; canonical usage and expected revision/no-op semantics hold | AS-011-C01–C05; AS-012-C01/C02; V31-12 | P12-S01-T013-VERIFY-002 |
| P12-S01-T013-AC-003 | Every downgrade blocker and lawful completed-transfer downgrade/replay | Exactly one active and no Draft/In Transit required; zero-active denial and all bounded blockers truthful; lawful history readable and original result recovery introduces no new effect | AS-012-C03–C06; V31-05/12 | P12-S01-T013-VERIFY-003 |
| P12-S01-T013-AC-004 | Fixed sample public GET/HEAD projection and private-owner cookie/guessed IDs | Only finite allowlist/sample scope and published aliases; recursively redacted DTOs/synthetic actors; bad binding unavailable with no private fallback or GET repair | AS-010-C03/C04; D25/D30 | P12-S01-T013-VERIFY-004 |
| P12-S01-T013-AC-005 | Recognized direct public writes and CSV GET/HEAD/POST | DEMO_READ_ONLY/DEMO_EXPORT_DISABLED per D30; no preparation, accepted-operation, stock, session or private-data side effects; hidden buttons alone cannot pass | AS-010-C04/C06; FR-DEM-003; D30 | P12-S01-T013-VERIFY-005 |
| P12-S01-T013-AC-006 | Private-to-demo-to-private authority and current enforcement reviewed | Retired private callbacks/markers remain hidden and unconsumed in demo; real owner session is preserved, return uses current owner/CSRF before writes; host-edge claims remain qualified separately | AS-010-C05/C06; D07/D12/D25 | P12-S01-T013-VERIFY-006 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T013-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T013-AC-001; AS-010-C01/C02/C03; D13/D30 | Actual route matrix against normal server and isolated replica-set A/B/D; owned synthetic target | Exactly P12-S01-T013-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T013-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T013-AC-002; AS-011-C01–C05; AS-012-C01/C02; V31-12 | Real services/replica-set races with independent warehouse/source/control observations; owned synthetic target | Exactly P12-S01-T013-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T013-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T013-AC-003; AS-012-C03–C06; V31-05/12 | Normal reachable fixtures plus separately labeled pure-policy/anomaly vectors; owned synthetic target | Exactly P12-S01-T013-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T013-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T013-AC-004; AS-010-C03/C04; D25/D30 | Actual public API serialization and complete recursive property assertions; owned synthetic target | Exactly P12-S01-T013-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T013-VERIFY-005 — planned; use section 4 owner after actual script inspection | P12-S01-T013-AC-005; AS-010-C04/C06; FR-DEM-003; D30 | Direct normal HTTP calls with and without owner cookie plus independent database comparison; owned synthetic target | Exactly P12-S01-T013-AC-005 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T013-VERIFY-006 — planned; use section 4 owner after actual script inspection | P12-S01-T013-AC-006; AS-010-C05/C06; D07/D12/D25 | Reuse T012 real browser functional lifecycle proof; actual host/cache layers P13; owned synthetic target | Exactly P12-S01-T013-AC-006 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T013 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T013; evidence NONE RECORDED | Pass exact current server/functional boundary evidence to S02. Actual proxy/TLS/IP/cookie-host/cache behavior is still P13; local privacy or plan failures remain S01 defects. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T014

**Qualify report observations, filters and complete local CSV boundaries**

- [ ] P12-S01-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify independently computed current inventory/dashboard/report facts and complete authorized CSV bytes on the local normal server. Keep each response's observation boundary distinct from later pages/exports and from actual deployed transport.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: Provide stable exact filters/observations/CSV vectors to S02 workloads and full route/download qualification. Local bytes are required here; actual deployment transport remains P13.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-INV-001–FR-INV-003; FR-DSH-001/002; FR-REP-001–FR-REP-003; NFR-010/017; AS-013-C01–C07; V31-14; V34-14/15/22 | D17/D23/D28/D30; D31 report/CSV checkpoints; D34 F34-09/F34-10 and bounds | P12-S01-T014-AC-001 through P12-S01-T014-AC-006; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T006; P12-S01-T007; P12-S01-T009; P12-S01-T010; P12-S01-T011; P12-S01-T013 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T014 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/src/modules/ actual inventory, dashboard and reports owners; CSV preparation/admission utilities | Inspect current P10/P11 implementations and D30 exact route owners | Correct snapshot/filter/aggregation/byte/admission semantics | Frontend reads authoritative response observations |
| backend/tests/integration/ planned reports.csv-observations.test.ts; independent CSV parser fixtures | Planned named supplement; use actual owned replica set | Assert exact sets, independent expected sums and complete encoded bytes | No reuse of production aggregation as oracle |
| tests/e2e/ planned reports.functional-download.spec.ts; frontend report/filter consumers | Normal functional browser/server required | Observe filter URL/download/auth/unknown/error semantics | Full browser/AT/load qualification P12-S02; actual edge P13 |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Construct independent F34-09 incoming 7+2=9 plus stock, reservations, known-zero and transit facts; use DEC-019's corrected outstanding/closure rule rather than the obsolete partial-close example.
2. Check SKU and warehouse-pair low-stock bases/card grouping, inclusive thresholds and supported bin filters; bin filtering cannot redefine warehouse-level low-stock. Drill down to matching records.
3. Exercise canonical filters, sorting, pagination and response snapshot coherence while a writer commits. A subsequent page/export is a new observation; do not demand a cross-request frozen snapshot.
4. Use F34-10 exact twenty-six matching IDs, foreign/date/warehouse exclusions and pages twenty-five plus one. Full CSV from either page must contain the same authorized twenty-six matches, not page-sized rows.
5. Test workspace-local date boundaries including Kolkata December 3 UTC December 2 18:30 to December 3 18:30; New York March 8 2026 05:00 to March 9 04:00 (23h) and November 1 04:00 to November 2 05:00 (25h).
6. Read full local response bytes independently: UTF-8 BOM, exact header/order/comma/quotes/CRLF, formula-safe user text and text '-3' distinct from numeric -3; parse/import with an independent parser.
7. Exercise row counts zero/one/twenty-five/twenty-six/10,000/10,001 and encoded 10 MiB (10,485,760)/plus-one including BOM and escaping. Label unreachable legal-shape guard vectors as such.
8. Test rate/Retry-After, single preparation permit, snapshot/preparation budgets and cleanup on every local failure. After encoding and closed snapshot, recheck fresh session/workspace/Pro before headers; a prior downgrade discards attachment, already admitted response may finish.
9. Use actual current normal server limits; capture local complete bytes and functional download outcome. Keep actual uncompressed Content-Length/negotiation/proxy disconnect and deployed capacity assigned to P13.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T014-AC-001 | Independent stock/incoming/low-stock/dashboard facts and drilldowns | Known-zero, distinct SKU/pair/card granularity, incoming 9, transit exclusion and inclusive warehouse threshold agree with independent source facts and matching filtered views | AS-013-C01/C02/C03; F34-09 | P12-S01-T014-VERIFY-001 |
| P12-S01-T014-AC-002 | Writer overlap, filters, pages and timezone/DST boundaries | Each response is coherent; supported canonical filters/order/time windows match exact IDs; later requests may reflect new observation without mixed-response facts | AS-013-C02/C03/C04; D23/D30 | P12-S01-T014-VERIFY-002 |
| P12-S01-T014-AC-003 | Twenty-six matches and complete CSV requested from either page | Pages25+1 and full CSV 26 exclude foreign/date/warehouse records and preserve authorized exact set/order, no page-total substitution | AS-013-C04/C05; F34-10 | P12-S01-T014-VERIFY-003 |
| P12-S01-T014-AC-004 | Encoded text, formula vectors and exact row/byte limits | BOM/header/CRLF/quoting/import and formula safety exact; numeric signed values remain numeric; 10,000/10,001 and 10MiB/+1 correctly bounded without partial attachment | AS-013-C05/C06; D30 CSV contract | P12-S01-T014-VERIFY-004 |
| P12-S01-T014-AC-005 | Concurrent preparation, failures, session/Pro change after encoding | Limits/Retry-After and permits release; fresh final authority check after snapshot closure prevents unadmitted attachment after downgrade; admitted response may finish without business locks | AS-013-C06/C07; V31-14 | P12-S01-T014-VERIFY-005 |
| P12-S01-T014-AC-006 | Local download results and remaining transport scope reconciled | Successful local response has complete correct bytes; error has truthful non-attachment outcome. Actual edge uncompressed length/negotiation/disconnect and deployed performance remain explicit P13 work | AS-013-C05/C07; D35/D36 | P12-S01-T014-VERIFY-006 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T014-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T014-AC-001; AS-013-C01/C02/C03; F34-09 | Real read endpoints plus independent fixture facts; no production aggregate reused as oracle; owned synthetic target | Exactly P12-S01-T014-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T014-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T014-AC-002; AS-013-C02/C03/C04; D23/D30 | Normal replica-set reads and real filter consumer; exact independent UTC instants; owned synthetic target | Exactly P12-S01-T014-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T014-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T014-AC-003; AS-013-C04/C05; F34-10 | Actual local normal HTTP full bytes, independent row parser and browser download; owned synthetic target | Exactly P12-S01-T014-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T014-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T014-AC-004; AS-013-C05/C06; D30 CSV contract | Independent complete-byte/parser vectors; distinguish reachable datasets from pure guard vectors; owned synthetic target | Exactly P12-S01-T014-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T014-VERIFY-005 — planned; use section 4 owner after actual script inspection | P12-S01-T014-AC-005; AS-013-C06/C07; V31-14 | Real server controlled checkpoint/normal plan change and exact response/cleanup assertions; owned synthetic target | Exactly P12-S01-T014-AC-005 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T014-VERIFY-006 — planned; use section 4 owner after actual script inspection | P12-S01-T014-AC-006; AS-013-C05/C07; D35/D36 | Current functional browser/local HTTP proof; later host branches NOT RUN; owned synthetic target | Exactly P12-S01-T014-AC-006 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T014 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T014; evidence NONE RECORDED | Provide stable exact filters/observations/CSV vectors to S02 workloads and full route/download qualification. Local bytes are required here; actual deployment transport remains P13. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T015

**Qualify deterministic seed preservation and honest public captures**

- [ ] P12-S01-T015 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify the exact synthetic sample through normal posting invariants, complete rerun preservation and narrowly recoverable prefixes; verify public claims/captures against that same actual sample rather than fabricated evidence.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: Pass exact sample identity and honest captures to S02. Existing P11-S02/P11-S03 remain source owners; do not silently rewrite their evidence or certify restore/reset branches.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-SED-001/002; FR-INV-004; FR-PUB-001–FR-PUB-003; FR-DEM-001/002; NFR-015; AS-016-C01–C05; AS-017-C09–C14; V32-01–V32-12 applicable | D25/D32; D34 F34-11; D35/D36 restore-only carried branches | P12-S01-T015-AC-001 through P12-S01-T015-AC-005; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005; P12-S01-T006; P12-S01-T007; P12-S01-T008; P12-S01-T009; P12-S01-T010; P12-S01-T012; P12-S01-T013; P12-S01-T014 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T015 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| backend/src/ actual seed manifest/runner/descriptor and normal posting owners | Inspect actual P11-S02 producer and fixed sample identity | Correct frozen descriptors, prefix classification, no-op and preservation behavior | No startup repair/reset or alternate stock writer |
| backend/tests/integration/ planned seed.preservation-prefix.test.ts; actual D32 tests | Required safe synthetic DB only | Independent full sample/source/control/timestamp and prefix observations | No private credential logging or destructive private reset |
| frontend/public/images/screenshots/; actual landing/demo source; existing capture workflow | P11-S03 real producer required; files inspected, not generated by this plan | Verify three actual WebP screens and source/privacy provenance | Public content must match verified actual sample |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Build F34-11 in an owned synthetic target using D32 normal primitives. Independently enumerate thirty-four accepted operations, thirty physical movements, twenty-three actual balances and twenty-five active inventory rows.
2. Verify INR with two minor digits, Asia/Kolkata, Pro, Surat/Ahmedabad; low-stock six SKUs/seven pairs (Surat one/Ahmedabad six), receipt cards two (one/one), dispatch two (two/zero), incoming P02 Surat 15/P04 Ahmedabad 12 and distinct P06 transit5.
3. Capture all protected source/control/material timestamps before a complete rerun; require zero writes, no duplicate balances/movements/reservations/sources or owner/session creation. Owner/session counts in the pure sample remain zero.
4. Resume only recognized unchanged prefixes using the original complete frozen descriptor, compare-and-set and original keys. Exercise missing/hole/changed-prefix/outage failures with no repair/reset.
5. Preserve legitimate sample edits, private owner credentials/data, current plan/currency/history and accepted outcomes. An overwritten non-keyed final price can make a historic step unprovable: do not restore it to 2000 or certify unproved history.
6. Inspect fixed public binding/projections and landing network independence; no private /me/billing/dashboard/CSRF bootstrap from static landing. Explicit owner/login bootstrap remains permitted.
7. Verify actual WebP dashboard, warehouse inventory and sales/picking or shipment captures from the same verified sample with route, generated/source identity, revision/manifest/date/viewport/scope, redaction and accurate alt/caption; reject mock/AI/repaint/placeholder claims.
8. Retain exact seed/export/restore separation. Actual restored session/accepted-tail/recovery, custody and explicitly authorized reset belong to P13; do not execute them while qualifying the seed.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T015-AC-001 | Independent complete sample after normal posting | D32 exact source/identity counts34/30/23/25 and every named card/warehouse/incoming/transit fact match; pure demo owner/session counts zero; no direct stock shortcut | AS-016-C01; F34-11; V32-01–V32-03 | P12-S01-T015-VERIFY-001 |
| P12-S01-T015-AC-002 | Complete rerun and recognized unchanged prefixes | Complete rerun zero writes including controls/timestamps; legal prefix resumes only original frozen intent/CAS/keys without duplicate effects | AS-016-C02/C03; V32-04/05 | P12-S01-T015-VERIFY-002 |
| P12-S01-T015-AC-003 | Legitimate edits/private data/unprovable overwritten metadata | Existing credentials/plan/currency/history/user edits preserved; unsafe/hole/changed/outage/unprovable states stop without certification, reset or restoring historic non-keyed values | AS-016-C03/C04/C05; D32 | P12-S01-T015-VERIFY-003 |
| P12-S01-T015-AC-004 | Public landing and sample network/data independence | Static public page has no private operational/bootstrap dependency, current read-only demo binding/redactions hold and no seed/reset/repair route appears | AS-017-C09/C10/C11; D25/D30 | P12-S01-T015-VERIFY-004 |
| P12-S01-T015-AC-005 | Three claimed application WebP captures and restored-scope claims | Actual same verified sample screens/context/alt/caption/privacy/source identity demonstrable; no synthetic mock evidence; images do not establish seed/API/restore success | AS-017-C12/C13/C14; D25; D36 | P12-S01-T015-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T015-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T015-AC-001; AS-016-C01; F34-11; V32-01–V32-03 | Owned normal seed/replica-set plus independent literal manifest/source observations; owned synthetic target | Exactly P12-S01-T015-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T015-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T015-AC-002; AS-016-C02/C03; V32-04/05 | Independent before/after full protected set; real normal runner with safe prefix fault seam; owned synthetic target | Exactly P12-S01-T015-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T015-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T015-AC-003; AS-016-C03/C04/C05; D32 | Owned synthetic edited/prefix/anomaly fixtures, no private destructive target; owned synthetic target | Exactly P12-S01-T015-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T015-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T015-AC-004; AS-017-C09/C10/C11; D25/D30 | Actual normal public browser/network and direct server observations; owned synthetic target | Exactly P12-S01-T015-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T015-VERIFY-005 — planned; use section 4 owner after actual script inspection | P12-S01-T015-AC-005; AS-017-C12/C13/C14; D25; D36 | Actual capture provenance/content review and current functional browser; full visual/AT S02, restore P13; owned synthetic target | Exactly P12-S01-T015-AC-005 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T015 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T015; evidence NONE RECORDED | Pass exact sample identity and honest captures to S02. Existing P11-S02/P11-S03 remain source owners; do not silently rewrite their evidence or certify restore/reset branches. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T016

**Qualify current build boundaries, runtime limits and private diagnostics**

- [ ] P12-S01-T016 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Qualify the current executable/type/module graph, ingress/egress limits and redacted diagnostics for the integrated candidate. Keep behavioral timing checks distinct from S02 representative workload measurements and P13 host/native guarantees.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: Supply real candidate build/runtime checks to S02 and actual-target prerequisites to P13. A local build or source review cannot qualify native Linux, TLS/proxy or recoverable backup.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| NFR-005/009/011/012/013/014/016/018; AS-018-C01–C07; V33-01–V33-08; V34-02/22/23/24 | D03/D04/D13/D29/D30/D31/D33/D34; D35 local-versus-host boundaries; DEC-020 actual local toolchain variance | P12-S01-T016-AC-001 through P12-S01-T016-AC-004; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T011; P12-S01-T012; P12-S01-T013; P12-S01-T014 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T016 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| Actual root/backend/frontend/contracts manifests, lockfile, tsconfig, build exports and scripts | Inspect actual files/scripts before selecting checks | Fix task-related strict/build/module graph and runtime boundary defects | No package-manager replacement or speculative services |
| backend/tests/ actual HTTP/runtime/shutdown/diagnostics suites; planned current.boundaries.test.ts | Reuse valid existing scope and add only meaningful missing assertions | Inspect exact limits, deadline/permit cleanup and redaction | Native Linux/host process/proxy qualification remains P13 |
| Actual CI/build/runtime source and existing diagnostic/evidence owners | No new CI/deployment infrastructure authorized by this document | Make logs/errors preserve useful safe correlation without private data | Source graph/static assertions do not prove deployment |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Read actual manifests/lockfile and D33 current checks; identify existing strict type/build/lint/package export tasks rather than inventing runnable script names.
2. Verify production built contracts and browser/server dependency boundaries, no backend-only or secret modules in client graph, no duplicate protocol/posting implementation or source-only export assumption.
3. Exercise exact current ingress/egress limits: JSON 262144 bytes/depth12/query32/target4096, response 2097152 bytes/BSON 1048576 bytes, limiter8192keys; distinguish legitimate normal payloads from separately labeled boundary guards.
4. Verify read DB 5s/lookup 2s, transaction body 8s/response 15s, CSV snapshot5s/preparation10s and client read 8s/lookup 5s/mutation 20s/export 60s from owning specifications. Timeout/abort is not original no-effect proof.
5. Assert local admission/response/deadline failure releases snapshots/sessions/permits/streams and retains truthful unknown classification and original identity. Do not replace real failure with a mocked return.
6. Inspect diagnostic success/failure/redaction output for cookies/session/CSRF/password/hash/private contact/payload/key/digest leaks, while safe task/request/correlation context remains usable.
7. Fix current bounded defects, rerun affected checks within explicit scope, record actual platform/version/layer. No unsupported index-only capacity claim or fabricated timing/SLA.
8. Carry native Linux/actual target installation/startup/proxy/TLS/cookie/cache/security and deployment/restore branches precisely to P13, full measured workloads/browser/AT to S02.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T016-AC-001 | Actual strict/type/build/package exports and dependency graph | Current candidate builds with real package exports; client cannot import server/secrets; contracts have one authoritative representation and source layout boundaries hold | AS-018-C01; V33-01–V33-08; V34-02 | P12-S01-T016-VERIFY-001 |
| P12-S01-T016-AC-002 | Normal and exact limit/deadline boundary requests | Documented ingress/egress/limiter/body/response/client budgets enforced with bounded truthful errors, no silent truncation or unsupported new limits | AS-018-C01/C04; D30/D31/D34 | P12-S01-T016-VERIFY-002 |
| P12-S01-T016-AC-003 | Deadline/admission/failure/abort paths and accepted ambiguity | Owned sessions/snapshots/permits/streams cleaned; no resource leak or forced duplicate intent; timeout never falsely proves rollback | AS-005-C02/C07; AS-018-C04; P12-V24 | P12-S01-T016-VERIFY-003 |
| P12-S01-T016-AC-004 | Logs, errors, built client assets and scope review | No private credentials/session/contact/payload/operation key/digest leakage; useful safe context retained; actual platform scope and every native/host/restore branch remain truthful | AS-018-C01/C02/C03/C05/C06/C07; D13/D35/D36 | P12-S01-T016-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T016-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T016-AC-001; AS-018-C01; V33-01–V33-08; V34-02 | Actual script inspection plus explicitly requested current type/build/static checks; owned synthetic target | Exactly P12-S01-T016-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T016-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T016-AC-002; AS-018-C01/C04; D30/D31/D34 | Normal HTTP/runtime fixtures plus explicitly labeled pure guard vectors; owned synthetic target | Exactly P12-S01-T016-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T016-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T016-AC-003; AS-005-C02/C07; AS-018-C04; P12-V24 | Real current server/client/fault observations; representative timing measurement S02; owned synthetic target | Exactly P12-S01-T016-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T016-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T016-AC-004; AS-018-C01/C02/C03/C05/C06/C07; D13/D35/D36 | Current diagnostic/asset review; exact unqualified P13 branches recorded separately; owned synthetic target | Exactly P12-S01-T016-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T016 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T016; evidence NONE RECORDED | Supply real candidate build/runtime checks to S02 and actual-target prerequisites to P13. A local build or source review cannot qualify native Linux, TLS/proxy or recoverable backup. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T017

**Reconcile independent conservation oracles and close current defects**

- [ ] P12-S01-T017 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Review cross-workflow candidate facts independently, preserve failure history and fix current-scope defects through their normal owning modules. Reuse valid unchanged evidence; rerun only affected assertions and required integrated exits.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: Pass a coherent current S01 candidate and exact unresolved branch list to T018/S02. Current product-safety defects cannot be relabeled generic P13 work.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| BR-001–BR-027; NFR-005/007/008; AS-001-C01–C07; AS-002–AS-016 applicable; V31/V32/V34 exact current branches | D17–D25/D29–D32/D34; parent P12-V01–P12-V20/P12-V24–P12-V26 | P12-S01-T017-AC-001 through P12-S01-T017-AC-004; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005; P12-S01-T006; P12-S01-T007; P12-S01-T008; P12-S01-T009; P12-S01-T010; P12-S01-T011; P12-S01-T012; P12-S01-T013; P12-S01-T014; P12-S01-T015; P12-S01-T016 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T017 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| Actual owning backend/frontend/contracts modules and corresponding task suites T002–T016 | Use the actual candidate revision and recorded contexts | Fix bounded defects in the normal owner, including affected UI/API consumers | No direct database reconciliation writer or competing stock service |
| backend/tests/integration/ planned workflow.conservation.test.ts; existing integrated workflow suite | Independent literal/source-event oracle required | Compare per-product physical+transit, reservation/source/accounting facts | Do not add unlike product units or claim monetary valuation |
| Existing Evidence/ records and sprint/phase/traceability owners | Only under explicit qualification/reconciliation authorization | Preserve FAIL/fix/rerun linkage and unchanged valid contexts | Current authoring creates none of these records |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Select exact coherent candidate/source dataset and independent expected facts. Keep F34-01 no-opening proposal, F34-11 complete sample and workload datasets separate.
2. Reconcile every product's H/R/A, active reservation commitments and document line ordered/received/closed/shipped/count/transfer facts using direct source-event assertions and the exact movement contract.
3. Prove per-product physical plus in-transit conservation under receipt/shipment/adjustment contributions; picks/releases/remainder closure cannot create physical movements, transfer legs cannot double count.
4. Verify all accepted identity/source/effect links and immutable movement/audit/snapshot facts, including zero count and other nonphysical accepted actions; report pagination/totals are not an independent full oracle.
5. Classify normal reachable states, deliberately introduced invariant anomalies and pure policy vectors honestly. A detected anomaly is a safe denial/diagnostic case, never permission for silent repair.
6. Record precise current failures with owning task/contract/consumer and affected checks. Fix through normal modules, preserve original FAIL and candidate context, then rerun relevant failed/affected assertions.
7. Reconcile current results after fixes against the same revision/change context; invalidate stale evidence only where impacted, avoiding repeated unrelated full-suite runs.
8. Keep missing browser/AT/host qualification visible with actual later owners; it neither passes this current assertion nor blocks otherwise authorized feature development.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T017-AC-001 | Independent normal integrated sources and per-product balance/reservation facts | H/R/A and live order/receipt/transfer/count progress agree with exact source and immutable events; no negative/orphan/double effect or page-total oracle | AS-001-C01–C07; D17/D31/D34 | P12-S01-T017-VERIFY-001 |
| P12-S01-T017-AC-002 | Physical+transit conservation and nonphysical actions | Per-product receipts/shipments/adjustments explain physical+transit deltas; transfer5 neither lost nor doubled; pick/release/close/zero count have no physical movement | AS-006-C01–C06; AS-007-C01–C06; AS-008-C01–C06 | P12-S01-T017-VERIFY-002 |
| P12-S01-T017-AC-003 | Identity/history consistency and intentionally invalid fixtures | Accepted source/result/effect identities and snapshots immutable; exact zero/nonphysical acceptance remains traceable; anomaly cases deny/report without direct patch/reset | AS-005-C01–C08; AS-009-C01–C06; D29/D31 | P12-S01-T017-VERIFY-003 |
| P12-S01-T017-AC-004 | A current defect fixed and impacted evidence reconsidered | Normal owner and affected consumers corrected; original FAIL retained, affected checks rerun on identified candidate; unchanged valid evidence reused and later gaps explicit | AS-018-C01/C07; V34-24; P12-V26 | P12-S01-T017-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T017-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T017-AC-001; AS-001-C01–C07; D17/D31/D34 | Independent full normal source/balance/reservation/movement observations on owned replica set; owned synthetic target | Exactly P12-S01-T017-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T017-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T017-AC-002; AS-006-C01–C06; AS-007-C01–C06; AS-008-C01–C06 | Literal independent event contributions, no mixed-product-unit totals; owned synthetic target | Exactly P12-S01-T017-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T017-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T017-AC-003; AS-005-C01–C08; AS-009-C01–C06; D29/D31 | Independent accepted/source/audit link oracle; labeled anomaly vectors separate; owned synthetic target | Exactly P12-S01-T017-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T017-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T017-AC-004; AS-018-C01/C07; V34-24; P12-V26 | Actual scoped fix/review/rerun records only when executed; no authoring PASS; owned synthetic target | Exactly P12-S01-T017-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T017 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T017; evidence NONE RECORDED | Pass a coherent current S01 candidate and exact unresolved branch list to T018/S02. Current product-safety defects cannot be relabeled generic P13 work. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.

### P12-S01-T018

**Bind forward and reverse traceability and hand off exact remaining scope**

- [ ] P12-S01-T018 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status / owner | NOT STARTED / Unassigned |
| Branch/worktree/change context | NONE RECORDED for task execution |
| Required verification / evidence | NOT RUN / NONE RECORDED |
| Blocking condition | No executing task assessed; verify dependencies before action |

#### 1. Objective and scope

Reconcile the explicitly requested S01 qualification at exact child/branch level, preserving current evidence context and precise later ownership. Do not globally close requirements, phase or release from a local suite result.

Scope includes the real normal service and affected API/UI consumer, not an alternate test-only implementation. Later boundary: S01 completion earns only its defined contribution. S02 planned exact filename remains the next primary consumer, then P13 under its real gates; no global phase/release completion is inferred.

#### 2. Exact requirements and contracts

| Existing requirement / child / procedure references | Exact owner | Current contribution / local acceptance | Remaining owner |
| --- | --- | --- | --- |
| All existing FR/BR/NFR; AS-001-C01–AS-018-C07 enumerated by family; V31–V36 owned branches; P12-V01–P12-V26 | D37; D34–D36; implementation master/schedule/protocol/Evidence guide; parent phase exits; current root AGENTS | P12-S01-T018-AC-001 through P12-S01-T018-AC-005; independently split below | Exact later scope in section 9; no whole-family PASS |

Read the named sections and current source before editing. D29/D30/D31 remain storage/wire/consistency authority; this task does not invent enums, endpoints, allocation or retry rules. Section 6 attaches the exact independent branch references to each assertion.

#### 3. Dependencies and readiness

| Producer / capability | Stage | Required observable capability | Actual proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment and root AGENTS §3 | Entry | Explicitly requested qualification/evidence/reconciliation for these procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no extra approval for already authorized work |
| P11-S01 + P11-S03 | Entry | Actual integrated producers required by the selected procedure; central hard predecessor pair | NONE RECORDED for S01 | Inspect source and earned producer context, not planning checkboxes | Missing external atomic binding stays UNBOUND |
| P12-S01-T001; P12-S01-T002; P12-S01-T003; P12-S01-T004; P12-S01-T005; P12-S01-T006; P12-S01-T007; P12-S01-T008; P12-S01-T009; P12-S01-T010; P12-S01-T011; P12-S01-T012; P12-S01-T013; P12-S01-T014; P12-S01-T015; P12-S01-T016; P12-S01-T017 | Entry | Consumed capability of each listed task at the scope in the task index; inspect valid evidence on unchanged candidate | NOT RUN | A lower task number is not readiness; no self-dependency | Resolve missing consumed capability or continue independent authorized work |
| Run-owned target and selected normal services | Before action | Owned synthetic DB/app/session/ports, installed constraints, bounded event synchronization and settled cleanup | NONE RECORDED | No private/deployed fallback or unsafe destructive prefix cleanup | Prove ownership before any setup/fault/cleanup |
| P12-S01-T018 local AC/VERIFY | Exit | All local assertions pass at required actual layer; failed/affected checks rerun and exact requested records agree | NOT RUN | Earned output, never a future-success entry condition | Preserve FAIL/NOT RUN and precise later scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or planned availability | Required change / responsibility | Consumer / boundary |
| --- | --- | --- | --- |
| This sprint and existing parent phase/control records; Documents/37_Requirements_Traceability_Matrix.md | Task definitions now; runtime reconciliation only on later explicit request | Bind each exact task/AC/VERIFY/assertion to real current evidence and remaining owner | No control-file edit authorized by authoring this file |
| Existing Documents/Implementation/Evidence/ and its README.md | No evidence generated by this request | Record revision/date/environment/procedure/assertion/result/limitations without secrets | No duplicate tracker or placeholder evidence |
| Planned P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md; planned P13 sprint owners from master | Known sprint locators; absent atomic tasks remain UNBOUND | Transfer exact remaining current browser/AT/workload/final review and actual host/recovery branches | Do not create sibling sprint or assume a future result |

Resolve intended paths against [04](../../04_Project_Structure.md), [33](../../33_Development_and_Agent_Coding_Standards.md) and actual source. Planned test filenames are suggestions, not claims that a suite/script exists. Reuse current owners; preserve unrelated changes.

#### 5. Ordered implementation steps

1. Enumerate all 102 existing requirements (57FR/27BR/18NFR), all 114 AS children in18 families and all 95 V31–V36 checks with their actual branch granularity. Confirm IDs in current owning documents, not a stale cached binding.
2. Build forward requirement→child→normal implementation→this task/AC/VERIFY→actual procedure/evidence and reverse evidence/assertion→child/requirement links using D37's existing schema.
3. Classify current S01 PASS/FAIL/NOT RUN at exact recorded candidate/layer and later S02/P13 branches separately. A V family, mock, snapshot or passing helper cannot close all children.
4. Recheck required S01 local exits and parent contribution; separate current source correctness/real replica races/browser recovery/full local CSV from S02 full route/native Windows/engine/NVDA/style/workload/final-candidate qualification.
5. Carry actual TLS/proxy/IP/cookie/cache/native Linux/deployed transport/capacity/custody/backup/restore/session/accepted-tail/migration/rollback/release branches to exact P13 planned owner; missing external atomic IDs stay UNBOUND.
6. Under explicit reconciliation scope update only existing owning task/phase/D37/progress/handoff/blocker/decision/evidence records actually affected. Preserve concurrent work, limitations and valid evidence. Do not reintroduce default test/evidence cadence for ordinary feature coding.
7. Inspect actual Git branch/status; when later authorized implementation tasks or tightly coupled slices really complete, apply root task-wise local commit policy. Merge an actually completed authorized phase into main with merge commit under root workflow; no PR/push/force/delete inferred. This authoring completes no implementation task and makes no commit/merge.
8. Produce exact resumable handoff: candidate, producer contexts, current results, remaining criteria/owner/dependency/action, S02 planned filename and open P13 branches. Missing qualification remains open without stopping independent development.

No direct balance/history patch, duplicate posting engine, production test route/failpoint or weakened assertion may substitute for the normal protected workflow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / no-effect boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S01-T018-AC-001 | Current existing identifiers and forward/reverse branch enumeration | All 102 requirements/114 children/95 verification checks accounted for by exact current contribution or explicit remaining owner; no fabricated external task ID, unbound item silently passed or family-only closure | D37; P12-V01/P12-V26 | P12-S01-T018-VERIFY-001 |
| P12-S01-T018-AC-002 | Evidence-to-candidate/context and requirement-to-assertion review | Every claimed current PASS has real required layer, revision/change context, date, procedure, independent assertion/result/limitations; stale/failing/unrun branches visible and secrets omitted | AS-018-C01/C07; V34-24; D37 | P12-S01-T018-VERIFY-002 |
| P12-S01-T018-AC-003 | S01 local exits and S02 current qualification scope | Required S01 functional/replica/current security/report/seed/build contributions pass before S01 DONE; all-route/browser/AT/workload/final candidate remain exact S02 owner, not waived or self-required before handoff | AS-017-C01–C14; AS-018-C01/C04/C07; parent phase | P12-S01-T018-VERIFY-003 |
| P12-S01-T018-AC-004 | P13 actual-target/recovery/custody/release branches | Every applicable D35/D36/V31-17/V32-12 branch retains precise future procedure/target/owner/state; no local mock/single-member/capture result claims host/election/backup/restore/release success | AS-018-C02–C07; D35/D36 | P12-S01-T018-VERIFY-004 |
| P12-S01-T018-AC-005 | Existing records, current mode and future Git handoff | States/checkboxes/traceability agree only for real scoped work; development-first mode and ordinary missing-lane continuation preserved; no authoring side-effect files/tests/commit/merge | Current root AGENTS; D37; protocol subject to root precedence | P12-S01-T018-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, rendered button, equal final balance or passing helper is not full acceptance.

#### 7. Verification plan and actual results

| Procedure / intended location | AC / existing references | Independent oracle and safe layer | Expected assertion | Result | Evidence / context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S01-T018-VERIFY-001 — planned; use section 4 owner after actual script inspection | P12-S01-T018-AC-001; D37; P12-V01/P12-V26 | Actual identifier comparison and branch-aware traceability review; owned synthetic target | Exactly P12-S01-T018-AC-001 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T018-VERIFY-002 — planned; use section 4 owner after actual script inspection | P12-S01-T018-AC-002; AS-018-C01/C07; V34-24; D37 | Independent evidence/content review, not an application test exit alone; owned synthetic target | Exactly P12-S01-T018-AC-002 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T018-VERIFY-003 — planned; use section 4 owner after actual script inspection | P12-S01-T018-AC-003; AS-017-C01–C14; AS-018-C01/C04/C07; parent phase | Current task/integration exit reconciliation with explicit supporting versus primary scope; owned synthetic target | Exactly P12-S01-T018-AC-003 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T018-VERIFY-004 — planned; use section 4 owner after actual script inspection | P12-S01-T018-AC-004; AS-018-C02–C07; D35/D36 | Branch-by-branch handoff review; actual later procedures remain NOT RUN; owned synthetic target | Exactly P12-S01-T018-AC-004 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |
| P12-S01-T018-VERIFY-005 — planned; use section 4 owner after actual script inspection | P12-S01-T018-AC-005; Current root AGENTS; D37; protocol subject to root precedence | Content/path/status review now; record/Git execution only on later actual authorized implementation; owned synthetic target | Exactly P12-S01-T018-AC-005 including its negative/no-effect and identity boundary | NOT RUN | NONE RECORDED | Execute only within explicit qualification scope; retain exact candidate/layer/date and later section 9 boundary |

Use D34's exact fixtures and independent literal/source oracles. Real replica-set assertions require actual overlap/transactions/faults; mocks cannot establish them. Keep independent normal positive setup, labeled anomaly/policy/encoder guard vectors and actual native/host procedures distinct. Tests deliberately proving an unknown outcome cannot claim the original intent rolled back. Record actual platform/procedure/expected/actual/limitation and preserve FAIL/fix/rerun history.

#### 8. Required record updates

| Owning record | Trigger / required update | Actual association to bind | Initial state / limit |
| --- | --- | --- | --- |
| This task, sprint and parent phase | Explicitly requested qualification/reconciliation: actual state, check results, failed/fixed/rerun and earned contribution | Exact AC/VERIFY plus candidate/date/environment/procedure/assertion/result | NOT STARTED; NOT RUN; NONE RECORDED |
| Existing D37, PROGRESS, HANDOFF, BLOCKERS, DECISIONS and Evidence/ owners | Only assigned actual affected records; retain valid unchanged evidence and precise later branches | Forward/reverse requirement/child/procedure/source/evidence bindings under existing schema | No sibling/control/evidence file changed by authoring |
| Normal source/contract owner and root Git task rule | Fix defects at real owner and affected consumers; future local commits only for actually completed authorized implementation | Reviewed fix and affected check context; no unrelated staging or remote action | No implementation task/phase completed or commit/merge by this request |

Root development-first mode overrides routine template cadence: ordinary feature coding does not automatically run these checks, create evidence or close records. Required unrun qualification remains open; missing browser/AT/host lanes do not stop independent feature development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed procedure/change | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Plan authoring only | No task execution | P12-S01-T018 local assertions | Future procedure defined; no runtime observation | NOT RUN | NONE RECORDED; inspect actual dependencies before execution |

| Receiving owner / remaining step | Earned state | Exact evidence/dependency | Remaining unqualified boundary | Next action |
| --- | --- | --- | --- | --- |
| Next executing owner; then named downstream consumer | Unassigned; NOT STARTED | P12-S01-T018; evidence NONE RECORDED | S01 completion earns only its defined contribution. S02 planned exact filename remains the next primary consumer, then P13 under its real gates; no global phase/release completion is inferred. | Bind actual earned scope and exact remaining owner after execution; absent external atomic IDs stay UNBOUND |

Check the single canonical task checkbox only after this task's actual implementation, required acceptance/checks, real evidence and assigned records agree. Local completion does not close whole requirements, phase or release. Keep secrets, session/CSRF material, private payloads and raw operation keys/digests out of ordinary records.


## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P12-S01-INT-001 — execution scope, real producer and full coverage route | P12-V01; AGENTS §3; master§7.13; AS-018-C07; V33-01/V33-08; P12 entry/gates; P12-S01-T001; P12-S01-T018 | Inspect current actual assignment/root mode, code/branch/writer, P11-S01/S03 product/public interfaces/sample/captures and D37 forward/reverse child/procedure bindings. Layer: Read-only source/contracts/records followed by assigned actual targets | Explicit qualification scope/usable real producers and safe procedure targets established; all 102 requirements/114 children have exact current/later branches, not plan/test-count/line-coverage PASS | NOT RUN | NONE RECORDED. No auto suite/evidence cadence in ordinary feature work; unavailable tooling leaves qualification open while development continues |
| P12-S01-INT-002 — strict wire, numeric and canonical input/output | P12-V02; AS-002-C03; AS-005-C03; AS-010; AS-015-C04; V31-15; V34-01; F34-12; P12-S01-T002 | Expand every D30 endpoint/family/method/schema/status/media/header/query/meta/problem and independent scalar/null/Long/decimal/string/Unicode/duplicate JSON member/golden157-byte intent vectors. Layer: Vitest independent literal bytes/values + raw HTTP/Supertest/real BSON at owned target | Exact bounded whole units/minor money/revisions/identity/arrays/canonical digest/finite responses; rejects invalid/foreign/extra values without effect/echo, distinct transport versus domain boundaries | NOT RUN | NONE RECORDED. No lossy Number/Extended JSON or same production normalizer as both actual and sole expected oracle; actual edge parser remains separate |
| P12-S01-INT-003 — real constraints, stored identities and architecture | P12-V03; AS-009; AS-015; AS-018-C01/C06; V31-09/11/15/17 local; V33-02/03/06; V34-02/05/06; P12-S01-T002; P12-S01-T004; P12-S01-T016 | Inspect actual named D29 validators/index options/partial/TTL and raw BSON; normal positive services plus labeled negative schema/duplicate/parent/provenance/embedded identity cases. Layer: Owned real replica installed metadata/constraints and source/import/consumer review | Canonical workspace/product/bin/source/effect/event/seed uniqueness and valid types/nulls/bounds; no history TTL or administrator-tamper-proof schema fiction, genuine controls and single module owners | NOT RUN | NONE RECORDED. Do not bypass validators for a positive fixture, reset revisions or repair index/history to make tests green |
| P12-S01-INT-004 — proposal and purchasing integration | P12-V04; AS-001-C01–C07; AS-002-C01–C06; V31-01/04; V34-08/13/21; F34-01/04; P12-S01-T006; P12-S01-T017 | Normal no-opening proposal path plus independent PO remaining 40 valid 40/invalid 41, inactive/foreign/wrong-bin, partial/multiline/close/cancel/issue-edit source branches. Layer: Real API/domain/replica and actual browser proposal/source path with literal intermediate/final oracles | Exact H29/R0/A29/open0 and only3 physical contributions for proposal; real partial receipts/progress/costs/placements/history/faults/order bounds, no overreceive/received cancellation/closure movement | NOT RUN | NONE RECORDED. No reinterpretation of Draft/Cancelled open receivable or competing partial-close fixture; S02 full UX matrix separate |
| P12-S01-INT-005 — whole-order reservation and complete candidate policy | P12-V05; AS-003-C01–C04; AS-004-C01–C03; V31-02/03; V34-09/13/21; F34-02/03; P12-S01-T007; P12-S01-T011 | Normal complete one-warehouse SOs with shortages/greedy ordered candidates, last-unit competitor/dispatch and earlier-bin/stock phantom changes. Layer: Real separate-session normal services/replica/API and independent expected allocation IDs/stock | Whole source reserves exact own allocations or stays Draft with all unchanged; current full greedy plan/revisions revalidated, no partial/other-warehouse/frozen submitted-bin-only fallback | NOT RUN | NONE RECORDED. Sufficiency/complexity/stale/shortage must use actual original reviewed input; no auto rebase or raw fake commitments |
| P12-S01-INT-006 — pick, full shipment and cancellation ownership | P12-V06; AS-006-C01–C06; V31-07; V34-10/21; F34-02; P12-S01-T008; P12-S01-T011 | Normal O1 reserve4/O2 reserve2 from H10, independent pick/cancel/full-ship/terminal and ship-versus-Picked-cancel branches. Layer: Actual real normal source/reservation/shipment/event/physical projections plus API/browser review | Pick no H/R effect; cancel only O1→H10/R2/A8, full ship→H6/R2/A4; exact matching consumed/released sets and full original-bin return acknowledgements, no pseudo physical pick/return | NOT RUN | NONE RECORDED. No partial shipment/split/returns feature or other-order consumption; original accepted replay separate from new terminal denial |
| P12-S01-INT-007 — two-step transfer conservation and restrictions | P12-V07; AS-007-C01–C06; V31-08; V34-11/16/21; F34-05; P12-S01-T009; P12-S01-T011 | Real Pro sourceH12/R2,destH3 transfer5, source/destination bins/current state, full dispatch/full receive/replay/Draft cancel/foreign/archive/Starter cases. Layer: Actual normal service/API/replica with independent per-product source/leg/bin arithmetic | Source7/R2 with transit5/dest3 then dest8/transit0; total product physical+transit15 conserved, exact opposite legs once, no transit spend/partial intake/after-dispatch cancellation | NOT RUN | NONE RECORDED. Historical terminal links retained; equivalent current Pro/Starter negatives isolate factors without illegal warehouse archive fixture |
| P12-S01-INT-008 — count freshness, floor, generation and durable zero | P12-V08; AS-008-C01–C06; V31-09/10; V34-12/13/21; F34-06; P12-S01-T010; P12-S01-T011 | Normal H10/R4 count 9/floor3/zero 10 plus blank/reason/range/multi-line/absent tuple/reserved-only/away-back/recount/source-edit/post/cancel races. Layer: Real normal capture/review/post services, raw source/accepted/balance snapshots and independent effects | Fresh count 9→H9/R4/A5 and one−1; below floor rejects with authorized orders; any relevant revision change stale, recount clears generation/entries/review; zero post real freshness/no movement | NOT RUN | NONE RECORDED. Equal H does not imply fresh; no frozen revision reset, zero movement or fake count-owned reservation |
| P12-S01-INT-009 — master/archive, exact money and currency/use boundary | P12-V09; AS-009-C01–C06; AS-015-C01–C06; V31-11/12/15; V34-04/05/06/13/21; F34-07/08/12; P12-S01-T004; P12-S01-T005; P12-S01-T011 | Normal master/contact/address/location/source edits/archives, saved 1250 later 1500, first reference/unit lock and currency-versus monetary data/first-post/zero-count cases. Layer: Real API/replica/master/source current services with independent money/BSON/actor/source expectations | History/snapshots/amounts/currency unchanged by default/party edits; all stock/reservation/open-source/child/use blockers and genuine controls prevent orphan archive/unit edit; whole settings atomic, zero/Draft/archive monetary data guards and permanent lock exact | NOT RUN | NONE RECORDED. No new restore/activation/code reuse, global orders-complete downgrade or currency conversion/repricing/unlock rule |
| P12-S01-INT-010 — complete critical overlap and ordering matrix | P12-V10; AS-002-C04; AS-004; AS-006-C06; AS-008; AS-009-C06; AS-011-C04/C05; AS-012-C05; AS-015-C03; V31-02–V31-12; V34-21; P12-S01-T011 | D34 §9.1 participating writers: candidate/stock, receipt/terminal, pick/ship/cancel, transfer/count, opening/tuple, master/archive/unit, currency/plan/warehouse and current access. Layer: Owned real replica, normal producers, deterministic safe barriers and independent allowed-state projections | Both legal serial orders and true pre-exclusive-fence overlap observed using separate sessions; ≥10 fresh critical variation runs, original reviewed revision preserved; final source/stock/control/evidence valid with at most legal winner | NOT RUN | NONE RECORDED. Never wait both transactions past correctly exclusive gate; impossible otherwise-valid downgrade/newtransfer and unfinished-only inputs labeled policy/anomaly, not normal integration PASS |
| P12-S01-INT-011 — all applicable write-boundary aborts | P12-V11; AS-002-C05; AS-004-C02; AS-008-C06; BR-021; V31-01; V34-21; P12-S01-T011 | Inject after actual first/later balance-reservation/source/receipt-shipment/movement-event/accepted/use-currency-control writes and before commit per affected normal action. Layer: Real normal transactions/replica with injected isolated hooks and complete independent before-after state | Definite failed attempt rolls back all its partial records/quantities/revisions/locks/control/effects while prior accepted history remains; no manual tentative delete/repair, first-post and zero-count paths covered | NOT RUN | NONE RECORDED. Hooks never public/production; optional log/refresh failure after known acceptance preserves accepted outcome, not rollback |
| P12-S01-INT-012 — real driver, commit/response ambiguity and topology scope | P12-V12; AS-005-C02/C07/C08; V31-06/17; V34-21; V35-09 current/actual-target split; P12-S01-T011; P12-S01-T012; P12-S01-T016 | Observe bounded runner fresh-body versus commit calls; invoke actual majority commit then suppress acknowledgment, separate network/process restart, delayed/pending/absent majority evidence; isolated multi-member only for election claims. Layer: Owned real driver/replica/API/transport/process targets, actual majoritarian evidence and observed attempt/transaction identity | Original intent on permitted fresh body, commit-only retry same transaction on ambiguity, no deadline reset/new scheduling beyond owner budgets; accepted effect once or honest unknown. Exact injected seam distinguished from packet/election guarantee | NOT RUN | NONE RECORDED. Single-member does not pass step-down/majority survival. Actual-target V35-09/claimed multi-member branch remains explicit P13 owner if not current qualified scope, never implicit PASS |
| P12-S01-INT-013 — all accepted actions, unique source and authorized replay | P12-V13; AS-005-C01/C03/C04; AS-012-C04; V31-05/09/13; V34-01/19/21; P12-S01-T012; P12-S01-T013 | Every 12 public K actions plus internal opening incl issue/pick/cancel/closure/zero, overlap/restart/old-revision/current source advance/legal downgrade, modified meaningful payload/source/order/key and private foreign lookup. Layer: Normal real services/API/majority accepted lookup and frozen exact replay, independent material/control/effect projections | One immutable accepted result/effect, exact original data/IDs before new-action revision/Pro/master/state gates, conflicts/fresh-key source repeats deny; genuine new receipts allowed current bounds; no pending/failed/expiring ledger | NOT RUN | NONE RECORDED. Aborted provisional fence requires fresh majority reconfirmation; operation key never URL/ordinary evidence, absent result not failed original proof |
| P12-S01-INT-014 — actual browser outcome, markers and access epochs | P12-V14; AS-005-C02/C05–C08; AS-010-C05/C06; AS-017-C07/C08/C14; V31-16; V34-19; F34-14; P12-S01-T012 | Real committed suppressed response and definite/pre-dispatch/refresh-failure/unknown branches; marker-before-dispatch20-entry/2KiB, storage bad/full/unavailable, four 1/2/4/8-second read inspections, reload/relogin/demo/tabs/401/nav/download. Layer: Real normal browser/server/API/replica, original accepted intent and independent current authorization/state | Known accepted stays accepted; later failure/time/abort/absence not rollback. Minimal original-principal marker no body/digest/DTO, original in-memory replay only, lost body not reconstructed, no queue/reconnect repost. All late effects guarded by context/epoch | NOT RUN | NONE RECORDED. Non-keyed settings/plan/count review inspect current facts, no stock ledger/marker; private server session preserved through demo and fresh owner/CSRF on return |
| P12-S01-INT-015 — owner/session/security transport boundary | P12-V15; AS-014-C01–C06; AS-010; V34-03/17/19/23; F34-08; P12-S01-T003; P12-S01-T012; P12-S01-T013 | Real synthetic provision/Argon2/login/logout/CSRF/bootstrap, absolute anonymous/auth expiry/store/touch/resave/regeneration/authVersion/current eligibility, rate/IP/fetch/origin/header/media and compiled restart cases. Layer: Actual native hash/store/API/browser/local compiled process and safe isolated HTTPS-style lane where qualified | Generic secret-free errors/current scope, credentials/private plan preserved on rerun, required token/session lifetime/protection/rates and no resurrection; destroyed session denies new request, logout not prior admitted rollback | NOT RUN | NONE RECORDED. Actual host Linux/TLS/proxy/IP/cookie/forward spoof branches P13; loopback/mock hash/store cannot certify them; explicit login bootstrap not confused with public browse no-effect |
| P12-S01-INT-016 — current plan, legal downgrade and cross-scope entitlements | P12-V16; AS-011-C01–C05; AS-012-C01–C06; V31-12/13; V34-16/21; F34-08; P12-S01-T013 | Starter base/report positive, lawful upgrade, empty/binless/archived/sample warehouse counts/cap1/3, all new transfer actions/private CSV, stale/no-op/away-back/nonkeyed uncertainty; real transfer receipt/clear/archive→downgrade. Layer: Real normal services/API/replica/browser and independent usage/source/history facts | Server current canonical counts and genuine controls; effective exactly one/noDraft-InTransit and all bounded groups/counts/safe links, no autocleanup; history and original accepted reconciliation retained, fresh gated commands deny | NOT RUN | NONE RECORDED. Unfinished-only one-active is labeled pure-policy/anomaly, not illegal normal archive; same-target no material revision/provenance though genuine internal controls may change |
| P12-S01-INT-017 — canonical dashboards/reports/date observations | P12-V17; AS-013-C01/C02/C03/C07; AS-017-C06; V31-14; V34-14; F34-09/10; P12-S01-T014 | Legal incoming 7+2=9, low pair versus distinct SKU/knownzero, full matching groups/meta/card source drilldown and stable page25+1; inject posting between internal reads and separate pages; Kolkata/NY23h/25h/leap/max-bound date cases. Layer: Normal API/replica/current query services, independent included IDs/groups/amounts and actual timezone runtime | Exact scope/line/document/pair granularity and per-response coherent observation or unavailable; bin filter not redefine warehouse low basis, date endpoints expected independently; no page-derived totals/frozen cross-request promise/invalid filter broadening | NOT RUN | NONE RECORDED. DEC-019 invalid older partial-close example not revived; actual sample 30 does not stand in for independent 26 |
| P12-S01-INT-018 — complete CSV, encoding, bounds, permits and checkpoint | P12-V18; AS-013-C04–C06; AS-017-C14; V31-14; V34-15/22; F34-10/13; V35-10 later; P12-S01-T014 | Independent literal headers/test-only parser/import, matching26 from either page, UTF8/BOM/CRLF/quote/formula/text versus negative numeric/zero row, legal0/1/25/26/10000/10001 and10MiB/+1 byte; admission/permit/read/encoding/disconnect and lawful downgrade checkpoints. Layer: Real normal private Pro pipeline/API/browser/download parsed independently and owned boundary fixtures | All matching rows/complete safe bytes, exact media/length/metadata/filename/no-store, no premature attachment/partial JSON/truncated success; final current access/Pro after closed snapshot before headers, admitted file may finish, retired scope discards/releases | NOT RUN | NONE RECORDED. Demo always denies no prep, Starter views retained; unreachable legal shape guard vector labeled lower layer; actual uncompressed negotiated edge delivery/Content-Length must be earned P13 |
| P12-S01-INT-019 — full seed, prefix, no-write rerun and preservation | P12-V19; AS-016-C01–C05; V32-01–V32-11; V34-20; F34-11; P12-S01-T015 | Exact owned D32v1 normal master/source/34 keys/30 movements/23balances/25rows/read oracles, mode target/schema/index/private guard; each committed boundary/keyed/nonkeyed/zero/finalprice, valid edits/archives/private credentials and unprovable overwritten step. Layer: Normal CLI/domain services/real replica with independent literal projection/hash/control/private baseline | Full independent fields/identity/source/conservation and all counts; complete exact rerun/plan/verify zero writes, recognized unchanged prefix only original frozen descriptors, legitimate drift/private data preserved, holes/unknown/unsafe stop writes/publication without repair | NOT RUN | NONE RECORDED. No seed owner/session/first workspace/version bump/second opening/baseline reset. Conditional destructive R36-06/V36-12 actual rehearsal only explicit separate P13 scope |
| P12-S01-INT-020 — finite public experience, real captures and no-effect privacy | P12-V20; AS-010-C01–C06; AS-017-C01/C11/C12; V32-09/10/12 capture; V34-17/24; P12-S01-T013; P12-S01-T015 | Full actual same sample route register signedout/private cookie, raw nested JSON/DOM/contact q/errors/options/assets and direct write/CSV/result/foreign probes; actual static landing/illustration/prices/eightFAQ/fixedentries/three WebPs/provenance. Layer: Real API/replica/browser/raw builds/final image pixels/metadata, independent source facts | Fixed synthetic activePro binding/failure unavailable, precise finite redaction before serialize and published-alias search, no private bootstrap/DTO/registry/image secret; persistent readonly notice, all direct guards/no business/auth-session changes, real same-sample images/alt/captions readable | NOT RUN | NONE RECORDED. Capture proof not direct isolation/stock/restore; static single-SKU three contributions distinct from seed. Actual V32-12 restore branch/P13 remains unearned |
| P12-S01-INT-021 — every screen, form, URL and truthful state | P12-V21; AS-017-C01–C14; AS-014-C06; V33-05; V34-18/19; P12-S01-T012; P12-S01-T014; P12-S01-T015; P12-S01-T018 | Expand all D28 public/privateStarter/Pro/demo list/detail/form/action/settings/report/source routes, absent/foreign/archive/terminal variants, IME/debounce/page resets/blank0/reorder/parent changes/dirty/refetch/required acknowledgements. Layer: Actual real APIs/normal fixtures/browser interactions plus appropriate component tests | Real complete feature behavior and correct grouping, validation/review/source links and current queries; loading/zero/empty/error/stale/denied/accepted-refresh/unknown separate, no GET/mount mutation or phantom local success — S01 provides supporting inputs only; full primary qualification is S02. | NOT RUN | NONE RECORDED. One route smoke or rendered control does not prove all states/CRUD; app-controlled dirty guard separate from actual native unload/history limitation and server outcome |
| P12-S01-INT-022 — current browser, keyboard, AT, visual and client claims | P12-V22; AS-017-C09/C10/C11/C12; AS-014-C06; V34-18/24; D34§13; P12-S01-T018 | Current stable Windows Chrome/Edge/Firefox plus matching Playwright Chromium/Firefox/WebKit, each screen390/1440 and320×800/390×844/768×1024/1024×768/1440×900, touch portrait/landscape emulation, actual keyboard/NVDA+Edge. Layer: Actual named OS/browser/AT/version/DPR/input/locale/runtime and real pixels/semantics | Labels/landmarks/password manager/paste/IME/focus/modal/menu/selector/FAQ/one announcement/target contrast,200%text/zoom/320CSSreflow/spacing/forcedcolors/reducedmotion and actual images work at evaluated scope — S01 provides supporting inputs only; full primary qualification is S02. | NOT RUN | NONE RECORDED. Unavailable required current lane NOT RUN for qualification, not development stop. NativeSafari/macOS/iOSVoiceOver/AndroidTalkBack actual extension evidence before claim; WebKit/emulation not native pass |
| P12-S01-INT-023 — named representative/row-byte/shape workloads | P12-V23; AS-018-C04; AS-013-C06; NFR-017; V34-22; W34-S/R/L/B/F; P12-S01-T016; P12-S01-T018 | Build exact normal-service W34-R9500 balances/9600 rows/9680 movements/745 accepted, legal row10000/10001 and exact bytes/shapes, declared sample/fault profiles; settle writes then actual scoped query/report/allocation/detail/lookup/export reads. Layer: Owned exact real replica/one API process/current built app and recorded resources/limiter/windows | Independent declared fixture counts and source integrity; all valid normal measured cases meet owning budgets with no timeout/truncation/response-limit success; record actual plans/p50/p95/max/errors/bytes/peakRSS/heap/pool/resource cleanup — S01 provides supporting inputs only; full primary qualification is S02. | NOT RUN | NONE RECORDED. 3warmups+20paced normal reads concurrency1, CSV1warmup+20 under3/min and one-preparing permit; percentile descriptive no new SLA, no hidden setup/pacing/security-disabled throughput or paid fallback |
| P12-S01-INT-024 — transport, deadline, admission and cleanup boundaries | P12-V24; AS-015-C04; AS-018-C04; V31-15; V34-21/22; W34-B/F; D30/D31/D35; P12-S01-T011; P12-S01-T014; P12-S01-T016 | Actual JSON/depth/query/encoded-target/response/BSON guard limits, max100 lines/200plans, numeric/control exhaustion, bounded limiter8192keys/Retry-After, export permit/cursor/client/pool/driver/cleanup and original shared deadlines. Layer: Independent boundary/adjacent guard vectors plus maximum legal domain shapes and real owned HTTP/driver/resource cases | Exact typed bounded failures without partial state/secret echo/false zero/partial successful file, required resource settlement/release and no per-retry timeout extension/new commit after deadline | NOT RUN | NONE RECORDED. Unreachable valid DTO/BSON caps labeled lower-layer proof; no invalid baseline/huge irrelevant dataset/spoofed deployed-IP load to force case |
| P12-S01-INT-025 — locked builds, module boundaries and safe diagnostics | P12-V25; AS-018-C01/C05/C06; V33-01–V33-08; V34-23/24 current; D04/D33; P12-S01-T016 | Inspect actual manifests/lockfile/scripts/built API-web shared exports/strict graph/native modules/startup/import side effects, source ownership and raw logs/health/errors/bundle/public assets with synthetic secret/private sentinels. Layer: Actual locked build/local compiled runtime/native/hash and production graph/diagnostics, safe artifacts | Actual current build/type/lint/format/package/runtime assertions and independent meaningful tests under explicit assignment; no Node/seed/operator/test/private secrets in client, useful safe correlation/no raw credentials/session/CSRF/key/body/driver dump | NOT RUN | NONE RECORDED. Manifest review/dev server/mock graph not compiled native target proof; actual Linux/provider headers/health/session/cost/operator/custody qualifications P13 |
| P12-S01-INT-026 — defect closure, candidate disposition and exact P13 handoff | P12-V26; AS-018-C07; NFR-018; V33-01/08; V34-24; D37; REL-001–REL-032 scope; P12-S01-T017; P12-S01-T018 | Forward/reverse actual57FR27BR18NFR/114AS/95V branch routing, current defect/fix/rerun contexts, all sprint/phase/progress/handoff and current root mode, actual receiving target/task/SG readiness. Layer: Actual authorized record/source/evidence/consumer review plus necessary affected reruns; no invented artifact/run/approver | Every required current P12 branch independently earned and records reconcile under requested qualification scope, no hidden FAIL/NOTRUN/product safety gap; only precise P13 target/operator/release obligations remain open, no blanket release READY | NOT RUN | NONE RECORDED. Ordinary development does not auto-reconcile trackers. P13 actual deploy/proxy/edge/native/custody/backup/restore/session/accepted-tail/single-open-instance and conditional reset earn their results after safe readiness, not before own first procedure |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P12-S01-EXIT-001 | Required current integrated workflow/stock/source/identity, actual replica-set race/fault, functional recovery, security/plan/demo, report/local CSV, seed/public integrity, build/runtime and traceability contributions independently pass at their specified scope. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P12-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P12-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P12-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P12-S01-EXIT-005 | All 18 tasks and81AC/VERIFY assertions earn actual current evidence, including real overlap and every applicable write abort | Section6; P12-V01–P12-V20/P12-V24–P12-V26 | NONE RECORDED | NOT RUN | Authoring/fixture/helper counts cannot close execution |
| P12-S01-EXIT-006 | Proposal, exact sample and matching26 remain independent correct oracles; truthful outcomes and no physical/source/history repair | T006/T012/T014/T015/T017 | NONE RECORDED | NOT RUN | Fix current normal owners; no weakened oracle/direct balance patch |
| P12-S01-EXIT-007 | Exact S02 current matrix/workload/final-candidate and P13 host/operator/recovery branches assigned/open | T018; section9; parent scope | NONE RECORDED | NOT RUN | No whole-AS/V closure or global phase/release DONE from S01 |
| P12-S01-EXIT-008 | Current root mode, actual scope, record/Git rules and concurrent change preservation respected | AGENTS §3; task-wise rule; T001/T018 | Document plan only; no runtime action | NOT RUN | Do not convert ordinary development into mandatory suite/record cadence |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| This requested sprint document | Authored plan only; NOT STARTED runtime | 18 tasks,81AC/VERIFY, exact contract/dependency/exit/handoff definitions | Only current generated file |
| Normal owner fixes and relevant meaningful tests | Planned later assigned qualification/fixes | T002–T017 exact real source/API/UI/replica/browser assertions | NONE RECORDED by this request |
| Current result/evidence/traceability bindings | Planned only under explicit actual reconciliation scope | T018; existing Evidence/D37/phase/PROGRESS/HANDOFF owners | NONE RECORDED; no sibling edits |
| Precise S02/P13 inputs | Planned earned current candidate and exact remaining branches | Current/later layers kept separate; no generic waiver | No release readiness or later-target PASS |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| [Planned P12-S02 sprint](P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md) — missing at inspection | Current normal services/fixtures/build/source/functional-browser results and precise current gaps | T018 actual candidate/results; currently NONE RECORDED | Whole D28 route/state matrix, current stable Windows Chrome/Edge/Firefox plus Playwright Chromium/Firefox/WebKit, real keyboard/NVDA+Edge, style/reflow/touch and named workload measurements/final candidate; NOT RUN | Author the separately requested file, then consume actual satisfied S01 capability; no sibling created now |
| P12-S02 full current route/AT/workload owner | S01 functional recovery and local bytes do not substitute for whole usability/resource matrix | D28/D34; parent P12-V21–P12-V24 | Every changed 390/1440 screen and representative 320×800/390×844/768×1024/1024×768/1440×900; portrait/landscape, 200% zoom, 320 CSS reflow/spacing/forced colors/reduced motion/contrast/targets; actual required lanes NOT RUN | Use actual native/platform evidence; WebKit emulation is not Safari/iOS/VoiceOver or Android/TalkBack |
| P12-S02 resource owner | Exact current limits/cleanup and independent report/CSV vectors | T014/T016; W34-S/R/L/B/F | W34-R: 1000 products/2 warehouses/5 bins each/9500 balances/9600 rows/9680 movements/745 accepted; W34-L10000/10001;10MiB/+1 and max 100 lines/200 allocations; measurement NOT RUN | D34 exact normal setup and paced observations; no invented SLA or disabled protections |
| P13 planned actual-target procedures; atomic associations UNBOUND | Current correctness prerequisites plus explicitly remaining target branches | D35/D36 and master SG07/SG08; V31-17 actual target/V32-12 restore branches | Actual Linux/native install/start, HTTPS/proxy/IP/cookie/cache, uncompressed edge length/negotiation/disconnect, deployed capacity, rollout/custody/backup/restore/session/accepted-tail/migration/rollback/release all separately NOT RUN | Bind exact procedure/target/owner; prove safe readiness before first action rather than requiring its own future success |
| Normal P03–P11 feature owners | Precise defect and normal owner/API/UI fix scope | T002–T017 current failure/context if actually found | Current local product/security/stock defects stay current; not deferred to generic P13 | Continue independent feature development under root mode; rerun affected checks only when assigned |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Root mode versus legacy template cadence | All tasks/exits | Root AGENTS §3 and companion development-first rule take precedence | Plan only; do not run suites/create evidence/reconcile ordinary coding automatically |
| Concurrent branch/source/record changes and historical availability prose | T001/T018 | Inspect actual current Git/source and latest scoped records; preserve unrelated edits | Initial and later branch contexts recorded as observations only; branch continued changing during authoring, so execution must inspect it again. No staging/reset/commit/merge now |
| False race, helper oracle or counterfeit rollback proof | T002/T006–T011/T017 | Real normal services, genuine shared controls, both legal orderings and ten fresh critical true-overlap repetitions; full aborted changed-set | Mocks/read-only/no-op fences/in-memory mutex/same normalizer expected values cannot pass |
| Uncertain accepted intent versus later no-effect | T011/T012/T013 | D31 exact original accepted identity/current access and bounded lookup/replay | Absent lookup/later denial/timeout/canceled navigation cannot settle original intent; no new-key guess |
| Unreachable downgrade/encoder fixtures presented as legal workflows | T013/T014 | Label pure-policy/anomaly/guard vectors and separately prove normal reachable workflows | Unfinished-only one-active state cannot be created via illegal archive and called ordinary success |
| Cross-layer qualification inflation | T014–T018 | Local complete CSV required now; full current matrix/workloads S02; actual host/custody/restore/tail P13 | Keep FAIL/NOT RUN/UNBOUND branch-specific; no generic future deferral or release PASS |
| Secret/private evidence and reset/repair shortcut | All fixtures/records/public artifacts | D13/D32/D34–D36; existing records only under actual scope | No real credentials/keys/payload leaks, startup repair/private fallback/implicit destructive reset |
| Forecast used to drop acceptance | All exits/schedule | Schedule owns estimates; revise assumptions under actual scope rather than waive criteria | 4/5/6 relative effort only; no promised completion date |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During explicitly requested qualification/reconciliation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

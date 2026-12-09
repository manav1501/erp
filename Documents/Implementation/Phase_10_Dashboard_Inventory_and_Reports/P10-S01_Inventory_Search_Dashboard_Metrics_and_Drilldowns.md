# P10-S01 - Inventory search, dashboard metrics and drilldowns

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-08 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_10_Dashboard_Inventory_and_Reports/P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md\
> Phase: P10\
> Milestone(s): M4 - Warehouse operations\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Complete actual authorized inventory/known-zero/search/filter/group and immutable movement views, one-observation active-warehouse dashboard metrics, and faithful working low-stock/receiving/sales/movement/source drilldowns. Reuse canonical read owners; reporting never creates stock or a second balance/metric truth.

The central allowance is **2 / 3 / 4 effort days (low/base/high), D074–D076**. P10 overall is **5 / 7 / 9, D074–D080**; S02 **3 / 4 / 5, D077–D080**. M4 includes P08/P09/P10 at **16 / 22 / 25, D059–D080**. These are relative planning assumptions, not calendar commitments, per-task durations, measured velocity or extra staffing authority. Reforecast the central owners if necessary; do not drop current acceptance to fit the estimate.

This file defines **15 planned tasks and 49 local acceptance assertions**, NOT STARTED/Unassigned. Runtime checks are NOT RUN and execution/evidence NONE RECORDED. Only this requested sprint document is generated; no source/control/spec/test/evidence/configuration/DB/browser/export/seed/commit/deploy action is performed.

H = on hand, R = reserved, A = H − R. D17/D23/D29/D30/D31 refer to the linked owning specifications. Counts of distinct SKUs, product/warehouse pairs, stock rows, PO lines, PO/SO documents and physical contributions are different. Short T004 references mean P10-S01-T004.

**Required early supporting placement:** T004/T008 implement the shared low-stock reader and real `/reports/low-stock` API / `/app/reports/low-stock` destination in their canonical inventory/reports owners. S01's low-stock card cannot depend on future S02 completion, land on a 404 or use a mock/duplicate view. S02 retains the complete four-report integration and CSV deliverable and reuses this same reader/view. This is an execution placement within existing contracts/master early-support rules, not a new feature or schema. It updates no sibling record during authoring.

Required observable sprint outcomes:

1. Actual P04/current P02/P03 and P05-S02/P07-S02/P08-S02/P09-S02 source/read capabilities verified for complete metrics; precise missing producers/targets stay visible. Legal D23 incoming 7 + 2 = 9 source correction already reconciled; actual normal runtime oracle still unrun.
2. Exact strict shared InventoryQuery/MovementQuery/DashboardQuery/LowQuery, finite row/meta/summary/known-zero identities and safe current scoped public read interfaces integrate API and browser.
3. Canonical persisted and eligible absence-derived inventory rows, active/archived/all behavior, full-warehouse inclusive low qualification before bin narrowing, separate purchase incoming/transit and visible-group full-match totals work with no business/control read side effects.
4. Immutable affected-location movement history uses recorded source/product/unit/actor/reason, exact event-day/timezone filters/stable identity sort/page and 26 JSON25 + 1 fixture; no reserve/pick/release/close/zero-count pseudo-movement.
5. Dashboard defaults explicitly All active warehouses, optionally one active; distinct low products/positive-receivable POs/Confirmed-Picked SOs and latest 10 physical contributions share one bounded primary observation, required failure unavailable.
6. Actual API-backed inventory/movement/dashboard/early low view and every receivable/SO/movement/source link preserve exact authorized filters/status/context/page reset. Low distinct SKU versus pair rows and PO lines versus queue documents labeled accurately, invalid selector not broadened.
7. Real normal source-change snapshots/groups/date/static26/no-effect/both-plan/privacy/retired-epoch/security/query/resource/workload and required current browser/keyboard/AT/style evidence qualify assigned current scope.
8. Earned same canonical low/report/read/metadata/context/date/source/URL interface handed to S02, actual current records reconciled. Full four-report/CSV/byte/permit/checkpoint/download/import, full sample/public capture/global/native/edge/provider/backup/restore scope remains its actual owner.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Actual source/read/access/fixture readiness | Normal stock/lifecycle/current owner/master/public read capability and safe target/resource map | T001; master §7.11; P10-ENTRY-003–006 |
| Exact shared read contracts/bounded primary observation | Same trusted context/session/deadline/checked numerics, strict finite query/DTO/meta/errors and no business/control writes | T002/T003; D29/30/31 |
| Complete inventory/shared low stock/source context | Persisted/derived-zero/archive/full-warehouse threshold/bin/search/page/group/supply semantics | T004; FR-INV-001/002; FR-REP-001/002 supporting read |
| Complete immutable movement reader | Historical recorded source/contribution/affected warehouse/bin/type/timezone/date/page/group context | T005; FR-INV-003; FR-INV-004 supporting history only |
| Actual coherent dashboard composition | Distinct SKU/PO/SO and latest 10 source facts under exact active scope and one observation | T006; FR-DSH-001 |
| Normal screens and all working drilldowns | Real inventory/movement UI, dashboard selector/cards and canonical low-stock early view/receivable/SO/movement/source destination integration | T007/T008; FR-DSH-002; D28 exact routes |
| Actual current independent qualification and handoff | Normal source/snapshot/date/group/no-effect/security/lifetime/workload/browser/AT/records, exact remaining S02/later owner | T009–T015; AS-013 current branches; AS-017-C06; P10-V current contribution |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Remaining full four-report-family and CSV delivery | P10-S02 primary; canonical early low-stock read/view retained and reused | [Planned S02](P10-S02_Operational_Reports_Filters_and_CSV_Export.md); no full FR-REP or AS-013-C04–C06 PASS from S01 |
| CSV body/typed encoder/import/row-byte-prep-permit/checkpoint/download lifecycle | S02 exact D23/30/34 and P13 actual edge/deployed qualification | No export POST/key/ledger/journal/fake enabled CSV; S01 normal read/resource checks not file proof |
| Stock/source/plan writers or new analytics engine | Consume actual P02/P03/P04/P05/P06/P07/P08/P09 owners | No direct H/R/plan patch/stock repair/accepted evidence fixture/mutation on GET/search/drilldown |
| Materialized dashboard/report totals or external search service | Not selected POC architecture | Canonical scoped public read projections, no duplicate truth/index-only promise/new dependency/provider |
| Full billing/sample/publication/captures/global/native-host/backup/restore/release | P11/P12/P13 actual owners and targets; full sample positive separate from current safe read projection/guard scope | No future whole sample PASS to develop producer or current required layer waiver; no mocked public app screenshot |
| Additional valuation/as-of/forecast/report-builder/PDF/XLSX/contact/count exports | Deferred/unselected D11/23 scope | Four exact report families later, no new report feature/role/payment/scheduling/stock-freeze |
| Other files or execution now | Outside one-file authoring request | No phase/S02/control/spec/source/test/config/evidence/DB/browser/export/seed/commit/deploy/subagent side effect |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [Parent P10](00_Phase_Plan.md) §§3–9/12; master §7.11; central S01/S02/M4/SG-05 | Actual source hard prerequisites, exact current contribution and downstream partial phase scope | All tasks; estimates central, current file no assignment or runtime PASS |
| [17 — inventory](../../17_Inventory_Balances_Movements_and_Audit_Spec.md) §§3–8/11–12; [23 — read/metrics](../../23_Dashboard_Reports_and_CSV_Export_Spec.md) §§3–7/10–12 | H/R/A/zero/history, purchase-only incoming/transit, distinct metrics/row granularities/observation/normal read UX | T004–T013; authoritative source facts, no direct stock change |
| [29 — model](../../29_Data_Model_Spec.md) §§2/7–13/15–18; [30 — API](../../30_API_Contract_Spec.md) §§2–5/12/14–15 | Exact numeric/BSON/index/query/DTO/derived keys/meta/group/scope/problem/demo projection contracts | T002–T011; source/wire contracts referenced, not redefined |
| [31 — consistency](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) §§4.2/16.1/17 | Bounded coherent primary read snapshot, current access, no business/control writes and explicit new request observations | T003/T004–T006/T009/T011; no posting coordinator/journal imported into reads |
| [12 — workspace](../../12_Authentication_Workspace_and_Profile_Spec.md); [13 — security](../../13_Security_Privacy_and_Workspace_Isolation.md); [14 — products](../../14_Product_Catalog_Spec.md); [16 — bins](../../16_Warehouses_and_Bins_Spec.md) | Current owner/session/context/timezone/master archive/threshold/identity and safe scoped selectors/read projections | T001/T004–T010; current protection and normal fixtures |
| [18 — purchasing](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md); [19 — reservations](../../19_Sales_Orders_and_Reservations_Spec.md); [20 — shipments](../../20_Picking_and_Shipment_Confirmation_Spec.md); [21 — transfers](../../21_Inter_Warehouse_Transfers_Spec.md); [22 — counts](../../22_Stock_Counts_and_Adjustments_Spec.md) | Status-qualified genuine PO remaining/active reservation/SO source/transit/physical nonzero and zero count facts, existing receivable/sales consumers | T001/T004–T006/T008/T009; no lifecycle states invented |
| [07 — state](../../07_State_Management_Architecture.md); [08 — UX](../../08_UI_UX_Guidelines.md); [26 — tokens](../../26_Design_Tokens.md); [27 — components](../../27_Shared_Component_Spec.md); [28 — screens](../../28_Web_Routes_Screens_and_Form_Behavior.md) §§5/9 | Strict applied URL/query state/current epoch/captions/zero/stale/error/keyboard and exact meaningful dashboard destinations | T007/T008/T010/T012; real normal consumer matrix |
| [24 — plans](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md); [25 — demo](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md); [30 §15](../../30_API_Contract_Spec.md) | Both-plan reads, legitimate Pro fixture setup, authorized post-downgrade history, finite fixed sample/no private fallback/public export | T001/T010 and exact full P11/S02 remaining integration |
| [32 — dataset](../../32_Seed_Data_and_Demo_Dataset_Spec.md) §16; [34 — testing](../../34_Testing_Strategy_and_Test_Data.md) §§4–5/7/12–17; [35 — environment](../../35_Deployment_and_Environment_Standards.md) affected reads; [Evidence](../Evidence/README.md) | Normal F34-09/F34-10, static26 distinct from sample 30, real snapshot/AT/workload/resource/numeric oracles and safe target cleanup | T001/T009–T015; no runtime result from authoring |
| DEC-019/C32-01/G37-03/SG-05; D23 §12/D32 §16.1; [37 traceability](../../37_Requirements_Traceability_Matrix.md)/protocol/current records | Source reconciliation already present 2026-12-07, runtime actual assertions/consumer/records still open; early shared low owner recorded when implemented | T001/T009/T013–T015; do not reopen source question or edit siblings now |

Use the central P10-S01 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-INV-001; BR-001/024/025; FR-APP-002; AS-017-C06; AS-013-C01/C02/C03 | Primary complete inventory known-zero/current/archive/whole-low-before-bin/filter/finite page/full matching visible groups and real UI | T002/T003/T004-AC-001–004; T007/T009/T010/T011/T012 | P04 owns canonical stock/opening/mutations; other source/list/full report/global owners not passed by this read |
| FR-INV-002; BR-002/013/014; AS-013-C01/AS-017-C06 | Primary purchase-only incoming/transit/context separation; genuine source oracle/open 7 + 2=9 | T004-AC-002/003; T006/T009-AC-001; T013 | P05/P08 source lifecycle/conservation independent; S02 reports/CSV/complete sample/whole system later |
| FR-INV-003/004 supporting; BR-018; AS-013-C02/C03/C07 | Primary immutable movement read/source/timezone/recorded field/filter/page/group semantics; auditable opening/history consumer only | T005-AC-001–003; T007/T009; T011/T012 | P04 actual opening/post engine and source effects remain owners; S02 movement report/CSV global not implied |
| FR-DSH-001/002; AS-017-C06; AS-013-C01/C03/C07 | Primary distinct full-matching SKU/PO/SO/latest physical metrics at one active scope/snapshot; real meaningful exact destinations | T006-AC-001–004; T008-AC-001–004; T009/T013 | No pair/line/page/combined queue state substitution; whole P10/report/sample/global scope later |
| FR-REP-001/002 supporting low read; AS-013-C01/C02/C03/C07 current clauses | Early canonical LowQuery/LowSummary endpoint/view for real S01 drilldown, exact shared reader; partial report-family contribution | T002/T004/T008-AC-002/004; T014 | S02 primary four-report integration and FR-REP-003/AS-013-C04/C05/C06; no dead link/future-success cycle/duplicate low engine |
| NFR-003/004/007/008; BR-024/026 supporting; AS-010-C01–C06; AS-011-C01; AS-017-C07–C10 | Current direct scope/join/group/link/private-demo/query epochs/both-plan/read-history/current error-lifetime protection | T003/T007/T008/T010-AC-001–003; T012 | Full CSV/plan checkpoint S02; full billing/accepted transfer replay/sample/publication P11, actual host/proxy/native later |
| NFR-006/009/012/014/017; AS-018-C04/C05; V31-14/V34-14/18/22; V32-10 supporting | Real normal snapshot/group/date/no-effect/source/security/current initial browser/AT/query/workload/resource evidence | T009-AC-001–004; T011-AC-001–003; T012-AC-001–003; T013 | Full sample seed/read manifest V32-10/P11 and all report/CSV/import/deployed workloads/edge/recovery independently required |
| NFR-018; AS-018-C07 | Current earned read interface/evidence/contract/consumer/partial phase/task/traceability/handoff agreement and exact next action | T013/T014/T015-AC-001–003; P10-V26 | No whole FR/AS family/P10/M4/full sample/global/native/edge/backup/restore/release PASS from S01 definitions or scoped proof |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Inspection/context | 2026-12-08 Asia/Calcutta; D:\POC\ERP; codex/p01-foundation-tooling/HEAD 4700413; existing untracked P07/P08/P09/P10 authoring preserved | No branch/commit/implementation task started by current one-file request |
| P10 plan/tree/current target | Parent phase exists, two exact sprint paths registered. Requested S01 absent before authoring; S02 planned/absent | This file supplies real planned local task IDs only, parent/D37/control associations remain UNBOUND until actually updated during authorized execution |
| Actual source inventory | Canonical foundation stock/source models/database Core/session adapter/common contracts present; operational inventory/dashboard/reports query services and frontend corresponding features not observed | Read-only inventory/hash review, not source behavior PASS; actual normal current owner/stock/source/query/control capabilities must be earned |
| Current actual records | HANDOFF updated 2026-12-07: P00/P01 DONE local scope, authorized P02 next, DEC-021 pinned Docker/WDAC/native caveat; host/failover/backup still P13 NOT RUN | Preserve genuine local results, no rerun/P10 metric/route/read/browser/capacity proof inferred |
| Source oracle consistency | D23 §12 corrected open 7 + open 2=9; DEC-019 source RECONCILED 2026-12-07; D32/F34-09 normal combined source fixture present | SG-05 current source baseline available, runtime metrics unverified; older future-correction prose not a fresh blocker |
| Drilldown/supporting placement | D28 low card target is real low report; S02 scheduled after S01. Master early supporting rule keeps reusable implementation early in same owner | T004/T008 deliver required low reader/view now; no S02-success gate/mock target/duplicate feature and no new contract |
| Authoring/file preservation | 210 existing non-build/source/document files snapshotted unchanged since P10 phase delivery; current tasks 15/49AC planned/NOT STARTED/Unassigned, checks NOT RUN/evidence NONE RECORDED | Only requested S01 added; no phase/S02/control/spec/source/test/evidence/config/operational side effects |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P10-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P10-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P10-S01-ENTRY-003 | Actual full canonical stock/source/current read/access/master capabilities usable for complete metric consumers | P04/current P02/P03; central P05-S02/P07-S02/P08-S02/P09-S02; parent ENTRY-003/004 | Foundation/planning only, no normal P10 producer evidence | NOT RUN | T001 inspect exact real interface/source/results; independent readiness/contract/provider work not blocked by its own future successful output |
| P10-S01-ENTRY-004 | Safe normal R/source/stock/clock/plan/oracle and real current layer/target/resource map | SG-05/D23/D32/F34-09/F34-10; D34/35; parent ENTRY-005/006 | Source reconciliation present, runtime/targets not qualified here | NOT RUN | No raw R/plan/positive source/controller-helper oracle or missing replica/browser/AT/workload fallback hidden |
| P10-S01-ENTRY-005 | Applicable contracts/target consumers and staged early supporting owner clear | T002–T008; D23/28/30/master early supporting controls | NOT RUN; earned provider/consumer outputs before actual handoff, not development self-gate | NOT RUN | Actual low/receivable/sales/movement destinations must function by S01 exit without future S02 PASS; reuse same canonical owner |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P10-S01-GATE-001 | entry | Actual P04/P05-S02/P07-S02/P08-S02/P09-S02/current P02/P03→complete runtime readers | Actual canonical normal stock/source/physical/transit/closure/reservation/accepted/current authority/master/public read capabilities | NOT RUN | T001 assesses exact usable or missing branch; no model/checkbox/day or whole unrelated future phase assumed |
| P10-S01-GATE-002 | entry / before affected action | SG-05 source consistency→normal fixture and metric assertions | Current corrected legal incoming 7 + 2 = 9 plus D32 normal combined stock/greedy reservation construction | Source RECONCILED, runtime NOT RUN | Do not reopen completed correction; no partial-close/raw row/no-R fixture substitute |
| P10-S01-GATE-003 | before action | T002/T003→T004/T005/T006 real query consumers | Exact trusted scope/query/public session/deadline/checked arithmetic/one primary snapshot/no read business writes | NOT RUN | Bounded provider develops first; later full normal query/snapshot/API/browser proof required before its consumer handoff |
| P10-S01-GATE-004 | before action / exit | T004 shared low reader→T008 real low API/view→S02 family reuse | Real /reports/low-stock and /app/reports/low-stock in canonical reports owner, exact finite LowQuery/LowSummary/current context | NOT RUN | No 404/mock/blank/redirect to wrong inventory predicate/future S02 success requirement; actual early placement recorded when implementing |
| P10-S01-GATE-005 | before action | T005/T006/T007 and actual P05/P07 destinations→T008 full links | Current active scope/status/positive-open/affected warehouse/private-demo/page meaning and real low/receivable/SO/movement/source consumers | NOT RUN | No new combined fulfillment state or all-active scope silently broadened; new destination observation labeled |
| P10-S01-GATE-006 | exit | T009–T015→earned current S01 handoff | All required normal independent semantic/filter/group/date/snapshot/no-effect/security/current UI/AT/workload/resource/records pass at actual layer | NOT RUN | Required current missing normal producer/layer/resource/FAIL/NOT RUN cannot be deferred wholesale to S02/P12 |
| P10-S01-GATE-007 | downstream | Actual S01→planned S02; atomic association UNBOUND | Same complete inventory/low/movement/dashboard/read/public DTO/query/metadata/context/early low view and exact remaining four-report/full CSV obligations | NOT RUN | No future consumer PASS prerequisite to build producer, no duplicated low/stock engine or S01 report/CSV family claim |
| P10-S01-GATE-008 | downstream | Current S01 evidence→S02/P11/P12/P13 actual targets/consumer duties | Exact remaining report/typed CSV/permit/checkpoint/file-byte/full sample/global/native/deployed edge/resource/recovery/restore procedures and limits | NOT RUN | Current read layer proof not full CSV/import/actual uncompressed edge or global/native/backup/restore PASS |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P10-S01-T001](#p10-s01-t001) | Verify actual source, access and legal-oracle readiness | Readiness assessment; no own future readiness PASS assumed | Unassigned; NOT STARTED | FR-INV-001/002/003; FR-DSH-001/002 supporting; NFR-012/018; AS-018-C07 |
| [P10-S01-T002](#p10-s01-t002) | Integrate exact inventory, movement, dashboard and low-stock read contracts | P10-S01-T001 | Unassigned; NOT STARTED | FR-INV-001/003; FR-DSH-001/002; FR-REP-001/002 supporting; FR-APP-002; BR-024/025; NFR-004 |
| [P10-S01-T003](#p10-s01-t003) | Provide bounded scoped read observations and public collaborator interfaces | P10-S01-T002 | Unassigned; NOT STARTED | NFR-003/004/009/012/017; FR-INV-001 supporting; AS-013-C07; BR-024 |
| [P10-S01-T004](#p10-s01-t004) | Implement canonical inventory, low-stock and source-context reads | P10-S01-T003 | Unassigned; NOT STARTED | FR-INV-001/002; FR-REP-001/002 supporting; BR-001/002/013/014/024/025; AS-013-C01; AS-017-C06 |
| [P10-S01-T005](#p10-s01-t005) | Implement immutable movement history with exact date and affected-location filters | P10-S01-T003 | Unassigned; NOT STARTED | FR-INV-003/004 supporting history; BR-018/024; FR-APP-002; AS-017-C06; AS-013-C02/C03/C07 |
| [P10-S01-T006](#p10-s01-t006) | Compose one-observation dashboard metrics with correct distinct counts | P10-S01-T004, P10-S01-T005 | Unassigned; NOT STARTED | FR-DSH-001/002 supporting parameters; BR-001/002/018/024; AS-017-C06; AS-013-C01/C07 |
| [P10-S01-T007](#p10-s01-t007) | Deliver actual inventory and movement screens with applied URL state | P10-S01-T004, P10-S01-T005 | Unassigned; NOT STARTED | FR-INV-001/002/003; FR-APP-002; NFR-006/007/008; AS-017-C01/C06/C07/C08/C09/C10; AS-013-C02/C03 |
| [P10-S01-T008](#p10-s01-t008) | Complete dashboard UI and real low-stock/receiving/sales/movement drilldowns | P10-S01-T004, P10-S01-T006, P10-S01-T007 | Unassigned; NOT STARTED | FR-DSH-001/002; FR-REP-001/002 supporting low-stock read; FR-APP-002; AS-017-C06; AS-013-C01/C03; NFR-006/007/008 |
| [P10-S01-T009](#p10-s01-t009) | Qualify coherent snapshots, full-match groups, dates and read no-effect | P10-S01-T004, P10-S01-T005, P10-S01-T006, P10-S01-T007, P10-S01-T008 | Unassigned; NOT STARTED | FR-INV-001/002/003; FR-DSH-001/002; AS-013-C01/C02/C03/C07; BR-001/002/018/024/025; NFR-009/012/017 |
| [P10-S01-T010](#p10-s01-t010) | Verify both-plan scope, fixed-demo denial and current query lifetimes | P10-S01-T007, P10-S01-T008, P10-S01-T009 | Unassigned; NOT STARTED | NFR-003/004/007/008; BR-024/026 supporting; AS-010-C01/C02/C03/C04/C05/C06; AS-011-C01/C02/C03 supporting; AS-017-C07/C08/C09/C10 |
| [P10-S01-T011](#p10-s01-t011) | Measure actual query workload, numeric bounds and resource cleanup | P10-S01-T004, P10-S01-T005, P10-S01-T006, P10-S01-T008, P10-S01-T009, P10-S01-T010 | Unassigned; NOT STARTED | NFR-004/009/012/014/017; AS-018-C04/C05; AS-013-C01/C03/C07; P10-V22–V24; V34-14/22 |
| [P10-S01-T012](#p10-s01-t012) | Qualify actual current routes, browsers, keyboard and assistive behavior | P10-S01-T007, P10-S01-T008, P10-S01-T009, P10-S01-T010, P10-S01-T011 | Unassigned; NOT STARTED | NFR-006/007/008/012; AS-017-C01/C06/C07/C08/C09/C10; AS-013-C03; P10-V21; V34-18 |
| [P10-S01-T013](#p10-s01-t013) | Reconcile complete normal inventory-dashboard-drilldown outcomes | P10-S01-T008, P10-S01-T009, P10-S01-T010, P10-S01-T011, P10-S01-T012 | Unassigned; NOT STARTED | FR-INV-001/002/003; FR-DSH-001/002; FR-REP-001/002 supporting; AS-013-C01/C02/C03/C07; AS-017-C06; NFR-018 |
| [P10-S01-T014](#p10-s01-t014) | Validate the reusable read and early low-stock handoff to S02 | P10-S01-T013 | Unassigned; NOT STARTED | FR-INV-001/002/003; FR-DSH-001/002; FR-REP-001/002/003 supporting future boundary; NFR-018; AS-018-C07 |
| [P10-S01-T015](#p10-s01-t015) | Reconcile canonical task evidence, traceability and resumable records | P10-S01-T014 | Unassigned; NOT STARTED | NFR-018; AS-018-C07; FR-INV-001/002/003; FR-DSH-001/002 contribution |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P10-S01-T001

**Verify actual source, access and legal-oracle readiness**

- [ ] P10-S01-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Establish the usable stock/source/read/session/master/plan interfaces and safe normal fixtures required by this sprint. Readiness assessment is permitted before any absent runtime capability has been delivered.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Establish the usable stock/source/read/session/master/plan interfaces and safe normal fixtures required by this sprint. Readiness assessment is permitted before any absent runtime capability has been delivered. | FR-INV-001/002/003; FR-DSH-001/002 supporting; NFR-012/018; AS-018-C07 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | P10 §§4–6; master §7.11; schedule P10-S01 dependencies; protocol; SG-05; D23 §12/D32 §16.1; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002/003; FR-DSH-001/002 supporting; NFR-012/018; AS-018-C07 | P10 §§4–6; master §7.11; schedule P10-S01 dependencies; protocol; SG-05; D23 §12/D32 §16.1 | Actual producer map; Legal normal fixtures and safe resources; Truthful baseline and next action | P10-S01-T001-AC-001; P10-S01-T001-AC-002; P10-S01-T001-AC-003 | T002 contracts and T003 bounded read provider can be developed within verified scope; complete normal metrics require actual upstream capabilities. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry assessment / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P04/P05-S02/P07-S02/P08-S02/P09-S02 code/public interfaces/evidence | Plans/models present, normal capabilities not established by authoring | Verify canonical H/R/physical/source/transit/count/closure/current access and shared read services | No predecessor checkbox/model as runtime proof |
| Current P02/P03 workspace/session/entitlement/product/bin/warehouse services; existing controls | Actual producer code and evidence must be inspected | Current scope, timezone, genuine master identities/archive rules, legitimate Starter→Pro fixture path | No raw plan or stock patches |
| Existing manifests, replica harness, Evidence policy and HANDOFF | Foundation local evidence exists; P10 checks unrun | Owned normal source/clock/replica/browser/AT/workload/cleanup resources and exact missing branch | No app/DB/operator action by document authoring |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect root/scoped instructions, assigned branch/worktree/status, current phase/schedule/protocol/records and actual code/tests; preserve unrelated foundation and authoring work.
2. Verify real public inventory/source read collaborators, durable zero/history identity, actual purchase/receive/close/ship/transfer/count accepted facts, current source states and reservation provenance. Central complete-metrics prerequisites are actual P05-S02/P07-S02/P08-S02/P09-S02 with P04/current P02/P03 capabilities.
3. Confirm authoritative owner/session/workspace/timezone/master/entitlement and normal synthetic configured-owner access. Pro multi-warehouse fixtures use legitimate simulated upgrade; no borrowed demo exception or test privilege switch.
4. Inspect D23 §12 and DEC-019 source reconciliation: legal open 7 + open 2=incoming 9 already corrected. Map D32/F34-09 combined normal stock/greedy-reservation/history construction and independent expected IDs, not raw R/progress rows.
5. Identify exact safe owned targets/scripts/constraints/normal producers/current browser+AT/resources and cleanup readiness. Record missing capability and affected task in existing owners during implementation; independent contract/query assessment may proceed without a blanket new gate.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T001-AC-001 | Inspect current implementation/public interfaces/results | Each consumed real source/access/read/stock/master capability is usable or a precise missing branch gates its runtime consumer; foundation models/authored plans do not pass readiness | P10-ENTRY-003/004; P10-V01; protocol | P10-S01-T001-VERIFY-001 |
| P10-S01-T001-AC-002 | Inspect current D23/DEC-019, D32/F34-09 and actual target/manifests | Source correction recognized as already reconciled; normal R/source/stock/plan provenance and owned replica/browser/AT/workload resources mapped, not passed by raw or no-R substitute | SG-05; P10-ENTRY-005/006; P10-V02 | P10-S01-T001-VERIFY-002 |
| P10-S01-T001-AC-003 | Review actual HANDOFF/PROGRESS and absent sprint consumers | Preserve recorded local P01/DEC-021 limits; no P10/private metrics/host/failover/backup/restore PASS inferred, exact next ready work or dependency identified | AS-018-C07; P10-V26 | P10-S01-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T001-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T001-AC-001; P10-ENTRY-003/004; P10-V01; protocol | Read-only source/interface/evidence review. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Each consumed real source/access/read/stock/master capability is usable or a precise missing branch gates its runtime consumer; foundation models/authored plans do not pass readiness | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T001-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T001-AC-002; SG-05; P10-ENTRY-005/006; P10-V02 | Actual source/fixture/target readiness review. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Source correction recognized as already reconciled; normal R/source/stock/plan provenance and owned replica/browser/AT/workload resources mapped, not passed by raw or no-R substitute | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T001-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T001-AC-003; AS-018-C07; P10-V26 | Current record/source/context review. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Preserve recorded local P01/DEC-021 limits; no P10/private metrics/host/failover/backup/restore PASS inferred, exact next ready work or dependency identified | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T001; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | FR-INV-001/002/003; FR-DSH-001/002 supporting; NFR-012/018; AS-018-C07; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | P10 §§4–6; master §7.11; schedule P10-S01 dependencies; protocol; SG-05; D23 §12/D32 §16.1; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T001 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T001 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | P10 §§4–6; master §7.11; schedule P10-S01 dependencies; protocol; SG-05; D23 §12/D32 §16.1; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T002 contracts and T003 bounded read provider can be developed within verified scope; complete normal metrics require actual upstream capabilities. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T002

**Integrate exact inventory, movement, dashboard and low-stock read contracts**

- [ ] P10-S01-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Bind strict shared query/finite DTO/metadata/problem schemas and browser-to-API adapters for this sprint, including the supporting low-stock destination. D29/D30 retain storage/wire authority.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Bind strict shared query/finite DTO/metadata/problem schemas and browser-to-API adapters for this sprint, including the supporting low-stock destination. D29/D30 retain storage/wire authority. | FR-INV-001/003; FR-DSH-001/002; FR-REP-001/002 supporting; FR-APP-002; BR-024/025; NFR-004 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D17 §8; D23 §§3–7; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/003; FR-DSH-001/002; FR-REP-001/002 supporting; FR-APP-002; BR-024/025; NFR-004 | D17 §8; D23 §§3–7; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15 | Strict query and adapter boundary; Finite identity and summary contracts; Canonical ownership and consumer classification | P10-S01-T002-AC-001; P10-S01-T002-AC-002; P10-S01-T002-AC-003 | T003 supplies bounded observation; T004/T005/T006 implement real readers, T007/T008 consume the exact contracts. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry assessment / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T001 | entry | Verify actual source, access and legal-oracle readiness; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/inventory/; dashboard/; reports/; common exports/tests | Common contracts exist; operational areas planned | Exact InventoryQuery/MovementQuery/DashboardQuery/LowQuery and finite rows/summaries/meta/problem projections | No independent browser DTO or database logic in contracts |
| Backend query parsers/mappers; frontend shared URL/API adapters | Planned/reuse actual owner equivalents | Allowlisted canonical API filter/sort/enums and browser mapping | No raw database pipeline/client workspace authority |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Integrate closed D30 query shapes: inventory q/state/W/B/product/lowStock; movements q/W/B/product/movementType/local-day range; dashboard W only/default active/no pagination; LowQuery q/W/product with active-only eligibility. Bin requires matching warehouseId; W is warehouseId or warehouseScope=active, mutually exclusive.
2. Preserve literal outer-trim/NFC≤100-code-point search, current versus recorded fields, allowed repeated movementType/status sets, exact lifecycle/UI slug adapters, finite sort/order and stable identity tie-breakers. Unknown fields/operators/repeated singleton/unsupported dates or selectors reject.
3. Integrate exact balance/warehouseZero/binZero display identities/nulls, InventorySummary visibleGroupsFullMatch/warehouseContext, MovementSummary, LowRow/LowSummary and Dashboard fields. Rows are finite arrays with exact common meta/page/observation; no raw model/control/source payload.
4. Use canonical input/query/scalar bounds and exact safe output integer/revision handling. Dates are Day values with event-calendar semantics, not an invented timestamp variant; exact errors include scoped404/own-parent422/FILTER_CONTEXT_CHANGED409/read unavailable.
5. Define meaningful schema/export/serialization/normalization boundary checks and register actual API/UI consumers. No export body/ledger/action/key/journal or package/version/provider selection added here.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T002-AC-001 | Valid default/min/max/search/set/scope/date shapes plus invalid operators/unknown/repeated/foreign-parent cases | Exact D30 allowlists/defaults/enum adapters, no coerced/broadened query, bin/W consistency and safe typed errors | D30 §§2/5/14; AS-013-C03; P10-V07/V08 | P10-S01-T002-VERIFY-001 |
| P10-S01-T002-AC-002 | Serialize genuine and derived-zero rows, summaries/dashboard/low projections | Exact real versus null mutation identity/display keys, bounded visible-group/context arrays and canonical metadata/scalars; no raw BSON/BigInt/private control fields | D30 §§3–4/12/15; BR-025; P10-V03/V10/V22 | P10-S01-T002-VERIFY-002 |
| P10-S01-T002-AC-003 | Inspect actual package exports/route/state adapters | One shared contract/read owner, both plans included, supporting low-stock read retained in reports; no competing stock store/export posting action or future S02 dependency cycle | D04/23/28; master cross-phase controls | P10-S01-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T002-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T002-AC-001; D30 §§2/5/14; AS-013-C03; P10-V07/V08 | Shared schema/parser/URL adapter boundary assertions. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact D30 allowlists/defaults/enum adapters, no coerced/broadened query, bin/W consistency and safe typed errors | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T002-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T002-AC-002; D30 §§3–4/12/15; BR-025; P10-V03/V10/V22 | Meaningful DTO/export/BSON-to-wire boundary tests. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact real versus null mutation identity/display keys, bounded visible-group/context arrays and canonical metadata/scalars; no raw BSON/BigInt/private control fields | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T002-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T002-AC-003; D04/23/28; master cross-phase controls | Actual ownership/export/consumer consistency review. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | One shared contract/read owner, both plans included, supporting low-stock read retained in reports; no competing stock store/export posting action or future S02 dependency cycle | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T002; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | FR-INV-001/003; FR-DSH-001/002; FR-REP-001/002 supporting; FR-APP-002; BR-024/025; NFR-004; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | D17 §8; D23 §§3–7; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T002 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T002 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | D17 §8; D23 §§3–7; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T003 supplies bounded observation; T004/T005/T006 implement real readers, T007/T008 consume the exact contracts. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T003

**Provide bounded scoped read observations and public collaborator interfaces**

- [ ] P10-S01-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate the reusable read-only primary-snapshot/context/deadline/numeric boundary used by real inventory, movement, low-stock and dashboard readers. Full query semantics are earned by later normal consumers.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Integrate the reusable read-only primary-snapshot/context/deadline/numeric boundary used by real inventory, movement, low-stock and dashboard readers. Full query semantics are earned by later normal consumers. | NFR-003/004/009/012/017; FR-INV-001 supporting; AS-013-C07; BR-024 |
| Consumer and later boundary | Bounded provider, real query/metric/browser consumers explicitly earn their normal integration in later tasks of this sprint. | D04 public module interfaces; D17 §8.3; D23 §7; D29 §§15–18; D30 §§2–3; D31 §§4.2/16.1; D34 §§4/12/15; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-003/004/009/012/017; FR-INV-001 supporting; AS-013-C07; BR-024 | D04 public module interfaces; D17 §8.3; D23 §7; D29 §§15–18; D30 §§2–3; D31 §§4.2/16.1; D34 §§4/12/15 | Actual bounded observation provider; Required-read failure and bounds; Declared provider versus normal consumer scope | P10-S01-T003-AC-001; P10-S01-T003-AC-002; P10-S01-T003-AC-003 | T004 actual inventory/low-stock and T005 movements/T006 dashboard earn normal semantics; T009 integrates concurrency/group/no-effect oracles. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry assessment / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T002 | entry | Integrate exact inventory, movement, dashboard and low-stock read contracts; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| This provider→T004/T005/T006/T009 real query consumers | downstream / exit | Bounded read observation capability first; actual normal query/source/snapshot semantics earned in its real consumers | NOT RUN | No future consumer PASS prerequisite to develop this provider, no component-only result as complete report/metric evidence | Implement provider then qualify real callers on required actual layers |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/infrastructure/database/ bounded read/session helpers; actual database client | Foundation client/Core exists, read composition inspect | One primary read-only snapshot when multiple queries, remaining-time/context/session propagation and safe cleanup | Not the mutating user/workspace-fence posting coordinator |
| Canonical inventory/product/location/purchase/sales/transfer/count <module>.public.ts read interfaces | Actual upstream services required; planned narrow additions | Same caller observation/context for scoped predicates/projections and exact sums | No sibling model/controller imports, nested hidden snapshot or materialized report cache |
| backend/tests/integration/; backend/tests/unit/; existing replica harness | Planned bounded-provider tests | Actual read-only/session/deadline/error/serialization capability and normal consumer contract | Full normal inventory/dashboard integration T004–T006/T009 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Resolve current authoritative private or fixed demo read context under existing access owners. Pass nonoptional trusted workspace/access mode/session/deadline and checked numeric helpers; no client workspace/mode grants access.
2. For composite responses use one bounded primary read-only snapshot transaction with majority commit/same session, or equivalent single aggregate; rows/counts/context/timezone/full matching visible groups cannot use independent snapshots.
3. Expose narrow module public read projections and a caller-owned observation boundary; sequential same-session database work, no independent transaction/commit inside collaborator or direct cross-module model/controller import.
4. Enforce ordinary read 5s database/client 8s boundaries from existing contracts with actual driver/cursor/pool/selection behavior, finite projections/intermediates and safe cancellation/settlement. A timer alone cannot prove the database work stopped.
5. Reads perform no business/control/revision/stock/source/use/currency/accepted-operation writes. Legitimate in-memory limiter/session authorization infrastructure is distinct; no dummy stock write to obtain snapshot consistency.
6. Verify bounded provider using actual isolated database/read context and explicitly labeled component assertions. Full source-specific semantics/concurrent normal producer/read tests belong T004–T006/T009; provider development does not require their future PASS.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T003-AC-001 | Compose safe scoped read collaborators on owned replica with valid current context | One primary snapshot/session/deadline and exact trusted scope across collaborators, no nested mutating coordinator or hidden observation/stock/control writes | D31 §16.1; P10-GATE-003; P10-V09 | P10-S01-T003-VERIFY-001 |
| P10-S01-T003-AC-002 | Required query/serialization/driver deadline fails or disconnects | Response safely unavailable/exact problem, never partial success/derived0/fresh metric; no new scheduling beyond budget and resources actually settled/released | NFR-009/017; D30 §§2/14; P10-V22/V23 | P10-S01-T003-VERIFY-002 |
| P10-S01-T003-AC-003 | Inspect interfaces and current consumer bindings | T004–T006 receive same public observation/checked arithmetic; bounded provider proof not full query/freshness/metrics/browser acceptance and no future-success self-gate | Master §7.11; protocol; P10-V01/V09 | P10-S01-T003-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T003-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T003-AC-001; D31 §16.1; P10-GATE-003; P10-V09 | Actual isolated read/session/primary/cleanup provider checks, full normal consumers T009. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | One primary snapshot/session/deadline and exact trusted scope across collaborators, no nested mutating coordinator or hidden observation/stock/control writes | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T003-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T003-AC-002; NFR-009/017; D30 §§2/14; P10-V22/V23 | Real provider failure/resource checks plus bounded policy vectors. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Response safely unavailable/exact problem, never partial success/derived0/fresh metric; no new scheduling beyond budget and resources actually settled/released | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T003-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T003-AC-003; Master §7.11; protocol; P10-V01/V09 | Actual dependency/interface review. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | T004–T006 receive same public observation/checked arithmetic; bounded provider proof not full query/freshness/metrics/browser acceptance and no future-success self-gate | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T003; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | NFR-003/004/009/012/017; FR-INV-001 supporting; AS-013-C07; BR-024; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | D04 public module interfaces; D17 §8.3; D23 §7; D29 §§15–18; D30 §§2–3; D31 §§4.2/16.1; D34 §§4/12/15; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T003 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T003 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | D04 public module interfaces; D17 §8.3; D23 §7; D29 §§15–18; D30 §§2–3; D31 §§4.2/16.1; D34 §§4/12/15; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T004 actual inventory/low-stock and T005 movements/T006 dashboard earn normal semantics; T009 integrates concurrency/group/no-effect oracles. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T004

**Implement canonical inventory, low-stock and source-context reads**

- [ ] P10-S01-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver the complete inventory reader and shared low-stock pair/read projection with genuine known-zero/archive/whole-warehouse semantics and incoming/transit context. Reports retains its low-stock API owner; this provider is reused by real drilldown T008 and S02.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Deliver the complete inventory reader and shared low-stock pair/read projection with genuine known-zero/archive/whole-warehouse semantics and incoming/transit context. Reports retains its low-stock API owner; this provider is reused by real drilldown T008 and S02. | FR-INV-001/002; FR-REP-001/002 supporting; BR-001/002/013/014/024/025; AS-013-C01; AS-017-C06 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D14/16/17 §§3–4/8; D23 §§3/5.1–5.2/6–7; D29 §§7/15–18; D30 §§5/12; D31 §16.1; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002; FR-REP-001/002 supporting; BR-001/002/013/014/024/025; AS-013-C01; AS-017-C06 | D14/16/17 §§3–4/8; D23 §§3/5.1–5.2/6–7; D29 §§7/15–18; D30 §§5/12; D31 §16.1 | Real persisted/derived inventory identity; Full-warehouse low-stock qualification; Source context and grouped matching totals; Strict/no-effect reader failure | P10-S01-T004-AC-001; P10-S01-T004-AC-002; P10-S01-T004-AC-003; P10-S01-T004-AC-004 | T006 dashboard consumes canonical low/source facts; T007 inventory UI and T008 real low-stock report destination integrate the same reader without duplicated logic. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T003 | entry | Provide bounded scoped read observations and public collaborator interfaces; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ inventory.queries/public interfaces/routes/mapper; canonical balance readers | Models present, operational queries planned | GET /inventory finite persisted/derived-zero/filter/sort/page/group results and shared low-pair projection | One inventory truth; no new balance/available/transit collection |
| Canonical purchasing/transfers/products/warehouses read public interfaces | Actual normal source/master services required | Status-qualified purchase incoming, separate transfer transit/full warehouse low qualification/context | Same current observation; no raw unrelated source rows or page-based supply |
| backend/src/modules/reports/ low-stock public reader adapter; packages/contracts affected exports | Planned supporting read seam | LowQuery/LowRow/LowSummary canonical projection consumed by T008 actual destination | S02 reuses/finishes report family, no copied second low engine |
| backend/tests/integration/inventory.queries.test.ts; targeted unit tests | Planned normal source/known-zero/group tests | Independent ID/quantity/context/absence/archive oracle | Actual UI T007/T008 and cross-task T009 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact scoped query/current linked product/warehouse/bin/master state; inventory active default, archived persisted rows with any archived master, all combines both plus eligible active missing observations.
2. Read canonical balances including retained zeros. Derive warehouseZero only for eligible active product/warehouse with no persisted balance, binZero only for explicit actual valid bin absence; null fake balance/revision and exact display keys. Never combine warehouse missing summary with persisted bin rows for same pair, insert a balance/bin or use display key as mutation authority.
3. Compute A=H−R with exact checked quantities. Shared low-pair projection sums all active bins per active product/warehouse and qualifies A<=threshold before inventory bin narrowing; threshold 0/A0 and active warehouse without bins qualify, another warehouse surplus does not hide pair.
4. Compose eligible Issued/Partially Received positive PO remaining and genuine inTransit dispatched-unreceived quantities through same-session source public reads. Incoming purchase, inbound/outbound transfer context and once-counted workspace transit remain separate from availability/bin totals.
5. Filter/sort deterministically before pagination; return exact matching counts and only visible group keys' full-filter totals≤100 with correct captions/totalsScope. Inventory group warehouseId=null; warehouseContext for visible product/warehouse pairs≤100 full warehouse context before bin narrowing, no repeated additive supply.
6. Return shared LowRow/LowSummary projection through reports' narrow adapter for T008. Dashboard T006 deduplicates/counts full matching product IDs within a bounded scoped aggregate, never counts low report page or SKU/bin rows.
7. Detect inconsistent archived nonzero H/R or broken source/required query as exact safe integrity/unavailable problem, not hidden stock/derived zero. Verify actual normal F34-09/current/archive/bin/threshold/zero/strict query/group/no-effect cases.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T004-AC-001 | Normal retained zero, absent product/warehouse/bin, warehouse without bins and current/archive/all filters | Exact finite row kind/display/nulls with no duplicate pair/derived archived zero or read materialization; valid archive history retained and archived nonzero anomaly safely fails | FR-INV-001; P10-V03; D30 §12 | P10-S01-T004-VERIFY-001 |
| P10-S01-T004-AC-002 | Normal multi-bin/multi-warehouse product with threshold boundary/known zero and narrowed bin filter | Inclusive available basis computed before narrowing, correct low pairs/distinct products, no incoming/transit/other warehouse surplus masking; LowRow/LowSummary exact shared read | AS-013-C01; BR-001/002; P10-V02/V03/V06 | P10-S01-T004-VERIFY-002 |
| P10-S01-T004-AC-003 | Normal legal incoming 7 + 2 = 9/transit 3 and same product spanning page/warehouses/bins | Canonical source-state qualified supply/context separate from H/R/A; visible keys full matching totals/context scope exact, no page sums/repeated additive quantities or mixed-unit grand total | FR-INV-002; P10-V02/V10; SG-05 | P10-S01-T004-VERIFY-003 |
| P10-S01-T004-AC-004 | Invalid/foreign/wrong-parent/filter/page/sort or required read/integrity/overflow failure | Exact safe problem or truthful successful empty beyond-range, no broadened query/failed as zero/partial summary and no business/control/source/stock/evidence writes | BR-024/025; NFR-009/017; P10-V03/V07/V22/V24 | P10-S01-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T004-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T004-AC-001; FR-INV-001; P10-V03; D30 §12 | Actual scoped API/replica/normal master and explicit anomaly observations. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact finite row kind/display/nulls with no duplicate pair/derived archived zero or read materialization; valid archive history retained and archived nonzero anomaly safely fails | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T004-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T004-AC-002; AS-013-C01; BR-001/002; P10-V02/V03/V06 | Real normal independent stock/low-pair source oracle. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Inclusive available basis computed before narrowing, correct low pairs/distinct products, no incoming/transit/other warehouse surplus masking; LowRow/LowSummary exact shared read | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T004-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T004-AC-003; FR-INV-002; P10-V02/V10; SG-05 | Actual normal coherent API/replica source and independently calculated full-match groups. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Canonical source-state qualified supply/context separate from H/R/A; visible keys full matching totals/context scope exact, no page sums/repeated additive quantities or mixed-unit grand total | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T004-VERIFY-004 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T004-AC-004; BR-024/025; NFR-009/017; P10-V03/V07/V22/V24 | Direct API/real read-fault and before-after canonical collection assertions. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact safe problem or truthful successful empty beyond-range, no broadened query/failed as zero/partial summary and no business/control/source/stock/evidence writes | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T004; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | FR-INV-001/002; FR-REP-001/002 supporting; BR-001/002/013/014/024/025; AS-013-C01; AS-017-C06; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | D14/16/17 §§3–4/8; D23 §§3/5.1–5.2/6–7; D29 §§7/15–18; D30 §§5/12; D31 §16.1; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T004 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T004 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | D14/16/17 §§3–4/8; D23 §§3/5.1–5.2/6–7; D29 §§7/15–18; D30 §§5/12; D31 §16.1; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T006 dashboard consumes canonical low/source facts; T007 inventory UI and T008 real low-stock report destination integrate the same reader without duplicated logic. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T005

**Implement immutable movement history with exact date and affected-location filters**

- [ ] P10-S01-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Complete the canonical physical movement list/detail reader, finite summary and source-link data used by inventory, recent movements and later movement reports. No physical event is added by read composition.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Complete the canonical physical movement list/detail reader, finite summary and source-link data used by inventory, recent movements and later movement reports. No physical event is added by read composition. | FR-INV-003/004 supporting history; BR-018/024; FR-APP-002; AS-017-C06; AS-013-C02/C03/C07 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D17 §§6/8.2–8.3; D23 §§5.4/6–7; D28 §§5/9; D29 §§12/15–18; D30 §§4–5/12; D31 §16.1; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-003/004 supporting history; BR-018/024; FR-APP-002; AS-017-C06; AS-013-C02/C03/C07 | D17 §§6/8.2–8.3; D23 §§5.4/6–7; D28 §§5/9; D29 §§12/15–18; D30 §§4–5/12; D31 §16.1 | Actual immutable filtered list/detail; Stable26 and finite full-match groups; Calendar, failure and no-effect | P10-S01-T005-AC-001; P10-S01-T005-AC-002; P10-S01-T005-AC-003 | T006 recent movements and T007 actual list/detail/source UI consume this canonical reader; S02 reuses it for report/CSV. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T003 | entry | Provide bounded scoped read observations and public collaborator interfaces; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ movement queries/public interface/routes/mapper | Physical model exists, normal query owner planned | GET /movements and /movements/:id exact immutable finite DTO/query/summary | Affected warehouse/bin, not transfer counterpart/source union |
| Shared date/query/numeric contracts and source read collaborators | Actual read context/provider T003 required | Recorded SKU/name/unit/source/actor/reason, scoped historical links and local event-time conversion | No raw actor credential/search keys/control documents |
| backend/tests/integration/movements.queries.test.ts; focused date/adapter tests | Planned normal physical/source/date fixtures | Literal matching IDs/stable tie ordering/boundary/group/no-effect oracle | Browser T007, dashboard T006, full report/CSV later S02 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use exact MovementQuery and scoped historical product/bin/warehouse selectors, literal search on recorded movement fields, finite movementType mapping, affected warehouse/bin filtering and authorized detail/source relationships.
2. Map immutable source/contribution/type/leg/balance/recorded snapshots/actor/time/reason exactly. Include guarded opening/receipt/shipment/transfer legs/nonzero count only, no reserve/pick/release/closure/zero-count pseudo-events or mutation API.
3. Default postedAt descending then ID descending, allow ascending with same-direction identity tie. Apply filters/order before page, exact matchingMovements and visible group full-match netChange by product/unit/affected warehouse, not a closing stock total.
4. Convert from/to Day in the observation's current configured workspace timezone to [local start,next local day start) UTC. No explicit timestamp variant/fixed 24h/defaultUTC; reject invalid/reversed/unresolvable maximum end and preserve exact metadata.
5. Verify F34-10's normal 26 included IDs with same-time identity ties/excluded warehouse/day/foreign, plus independent Kolkata / New York 23/25-hour/start/end vectors. Use trusted isolated clock, never client posting time or raw movement inserts.
6. Preserve authorized archive/rename recorded history and scope-correct source links. Fail required query/integrity/numeric bound safely, no business/control/movement writes; tests use independent manifests, not this reader as its own expected oracle.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T005-AC-001 | Normal physical sources/recorded-label changes/archive, transfer counterpart and nonphysical/zero count actions | Exact authorized nonzero immutable movement rows/detail/source context, affected-location predicates, recorded snapshots/actor/reason and no invented event or private actor field | FR-INV-003; BR-018; P10-V04/V06 | P10-S01-T005-VERIFY-001 |
| P10-S01-T005-AC-002 | Normal F34-10 unchanged matching IDs with exclusions/tied times and mixed product/warehouse groups | 25 + 1/total 26 and exact deterministic IDs/order, full matching visible group net values/counts, correct empty/max/beyond page and no self-filter oracle | AS-013-C02/C03; P10-V07/V10/V11 | P10-S01-T005-VERIFY-002 |
| P10-S01-T005-AC-003 | Trusted local day/DST boundary, foreign/wrong parent/invalid query/date/read failure | Exact independent 23 / 24 / 25-hour inclusion/errors/meta, no broadened/failed as zero/partial history and no business/control/physical evidence changes | AS-013-C07; P10-V08/V09/V22/V24 | P10-S01-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T005-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T005-AC-001; FR-INV-003; BR-018; P10-V04/V06 | Actual normal API/replica/source/history comparison. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact authorized nonzero immutable movement rows/detail/source context, affected-location predicates, recorded snapshots/actor/reason and no invented event or private actor field | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T005-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T005-AC-002; AS-013-C02/C03; P10-V07/V10/V11 | Real query/API independent expected IDs/group arithmetic. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | 25 + 1/total 26 and exact deterministic IDs/order, full matching visible group net values/counts, correct empty/max/beyond page and no self-filter oracle | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T005-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T005-AC-003; AS-013-C07; P10-V08/V09/V22/V24 | Unit/date corpus plus actual normal API/replica fault/no-effect checks. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact independent 23 / 24 / 25-hour inclusion/errors/meta, no broadened/failed as zero/partial history and no business/control/physical evidence changes | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T005; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | FR-INV-003/004 supporting history; BR-018/024; FR-APP-002; AS-017-C06; AS-013-C02/C03/C07; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | D17 §§6/8.2–8.3; D23 §§5.4/6–7; D28 §§5/9; D29 §§12/15–18; D30 §§4–5/12; D31 §16.1; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T005 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T005 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | D17 §§6/8.2–8.3; D23 §§5.4/6–7; D28 §§5/9; D29 §§12/15–18; D30 §§4–5/12; D31 §16.1; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T006 recent movements and T007 actual list/detail/source UI consume this canonical reader; S02 reuses it for report/CSV. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T006

**Compose one-observation dashboard metrics with correct distinct counts**

- [ ] P10-S01-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver the complete dashboard API using full canonical low-pair, eligible purchase, sales-state and immutable movement facts under one bounded observation. Distinct document/SKU metrics remain separate from report row counts.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Deliver the complete dashboard API using full canonical low-pair, eligible purchase, sales-state and immutable movement facts under one bounded observation. Distinct document/SKU metrics remain separate from report row counts. | FR-DSH-001/002 supporting parameters; BR-001/002/018/024; AS-017-C06; AS-013-C01/C07 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D23 §§3–4/7/12; D28 §9; D29 source/index contracts; D30 §§3/5/12/14; D31 §16.1; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DSH-001/002 supporting parameters; BR-001/002/018/024; AS-017-C06; AS-013-C01/C07 | D23 §§3–4/7/12; D28 §9; D29 source/index contracts; D30 §§3/5/12/14; D31 §16.1 | Distinct full-source metric oracle; Exact active scope/current selector; One coherent bounded response; Finite contract and consumer readiness | P10-S01-T006-AC-001; P10-S01-T006-AC-002; P10-S01-T006-AC-003; P10-S01-T006-AC-004 | T008 real dashboard and all drilldowns consume API; T009 qualifies integrated observations/oracles. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T004 | entry | Implement canonical inventory, low-stock and source-context reads; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T005 | entry | Implement immutable movement history with exact date and affected-location filters; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/dashboard/dashboard.queries.ts; dashboard.routes/mapper/public interface | Planned module, no actual dashboard at foundation baseline | GET /dashboard exact DashboardQuery/DTO, one observation and bounded latest 10 | No persisted dashboard totals or second stock truth |
| Actual inventory/purchasing/sales/movement public read interfaces | Normal scoped source platform prerequisite | Full distinct low product/positive-open PO/Confirmed-Picked SO IDs or bounded aggregate counts, recent physical rows | No page-only counts/separate hidden query snapshots |
| backend/tests/integration/dashboard.queries.test.ts; focused policy tests | Planned legal normal granularity/source/scope cases | Independent distinct-ID/physical/source-time/snapshot expectations | UI/drilldowns T008; concurrency T009 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate DashboardQuery only warehouseId or warehouseScope=active, default explicit All active even if one. Resolve actual selected active warehouse set0..3 under current trusted context; invalidated archived selector409 FILTER_CONTEXT_CHANGED, unknown/foreign scoped404, no silent fallback.
2. Count distinct active product IDs low in at least one selected active warehouse from full warehouse A<=threshold including known zero. Deduplicate/count inside a bounded scoped aggregate; never count pair/bin rows or low report page.
3. Count distinct Issued/Partially Received POs with any positive eligible line at selected receiving warehouses; status-sensitive open quantity, not line/page count. Count SOs Confirmed or Picked at selected fulfillment warehouses, excluding Draft/Shipped/Cancelled, no new combined fulfillment state.
4. Use canonical movement reader/query projection for latest 10 actual nonzero contributions affecting selected warehouses, postedAt/ID descending. Counterpart mention cannot admit row, physical sources only.
5. Return exact Dashboard.warehouseScope and four components with one meta.observation/timezone/context. Composite reader shares T003 snapshot; any required query fails whole response unavailable, not zero card or mixed old/new current result.
6. Verify legal F34-09 SKU2 versus pair3/A1/B2, a three-line PO with two open lines counted once, legitimate sales state/source transitions, empty eligible-warehouse setup and independent recent source IDs. All-active empty is genuine after successful reads, not unresolved auth/error.
7. Expose only scoped semantic facts for T008 browser drilldown builders; no API-generated private link for demo or materialized metric cache. Qualify actual normal API/source boundary before UI handoff, current broad concurrency T009.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T006-AC-001 | Normal legal stock/zero/transit/purchase/three-line PO/sales states across eligible active warehouses | Correct low distinct SKU vs pairs, eligible PO document not line, Confirmed/Picked SO count and latest 10 affected physical contributions; no page/nonphysical/source-status substitution | FR-DSH-001; P10-V02/V04; D23 §4 | P10-S01-T006-VERIFY-001 |
| P10-S01-T006-AC-002 | Default/one/empty active warehouses, archived invalidated/unknown/foreign selector | Explicit exact current scope; zero setup only successful read, safe exact409/404/422 invalid selectors no broadened All/fresh failed as zero or unauthorized rows | P10-V05/V19; D30 §5/14 | P10-S01-T006-VERIFY-002 |
| P10-S01-T006-AC-003 | Valid normal posting/master/threshold change between internal dashboard queries or required query failure | All four components/timezone observe one bounded primary snapshot or whole response unavailable, no control/stock mutation/persisted total | AS-013-C07; V31-14; P10-V09/V24 | P10-S01-T006-VERIFY-003 |
| P10-S01-T006-AC-004 | Actual API/dashboard schema plus T008 target contract inspection | Exact bounded DTO/recent≤10/canonical count arithmetic/no private source-link authority; full semantic link facts ready without future S02 PASS to build this producer | D30 §§3/12/15; P10-V22; master §7.11 | P10-S01-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T006-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T006-AC-001; FR-DSH-001; P10-V02/V04; D23 §4 | Real normal API/replica independent distinct-ID/source/effect sets. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Correct low distinct SKU vs pairs, eligible PO document not line, Confirmed/Picked SO count and latest 10 affected physical contributions; no page/nonphysical/source-status substitution | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T006-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T006-AC-002; P10-V05/V19; D30 §5/14 | Direct current scoped API and real source queries. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Explicit exact current scope; zero setup only successful read, safe exact409/404/422 invalid selectors no broadened All/fresh failed as zero or unauthorized rows | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T006-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T006-AC-003; AS-013-C07; V31-14; P10-V09/V24 | Actual replica separate-writer/internal-read barrier and no-effect oracle. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | All four components/timezone observe one bounded primary snapshot or whole response unavailable, no control/stock mutation/persisted total | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T006-VERIFY-004 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T006-AC-004; D30 §§3/12/15; P10-V22; master §7.11 | Actual contract/API/consumer interface assertions. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact bounded DTO/recent≤10/canonical count arithmetic/no private source-link authority; full semantic link facts ready without future S02 PASS to build this producer | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T006; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | FR-DSH-001/002 supporting parameters; BR-001/002/018/024; AS-017-C06; AS-013-C01/C07; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | D23 §§3–4/7/12; D28 §9; D29 source/index contracts; D30 §§3/5/12/14; D31 §16.1; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T006 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T006 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | D23 §§3–4/7/12; D28 §9; D29 source/index contracts; D30 §§3/5/12/14; D31 §16.1; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T008 real dashboard and all drilldowns consume API; T009 qualifies integrated observations/oracles. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T007

**Deliver actual inventory and movement screens with applied URL state**

- [ ] P10-S01-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Complete API-backed inventory/movement list/detail/source navigation and filter/query lifetimes on existing routes. No visible zero, grouping caption or stale state is inferred from a failed or retired request.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Complete API-backed inventory/movement list/detail/source navigation and filter/query lifetimes on existing routes. No visible zero, grouping caption or stale state is inferred from a failed or retired request. | FR-INV-001/002/003; FR-APP-002; NFR-006/007/008; AS-017-C01/C06/C07/C08/C09/C10; AS-013-C02/C03 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D07/08/13/26/27/28 §§5/9; D17 §11; D23 §§6–7/10; D30 exact query/DTO/meta; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002/003; FR-APP-002; NFR-006/007/008; AS-017-C01/C06/C07/C08/C09/C10; AS-013-C02/C03 | D07/08/13/26/27/28 §§5/9; D17 §11; D23 §§6–7/10; D30 exact query/DTO/meta | Normal complete list/detail consumer; Applied state and strict user queries; Read lifetime and truthful failures | P10-S01-T007-AC-001; P10-S01-T007-AC-002; P10-S01-T007-AC-003 | T008 integrates dashboard links into these real screens; T010/T012 finish security/current matrix and T011 measured reads. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T004 | entry | Implement canonical inventory, low-stock and source-context reads; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T005 | entry | Implement immutable movement history with exact date and affected-location filters; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/inventory/; pages/movements/; features/inventory/; shared page/route equivalents | Planned wrappers/features; reuse actual D04 structure | Real /app/inventory, /app/movements and movement detail/context links | No new stock action/input or parallel client stock cache |
| Shared URL/search/select/table/pagination/status/query/access/token owners | Actual common UI/access foundation required | Normalized applied query keys/context, search IME/debounce, metadata/captions/states and late-response guards | No private DTO/query/CSV stored persistently |
| tests/e2e/inventory-movements.spec.ts; frontend/tests/ | Planned actual normal source/network UI cases | Filter/sort/page/back/forward/zero/group/history/current context assertions | Full native/engine/manual/AT qualification T012 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire actual strict API/query DTOs to exact protected inventory/movement routes; both private plans included, shared safe demo views only through owning supported context. No stock input derived from displayKey/missing row.
2. URL owns applied search/filter/archive/bin/product/type/date/sort/page/pageSize, local temporary search until applied. IME/debounce/Enter, parent change invalidating bin, apply resets page 1, back/forward/reload/direct links reconstruct canonical state.
3. Show real H/R/A/units, persisted versus known-zero context, separate warehouse incoming/inbound/outbound quantities and correct visible-group full-match caption. No mixed-unit grand total/page-summed balance/low-pair count mislabeled SKU.
4. Movement UI shows recorded source/actor/reason/signed physical type/posting time and authorized historical links. Date label uses configured timezone and exact local-day meaning; filter source/affected location not counterpart.
5. Distinguish loading/setup-empty/no matches/known-zero/invalid filter/unavailable/offline/background-stale/read-denial/current group scope. Keep prior data visibly stale only for same authorized applied filter/context; no previous-filter placeholder disguised as new matches.
6. Query keys include access epoch/mode/workspace/normalized effective query/page; retire forms/tokens/queryclients/results on current context change and guard late completion/cache/toast/navigation. No business mutation on mount/search/filter/focus/reconnect.
7. Verify actual normal filter/no-result/zero/error/group/history and URL cases including26/page 25 + 1/max 100/beyond-range; current accessibility and full matrix T012, independent read races T009.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T007-AC-001 | Actual stock/derived-zero/group/source history through both-plan API-backed views | Correct physical/committed/available/warehouse supply labels, zero identity/captions/history links and finite matching page context, no client recomputation/store/materialization | AS-017-C06; P10-V03/V06/V10; D23 §10 | P10-S01-T007-VERIFY-001 |
| P10-S01-T007-AC-002 | Real search/IME/filter/parent/sort/date/page change, reload/back/forward/invalid selectors | Exact URL/query/default/reset/compatible scope and real server errors, no unfiltered fallback;25 + 1/max 100/empty beyond-range accurate and labels accessible | AS-013-C02/C03; P10-V07/V08; D28 §5 | P10-S01-T007-VERIFY-002 |
| P10-S01-T007-AC-003 | Required query fails or late response after new filter/retired private-demo/principal context | Unavailable/stale/empty/known-zero distinct, no cross-query placeholder/old cache/token/toast/navigation/private persistent DTO or stock-post rollback claim | AS-017-C07–C10; P10-V18/V19/V21 supporting; D07/13 | P10-S01-T007-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T007-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T007-AC-001; AS-017-C06; P10-V03/V06/V10; D23 §10 | Actual browser/network/API/source/independent normal assertions. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Correct physical/committed/available/warehouse supply labels, zero identity/captions/history links and finite matching page context, no client recomputation/store/materialization | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T007-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T007-AC-002; AS-013-C02/C03; P10-V07/V08; D28 §5 | Actual normal browser/query/URL/response assertions. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact URL/query/default/reset/compatible scope and real server errors, no unfiltered fallback;25 + 1/max 100/empty beyond-range accurate and labels accessible | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T007-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T007-AC-003; AS-017-C07–C10; P10-V18/V19/V21 supporting; D07/13 | Actual controlled normal browser/transport/cache/storage/epoch cases. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Unavailable/stale/empty/known-zero distinct, no cross-query placeholder/old cache/token/toast/navigation/private persistent DTO or stock-post rollback claim | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T007; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | FR-INV-001/002/003; FR-APP-002; NFR-006/007/008; AS-017-C01/C06/C07/C08/C09/C10; AS-013-C02/C03; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | D07/08/13/26/27/28 §§5/9; D17 §11; D23 §§6–7/10; D30 exact query/DTO/meta; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T007 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T007 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | D07/08/13/26/27/28 §§5/9; D17 §11; D23 §§6–7/10; D30 exact query/DTO/meta; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T008 integrates dashboard links into these real screens; T010/T012 finish security/current matrix and T011 measured reads. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T008

**Complete dashboard UI and real low-stock/receiving/sales/movement drilldowns**

- [ ] P10-S01-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver actual dashboard selector/cards/recent sources and each meaningful destination. Implement the needed shared low-stock report GET/view early in its existing report owner, avoiding S01→S02→S01 completion cycles.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Deliver actual dashboard selector/cards/recent sources and each meaningful destination. Implement the needed shared low-stock report GET/view early in its existing report owner, avoiding S01→S02→S01 completion cycles. | FR-DSH-001/002; FR-REP-001/002 supporting low-stock read; FR-APP-002; AS-017-C06; AS-013-C01/C03; NFR-006/007/008 |
| Consumer and later boundary | Real low-stock report read/view is early supporting work retained in reports/inventory owners so dashboard link works now. S02 completes remaining all-four report/CSV integration. | D23 §§4/5.2/7/10; D28 §§5/9; D30 §§5/12/15; master early supporting-work rule; P10 §§5–7; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DSH-001/002; FR-REP-001/002 supporting low-stock read; FR-APP-002; AS-017-C06; AS-013-C01/C03; NFR-006/007/008 | D23 §§4/5.2/7/10; D28 §§5/9; D30 §§5/12/15; master early supporting-work rule; P10 §§5–7 | Actual dashboard and active selector; Real supported low-stock destination; Receiving/sales/movement/source links; Observation/ownership and remaining report scope | P10-S01-T008-AC-001; P10-S01-T008-AC-002; P10-S01-T008-AC-003; P10-S01-T008-AC-004 | T009–T013 qualify current normal semantics/observations/security/performance/UI; T014 hands these same low/report/read interfaces to S02. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T004 | entry | Implement canonical inventory, low-stock and source-context reads; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T006 | entry | Compose one-observation dashboard metrics with correct distinct counts; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T007 | entry | Deliver actual inventory and movement screens with applied URL state; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| T004 shared low reader→this task's real report endpoint/view→later S02 | before action / downstream | Low-stock destination fully works in canonical reports owner before S01 completion; S02 reuses it for report family/CSV | NOT RUN; S02 atomic association UNBOUND | Avoid S01→S02→S01 success loop or dead404/mock link; actual early placement recorded when implementing | Complete real bounded low read/view and all existing receiving/sales/movement targets, then hand shared owner to S02 |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/dashboard/; features/dashboard/; real shell/router/shared selectors/cards | Planned real current dashboard wrappers/features | API-backed /app and scoped safe demo equivalents with distinct metrics/observation/selector/status | No client totals/live stock hold or fabricated combined state |
| backend/src/modules/reports/ low-stock routes/query adapter/public reader; frontend/src/pages/reports/ and features/reports/ low-stock view | Planned early supporting consumer, canonical reader T004 | Real GET /reports/low-stock and /app/reports/low-stock using exact LowQuery/LowRow/LowSummary/current UI | Keep reports/inventory owners; S02 extends/reuses, no second report module or full CSV claim |
| Actual /app/receipts receivable and /app/sales-orders current pages/API adapters; movements/source link owner | Upstream actual receiving/sales consumers required; verify present | Support correct W active or warehouseId, positive-open/default receivable, confirmed+picked union and page reset | Small complete existing-owner integration, no new queue lifecycle |
| tests/e2e/dashboard-drilldowns.spec.ts; API low-stock integration; frontend tests | Planned actual normal full-link destination assertions | Unchanged fixture metric/row distinctness, changed-new observation and target scope | Full report family/CSV integration remains S02 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Render exact actual Dashboard data with explicit All active default even one active warehouse; one active selection, genuine empty setup/low zero versus unavailable, current observation and allowed refresh. Invalidated archived selector never silently broadens to All.
2. Build exact D28 context-aware URLs: low→/app/reports/low-stock; receipts→/app/receipts?view=receivable; dispatch→/app/sales-orders?status=confirmed&status=picked; recent→/app/movements plus authorized source links. Preserve warehouseId or supported warehouseScope=active, reset page 1 and map demo prefixes without private link.
3. Implement supporting LowQuery endpoint/view now through reports' canonical adapter to T004 low reader; exact active-only full-warehouse pairs/safe query/page/sort/LowSummary/captions/known-zero/observation states. Dashboard SKU 1 low at 2 warehouses leads to 2 pair rows / 1 distinct SKU, no misreported count.
4. Check actual receiving/sales destination APIs/UI preserve positive receivable and status-union/W filters. Fix affected adapters/public queries in their existing owners if needed; no Draft/terminal receipt inclusion/new combined fulfillment state/empty placeholder navigation.
5. On static normal fixture follow every real link and compare independent expected IDs/source statuses/warehouse set; low count versus pairs and PO documents versus lines distinguished. Intervening legitimate work gives a new destination observation, not forced equality against stale card.
6. Deliver loading/error/stale/keyboard/focus/semantic links/current access and both-plan behavior. Early low-stock supporting scope is a planned integration placement, not a new feature/contract; when implementing update existing affected phase/traceability/record associations under protocol.
7. Leave remaining current-inventory/outstanding/movement report family integration, export affordance/encoding/permit/checkpoint/download behavior to S02; do not enable fake CSV, claim all reports complete, or require S02 future PASS before S01 is consumable.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T008-AC-001 | Normal API-backed default/one/empty/invalidated scope with loading/error/stale/current observations | Correct labeled distinct cards/recent source rows, exact whole-response failure/selector handling and accessible actual links; no client metric rebuild/failed as zero/scope fallback | FR-DSH-001; P10-V04/V05/V21 | P10-S01-T008-VERIFY-001 |
| P10-S01-T008-AC-002 | Click low card on unchanged normal multi-warehouse/known-zero fixture | Real exact low-stock API/view in reports owner shows full-warehouse qualifying pairs/distinct SKU/group/page metadata and preserved scope; no 404/mock/blank placeholder/future S02 cycle | FR-DSH-002; FR-REP-001/002 supporting; P10-V03/V05/V06/V10 | P10-S01-T008-VERIFY-002 |
| P10-S01-T008-AC-003 | Click every normal card/recent-source link with one or all-active selection | Correct existing receiving positive-open/confirmed+picked SO/movement affected-warehouse/source destinations/context/page 1 and expected IDs, no invented queue state/private link from demo | AS-017-C06; D28 §§5/9; P10-V04/V05/V19 | P10-S01-T008-VERIFY-003 |
| P10-S01-T008-AC-004 | Post legitimate source change between dashboard and click; inspect shared reader/route handoff | Destination new observation truthful, low-stock shared owner/interface not duplicated; S02 four-report/CSV remains explicitly unqualified while all actual S01 drilldowns function now | AS-013-C07; master §7.11/cross-phase controls; P10-V09/V26 | P10-S01-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T008-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T008-AC-001; FR-DSH-001; P10-V04/V05/V21 | Actual normal browser/API/source/metric oracle. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Correct labeled distinct cards/recent source rows, exact whole-response failure/selector handling and accessible actual links; no client metric rebuild/failed as zero/scope fallback | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T008-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T008-AC-002; FR-DSH-002; FR-REP-001/002 supporting; P10-V03/V05/V06/V10 | Actual dashboard→low-stock browser/network/replica/independent pair assertion. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Real exact low-stock API/view in reports owner shows full-warehouse qualifying pairs/distinct SKU/group/page metadata and preserved scope; no 404/mock/blank placeholder/future S02 cycle | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T008-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T008-AC-003; AS-017-C06; D28 §§5/9; P10-V04/V05/V19 | Actual current normal browser/direct destination API/independent source IDs. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Correct existing receiving positive-open/confirmed+picked SO/movement affected-warehouse/source destinations/context/page 1 and expected IDs, no invented queue state/private link from demo | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T008-VERIFY-004 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T008-AC-004; AS-013-C07; master §7.11/cross-phase controls; P10-V09/V26 | Actual changed-source navigation plus ownership/dependency/interface review. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Destination new observation truthful, low-stock shared owner/interface not duplicated; S02 four-report/CSV remains explicitly unqualified while all actual S01 drilldowns function now | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T008; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | FR-DSH-001/002; FR-REP-001/002 supporting low-stock read; FR-APP-002; AS-017-C06; AS-013-C01/C03; NFR-006/007/008; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | D23 §§4/5.2/7/10; D28 §§5/9; D30 §§5/12/15; master early supporting-work rule; P10 §§5–7; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T008 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T008 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | D23 §§4/5.2/7/10; D28 §§5/9; D30 §§5/12/15; master early supporting-work rule; P10 §§5–7; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T009–T013 qualify current normal semantics/observations/security/performance/UI; T014 hands these same low/report/read interfaces to S02. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T009

**Qualify coherent snapshots, full-match groups, dates and read no-effect**

- [ ] P10-S01-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Prove cross-task current inventory/movement/low/dashboard semantics using independent normal fixtures, real concurrent source writes and full matching metadata. Keep static26, source-change and failed-read oracles distinct.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Prove cross-task current inventory/movement/low/dashboard semantics using independent normal fixtures, real concurrent source writes and full matching metadata. Keep static26, source-change and failed-read oracles distinct. | FR-INV-001/002/003; FR-DSH-001/002; AS-013-C01/C02/C03/C07; BR-001/002/018/024/025; NFR-009/012/017 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | P10-V02–V11/V22/V24 current branches; D23 §§7/12; D29–31 reads; D32 §16; D34 §§5/12/15; V31-14/V34-14; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002/003; FR-DSH-001/002; AS-013-C01/C02/C03/C07; BR-001/002/018/024/025; NFR-009/012/017 | P10-V02–V11/V22/V24 current branches; D23 §§7/12; D29–31 reads; D32 §16; D34 §§5/12/15; V31-14/V34-14 | Independent current source/metric oracle; One response versus new requests; Exact finite group/page/date observations; Failures and no business effect | P10-S01-T009-AC-001; P10-S01-T009-AC-002; P10-S01-T009-AC-003; P10-S01-T009-AC-004 | T010 security/current epochs and T011 measured resources reuse these real source/query interfaces; S02 export equality remains separate. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T004 | entry | Implement canonical inventory, low-stock and source-context reads; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T005 | entry | Implement immutable movement history with exact date and affected-location filters; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T006 | entry | Compose one-observation dashboard metrics with correct distinct counts; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T007 | entry | Deliver actual inventory and movement screens with applied URL state; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T008 | entry | Complete dashboard UI and real low-stock/receiving/sales/movement drilldowns; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/inventory-dashboard.observation.test.ts; normal source fixtures/replica harness | Planned actual independent snapshot/barrier/fault tests | One response generation/context/groups versus actual current source writers; coherent before-after collections | No raw H/R/source/evidence insert or controller helper as oracle |
| Actual canonical reader/date/group/serialization owners and tests/e2e/ | Normal API/UI producers T004–T008 required | Fix real owner defects and normal group/page/date/source-no-effect consumer assertions | No rebuilt metric cache/stock patch or invisible failed branch |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Construct F34-09 through normal guarded A openings 7 / 2, dispatch 3, A reserve 5 greedy 4 / 1 then completed receipt 6, B partial 3/closed-source 3/ship 1 / reserve 1, eligible separate issue2 and Draft100; assert H/R/physical/source/control provenance rather than raw R. Legal incoming 9 source correction already present.
2. Independently verify P at A H=12 / R=5 / A=7 and B H=5 / R=1 / A=4, threshold 5; Z known zero threshold 0, all-active SKU=2 / pairs=3 / A card=1 / B card=2; transit 3 and incoming 9 do not affect A. Add separate legal three-line PO/dispatch source-state fixture without double-counting setup stock into asserted baseline.
3. Use independent literal F34-10 included IDs and exclusions for25 + 1/total 26 and stable ties. Freeze writes for static page equality; later full CSV26 assertion belongs S02. Separately accept source changes between page/refetch/drilldown requests and assert new observation rather than frozen data.
4. Pause actual internal rows/counts/groups/low/incoming/transit/timezone/card reads while normal receipt/reservation/shipment/transfer/count/threshold/master action commits: same response all one bounded primary snapshot or unavailable. No in-memory/mock-only isolation proof or mixed old/new cards.
5. Test more matching rows/groups than page/100 keys, same product across bins/warehouses/pages; independent full-filter totals for exactly visible keys≤100, inventory group warehouseId=null/warehouseContext before bin narrowing, no current-page sum/all-groups embedded claim.
6. Exercise Kolkata event date and independent New York 23/25-hour boundary vectors, invalid/reversed/max-next-boundary rejection, current/recorded literal search/finite sort and beyond-range metadata under actual API/current UI. Required read/overflow/integrity failure never zero.
7. Compare relevant canonical business/source/balance/reservation/movement/operation/master controls/currency/use facts before/after read, fault and disconnected observation. Reads create no business change; settle tracked work before owned cleanup, preserving source writers' independent accepted changes.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T009-AC-001 | Real normal legal F34-09 and separate granularity source fixtures | Exact canonical physical/commitment/source H/R/A/low SKU-pair/incoming 9/transit 3/document/physical count expectations agree, no raw data/helper/page arithmetic or setup-stock double count | AS-013-C01; AS-017-C06; SG-05; P10-V02/V04/V06 | P10-S01-T009-VERIFY-001 |
| P10-S01-T009-AC-002 | Normal source change between internal reads and separate writes between page/drilldown requests | Each composed response rows/cards/counts/groups/context/timezone coherent or unavailable; new request reflects its own observation with honest metadata, no token/commit watermark/retained navigation snapshot | AS-013-C07; P10-V09; V31-14 | P10-S01-T009-VERIFY-002 |
| P10-S01-T009-AC-003 | Independent26 IDs, >page/>100 group keys, same product across bins/warehouses and local event boundary corpus | 25 + 1/total 26/static tie order, full matching visible-key totals/context≤100, exact23/24/25-hour query/invalid/beyond-range behavior; no page sums/cross-page duplicate totals/fixed 24h | AS-013-C02/C03/C07; P10-V07/V08/V10/V11 | P10-S01-T009-VERIFY-003 |
| P10-S01-T009-AC-004 | Required read/overflow/integrity/driver/disconnect failure around genuine reader | Exact safe failure with no fabricated zero/current partial result or source/control/stock/use/currency/accepted effect from read; independent normal writer retained, resources quiescent before cleanup | P10-V03/V22/V24; D31 §16.1 | P10-S01-T009-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T009-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T009-AC-001; AS-013-C01; AS-017-C06; SG-05; P10-V02/V04/V06 | Actual normal API/replica/UI independent manifests and coherent source facts. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact canonical physical/commitment/source H/R/A/low SKU-pair/incoming 9/transit 3/document/physical count expectations agree, no raw data/helper/page arithmetic or setup-stock double count | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T009-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T009-AC-002; AS-013-C07; P10-V09; V31-14 | Actual replica separate-session read barrier/normal writer and current browser navigation. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Each composed response rows/cards/counts/groups/context/timezone coherent or unavailable; new request reflects its own observation with honest metadata, no token/commit watermark/retained navigation snapshot | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T009-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T009-AC-003; AS-013-C02/C03/C07; P10-V07/V08/V10/V11 | Actual query/API/browser plus independent pure date/overflow vectors. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | 25 + 1/total 26/static tie order, full matching visible-key totals/context≤100, exact23/24/25-hour query/invalid/beyond-range behavior; no page sums/cross-page duplicate totals/fixed 24h | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T009-VERIFY-004 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T009-AC-004; P10-V03/V22/V24; D31 §16.1 | Actual replica/API source-control before-after/resource observations. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact safe failure with no fabricated zero/current partial result or source/control/stock/use/currency/accepted effect from read; independent normal writer retained, resources quiescent before cleanup | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T009; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | FR-INV-001/002/003; FR-DSH-001/002; AS-013-C01/C02/C03/C07; BR-001/002/018/024/025; NFR-009/012/017; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | P10-V02–V11/V22/V24 current branches; D23 §§7/12; D29–31 reads; D32 §16; D34 §§5/12/15; V31-14/V34-14; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T009 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T009 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | P10-V02–V11/V22/V24 current branches; D23 §§7/12; D29–31 reads; D32 §16; D34 §§5/12/15; V31-14/V34-14; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T010 security/current epochs and T011 measured resources reuse these real source/query interfaces; S02 export equality remains separate. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T010

**Verify both-plan scope, fixed-demo denial and current query lifetimes**

- [ ] P10-S01-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify actual API/browser read authorization across selectors, aggregates, source links and current contexts. Preserve both-plan core reads and finite demo projections without requiring full P11 sample publication to build its consumer.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Qualify actual API/browser read authorization across selectors, aggregates, source links and current contexts. Preserve both-plan core reads and finite demo projections without requiring full P11 sample publication to build its consumer. | NFR-003/004/007/008; BR-024/026 supporting; AS-010-C01/C02/C03/C04/C05/C06; AS-011-C01/C02/C03 supporting; AS-017-C07/C08/C09/C10 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D12/13/23/24/25; D28; D30 §§3/5/12/14–15; D31 §16; P10-V18–V20 current read branches; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-003/004/007/008; BR-024/026 supporting; AS-010-C01/C02/C03/C04/C05/C06; AS-011-C01/C02/C03 supporting; AS-017-C07/C08/C09/C10 | D12/13/23/24/25; D28; D30 §§3/5/12/14–15; D31 §16; P10-V18–V20 current read branches | Both-plan and scoped direct reads; Fixed demo finite read/deny contract; Retired lifetime and retained legal history | P10-S01-T010-AC-001; P10-S01-T010-AC-002; P10-S01-T010-AC-003 | T011 local read resources, T012 current matrix and T013 cross-task integration retain exact full sample/CSV/global qualifiers. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T007 | entry | Deliver actual inventory and movement screens with applied URL state; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T008 | entry | Complete dashboard UI and real low-stock/receiving/sales/movement drilldowns; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T009 | entry | Qualify coherent snapshots, full-match groups, dates and read no-effect; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/inventory-dashboard.security.test.ts; actual private/demo/access/query/source public owners | Planned normal two-context/current owner/plan cases | Direct scoped inventory/movement/dashboard/early low report metadata and linked-resource enforcement | No client key/display ID/plan/workspace authority |
| tests/e2e/inventory-dashboard.access.spec.ts; shared access/query/router plus features | Actual normal screens required | Retired response/query/token/cache/toast/navigation and safe fixed-demo links/projections | No private persistent DTO/CSV or owner-cookie elevation |
| Actual plan/archive/transfer/history services | Normal domain owners prerequisite for historical branch | Legitimate received-transfer/source-cleared/archive/exact-one downgrade and historical reads | No raw plan reset/unfinished transit archive; full billing/replay owner later |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Build isolated normal private contexts and current configured owners, Starter one-warehouse and legitimate Pro multiple-warehouse fixtures. Core inventory/movements/dashboard/low report GETs succeed on both when eligible; no Pro read gate.
2. Probe foreign/wrong-parent warehouse/bin/product/source/movement and mixed filters, stale active dashboard selector, missing/expired/ineligible session/authVersion/read authority, strict methods/body/query/limits. Scope every aggregate/group/count/context/join and source link, safe exact D30 problems with no foreign echoes.
3. Use actual fixed-demo read binding only under owning safe isolated target setup; exact finite projection/Actor transform/removed trusted IDs/revisions/control/private fields, links remain demo. Recognized demo mutation/export/result probes deny even owner cookie/CSRF and do not proxy private data.
4. Separate current finite projection/denial/read-context integration from full canonical D32 public sample/manifest/binding/publication/redaction positive that P11 owns. No unsafe partial public seed/private fallback or future full seed PASS prerequisite to develop read producer; record exact unavailable positive branch.
5. Exercise logout/demo/private re-login/principal/workspace retirement/new filter/delayed response/outage/focus/reconnect. All query keys/current tokens/DTO/cache/toast/navigation guarded by current epoch, old same-filter stale state only within correct scope; no persisted private payload or mount-triggered business mutation.
6. On a reachable normal Pro full-transfer sequence, legitimately clear/archive the extra source warehouse after stock/open guards and downgrade to one active. Core/history/recorded labels remain readable, new Pro CSV denial remains actual server boundary where recognized; full CSV positive/current checkpoint S02 and accepted transfer replay P11/source owner.
7. Verify actual API/current browser direct source/query/storage observations and fix canonical owner defects. Policy/anomaly vectors explicitly labeled, no normal bypass hidden by safe demo schema tests.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T010-AC-001 | Actual normal Starter/Pro and two private current owner contexts plus foreign/parent/session/filter probes | Included reads correct both plans, every query/aggregate/summary/source/detail link current-authorized with exact safe denial/error and no foreign payload or client authority | AS-010-C01–C06; AS-011-C01; P10-V19 | P10-S01-T010-VERIFY-001 |
| P10-S01-T010-AC-002 | Safe actual isolated demo read context or exact projection vector and owner-cookie forbidden probes | Finite safe sample projection and demo-scoped links, recognized mutation/export/result denial at API; no private fallback/elevation/hidden trusted control. Full published canonical sample positive remains precisely P11 if not yet actual | D13/25/30 §15; P10-V19; BR-024 | P10-S01-T010-VERIFY-002 |
| P10-S01-T010-AC-003 | Delayed old private/filter responses, re-login/demo/current epoch and reachable historical archive/downgrade sequence | No retired data/token/cache/toast/nav/private persistence, same-scope stale truthful; authorized recorded Pro-era movement/transfer history reads after legitimate downgrade without illegal archive or raw plan change | AS-017-C07–C10; P10-V18/V20; FR-PLN-004 supporting | P10-S01-T010-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T010-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T010-AC-001; AS-010-C01–C06; AS-011-C01; P10-V19 | Actual direct normal API/replica/browser independent scope assertions. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Included reads correct both plans, every query/aggregate/summary/source/detail link current-authorized with exact safe denial/error and no foreign payload or client authority | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T010-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T010-AC-002; D13/25/30 §15; P10-V19; BR-024 | Actual direct guard/read binding plus explicit scoped projection tests; full positive limits recorded. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Finite safe sample projection and demo-scoped links, recognized mutation/export/result denial at API; no private fallback/elevation/hidden trusted control. Full published canonical sample positive remains precisely P11 if not yet actual | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T010-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T010-AC-003; AS-017-C07–C10; P10-V18/V20; FR-PLN-004 supporting | Actual current browser/network/storage and normal archive/plan/history API evidence. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | No retired data/token/cache/toast/nav/private persistence, same-scope stale truthful; authorized recorded Pro-era movement/transfer history reads after legitimate downgrade without illegal archive or raw plan change | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T010; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | NFR-003/004/007/008; BR-024/026 supporting; AS-010-C01/C02/C03/C04/C05/C06; AS-011-C01/C02/C03 supporting; AS-017-C07/C08/C09/C10; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | D12/13/23/24/25; D28; D30 §§3/5/12/14–15; D31 §16; P10-V18–V20 current read branches; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T010 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T010 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | D12/13/23/24/25; D28; D30 §§3/5/12/14–15; D31 §16; P10-V18–V20 current read branches; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T011 local read resources, T012 current matrix and T013 cross-task integration retain exact full sample/CSV/global qualifiers. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T011

**Measure actual query workload, numeric bounds and resource cleanup**

- [ ] P10-S01-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify current S01 inventory/movement/dashboard/early-low read performance, exact serialization/admission/deadline and finite memory/session/cursor behavior at documented isolated workloads. CSV and remaining reports are S02 scopes.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Qualify current S01 inventory/movement/dashboard/early-low read performance, exact serialization/admission/deadline and finite memory/session/cursor behavior at documented isolated workloads. CSV and remaining reports are S02 scopes. | NFR-004/009/012/014/017; AS-018-C04/C05; AS-013-C01/C03/C07; P10-V22–V24; V34-14/22 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D29 §§2/15–18; D30 §§2/5/12; D31 §§4.2/16.1; D34 §§4/7/15–16; D35 §§7.3/9; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-004/009/012/014/017; AS-018-C04/C05; AS-013-C01/C03/C07; P10-V22–V24; V34-14/22 | D29 §§2/15–18; D30 §§2/5/12; D31 §§4.2/16.1; D34 §§4/7/15–16; D35 §§7.3/9 | Measured normal current read workload; Exact numeric/DTO/bound guards; Read deadline/admission/cleanup/logging | P10-S01-T011-AC-001; P10-S01-T011-AC-002; P10-S01-T011-AC-003 | T012 qualifies actual current UI lanes; S02 measures remaining report/CSV preparation/bytes/permits and P13 deployed resources/edge separately. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T004 | entry | Implement canonical inventory, low-stock and source-context reads; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T005 | entry | Implement immutable movement history with exact date and affected-location filters; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T006 | entry | Compose one-observation dashboard metrics with correct distinct counts; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T008 | entry | Complete dashboard UI and real low-stock/receiving/sales/movement drilldowns; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T009 | entry | Qualify coherent snapshots, full-match groups, dates and read no-effect; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T010 | entry | Verify both-plan scope, fixed-demo denial and current query lifetimes; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ targeted query/resource cases; tests/fixtures/ owned workload builders | Planned actual normal W34-R/L/B/F setup/read measurements | Exact physical/source counts, predicates/query plans/deadlines/error/bytes/memory and resource cleanup | Setup cap/real security/rate windows remain enabled |
| Canonical inventory/dashboard/reports-low query owners; actual index/schema migration owner if justified | Actual schemas/models exist; query/index behavior inspect | Fix actual expensive scoped scans/joins/sorts/known-zero/serialization/index defects within owners | No arbitrary extra search engine/report materialization or unmeasured index-only promise |
| Existing Evidence/monitoring owners | Future actual metadata/artifacts only | Safe timings/context/request-correlation/row-byte/rejection/result/limits | No full URL/search/filter/CSV/session/body/keys/private contact logs |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Build normal W34-R under D34 one-writer 30-minute setup cap and ≤100-line bounded operations, synthetic owner Starter→legitimate Pro before second warehouse. Assert 1,000 products/2 warehouses / 10 bins / 9,500 balances / 9,600 default inventory rows / 9,680 movements / 745 accepted operations from independent action manifest, not patched import.
2. Measure current inventory/search/current/archive/bin/full-low/low-pair/dashboard/movement representative first/deep/max/no-match queries with actual scoped explain plans separately from latency. No claim that substring/computed low/known-zero/cartesian joins are index-only.
3. Use 3 warmups and 20 measured current read requests per case at concurrency 1, paced within actual applicable30/120/300-per-minute windows; exclude/report fixture/pacing time. Record p50/p95/max/every error, DB observation/encoding/end-to-end, bytes/heap/RSS/connections/cursors/cleanup and exact one-process/topology/OS/runtime context.
4. Verify ordinary 5s DB/client 8s deadline and actual pool/selection/command/cursor cancellation/settlement on tiny W34-F faults; no hidden continued scheduling/unbounded resource leak/timeout accepted as normal capacity success. Warm/cold/startup separate; actual deployed/multi-member results later.
5. Exercise exact integer/BSON/lean/aggregation-to-JSON revisions/quantities/counts/group sums/safe bounds, separate low-level overflow vectors and maximum legal shapes, route request/target/query/response limits. No raw BigInt/ExtendedJSON, rounding/truncation/unsafe huge skip or invalid business rows just to overflow.
6. Qualify applicable expensive/general read fixed-window admission/Retry-After/bounded 8,192 counter keys/capacity 503 under D30, actual network/proxy only safe local scope, policy injected clocks distinctly labeled. No CSV permit/encoding/deployed transform PASS from S01.
7. Any justified new index/query fix follows owning D29/setup/migration and actual affected measurement; reuse valid evidence after unchanged cosmetic work. Required current measurement/resource gaps remain NOT RUN and reforecast centrally, no paid fallback/disabled security/hidden dropped errors.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T011-AC-001 | Actual independent W34-R source manifest and required S01 query cases/real windows | Exact profile/source/row counts, actual plans/read/query/bytes/resources and3+20 paced samples at concurrency 1 meet current contracts, no truncated/error sample counted normal PASS | P10-V23; AS-018-C04; D34 §15 | P10-S01-T011-VERIFY-001 |
| P10-S01-T011-AC-002 | Canonical real maximum legal query/group/result shapes and independent numeric/parser/response boundary vectors | Safe exact output/revision strings, strict route shapes/ranges/size/group limits and truthful pages; no floating/rawBSON/overflow clipping/unbounded embedded groups | P10-V22; D29/30; NFR-004/017 | P10-S01-T011-VERIFY-002 |
| P10-S01-T011-AC-003 | Actual current read delay/disconnect/store/response fault and rate/capacity cases | No normal-timeout-as-success or leaked/late unowned read work; exact admission/problem/Retry-After and finite cleanup, no business mutations or sensitive logs; local evidence not deployed capacity | P10-V23/V24; D30 §2/D35 §9 | P10-S01-T011-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T011-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T011-AC-001; P10-V23; AS-018-C04; D34 §15 | Actual owned normal setup/replica/API/workload measurements with recorded limits. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact profile/source/row counts, actual plans/read/query/bytes/resources and3+20 paced samples at concurrency 1 meet current contracts, no truncated/error sample counted normal PASS | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T011-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T011-AC-002; P10-V22; D29/30; NFR-004/017 | Meaningful unit/isolated DB-expression/real API serialization/maximum legal shape checks. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Safe exact output/revision strings, strict route shapes/ranges/size/group limits and truthful pages; no floating/rawBSON/overflow clipping/unbounded embedded groups | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T011-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T011-AC-003; P10-V23/V24; D30 §2/D35 §9 | Actual local API/replica/resource/log evidence plus explicitly bounded policy vectors. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | No normal-timeout-as-success or leaked/late unowned read work; exact admission/problem/Retry-After and finite cleanup, no business mutations or sensitive logs; local evidence not deployed capacity | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T011; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | NFR-004/009/012/014/017; AS-018-C04/C05; AS-013-C01/C03/C07; P10-V22–V24; V34-14/22; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | D29 §§2/15–18; D30 §§2/5/12; D31 §§4.2/16.1; D34 §§4/7/15–16; D35 §§7.3/9; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T011 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T011 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | D29 §§2/15–18; D30 §§2/5/12; D31 §§4.2/16.1; D34 §§4/7/15–16; D35 §§7.3/9; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T012 qualifies actual current UI lanes; S02 measures remaining report/CSV preparation/bytes/permits and P13 deployed resources/edge separately. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T012

**Qualify actual current routes, browsers, keyboard and assistive behavior**

- [ ] P10-S01-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify every changed S01 screen and drilldown at required actual initial browser/engine/keyboard/AT/viewport/style layers using real normal data. Component role/DOM checks alone cannot complete visual or native claims.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Verify every changed S01 screen and drilldown at required actual initial browser/engine/keyboard/AT/viewport/style layers using real normal data. Component role/DOM checks alone cannot complete visual or native claims. | NFR-006/007/008/012; AS-017-C01/C06/C07/C08/C09/C10; AS-013-C03; P10-V21; V34-18 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | D08/26/27/28; D07/13 current access; D34 §13/current evidence policy; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/008/012; AS-017-C01/C06/C07/C08/C09/C10; AS-013-C03; P10-V21; V34-18 | D08/26/27/28; D07/13 current access; D34 §13/current evidence policy | Actual complete current route/state matrix; Keyboard and actual assistive interaction; Visual/reflow and claim limits | P10-S01-T012-AC-001; P10-S01-T012-AC-002; P10-S01-T012-AC-003 | T013 reconciles full current independent workflow outcomes; T014/T015 complete actual earned handoff and owning records. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T007 | entry | Deliver actual inventory and movement screens with applied URL state; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T008 | entry | Complete dashboard UI and real low-stock/receiving/sales/movement drilldowns; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T009 | entry | Qualify coherent snapshots, full-match groups, dates and read no-effect; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T010 | entry | Verify both-plan scope, fixed-demo denial and current query lifetimes; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T011 | entry | Measure actual query workload, numeric bounds and resource cleanup; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual dashboard/inventory/movement/detail/early low-stock/receiving/sales/shared view and route owners | Normal API-backed producers T007/T008 required | Fix complete current route/state/filter/link/table/selector/status/focus/reflow behavior | No new palette/parallel component gallery or fake source data |
| tests/e2e/; frontend/tests/; actual existing manual/AT evidence owners | Planned current normal browser/manual/AT qualification | Supported Windows/native/engine/touch-emulation/style matrix and actual limitations | No screenshot/DOM/emulation as native/AT proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Run current stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit normal inventory/dashboard/movement/low destination and each receiving/sales/source link; record exact OS/package/binary/version/viewport/DPR/locale/timezone/input context.
2. Every changed screen at narrow 390 / desktop 1440 plus applicable 320×800/390×844/768×1024/1024×768/1440×900, touch Chromium/WebKit 390 portrait/landscape clearly emulation. Native Safari/mobile/otherOS/AT extension only if actual required target runs, never inferred.
3. Verify direct/reload/back/forward/unknown/foreign/archived/stale selector/context routes, IME/debounce/Enter/page reset/report compatibility, physical/supply/unit/group captions, all selected results/links and real loading/setup-empty/no-match/zero/error/unavailable/stale/retired states.
4. Keyboard-only headings/skip/nav/focus/selector/table/page/dialog/return/Escape/Close and safe source drilldown; actual NVDA+Edge announces labels/errors/current filter/group scope/one status message with no duplicate live regions or color-only low/sign meaning.
5. Check contrast/focus/targets and actual 200% text/320 CSS reflow/text spacing/forced colors/reduced motion, responsive semantic scroll where appropriate without clipped actions/small-text workaround. Real zoom/settings not CSS transform proxy.
6. Capture/review actual synthetic normal pixels/interaction evidence with source/revision/context/expected-observed/results/limits. Required current lane unavailable remains NOT RUN blocks its assertion, no blanket P12 waiver/native extension overclaim or mock screenshot as application capture.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T012-AC-001 | Real normal private/both-plan/safe context APIs and all changed screen/drilldown navigation states | Exact route/filter/query/source/status/group behavior across required initial native browsers/engines and viewports, no placeholder link/data/hidden error or cross-context stale result | P10-V21; AS-017-C01/C06; D34 §13 | P10-S01-T012-VERIFY-001 |
| P10-S01-T012-AC-002 | Normal selector/search/table/page/source route/error/stale/current filter and focus lifecycle | Semantic reachable actions/captions/labels/error summary/focus restoration/one announcement and actual NVDA+Edge results, not DOM-only accessibility PASS | NFR-006/007; AS-017-C01; D08/26/27 | P10-S01-T012-VERIFY-002 |
| P10-S01-T012-AC-003 | Actual contrast/zoom/spacing/forced-color/reduced-motion/touch-emulated and native-extension scope | Required current no clipped essential information/actions/focus, accurate style/engine/emulation/native labels; missing required current layer open, no physical Safari/mobile/AT proof inferred | P10-V21; D34 §13; AS-018-C07 supporting | P10-S01-T012-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T012-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T012-AC-001; P10-V21; AS-017-C01/C06; D34 §13 | Actual API-backed browser/manual/engine state matrix. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact route/filter/query/source/status/group behavior across required initial native browsers/engines and viewports, no placeholder link/data/hidden error or cross-context stale result | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T012-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T012-AC-002; NFR-006/007; AS-017-C01; D08/26/27 | Actual keyboard/NVDA+Edge/manual interaction evidence. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Semantic reachable actions/captions/labels/error summary/focus restoration/one announcement and actual NVDA+Edge results, not DOM-only accessibility PASS | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T012-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T012-AC-003; P10-V21; D34 §13; AS-018-C07 supporting | Actual assembled-screen visual/style checks with exact versions/limits. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Required current no clipped essential information/actions/focus, accurate style/engine/emulation/native labels; missing required current layer open, no physical Safari/mobile/AT proof inferred | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T012; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | NFR-006/007/008/012; AS-017-C01/C06/C07/C08/C09/C10; AS-013-C03; P10-V21; V34-18; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | D08/26/27/28; D07/13 current access; D34 §13/current evidence policy; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T012 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T012 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | D08/26/27/28; D07/13 current access; D34 §13/current evidence policy; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T013 reconciles full current independent workflow outcomes; T014/T015 complete actual earned handoff and owning records. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T013

**Reconcile complete normal inventory-dashboard-drilldown outcomes**

- [ ] P10-S01-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate the actual current source/query/API/UI results into one independently assessed S01 workflow. Reuse valid unchanged evidence while proving the complete real consumers rather than only isolated helper output.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Integrate the actual current source/query/API/UI results into one independently assessed S01 workflow. Reuse valid unchanged evidence while proving the complete real consumers rather than only isolated helper output. | FR-INV-001/002/003; FR-DSH-001/002; FR-REP-001/002 supporting; AS-013-C01/C02/C03/C07; AS-017-C06; NFR-018 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | P10 §§7–9; D17/23/28–32/34; P10-V02–V11/V19–V24/V26 current contribution; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002/003; FR-DSH-001/002; FR-REP-001/002 supporting; AS-013-C01/C02/C03/C07; AS-017-C06; NFR-018 | P10 §§7–9; D17/23/28–32/34; P10-V02–V11/V19–V24/V26 current contribution | Complete actual normal consumer chain; Current independent branch coverage; Honest remaining integrated scope | P10-S01-T013-AC-001; P10-S01-T013-AC-002; P10-S01-T013-AC-003 | T014 validates consumable normal S02 interface; T015 reconciles actual current records/next action. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T008 | entry | Complete dashboard UI and real low-stock/receiving/sales/movement drilldowns; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T009 | entry | Qualify coherent snapshots, full-match groups, dates and read no-effect; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T010 | entry | Verify both-plan scope, fixed-demo denial and current query lifetimes; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T011 | entry | Measure actual query workload, numeric bounds and resource cleanup; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| P10-S01-T012 | entry | Qualify actual current routes, browsers, keyboard and assistive behavior; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual canonical query/source/API/UI owners and targeted normal integration/e2e assertions | Earned normal providers/consumers/evidence required | Full inventory/zero/history/context/dashboard/drilldown/early low destination result chain | No expected set from implementation helper/visible page |
| This sprint/current phase/Evidence and D37 mapping owners | Existing phase/policy/traceability, new local task definitions | Actual requirement/child/task/procedure/result/evidence/source and precise remaining S02/global scope | No control edits by this document request |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual code/consumer/results/current context and reuse still-valid unchanged T004–T012 evidence; rerun affected/failed checks and required missing integration only, not gratuitous full suites.
2. Run a real normal legal source inventory→dashboard→each low/receivable/SO/movement/source destination journey. Compare independent actual canonical H/R/source/contribution/current context, distinct counts/labels/IDs and exact URL meaning, not screenshots/page sums/aggregation helper as oracle.
3. Cover no-match/known-zero/retained zero/current/archive/history/low threshold/bin narrowing, incoming/transit and exact fixed26 JSON25 + 1, supported invalid/date/group cases using separate declared fixtures. Full sample 30 and four-report/CSV26 equality are not silently substituted or claimed.
4. Use at least required actual current source-change/read-failure/new-observation/lifetime/security/query/keyboard/AT/normal workload evidence for assigned branches. Required normal R/source/current layer missing remains open, not component/no-R/mock proof.
5. Confirm early low-stock endpoint/view resides in canonical inventory/reports/shared contracts and works before S02, no future completion loop or unbound hidden UI dependency. Current receiving/sales target changes preserve their owners and full existing lifecycle semantics.
6. Record actual current assertion/results/revision/environment/limits and precise remaining four-report/CSV/seed/global/deployed edge/backup/restore owners. No complete P10/M4/release or whole FR/AS family PASS from partial S01.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T013-AC-001 | Real inventory→dashboard→all meaningful drilldowns and historical source views | Actual canonical quantities/context/distinct IDs/row granularity/URL/current observation/source links agree at earned scope, early low destination real and no duplicate engine/future S02 gate | FR-DSH-001/002; AS-017-C06; P10-V02–V06 | P10-S01-T013-VERIFY-001 |
| P10-S01-T013-AC-002 | Review current normal static26/date/group/known-zero/fault/scope/lifetime/matrix/workload results | Every assigned current independent assertion has real required-layer evidence; no hidden source/target/FAIL/NOT RUN or full family claim, valid existing evidence retained | AS-013-C01/C02/C03/C07; P10-V07–V11/V19–V24 | P10-S01-T013-VERIFY-002 |
| P10-S01-T013-AC-003 | Review early report/current data interface versus later obligations | S01 current contribution distinct from S02 four-report/CSV/permit/checkpoint/full bytes, P11 sample/capture, P12 global and P13 edge/deployed/native/restore; exact unknown/missing associations explicit | P10-V26; AS-018-C07; master §7.11 | P10-S01-T013-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T013-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T013-AC-001; FR-DSH-001/002; AS-017-C06; P10-V02–V06 | Actual API-backed browser/replica/independent source/evidence integration. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Actual canonical quantities/context/distinct IDs/row granularity/URL/current observation/source links agree at earned scope, early low destination real and no duplicate engine/future S02 gate | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T013-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T013-AC-002; AS-013-C01/C02/C03/C07; P10-V07–V11/V19–V24 | Actual procedure/source/results/normal fixture/context evidence reconciliation. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Every assigned current independent assertion has real required-layer evidence; no hidden source/target/FAIL/NOT RUN or full family claim, valid existing evidence retained | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T013-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T013-AC-003; P10-V26; AS-018-C07; master §7.11 | Contract/consumer/dependency/remaining-assertion review. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | S01 current contribution distinct from S02 four-report/CSV/permit/checkpoint/full bytes, P11 sample/capture, P12 global and P13 edge/deployed/native/restore; exact unknown/missing associations explicit | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T013; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | FR-INV-001/002/003; FR-DSH-001/002; FR-REP-001/002 supporting; AS-013-C01/C02/C03/C07; AS-017-C06; NFR-018; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | P10 §§7–9; D17/23/28–32/34; P10-V02–V11/V19–V24/V26 current contribution; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T013 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T013 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | P10 §§7–9; D17/23/28–32/34; P10-V02–V11/V19–V24/V26 current contribution; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T014 validates consumable normal S02 interface; T015 reconciles actual current records/next action. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T014

**Validate the reusable read and early low-stock handoff to S02**

- [ ] P10-S01-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver earned canonical read/DTO/query/context/low-view interfaces and exact remaining report/export obligations, without depending on future S02 verification or global sample/host qualification.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Deliver earned canonical read/DTO/query/context/low-view interfaces and exact remaining report/export obligations, without depending on future S02 verification or global sample/host qualification. | FR-INV-001/002/003; FR-DSH-001/002; FR-REP-001/002/003 supporting future boundary; NFR-018; AS-018-C07 |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | P10 §§5–7/12; master §7.11; schedule S01→S02; D23/29–35; protocol/D37; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002/003; FR-DSH-001/002; FR-REP-001/002/003 supporting future boundary; NFR-018; AS-018-C07 | P10 §§5–7/12; master §7.11; schedule S01→S02; D23/29–35; protocol/D37 | Earned reusable read consumer contract; Precise S02 remaining report/export owner; Scoped later-target handoff | P10-S01-T014-AC-001; P10-S01-T014-AC-002; P10-S01-T014-AC-003 | T015 updates existing owning records only during authorized execution; next S02 work starts from actual ready scope after its tasks are authored. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T013 | entry | Reconcile complete normal inventory-dashboard-drilldown outcomes; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Canonical inventory/dashboard/reports-low public interfaces; shared contracts; actual frontend feature/query/route owners | Earned normal S01 code/API/UI/evidence required | Exact filtered current/low/movement reader, metadata/snapshot/captions/source/context/date/scope interfaces | S02 reuses same queries and supporting low-stock endpoint/view |
| Planned S02 sprint locator; parent phase/traceability/current existing HANDOFF owners | S02 file absent/planned; atomic association UNBOUND | Actual S01 result/boundary/normal evidence and precise remaining four-report/CSV checks | No sibling S02/phase/control/evidence generated now |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate actual consumed normal S01 interfaces: strict InventoryQuery/MovementQuery/LowQuery/DashboardQuery, real/derived identity/current archive behavior, full matching visible-group summaries/current warehouse context, coherent snapshot/timezone/deadline/error/current scope.
2. Verify actual four dashboard links and supporting low-stock read/view are earned complete S01 consumers with canonical owner, not mock target/redirect into unsupported query or independent low-stock engine.
3. Define S02 continuation: current-inventory/outstanding/movement report-family endpoints/UI and remaining all-four report integration reuse exact normalized predicates/scoped public queries; no silent renaming/body/schema/group rule change.
4. Retain all FR-REP-003/AS-013-C04–C06 primary full-export obligations for S02: matching26 from either page, exact non-paginated body/new observation/typed CSV/BOM/CRLF/formula/import,10,000 / 10 MiB / 5s / 10s/rate/permit/final Pro checkpoint/full byte/current-epoch/partial-failure procedures.
5. Keep export read preparation non-keyed/no posting ledger/journal/stock mutation. Full canonical sample/binding/public captures/whole-system/native/edge/uncompressed deployed Content-Length/workload/backup/restore remain P11/P12/P13 exact actual targets/owners.
6. Record real current source/consumer/evidence/limits and precise next authorized S02 task/capability or UNBOUND atomic association. Its future PASSED report/export cannot be prerequisite to developing or delivering this S01 producer.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T014-AC-001 | Inspect actual normal S01 code/API/UI/queries/summaries/snapshot/source evidence | Exact usable filtered/current/archive/zero/group/context/date/scope/low/movement/dashboard interfaces and meaningful destinations, no hidden current gap/duplicate stock reader or future verification cycle | P10-GATE-003/008; P10-V26; D23/29–31 | P10-S01-T014-VERIFY-001 |
| P10-S01-T014-AC-002 | Compare actual S01 boundary with D23/D30/34/master S02 | Same early low/report/stock predicates reused, remaining all-four report/current CSV identity/bytes/safety/checkpoint/API/browser checks explicitly owned, no S01 CSV/family/global PASS | FR-REP-001–003; AS-013-C04/C05/C06; P10 §12 | P10-S01-T014-VERIFY-002 |
| P10-S01-T014-AC-003 | Review actual current results and downstream bindings | Exact revision/environment/procedure/results/limits, current required gap blocks handoff; later full sample/global/actual edge/deployed/native/restore NOT RUN until earned, missing atomic association UNBOUND | AS-018-C07; P10-V25/V26; protocol | P10-S01-T014-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T014-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T014-AC-001; P10-GATE-003/008; P10-V26; D23/29–31 | Actual normal interface/source/API/UI/evidence review. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact usable filtered/current/archive/zero/group/context/date/scope/low/movement/dashboard interfaces and meaningful destinations, no hidden current gap/duplicate stock reader or future verification cycle | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T014-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T014-AC-002; FR-REP-001–003; AS-013-C04/C05/C06; P10 §12 | Exact contract/remaining assertion/ownership review. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Same early low/report/stock predicates reused, remaining all-four report/current CSV identity/bytes/safety/checkpoint/API/browser checks explicitly owned, no S01 CSV/family/global PASS | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T014-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T014-AC-003; AS-018-C07; P10-V25/V26; protocol | Actual record/evidence/consumer/target context review. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Exact revision/environment/procedure/results/limits, current required gap blocks handoff; later full sample/global/actual edge/deployed/native/restore NOT RUN until earned, missing atomic association UNBOUND | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T014; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | FR-INV-001/002/003; FR-DSH-001/002; FR-REP-001/002/003 supporting future boundary; NFR-018; AS-018-C07; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | P10 §§5–7/12; master §7.11; schedule S01→S02; D23/29–35; protocol/D37; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T014 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T014 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | P10 §§5–7/12; master §7.11; schedule S01→S02; D23/29–35; protocol/D37; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T015 updates existing owning records only during authorized execution; next S02 work starts from actual ready scope after its tasks are authored. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S01-T015

**Reconcile canonical task evidence, traceability and resumable records**

- [ ] P10-S01-T015 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Close current S01 records only when requirements, actual interfaces/consumers, required verification and evidence agree. This one-file documentation request defines tasks and makes no implementation-record updates.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Current assigned complete contribution | Close current S01 records only when requirements, actual interfaces/consumers, required verification and evidence agree. This one-file documentation request defines tasks and makes no implementation-record updates. | NFR-018; AS-018-C07; FR-INV-001/002/003; FR-DSH-001/002 contribution |
| Consumer and later boundary | Complete assigned current read/API/UI or independent verification; remaining report/CSV/sample/global/actual-host/recovery scope retains its owner. | Protocol; Evidence README; D37 §14; P10 §§9/12; sprint/task template record ownership; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-INV-001/002/003; FR-DSH-001/002 contribution | Protocol; Evidence README; D37 §14; P10 §§9/12; sprint/task template record ownership | Actual current implementation/result agreement; Traceability and partial phase consistency; Precise resumable handoff | P10-S01-T015-AC-001; P10-S01-T015-AC-002; P10-S01-T015-AC-003 | Continue only actually authorized dependency-ready work. Current request creates only this S01 file, no execution/control/source/evidence changes. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Assigned scope/root/phase/protocol; actual upstream source and current access capabilities | entry / before runtime action | Current exact scope and real P04/P05-S02/P07-S02/P08-S02/P09-S02/source/read/current P02/P03 capabilities relevant to the selected consumer, normal owned fixtures/targets | Foundation and plans inspected only; P10 behavior NOT RUN | T001 maps exact missing capability; independent contract/provider assessment may proceed without its own future PASS | Claim only authorized one active task, preserve unrelated work and verify actual prerequisite |
| P10-S01-T014 | entry | Validate the reusable read and early low-stock handoff to S02; actual usable consumed interface/results relevant to this task | NOT RUN; NONE RECORDED | Inspect actual producer code/contract/evidence, not a checkbox or planned path | Start dependent runtime work only with its consumed capability ready |
| All local current AC/VERIFY and applicable sprint integration/exits | exit | Actual implementation/consumer/required checks/evidence/records agree; no hidden current source/layer/failure/unknown | NOT RUN; NONE RECORDED | Current required missing normal producer/replica/browser/AT/resource case remains open; future declared report/host branches retain owner | Develop assigned outcome first, earn exit afterward; no self-verification entry gate |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint canonical task blocks and derived index; parent P10 phase | Requested file authored now; implementation updates future | Real task/status/checkbox/check/phase-scope results and partial phase contribution | No duplicate task tracker/full P10/M4 completion by definitions |
| Existing PROGRESS/HANDOFF/BLOCKERS_AND_OPEN_QUESTIONS/DECISIONS_LOG; affected specs and D37 | Existing owners; preserve unrelated work/results | Actual source/AC/AS/V/procedure/evidence/results/limits/unknown/next action associations | No sibling write/control or fabricated new issue now |
| Existing Evidence policy/directory | No P10 runtime artifact generated by authoring | Actual revision/date/environment/expected-observed/result/procedure/limits and safe artifacts | No placeholder run/URL/commit/private key/digest/token/payload/contact dump |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual current task results/checkboxes/consumer/source agreements, independent current required layers and retained FAIL history. Required FAIL/NOT RUN/missing producer/target/unknown or hidden consumer work prevents DONE.
2. Bind real task/AC/AS/V/procedure/source/revision/environment/date/independent expected-observed/results/artifact/limit references in existing owners; no document count/schedule day/family label as implementation evidence.
3. Synchronize owning task/index/phase/progress/D37/affected specs and actual decisions/blockers during authorized implementation, recording early shared low-view placement and remaining S02 report-family duties without new stock/contract rules.
4. Preserve genuine P00/P01/local DEC-021 evidence and unrelated P07/P08/P09/P10/user work. DEC-019/C32-01 report source already reconciled; runtime proof separate, no unrelated source correction reset.
5. Update existing HANDOFF with actual active/completed task/branch/worktree/revision/change context, implemented/verified/remaining evidence, exact missing capability/target/uncertainty and next authorized ready task or UNBOUND association.
6. Set S01 DONE only when all current implementation/consumer/verification/evidence/record/sprint exits agree. P10 phase needs both sprint/current exits; full report/CSV/public/host/global/restore/release remain separately earned. This authoring performs none.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S01-T015-AC-001 | Reconcile every S01 required outcome/check/source/consumer/evidence | Canonical task state/checkbox/index and real required current assertions/results agree, no hidden missing source/layer/normal case and unrelated valid evidence preserved | Sprint exits; protocol; P10-V26 | P10-S01-T015-VERIFY-001 |
| P10-S01-T015-AC-002 | Bind actual current task/assertion/check/result in existing records | Owning contracts/consumers/D37/progress/phase agree, early low shared owner and current versus S02/global/native/edge/restore scope explicit; no invented evidence/IDs/whole family pass | NFR-018; D37 §14; P10 §12 | P10-S01-T015-VERIFY-002 |
| P10-S01-T015-AC-003 | End actual implementation session | Existing HANDOFF exact context/implementation/check/evidence/unknown/blocker/next authorized ready S02 capability or UNBOUND task binding, no unrequested publication/DB repair/deploy | AS-018-C07; protocol; Evidence policy | P10-S01-T015-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S01-T015-VERIFY-001 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T015-AC-001; Sprint exits; protocol; P10-V26 | Actual source/task/check/evidence readback. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Canonical task state/checkbox/index and real required current assertions/results agree, no hidden missing source/layer/normal case and unrelated valid evidence preserved | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T015-VERIFY-002 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T015-AC-002; NFR-018; D37 §14; P10 §12 | Actual cross-record/contract/source/result consistency review. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Owning contracts/consumers/D37/progress/phase agree, early low shared owner and current versus S02/global/native/edge/restore scope explicit; no invented evidence/IDs/whole family pass | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |
| P10-S01-T015-VERIFY-003 — PLANNED; use actual affected test/read/UI/manual owner in section 4 | P10-S01-T015-AC-003; AS-018-C07; protocol; Evidence policy | Actual existing control/artifact reference readback. Owned synthetic normal source/real replica/current API/browser/manual layer as required; explicitly labeled policy/anomaly vectors remain bounded. | Existing HANDOFF exact context/implementation/check/evidence/unknown/blocker/next authorized ready S02 capability or UNBOUND task binding, no unrequested publication/DB repair/deploy | NOT RUN | NONE RECORDED; no implementation revision/environment/run/date/artifact recorded | Required current assertion must execute at its actual layer. Missing normal source/target/resource is not passed by helper/mock/no-R/static evidence; declared later full report/CSV/global/native/edge/restore scope remains open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | During authorized implementation claim/update canonical status/checkbox/actual steps/results only after required work passes | P10-S01-T015; local AC/VERIFY register | NOT STARTED; no execution or record update by authoring |
| Parent P10 phase/current PROGRESS/affected specifications/D37 | Bind actual current requirement/child/task/check/source/result/evidence and partial phase contribution; retain exact S02/later scope | NFR-018; AS-018-C07; FR-INV-001/002/003; FR-DSH-001/002 contribution; actual code/consumer/revision/context required | UNBOUND cross-file association until actually recorded; no sibling update now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record exact material discrepancy/missing target/capability/outcome/resolution condition only when actually discovered; source DEC-019 already reconciled | Protocol; Evidence README; D37 §14; P10 §§9/12; sprint/task template record ownership; no new contract/feature invented by task prose | No runtime decision/blocker resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/procedure/independent expected-observed/result/limitations plus exact next authorized ready action | P10-S01-T015 and actual sanitized existing artifacts only | NONE RECORDED; no placeholder evidence/private credential/session/CSRF/body/keys/digest/contact dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no source/API/DB/test/browser/operator/seed/export/commit/deploy procedure performed | P10-S01-T015 acceptance/verification register | Future expected assertions stated; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect actual task dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned runtime outcome | Protocol; Evidence README; D37 §14; P10 §§9/12; sprint/task template record ownership; actual producer evidence required | All assigned current local assertions/consumers/verification/evidence/record agreement | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | Continue only actually authorized dependency-ready work. Current request creates only this S01 file, no execution/control/source/evidence changes. | NONE RECORDED; actual source/interface/results/evidence required | No hidden current missing source/layer; full report/CSV/public sample/global/native/edge/restore branches separately earned | Record exact actual interface/limits/remaining owner/next action in existing HANDOFF during execution |
| Current one-file request | Only this requested sprint definition authored | User request/root/protocol one-file boundary | No sibling/control/source/test/config/evidence/operational action | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P10-S01-INTEGRATION-001 — legal source/stock/metric oracle | T001/T004/T006/T009/T013; P10-V02/V04/V06; AS-013-C01; SG-05 | Real D32/F34-09 bounded normal openings/receipt/closure/greedy reservation/ship/transfer source manifest, genuine current scope; independent canonical source/physical/active reservation facts | P at A H=12 / R=5 / A=7; B H=5 / R=1 / A=4; Z known zero; threshold 5 yields low SKU=2 / pairs=3 / A card=1 / B card=2, incoming B = 7 + 2 = 9 and transit 3 separate; actual normal distinct source/document facts match UI/API | NOT RUN | NONE RECORDED; D23/DEC-019 source already reconciled, runtime not proved; no raw R/plan/source progress/helper/page totals or setup-stock double count |
| P10-S01-INTEGRATION-002 — exact zero/archive/full-warehouse inventory | T002/T004/T007/T009/T010; P10-V03/V06; FR-INV-001/002; BR-024/025 | Normal canonical retained zero/absent product-bin-warehouse/no-bin active warehouse, legitimate archived zero and separately explicit invalid archived-nonzero anomaly; real API/replica/browser | Exact balance/warehouseZero/binZero fields/nulls/display identities/no duplicate pair; inclusive whole-active-warehouse low before bin narrowing, current/archive/all exact; failed required read unavailable not materialized zero | NOT RUN | NONE RECORDED; no fake balance/revision/mutation authority/derived archived zeros or normal archive-with-stock proof |
| P10-S01-INTEGRATION-003 — strict query/date/static26 JSON | T002/T005/T007/T009; P10-V07/V08/V11; AS-013-C02/C03/C07; F34-10 | Actual normal 26 independently enumerated movement IDs+warehouse/day/foreign exclusions, stable same-time ties; separate trusted Kolkata / New York 23/25-hour boundary fixtures; shared schema/API/browser | 25 + 1/total 26, default/max/beyond range/strict unsupported/scoped filters/URL resets exact; local day inclusive-start/exclusive-next-day and recorded movement labels/type/affected location correct, no fixed 24h/unfiltered fallback | NOT RUN | NONE RECORDED; static fixture unchanged, sample 30 not 26; full CSV26 body from either page belongs S02 |
| P10-S01-INTEGRATION-004 — coherent source snapshots and finite full-match groups | T003–T006/T009; P10-V09/V10; V31-14; AS-013-C01/C07 | Real primary snapshot/same-session internal-read pause while normal source/master/threshold action commits; >page/>100 group-key fixture, independent visible-key full-filter totals/context | One response rows/cards/counts/groups/source context/timezone coherent or unavailable; groups exactly visible keys≤100/full matching totals, inventory group warehouseId=null/context before bin narrowing; separate page/refetch/drilldown new observation | NOT RUN | NONE RECORDED; no page sums/all-dataset group claim/independent hidden snapshots/no-op stock fence/read business writes or unbounded DTO |
| P10-S01-INTEGRATION-005 — distinct metrics and every meaningful drilldown | T006/T007/T008/T013; P10-V04/V05; FR-DSH-001/002; AS-017-C06 | Actual normal multi-bin/multi-warehouse/three-line PO/Confirmed-Picked-Draft-Shipped SO states/current source/effect fixture; actual dashboard→target browser and direct API | Explicit All active or one active scope, distinct SKU/PO/SO and latest 10 physical rows; low report/receivable/SO confirmed+picked/movement/source URLs/context/page 1/status predicates and independent target IDs exact; invalidated selector409 not broadened | NOT RUN | NONE RECORDED; no pair/line/page or counterpart-warehouse metric, invented combined fulfillment state/private demo link/404/mock destination |
| P10-S01-INTEGRATION-006 — actual early low report owner and no dependency cycle | T004/T008/T013/T014; master early supporting work; P10 §§5–7; AS-013-C01/C03 current read | Actual LowQuery/LowRow/LowSummary backed by same canonical inventory reader and reports API/view, full active warehouse pair/caption/context; actual normal drilldown and ownership review | Low card fully navigates now to real /app/reports/low-stock with exact scoped observation, one SKU low at 2 warehouses→ 2 pairs / 1 SKU; S02 consumes same public reader/view to finish family/CSV, no future success prerequisite/parallel low engine | NOT RUN | NONE RECORDED; supporting execution placement records updated only during authorized implementation; not whole four-report/CSV acceptance |
| P10-S01-INTEGRATION-007 — immutable sources and post-downgrade read history | T005/T007/T010/T013; P10-V06/V20; BR-018; FR-INV-003/004 supporting; FR-PLN-004 supporting | Actual guarded opening/receive/ship/transfer/count contributions, recorded name/unit/actor/reason, legitimate source warehouse clearing/archive/Received transfer/exact-one downgrade; real API/browser | Immutable affected-location history/source links survives permitted rename/archive/downgrade, zero count/reserve/pick/release/close no physical row; both-plan reads retained, new operation authority not inferred | NOT RUN | NONE RECORDED; no raw plan/unfinished-transit erasure or report read as accepted transfer replay proof; full replay/billing integration remains actual source/P11 |
| P10-S01-INTEGRATION-008 — private/demo/current query lifetimes | T007/T008/T010; P10-V18/V19 current read contribution; AS-010-C01–C06; AS-017-C07–C10 | Two synthetic private current owner contexts/Starter-Pro, fixed safe demo read/guard target under owning setup, foreign selectors/joins/groups/source IDs/owner-cookie forbidden paths; actual delayed browser/network/cache/storage cases | Current trusted scope/finite safe DTO/no private demo link or elevation; no retired DTO/token/cache/toast/navigation/private persistence/cross-filter placeholder; zero/empty/error/stale/unavailable distinct and no read-triggered mutation | NOT RUN | NONE RECORDED; full canonical sample positive/binding/publication P11 if not yet constructed, no private fallback; CSV/current blob/checkpoint primary S02 |
| P10-S01-INTEGRATION-009 — actual local reads/precision/limits/resources | T003/T009/T011; P10-V22/V23; NFR-004/009/017; V34-14/22 | Documented owned normal W34-R inventory/dashboard/movement/low workloads and separate numeric/max-shape/read-fault/admission vectors; recorded one-process real replica/current security/normal production-like limiter windows | 3 warmups + 20 measured current read cases at concurrency 1, actual query plans/5s DB / 8s client/bytes/heap/RSS/cleanup/error data exact; strict safe numeric/DTO/parser/response/rate/capacity bounds, no leak/truncated normal success/unsafe total | NOT RUN | NONE RECORDED; fixture+pacing excluded but reported, no patched import/limiter disable/index-only substring claim; other-report/CSV/edge/deployed resource qualification remains S02/P13 |
| P10-S01-INTEGRATION-010 — required actual current browser/AT/style matrix | T007/T008/T010/T012; P10-V21; AS-017-C01/C06/C07–C10; V34-18 | Current Windows Chrome/Edge/Firefox, Playwright Chromium/Firefox/WebKit, normal API-backed current screen/state/link/query matrix;390 / 1440 every changed screen, applicable 320×800/390×844/768×1024/1024×768/1440×900; touch 390 portrait/landscape emulation; actual NVDA+Edge/keyboard/manual | Every meaningful target/state/label/group/unit/filter/focus/one status announcement/current scope works, contrast/200% text / 320 CSS reflow/spacing/forced colors/reduced motion verified; missing required current lane blocks its assertion | NOT RUN | NONE RECORDED; no DOM/static/screenshot/emulation as native/AT/Safari/mobile proof or wholesale P12 waiver |
| P10-S01-INTEGRATION-011 — independent no-business-effect and redacted diagnosis | T003–T006/T009–T011; P10-V24; AS-018-C05; D23 §11/D36 logging | Coherent before-after source/balance/reservation/movement/operation/master control/use/currency facts around success/required-failure/disconnect/current scope cases; actual redacted synthetic logs | Reads cause no business/control/stock/source/evidence change, independently accepted writer retained; safe request/action/read/report/status/duration/count/bytes/rejection correlation, no full URL/search/filter/body/CSV/session/CSRF/key/digest/private contact | NOT RUN | NONE RECORDED; in-memory limiter/permit/session authority infrastructure distinct; no automatic stock repair/source undo or failed read overturning known accepted posting |
| P10-S01-INTEGRATION-012 — earned current S02 interface and records | T013/T014/T015; P10-V26; AS-018-C07; protocol/D37 | Actual current source/consumer/contract/task/AC/procedure/evidence/results/revision/environment/date/limitations plus parent/current existing progress/handoff/traceability readback | Current required normal interfaces/layers/records agree, same low/public reader/UI consumed by S02 and remaining all-four report/CSV/sample/global/native/deployed edge/backup/restore owner explicit, no whole P10/M4/release claim | NOT RUN | NONE RECORDED; S02 file/atomic association planned/UNBOUND; current required missing producer/check/resource blocks claimed handoff, not replaced by future prose |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P10-S01-EXIT-001 | Actual normal finite known-zero/current/archive inventory/movement/low read and one-observation active-scope distinct dashboard work through current API-backed UI/all real drilldowns, with correct filters/groups/date/source semantics/no business read effect and required actual independent current evidence/records, exact reusable S02 handoff | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P10-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P10-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P10-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P10-S01-EXIT-005 | Exact actual source/stock/read/access/current master/plan and legal fixture capability verified, strict shared query/DTO/context observation boundary usable | T001–T003; ENTRY-003/004/005; SG-05; P10-V01/V02 | NONE RECORDED | NOT RUN | Do not treat model/authored plan/current source correction as normal runtime PASS or invent a producer |
| P10-S01-EXIT-006 | Canonical inventory/zero/current/archive/full-warehouse low/source context/finite full matching visible groups and no read materialization independently correct | T004/T007/T009; FR-INV-001/002; P10-V03/V06/V10 | NONE RECORDED | NOT RUN | Exact derived keys/nulls/known-zero/no duplicated pair/supply not availability/page sum; required failed read unavailable |
| P10-S01-EXIT-007 | Immutable physical movement recorded snapshot/affected warehouse/type/date/history/query/page/group current consumer complete | T005/T007/T009/T010; FR-INV-003; P10-V06–V11/V20 | NONE RECORDED | NOT RUN | No counterpart inclusion/nonphysical event/zero count or historical label rewrite; legal archive/downgrade history retained |
| P10-S01-EXIT-008 | Dashboard exact distinct SKU/eligible PO/Confirmed/Picked SO/latest 10/active scope/coherent observation actual normal result | T006/T008/T009; FR-DSH-001; P10-V04/V05/V09 | NONE RECORDED | NOT RUN | No pair/line/page/composite queue substitution, partial failed as zero card or stale selector broadened All |
| P10-S01-EXIT-009 | Every dashboard target meaningful now with exact filter/context/status/positive-open/page predicate and supporting low API/view in canonical owner | T008/T013; FR-DSH-002; master early support; P10-V05 | NONE RECORDED | NOT RUN | No 404/mock/blank link/private demo target/future S02 success loop/duplicate low reader, new observation truthful |
| P10-S01-EXIT-010 | Strict literal/search/date/sort/page/query/URL/state behavior and static26 JSON25 + 1/exclusions/full group observation independently verified | T002/T005/T007/T009; AS-013-C02/C03/C07; P10-V07–V11 | NONE RECORDED | NOT RUN | Max100/empty beyond-range/date23/24/25h/error semantics, no unfiltered fallback/held cross-page snapshot/page sums/self-filter oracle |
| P10-S01-EXIT-011 | Current source/snapshot/failure/no-effect and private/demo/both-plan/current lifetime scope verified at actual required API/replica/browser layers | T009/T010; AS-010/AS-017 current branches; P10-V18–V20/V24 | NONE RECORDED | NOT RUN | No required normal R/source/context/failure hidden by helper/mock/no-R/current failure as zero or retired private response |
| P10-S01-EXIT-012 | Actual S01 local read numeric/serialization/query/resource/limiter/deadline/workload evidence passes at documented current safe targets | T011; NFR-004/009/017; P10-V22/V23/V24 | NONE RECORDED | NOT RUN | Required current resource missing stays open, no partial/truncated/error as normal capacity or local→deployed inference |
| P10-S01-EXIT-013 | Required actual current supported browser/engine/keyboard/NVDA+Edge/viewport/style route/state/drilldown matrix passes | T012; NFR-006/007/008; P10-V21 | NONE RECORDED | NOT RUN | Missing required current lane NOT RUN blocks exit, no static DOM/screenshot/emulated native proof/wholesale P12 waiver |
| P10-S01-EXIT-014 | Actual normal integrated consumers/source/check/results and precise reusable S02 low/read/query/context/metadata/URL interface consumable | T013/T014; P10-GATE-008 contribution; P10-V26 | NONE RECORDED | NOT RUN | Current required gap blocks handoff; remaining four-report/CSV/permit/checkpoint/bytes/full sample/global/native/edge/restore explicitly owned |
| P10-S01-EXIT-015 | Existing task/index/phase/progress/traceability/affected contracts/evidence/handoff records agree on current implementation/results/limits and exact next action | T015; protocol/D37/Evidence; AS-018-C07 | NONE RECORDED | NOT RUN | No fabricated bindings/artifacts or whole P10/M4/FR/AS/release PASS from S01 authoring/scoped proof |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Exact read contracts/public interface/bounded observation provider | PLANNED; common contracts/database foundation present, normal operational readers not observed | T002/T003 and actual normal query consumers; D29/30/31 authority | NONE RECORDED |
| Canonical inventory/shared low/movement/dashboard read services/API | PLANNED complete current normal operational capability | T004–T006; exact full-source facts/zero/group/date/distinct/finite snapshot/no business read effects | NONE RECORDED |
| Real inventory/movement/dashboard/all drilldown and supporting low report screen/API | PLANNED actual API-backed feature/route/shared UI implementation | T007/T008 and required T009–T013 current layers; no fake target or second report owner | NONE RECORDED |
| Independent real current source/query/replica/privacy/date/lifetime/UI/AT/workload/resource proof | PLANNED; foundation results supporting only | T009–T013 and section7/current exits, actual source/revision/expected-observed/results/limits | NONE RECORDED; other report/CSV/deployed/global evidence later |
| Earned reusable S02 interface and current owning record agreement | PLANNED future authorized implementation updates existing owners | T014/T015; exact same low-reader/view/public schema/metadata and remaining report/CSV/global targets | NONE RECORDED; no extra document/control/evidence/source file by authoring |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| [Planned P10-S02](P10-S02_Operational_Reports_Filters_and_CSV_Export.md); atomic association UNBOUND | Actual complete inventory/low/movement/dashboard/public query/snapshot/filter/date/group/context/metadata/current errors and real supporting low API/view | T004–T014 actual normal producer/consumer/results/evidence required | Remaining four-report family/current-inventory/outstanding/movement report integration and all private Pro CSV matching rows/typed bytes/limits/permits/checkpoint/download/import NOT RUN | Author/claim actual S02 tasks when requested and ready; reuse same low/shared reader/schema/UI, no rebuild/contract drift |
| Current source/P02/P03/P04/P05/P07/P08/P09 owners | Earned narrow trusted same-session read/public projections, exact current/history/source/physical/zero/context/status/normal plan and no-business-write facts | T001/T003–T010/T013 actual source-specific evidence | Independent full mutation/action/replay/master/entitlement/proxy/native target qualification retains its actual owner; current read not stock-engine PASS | Fix actual source owner discrepancy when scoped, preserve prior source facts/results without report-side repair |
| Planned P11 billing/full sample/read-only demo/landing; bindings UNBOUND | Real current views/current safe finite projections/fixed scoped links/no public export guard and reusable complete low/report data interfaces | T008/T010/T014 and D23/25/30/32 | Full canonical manifest/binding/seed rerun/private preservation/redaction/publication/actual WebP captures remain NOT RUN until actual full data/screens ready | Use canonical services/exact verified manifest; no partial public seed/private fallback/mock screenshot/new privilege route |
| Planned P12/P13 global/current native/deployed edge/workload/operations; bindings UNBOUND | Exact current normal query/metric/drilldown/no-effect/current UI/AT/local resource evidence with limitations/source/revision/unknowns | T009–T015 actual source/API/UI/procedure/evidence; D34–36 | Full four-report/CSV/import, actual uncompressed edge Content-Length/Accept-Encoding/deployed resources/multi-member/provider/security/backup/custody/restore/global release separately earned | Bind actual later targets/tasks/procedures; current local read/static/byte/schema evidence cannot close them |
| Existing parent phase/progress/D37/Evidence/HANDOFF owners | Actual current task/AC/child/V/procedure/source/result/context/limits and precise next authorized ready work | T013/T014/T015; protocol/current existing records | Only current S01 contribution; S02/whole P10/M4/global FR/AS/release remain explicit | During authorized implementation synchronize actual owners/preserve unrelated work; current request writes only this S01 |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Authored source model/phase/checked predecessor mistaken for actual normal capability | T001/ENTRY-003/004; all runtime tasks | Master §7.11/current actual source/evidence/public interface readiness, canonical hard dependencies not extra generic future gate | NOT RUN; precise missing current producer/resource gates affected capability, independent authorized contract/provider assessment allowed |
| C32-01/DEC-019 reconciled source reopened or invalid partial-close fixture imported | T001/T004/T009; SG-05 | Current D23 §12 corrected open 7 + 2=9, D32/F34-09 genuine combined source/stock/greedy reservations | Source RECONCILED 2026-12-07; actual runtime checks remain NOT RUN, no sibling source correction or new approval |
| Low card targets later S02 causing dead link or circular completion gate | T004/T008/T013/T014; GATE-004 | Master early supporting-work rule: exact shared low reader/API/view completed now in inventory/reports owners, S02 consumes family/CSV continuation | Planned placement explicit; actual normal link/API/view required before S01 DONE, no mock/new palette/duplicate low engine/future PASS prerequisite |
| Source/physical/available/incoming/transit/card/group granularity conflated | T004–T006/T008/T009 | D17/23/30 exact active whole-warehouse A<=threshold/known zero/source states and finite matching group/context/document/SKU/physical semantics | No supply added to availability, repeated warehouse context summed, pair/PO line/page count as metric or mixed-unit grand stock total |
| GET-derived identity/failure/archival hides real stock or mutates business facts | T003/T004/T005/T009 | Exact persisted/warehouseZero/binZero/null/display keys, successful required absence query and valid archive/history guards; no business/control writes | Invalid archived nonzero anomaly safe DATA_INTEGRITY, not hidden/normal reachable fixture; zero display key never posting authority |
| Row/count/group/source/timezone observations mixed across queries/pages | T003–T006/T009; P10-V09/V10 | One bounded primary read-only same-session observation, full matching visible keys/context≤100, independent new requests and correct captions | No mutation-fence/read stock patch/unbounded whole-group embedding/page sums/cross-query placeholder/commit watermark promise |
| Strict query/date/state mapping mistakes or stale selector fallback | T002/T005/T007/T008/T009 | D28/30 route-specific schema/literal search/API enums/active W/bin parent/status union/local-calendar Day and exact errors | No fixed 24h/defaultUTC/unsupported filters/operator/foreign echo or broadened All; normal source expected date meaning stays owning report S02 |
| Raw plan/R/source/physical fixture or self-filter oracle passes normal branches | T001/T004–T006/T009/T010/T011 | Canonical normal bounded services/legitimate simulated upgrade/real accepted contributions and independent literal26/F34-09/workload manifest | No borrowed demo exception/raw plan patch/partial closed remainder/invalid opening over 100 lines/movement inserts/page-derived expected set |
| Retired/current filter/demo query data or history authority leaks | T007/T008/T010; AS-010/AS-017 current branches | D07/13 current epoch/queryclient/token/DTO/cache/toast/nav/URL and exact safe demo projection/guard/current owner APIs | No private persistent payload/new-scope old placeholder/owner-cookie elevation/private source link; full canonical sample positive later P11 if unavailable |
| Provider requires own future consumer PASS or bounded proof overclaimed full app | T003→T004–T006/T009; all handoffs | Stage own provider development versus later actual normal source/API/UI integration, no reversed dependency | Current assertions must earn exact real layers; typed/component/policy/helper proof never full inventory/dashboard/browser/host PASS |
| Query/index/resource/numeric/limiter/deadline capacity assumed | T011; P10-V22/V23 | D29–35 actual normal W34-R/local resource/context/byte/precision/query-plan/read-budget/admission/cleanup measurement | Missing required current measurement stays open; no index-only substring/cartesian promise/security disable/truncation/paid fallback or local→deployed inference |
| Required current browser/AT/style/import/deployed scope mixed | T012–T015; current EXIT obligations | D34 actual initial desktop/engine/keyboard/NVDA+Edge/viewport/style required here; S02 CSV/import and P13 actual native/edge targets remain separate | Missing current lane NOT RUN blocks acceptance; no static DOM/screenshot/emulated native/Safari/AT proof or wholesale P12 waiver |
| Early supporting low view treated as all four reports/CSV/global family complete | T008/T013/T014/T015 | S02 primary FR-REP-001–003 family/AS-013 export/checkpoint/bytes, P11 full sample and P12/P13 global/native/edge/restore exact owners | Current S01 scoped contribution only, no P10/M4/release/whole FR/AS PASS or hidden absent task association |
| Relative effort/day/previous actual progress replaced by document counts or extra execution authority | All tasks; central schedule/current record owners | 2/3/4,D074–D076 assumption; reforecast current actual scope, preserve P00/P01/local DEC-021/unrelated user changes | No branch/commit/deploy/DB/browser/export/test/seed/control/sibling/subagent action authorized by this authoring |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

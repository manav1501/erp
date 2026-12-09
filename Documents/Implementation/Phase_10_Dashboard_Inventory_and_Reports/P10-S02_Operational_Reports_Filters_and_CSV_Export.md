# P10-S02 - Operational reports, filters and CSV export

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-08 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_10_Dashboard_Inventory_and_Reports/P10-S02_Operational_Reports_Filters_and_CSV_Export.md\
> Phase: P10\
> Milestone(s): M4 - Warehouse operations\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Complete the four operational reports and their strict filter/date/sort/page/group observations, then deliver full matching private Pro CSV through bounded preparation, typed safe encoding, fresh final eligibility and complete current-browser byte verification. Reuse S01's inventory/low-stock/movement/read platform and real low-stock view; do not rebuild a stock/report engine.

The central allowance is **3 / 4 / 5 effort days (low/base/high), D077–D080**. P10 overall is **5 / 7 / 9, D074–D080**; S01 **2 / 3 / 4, D074–D076**. M4 includes P08/P09/P10 at **16 / 22 / 25, D059–D080**. These are relative planning assumptions, not calendar commitments, per-task durations, measured velocity or staffing authority. Reforecast central owners when needed; retain required current acceptance.

This document defines **16 planned tasks and 53 local acceptance assertions**, all NOT STARTED/Unassigned; runtime checks NOT RUN and execution/evidence NONE RECORDED. Only this requested S02 file is generated. No source/spec/control/test/evidence/configuration/CSV artifact/DB/browser/seed/commit/deploy action is performed by authoring.

H = on hand, R = reserved, A = H − R. D23/D29/D30/D31 mean the linked owning specifications; short T006 references mean P10-S02-T006. Stock rows, product/warehouse low pairs, distinct SKUs/POs, eligible PO lines and physical contributions are different granularities.

**Export is a protected non-keyed read preparation**, not an accepted posting action: no Idempotency-Key, operation ledger, minimal posting journal, retained job or stored download URL. Each explicit request obtains a new authorized observation with the same normalized report predicate/sort. Complete bytes offered by the browser do not prove the user saved or imported them. Actual provider uncompressed edge delivery/length and deployed workload remain explicit P13 V35-10/V35-13 obligations; local proof does not globally verify FR-REP-003.

Required observable sprint outcomes:

1. Consume actual S01 canonical query/low-view/context/primary snapshot/public read/finite metadata contracts and current configured-owner/session/workspace/timezone/CSRF/plan services. Authored predecessor tasks/models not actual readiness; normal Pro fixtures upgrade legitimately.
2. Complete current inventory/low stock/outstanding purchase quantities/movements on both private plans and exact supported safe demo reads. Reuse early low view and canonical stock/movement readers, no client engine/materialized totals/history rewrite.
3. Exact route-specific literal predicates/date meanings/order/pages/derived identities/full matching counts and visible-group full-match totals≤100/warehouseContext≤100 share one bounded response snapshot. Required read failure unavailable, not zero or partial fresh summary.
4. Use actual legal incoming 7 + 2 = 9/F34-09 normal source oracle and separate static F34-10 matching 26: JSON 25 + 1 and full CSV 26 from either page in same selected order, excluded/foreign rows absent; new concurrent export gets independent observation.
5. Build exact non-paginated ExportInput(kind), fixed four report schemas/common observation columns/typed numeric and text cell guards/BOM/comma/CRLF, independent parser/byte and actual supported import evidence. Numeric-3 versus text -3/SKU000123 distinct, encoder-only invalid-domain corpus labeled.
6. Complete synchronous private Pro export:10,000 data rows/10,001st sentinel,10,485,760 encoded bytes,5s snapshot read/10s total preparation, bounded memory/intermediates and one preparing per workspace/process/no queue, exact rate/capacity/busy/limit/timeout behavior.
7. Close snapshot/cursors and complete encoding before fresh final current session/workspace/Pro checkpoint/success headers. Precheckpoint loss discards/no attachment, checkpoint first allows admitted file to complete despite later lawful change; no plan/stock locks through transfer/recall claim.
8. Exact uncompressed complete local file/media/length/ASCII name/observation/no-store/no-transform before browser Blob/link offer. Pre-output typed problem versus after-output abort/no appendedJSON, actual resource cleanup/current access epochs/disposal/URL revocation, no private persistence or partial-as-success.
9. Qualify actual normal independent reports/date/snapshot/group/encoding/import/bounds/permit/security/checkpoint/race/driver-resource/current browser/keyboard/AT/workload/log/no-business-effect assertions with actual evidence.
10. Reconcile earned current S01/S02/P10 exits and existing records; hand complete current interfaces to P11/P12/P13 with exact full canonical seed/publication/captures/global/native/edge/provider/multi-member/backup/custody/restore/release limits and next action.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Actual handoff/current access/plan/source fixture readiness | S01 actual canonical inventory/low/movement/dashboard/public read plus safe normal current resources | T001; master §7.11; P10-ENTRY-003–006; SG-05 |
| Primary complete report family/filters/observations | Four strict query/finite row/summary/API/UI routes with coherent full matching counts/visible group totals/current versus recorded source semantics | T002–T004/T008; FR-REP-001/002; D23/29–31 |
| Primary safe typed full matching CSV | Exact body/kinds/cells/format/bytes/predicate, complete bounded private Pro prepare/checkpoint/response and browser verify/offer | T005–T007; FR-REP-003; NFR-010; D23 §§8–10 |
| Actual independent correctness/safety qualification | Normal source/static 26/date/snapshot/group/parser/import/row-byte/permit/time/fault/checkpoint/isolation/retired current access/no-business-effect | T008–T011/T014; every AS-013 child and relevant AS-010/011/017 clauses |
| Current measured resources/initial supported UI matrix | Real local query/CSV/rate/deadline/memory/numeric/bounded-data evidence and required Windows/engine/AT/keyboard/viewport/style targets | T012/T013; NFR-006/009/017; V34-18/22 |
| Earned phase/consumer/record and later actual-target handoff | Both-sprint actual current source/task/AC/procedure/results/records agree, exact actual edge/deployed/full public/global/recovery owner retained | T014–T016; P10-V25/V26; AS-018-C07 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Rebuilding S01 low view/inventory/movement/dashboard or a second stock/metric engine | Reuse actual existing canonical owners and fix only affected scoped defects | [S01](P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md); no copied low renderer/filter/available/source cache |
| New stock/source/plan mutations or accepted posting/export identity | Read current canonical source/services, legitimate plan/access APIs for fixtures/checkpoints | No raw H/R/plan patch/stock repair/ledger/PublicAction/key/minimal journal/job/persistent download file or URL |
| Additional report builder/valuation/accounting/as-of/forecast/format/destination | Deferred/unselected D11/23 scope | No money/tax/closing-stock reconstruction/PDF/XLSX/contact/shipment/count export/scheduled email/queue/service |
| Complete billing/usage/downgrade and accepted transfer replay | P11-S01 and actual source owner; early current entitlement/final CSV checkpoint mandatory here | Both-plan reads/history and export branch qualified, no waiting for P11 to guard API/no report read as old key replay proof |
| Full canonical sample/private preservation/publication/landing captures | P11-S02/P11-S03 exact verified dataset/screens | Current safe finite projection/denial/read consumer handoff only; no future full sample PASS prerequisite to develop producer or partial public seed/private fallback |
| Global full-system/native extensions/actual edge/deployed capacity/backup/restore | P12/P13 actual target/procedures/release gate | Current required normal import/browser/AT/replica/resource layers not waived; local no-transform/Fetch/browser event not actual edge proof |
| Other files and execution now | Outside this single-file authoring request | No S01/phase/control/spec/test/source/evidence/config/CSV artifact/DB/browser/import/export/seed/operator/commit/deploy/subagent work |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [Parent P10](00_Phase_Plan.md) §§3–9/12; master §7.11; schedule S01→S02/M4/SG-05; protocol | Required complete family/full CSV/current evidence/exact later target scope, central relative windows | All tasks; no actual assignments/ops from planning |
| [23 — report/export](../../23_Dashboard_Reports_and_CSV_Export_Spec.md) §§3/5–12 | Four row granularities/source predicates/dates/groups/observations/private Pro preparation/checkpoint/fixed typed encoding/current UI/limits | T002–T014; authoritative behavior, no redefinition by tasks |
| [29 — data](../../29_Data_Model_Spec.md) §§2/7–13/15–18; [30 — API](../../30_API_Contract_Spec.md) §§2–5/12/14–15 | Exact source/scalar/search/index/query/body/finite rows/group summaries/meta/problem/header/CSV/demo contracts | T002–T012; no extra body/query/schema/ledger |
| [31 — consistency](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) §§4.2/14.3–14.4/16.1/17 | One bounded primary read observation and scoped current access/final export checkpoint, no business/control writes/no export posting identity | T003/T006/T008/T010–T014; V31-14 |
| [17 — stock](../../17_Inventory_Balances_Movements_and_Audit_Spec.md); [18 — PO](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md); [21 — transfers](../../21_Inter_Warehouse_Transfers_Spec.md); [22 — counts](../../22_Stock_Counts_and_Adjustments_Spec.md) | Current/known-zero/archived source/eligible PO remaining/in-transit separation/nonzero immutable physical contribution/no zero-count movement | T001/T003/T008/T011/T014; S01/source public read reuse |
| [12 — workspace](../../12_Authentication_Workspace_and_Profile_Spec.md); [13 — security](../../13_Security_Privacy_and_Workspace_Isolation.md); [24 — plans](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md); [25 — demo](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) | Current owner/session/workspace/timezone/security/authoritative Pro/legitimate downgrade/history/fixed sample/no public CSV/retired context | T001/T004/T006/T007/T010/T011; complete later billing/sample positive scope explicit |
| [07 — state](../../07_State_Management_Architecture.md); [08 — UX](../../08_UI_UX_Guidelines.md); [26 — tokens](../../26_Design_Tokens.md); [27 — components](../../27_Shared_Component_Spec.md); [28 — screens](../../28_Web_Routes_Screens_and_Form_Behavior.md) §§5/9 | Exact report routes/applied URL/query/compatible switching/group captions/native Fetch/full file/current epoch/accessible status | T004/T007/T011/T013; no optimistic report/stock or private persistent file cache |
| [32 — fixtures](../../32_Seed_Data_and_Demo_Dataset_Spec.md) §16; [34 — verification](../../34_Testing_Strategy_and_Test_Data.md) §§4–5/7/12–17; [Evidence policy](../Evidence/README.md) | Legal normal source/static 26 separate from sample 30/encoder-invalid-domain corpus, actual parser/import/limit/permit/fault/current matrix/workload and independent oracles | T001/T008–T016; no fake rows/self-encoder/current file event as complete proof |
| [35 — deployment](../../35_Deployment_and_Environment_Standards.md) §§7.3/8.4/9/14; [36 — operations](../../36_Monitoring_Backup_and_Recovery.md) affected read/export diagnosis/recovery | One-process bounds/actual resources/no application CSV compression/no-transform/uncompressed verifiable length, safe logs/late work and later actual target | T006/T010/T012/T014–T016; V35-10/V35-13 actual P13 target NOT RUN until measured |
| DEC-019/C32-01/G37-03/SG-05; D23 §12/D32 §16.1; [37 — traceability](../../37_Requirements_Traceability_Matrix.md)/existing controls | Legal source correction already RECONCILED 2026-12-07, actual current tests/results/unbound task-source/target associations tracked honestly | T001/T008/T014–T016; old future-correction prose not fresh blocker or sibling edit authority |

Use the central P10-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-REP-001/002; BR-001/002/018; AS-013-C01 | Primary all-four independent current stock/low pair/positive eligible PO line/immutable movement sets and exact source/history/supply/granularity | T002/T003-AC-001–003; T004/T008-AC-001; T014 | S01 canonical stock/low/movement/dashboard and source lifecycle owners retained; full seed/global/deployed/read recovery elsewhere |
| FR-REP-002; FR-APP-002; AS-013-C02/C03/C07; NFR-009 | Primary strict literal/filter/sort/page/URL/compatible report switch/date/one-response/new-request metadata/full-match visible-group semantics | T002–T004; T008-AC-002/003/004; T012/T013 | Other screen/list/date/global owners independent; no full-group embedding/page-sum or browser snapshot token |
| FR-REP-003; AS-013-C04; V31-14/V34-15 | Primary full matching 26 export from either page/static predicate/order/exclusions and strict no-pagination body/new observation | T002/T003-AC-003; T006-AC-001; T007/T008-AC-002/004 | Actual edge Content-Length/representation/deployed workload V35-10/13 P13 required before global FR-REP-003 verified |
| NFR-010; AS-013-C05; P10-V12/V13 | Primary fixed typed four-schema/header/BOM/comma/CRLF/formula/prefix/numeric -3/text -3/identifier/optional/zero-file/independent parser/actual import proof | T005-AC-001/002; T009-AC-001/002; T013 | No universal import typing claim/invalid-domain encoder vector as normal fixture; actual provider wire transform separately P13 |
| FR-REP-003; AS-013-C06; NFR-010/017; BR-026 | Primary row/actual encoded byte/read/prep/permit/rate/capacity/fault/checkpoint/full-file/media/length/busy/partial-output current failure behavior | T006-AC-002/003/004; T007-AC-002; T009-AC-003/004; T010/T011 | Actual provider interruption/header/encoding/config/resource evidence P13 if target not available, current required normal cases stay open until run |
| NFR-003/004/007/008; BR-024; AS-010-C01–C06; AS-011-C01/C02/C03; AS-017-C07–C10 | Current both-plan reads/private Pro new export/direct security/scoped joins/summary/source/file/demo denial/final checkpoint/retired query+Blob lifetime | T004/T006/T007/T011-AC-001–004; T013 | Full billing/accepted transfer replay/canonical sample/publication/native session/proxy/global security independent P11/P12/P13 |
| FR-PLN-004 supporting; AS-012-C03 supporting current history; AS-013-C06 | Report/history retains recorded Pro-era facts after legitimate exact-one downgrade, new CSV denied; precheckpoint loss vs admitted-file no recall | T011-AC-002/004; T014/T015 | Whole downgrade/warehouse-cap/unfinished transfer/accepted key replay primary source/P11; readable report not replay proof |
| NFR-004/006/009/012/014/017/018; AS-017-C01; AS-018-C04/C05/C07; V34-18/22 | Actual numeric/serialization/normal source/query/CSV/import/current initial browser/AT/visual/local workload/resource/redacted diagnosis/no-business-effect and true current records | T008–T016; P10-V22–V26 current/later split | Full sample V32-10/whole global/native/actual edge/deployed/multi-member/backup/custody/restore/release retained as exact later actual owner |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Inspection/context | 2026-12-08 Asia/Calcutta; D:\POC\ERP; initial branch codex/p01-foundation-tooling, HEAD 4700413. Pre-write refresh observed concurrent branch codex/p02-auth-shell at the same HEAD, modified database/setup/test and contracts files, plus database target/access contract additions; existing untracked planning files preserved | Current request starts no implementation task/branch/commit/operational run |
| Actual phase/S01/S02 availability | P10 phase and S01 exist; S01 has 15 planned tasks / 49 AC, NOT STARTED/NOT RUN; requested S02 absent before authoring | S02 new 16 tasks / 53 AC definitions planned only; parent/S01 earlier absent/UNBOUND prose historical snapshot, no silent sibling sync/reset |
| Actual source/runtime capabilities | Foundation canonical stock/source models/database Core/session adapter/common contracts present, with concurrent infrastructure/access-contract work in progress. Refreshed source inventory still did not show operational report/export/query/frontend feature implementation | Read-only source/hash baseline, no actual report/Pro/source/CSV/read-browser/driver/import proof from model or plan |
| Recorded actual implementation context | HANDOFF last updated 2026-12-07: P00/P01 DONE local Windows scope, ready authorized P02; DEC-021 Docker/WDAC/native limitation, actual host/failover/backup P13 NOT RUN | Preserve genuine recorded local evidence without rerun/P10/export/current target inference |
| S01 early low/current shared handoff | S01 T004/T008 plans real shared low API/view in reports/inventory owner; T014/T015 handoff planned, no actual normal implementation evidence | Reuse same earned reader/view/contracts, do not rebuild/introduce circular S02 prerequisite or claim task definitions are producer proof |
| Source consistency/oracles | D23 §12 corrected open 7 + open 2 = 9, DEC-019 source RECONCILED 2026-12-07; D32/F34-09 combined normal source and F34-10 static 26 separate sample 30 | Runtime report/file oracles unrun; older correction wording not unresolved product decision or source edit scope |
| Preservation/current one-file scope | Initial 211-file source/document snapshot matched S01 delivery; a later refresh detected concurrent source edits/additions and branch change. Relevant requirements/specifications/plans remain the authoring baseline; no additional scoped AGENTS found. Concurrent implementation is preserved and its status/results must be re-inspected before execution | This authoring writes only requested S02; concurrent implementation files/branch are neither changed nor restored by it. No other repo/source/config/test/evidence/control/spec/CSV/DB/browser/export/import/seed/commit/deploy/subagent action is performed by this request |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P10-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P10-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P10-S02-ENTRY-003 | Actual S01 complete canonical inventory/low/movement/dashboard/read-context/finite query/metadata/early-low-view interfaces usable | S01 T013/T014/T015; central P10-S01→P10-S02; current P04/P02/P03/source producers | Foundation/authored plans only, no actual normal P10 producer evidence | NOT RUN | T001 inspect exact actual interface/results and missing consumer branch; independent contract/provider assessment not blocked by own future PASS |
| P10-S02-ENTRY-004 | Current authoritative owner/session/workspace/timezone/CSRF/plan services and safe normal Pro fixtures/resources available | Early actual P02/D12/13/24 services, D32/34/35 and P10 ENTRY-004/006 | No P10 runtime/export/import/current browser/replica/workload target qualified here | NOT RUN | No raw Pro patch/demo exception/unapproved service/private target fallback; exact current missing source/layer/resource recorded |
| P10-S02-ENTRY-005 | Legal report/CSV source fixture and contract baseline consistent | SG-05/C32-01/DEC-019; D23 §12/D32 §16/F34-09/10/13 | Source RECONCILED 2026-12-07; actual runtime checks NOT RUN | NOT RUN | Confirm corrected source and independent normal source/26/typed byte/boundary manifests; no partial closed remainder/self-filter or sample 30 substitution |
| P10-S02-ENTRY-006 | Actual consumer placement/staged qualification clear before live export offer | T002–T007 providers→current real backend/browser/import/fault consumers; owning contracts | NOT RUN; earned complete-file/current eligibility/byte checks before handoff, not prerequisite to build own provider | NOT RUN | Develop complete guarded producer first, qualify actual normal integration; no enabled fake export/unverified file offer or circular future test gate |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P10-S02-GATE-001 | entry | Actual S01 and current P02/P04/source/master/plan owners→report/export consumers | Real canonical public readers/context/primary snapshot/strict query/finite row/group/date/low view/current access/legitimate Pro usable | NOT RUN | T001 assesses exact source/target, no model/checkbox/phase title/runtime fixture bypass or blanket future phase gate |
| P10-S02-GATE-002 | entry / before affected action | SG-05 corrected source→normal report/file fixture | Current D23 legal open 7 + open 2 = 9, D32 source/physical/greedy commitments and independent static 26/encoder/byte manifests | Source RECONCILED; runtime NOT RUN | No new source correction blocker/imported invalid partial-close/direct inserts, normal source provenance required |
| P10-S02-GATE-003 | before action | T002/T003 read predicate→JSON/full export collections | Same exact normalized scoped filter/sort/projection, one bounded primary observation/current timezone, finite full matching counts/visible-group summaries for JSON and full projected rows for export | NOT RUN | No page/cache/group-summary export, unbounded master/cartesian allocation/failed-as0 or silent unsupported-filter fallback |
| P10-S02-GATE-004 | before new preparation | Current access/security/plan/admission provider→T006 | Authenticated current private Pro/CSRF/Origin/strict non-keyed body/rate and workspace+process permit available | NOT RUN | Starter/demo direct denial, no raw plan/client flag/key/journal/queue/job/multi-process assumption |
| P10-S02-GATE-005 | before success headers | Actual bounded collection/T005 encoder→final current eligibility | ≤10,000 data rows/sentinel,≤10,485,760 actual bytes,5s read / 10s prep, closed snapshot/cursors and complete valid buffer, fresh session/workspace/Pro | NOT RUN; producer develops before own earned verification | Precheckpoint loss discards/no attachment; checkpoint first admits file despite later change/no held plan-stock lock/recall |
| P10-S02-GATE-006 | before browser file offer | Actual complete response/current captured epoch→T007 Blob/link | Exact successful CSV media/whole bounded uncompressed bytes/declared length/metadata within 60s/current principal/workspace/mode/lifetime | NOT RUN | Reject HTML/JSON/problem/partial/mismatch/retired response, no saved/imported proof from event; resources/URLs disposed |
| P10-S02-GATE-007 | exit | T008–T016 actual current qualification→S02/P10 earned handoff | Every current normal independent source/query/date/observation/parser/import/bounds/permit/fault/checkpoint/scope/current browser/AT/workload/records agrees | NOT RUN | Required current FAIL/NOT RUN/source/target/layer/unknown not hidden as later P12, no generic family PASS |
| P10-S02-GATE-008 | downstream | Earned P10 complete consumers→P11-S01/P11-S02 then P11-S03/P12 | Actual full report/export/entitlement/current safe projection/source/read/byte interface and evidence ready for real billing/full sample/capture/global integration | NOT RUN; external atomic associations UNBOUND | No future sample/global PASS prerequisite to build producer, no duplicate reader/partial public seed/private fallback |
| P10-S02-GATE-009 | downstream / actual-target promotion | Complete local P10+actual authorized host→P13 V35-10/V35-13 | Actual ordinary/gzip/br/identity negotiation/raw uncompressed delivered length/body/boundaries/disconnect and deployed resource/workload contract measured | NOT RUN actual target | Local no-transform/Supertest/Fetch-decompressed length/event not actual edge proof; unsupported target remains unqualified/owner reconciles before release, no unapproved paid proxy |
| P10-S02-GATE-010 | downstream | Actual current evidence→P12/P13 full native/global/provider/security/recovery | Exact remaining whole sample/global/native extension/multi-member/proxy/custody/backup/coherent restore/accepted-tail/session/release owners and actual target procedures | NOT RUN | Precise current/later evidence and next action, no CSV/report observation implies physical recovery/entire M4/release |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P10-S02-T001](#p10-s02-t001) | Verify actual S01 read, entitlement and export-fixture readiness | Readiness assessment; no own future successful readiness assumed | Unassigned; NOT STARTED | FR-REP-001/002/003 supporting; NFR-012/018; AS-018-C07 |
| [P10-S02-T002](#p10-s02-t002) | Integrate exact four-report, export-input and response contracts | P10-S02-T001 | Unassigned; NOT STARTED | FR-REP-001/002/003; FR-APP-002; BR-024; NFR-004/010 |
| [P10-S02-T003](#p10-s02-t003) | Complete four canonical report queries and coherent JSON observations | P10-S02-T002 | Unassigned; NOT STARTED | FR-REP-001/002; FR-INV-001/002/003 supporting; BR-001/002/018/024; AS-013-C01/C02/C03/C07 |
| [P10-S02-T004](#p10-s02-t004) | Complete all report screens, applied filters and authoritative states | P10-S02-T003 | Unassigned; NOT STARTED | FR-REP-001/002; FR-APP-002; NFR-006/007/008; AS-013-C01/C02/C03/C07; AS-017-C01/C07/C08/C09/C10 |
| [P10-S02-T005](#p10-s02-t005) | Implement fixed typed CSV projections and safe byte encoding | P10-S02-T002, P10-S02-T003 | Unassigned; NOT STARTED | FR-REP-003; NFR-004/010/017; AS-013-C05/C06 |
| [P10-S02-T006](#p10-s02-t006) | Deliver complete bounded private Pro export preparation and response | P10-S02-T003, P10-S02-T005 | Unassigned; NOT STARTED | FR-REP-003; BR-024/026; NFR-003/004/009/010/017; AS-013-C04/C06 |
| [P10-S02-T007](#p10-s02-t007) | Integrate real export dispatch, full-file verification and current browser lifetime | P10-S02-T004, P10-S02-T006 | Unassigned; NOT STARTED | FR-REP-003; NFR-006/007/008/010; AS-013-C04/C06; AS-017-C07/C08/C09/C10 |
| [P10-S02-T008](#p10-s02-t008) | Prove report oracles, exact matching 26 and per-response observation semantics | P10-S02-T003, P10-S02-T004, P10-S02-T006, P10-S02-T007 | Unassigned; NOT STARTED | FR-REP-001/002/003; BR-001/002/018/024; AS-013-C01/C02/C03/C04/C07; AS-017-C06 |
| [P10-S02-T009](#p10-s02-t009) | Qualify typed CSV parsing, supported import and exact row/byte limits | P10-S02-T005, P10-S02-T006, P10-S02-T007, P10-S02-T008 | Unassigned; NOT STARTED | FR-REP-003; NFR-004/010/012/017; AS-013-C05/C06 |
| [P10-S02-T010](#p10-s02-t010) | Prove preparation permits, deadlines, faults and transfer cleanup | P10-S02-T006, P10-S02-T007, P10-S02-T008, P10-S02-T009 | Unassigned; NOT STARTED | FR-REP-003; NFR-009/010/012/014/017; AS-013-C06 |
| [P10-S02-T011](#p10-s02-t011) | Qualify final Pro checkpoint, private/demo isolation and retired access | P10-S02-T004, P10-S02-T006, P10-S02-T007, P10-S02-T008, P10-S02-T009, P10-S02-T010 | Unassigned; NOT STARTED | FR-REP-001/003; FR-PLN-004 supporting; BR-024/026; NFR-003/004/007/008; AS-010-C01/C02/C03/C04/C05/C06; AS-011-C01/C02/C03; AS-013-C06; AS-017-C07/C08/C09/C10 |
| [P10-S02-T012](#p10-s02-t012) | Measure report/export workload, numeric precision and bounded resources | P10-S02-T003, P10-S02-T006, P10-S02-T007, P10-S02-T008, P10-S02-T009, P10-S02-T010, P10-S02-T011 | Unassigned; NOT STARTED | NFR-004/009/010/012/014/017; AS-018-C04/C05; AS-013-C01/C06/C07 |
| [P10-S02-T013](#p10-s02-t013) | Qualify actual report/download browsers, keyboard, AT and visual states | P10-S02-T004, P10-S02-T007, P10-S02-T008, P10-S02-T009, P10-S02-T010, P10-S02-T011, P10-S02-T012 | Unassigned; NOT STARTED | NFR-006/007/008/012; AS-017-C01/C07/C08/C09/C10; AS-013-C03/C04/C05/C06; V34-18; P10-V21 |
| [P10-S02-T014](#p10-s02-t014) | Reconcile independent full report/CSV outcomes and current P10 phase exits | P10-S02-T008, P10-S02-T009, P10-S02-T010, P10-S02-T011, P10-S02-T012, P10-S02-T013 | Unassigned; NOT STARTED | FR-REP-001/002/003; FR-INV-001/002/003 and FR-DSH-001/002 contribution; NFR-018; AS-013-C01/C02/C03/C04/C05/C06/C07; AS-018-C07 |
| [P10-S02-T015](#p10-s02-t015) | Validate downstream report interfaces and actual-edge qualification handoff | P10-S02-T014 | Unassigned; NOT STARTED | FR-REP-001/002/003; FR-PLN-004 supporting; NFR-010/017/018; AS-018-C04/C07 |
| [P10-S02-T016](#p10-s02-t016) | Reconcile task evidence, traceability and the resumable phase handoff | P10-S02-T015 | Unassigned; NOT STARTED | NFR-018; AS-018-C07; FR-REP-001/002/003 and current P10 supporting requirements |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P10-S02-T001

**Verify actual S01 read, entitlement and export-fixture readiness**

- [ ] P10-S02-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Establish the usable canonical inventory/low-stock/movement/dashboard/read-context and early low-view handoff plus current owner/plan services before report/export consumers. Assessment does not require a future runtime result to exist.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Establish the usable canonical inventory/low-stock/movement/dashboard/read-context and early low-view handoff plus current owner/plan services before report/export consumers. Assessment does not require a future runtime result to exist. | FR-REP-001/002/003 supporting; NFR-012/018; AS-018-C07 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | P10 §§4–7; master §7.11; schedule S01→S02; S01 T013–T015; protocol; SG-05; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/002/003 supporting; NFR-012/018; AS-018-C07 | P10 §§4–7; master §7.11; schedule S01→S02; S01 T013–T015; protocol; SG-05 | Actual consumed handoff; Independent legal fixtures and safe layers; Honest current versus later context | P10-S02-T001-AC-001; P10-S02-T001-AC-002; P10-S02-T001-AC-003 | T002 exact contracts and independent provider assessment may proceed within actual authorization; report/export runtime needs earned S01/current access/plan interfaces. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry assessment / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01 T003–T014 inventory/low/movement/dashboard/public read and early report-view owners | S01 authored NOT STARTED; no operational P10 source evidence at foundation | Verify exact query/predicate/finite DTO/snapshot/visible-group/context/route/current lifetime interfaces | No rebuilding low engine or checked plan/model as capability |
| Current P02/D12/D13/D24 session/CSRF/workspace/timezone/plan services; actual manifests/driver/serializer | Actual prerequisites must be inspected | Real Starter/legitimate Pro/current eligibility access, safe source/query/encoding/resource collaborators | No raw plan patch/demo privilege/public switch |
| Existing D23/D32/D34 fixture/Evidence/control owners | Reconciled source oracle, actual export checks unrun | Owned normal source/clock/replica/browser/AT/import/workload/boundary/cleanup resources | No source/test/export/DB/operator action by authoring |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect applicable instructions/current branch/worktree/status, P10 phase/master/schedule/protocol/S01 current records and actual source/tests/results; preserve unrelated work and genuine local foundation evidence.
2. Verify real S01 canonical read/session/deadline/current versus archived/derived-zero/full matching visible-group/source context/date/query/metadata capabilities, actual low-stock API/view and dashboard links. Its authored tasks are not implementation proof.
3. Confirm current configured-owner/session/workspace/timezone/CSRF/Origin/entitlement and legitimate synthetic Starter→Pro services. No waiting for P11 full billing to enforce export; no raw Pro flag, borrowed sample exception or client authority.
4. Carry actual D23 §12/DEC-019 already reconciled legal incoming 7 + 2 = 9 and D32/F34-09 combined normal stock/source oracle. Map F34-10 exact 26 independent IDs/exclusions separately from sample 30, encoder-only invalid-domain vectors and W34 workloads.
5. Inspect actual scripts/installed serializer/driver/read timeouts/owned replica/import app/browser/AT/resource targets, legal one-active/no-unfinished downgrade fixtures and tracked cleanup. Record exact missing prerequisite/affected task during implementation; continue independent authorized ready assessment.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T001-AC-001 | Inspect real S01 code/interfaces/normal results and current upstream access/plan services | Exact usable S01 source/read/view/current entitlement interface or precise missing dependency gates runtime consumer; authored source model/checkbox not PASS | P10-ENTRY-003/004; S01 T014; P10-V01 | P10-S02-T001-VERIFY-001 |
| P10-S02-T001-AC-002 | Inspect D23/DEC-019/D32/D34/current manifests/targets | Source correction recognized reconciled; real normal source/26/CSV/boundary/plan/import/browser/replica resources mapped, no fake stock/plan or self-encoder oracle | SG-05; P10-ENTRY-005/006; P10-V02/V11–V15 | P10-S02-T001-VERIFY-002 |
| P10-S02-T001-AC-003 | Review local P01 records and actual target availability | Preserve genuine P01/DEC-021 local results, no report/export/current browser/provider/edge/failover/restore PASS inferred; exact next ready action | AS-018-C07; P10-V25/V26; protocol | P10-S02-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T001-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T001-AC-001; P10-ENTRY-003/004; S01 T014; P10-V01 | Read-only actual source/interface/evidence readiness review. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact usable S01 source/read/view/current entitlement interface or precise missing dependency gates runtime consumer; authored source model/checkbox not PASS | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T001-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T001-AC-002; SG-05; P10-ENTRY-005/006; P10-V02/V11–V15 | Actual contract/fixture/target/layer readiness review. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Source correction recognized reconciled; real normal source/26/CSV/boundary/plan/import/browser/replica resources mapped, no fake stock/plan or self-encoder oracle | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T001-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T001-AC-003; AS-018-C07; P10-V25/V26; protocol | Actual current record/source/target review. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Preserve genuine P01/DEC-021 local results, no report/export/current browser/provider/edge/failover/restore PASS inferred; exact next ready action | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T001; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-001/002/003 supporting; NFR-012/018; AS-018-C07; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | P10 §§4–7; master §7.11; schedule S01→S02; S01 T013–T015; protocol; SG-05; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T001 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T001 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | P10 §§4–7; master §7.11; schedule S01→S02; S01 T013–T015; protocol; SG-05; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T002 exact contracts and independent provider assessment may proceed within actual authorization; report/export runtime needs earned S01/current access/plan interfaces. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T002

**Integrate exact four-report, export-input and response contracts**

- [ ] P10-S02-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Bind strict report query/DTO/summary/date/export/error/header contracts across existing canonical shared owners. This sprint consumes S01 types and adds no competing schema or posting action.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Bind strict report query/DTO/summary/date/export/error/header contracts across existing canonical shared owners. This sprint consumes S01 types and adds no competing schema or posting action. | FR-REP-001/002/003; FR-APP-002; BR-024; NFR-004/010 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D23 §§5–9; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15; D31 §16.1; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/002/003; FR-APP-002; BR-024; NFR-004/010 | D23 §§5–9; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15; D31 §16.1 | Strict family/query/export body; Finite row/summary/header representation; Canonical source and non-keyed ownership | P10-S02-T002-AC-001; P10-S02-T002-AC-002; P10-S02-T002-AC-003 | T003 completes canonical report family; T005 encoder and T006 server pipeline consume these exact inputs/projections. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry assessment / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T001 | entry | Verify actual S01 read, entitlement and export-fixture readiness; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/reports/; inventory/common exports and tests | S01 contracts planned; common scalars exist, inspect actual exports | Four exact report queries/finite summary/observation types and ExportInput(kind), fixed slugs/errors/header metadata | No server crypto/models/authority in browser contracts |
| Backend report parser/projection and frontend report URL/export-body adapters | Planned/reuse actual S01 shared adapters | Closed supported filters/defaults/sort/row identity/safe errors and deliberate compatible report switching | No arbitrary columns/pipelines/page/selection forwarding or private body echo |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse InventoryQuery/LowQuery/MovementQuery and integrate exact OutstandingQuery q/warehouseId/supplierId/productId/expected-day bounds with finite sort keys; no generic warehouseScope on outstanding. LowQuery has no bin/date/archive filter, stock queries have no historical dates.
2. Preserve D30 literal normalized search≤100 code points/current versus recorded labels, W/B parent exclusivity, finite repeated movementType/status fields and exact API/browser enum adapters. Repeated singleton/operator/comma-list/unknown fields reject, not unfiltered fallback.
3. Integrate exact finite InventoryRow/LowRow/OutstandingRow/Movement, common meta/page/observation and four summaries: full matching counts, only visible group keys' full-match totals≤100 and explicit totalsScope/caption, separate warehouseContext≤100.
4. Define ExportInput(kind)={filters,sort,order} for four exact slugs, filters corresponding query fields excluding L/sort/order. Explicit page/pageSize/selectedRows/columns/unknown overrides invalid. Protected non-keyed POST with Idempotency-Key forbidden; no posting ledger/PublicAction/journal/replay identity.
5. Bind exact safe scalar/date/aggregate/revision/error/context behavior and complete CSV response header/media/filename/observation/no-store/no-transform/byte contract. No money/valuation/contact credential/private control columns or alternate response envelope.
6. Verify meaningful query/body/export/serialization/normalization/problem boundary checks and actual package/API/UI consumers; persisted report rows/cache/job/download URL are not added.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T002-AC-001 | Valid four reports/defaults/filters/order/body and invalid unknown/pagination/selection/column/header/operator/date shapes | Exact D30 route-specific schema/adapters/closed non-paginated export, no widened query/client workspace/Idempotency-Key action or guessed timestamp variant | D30 §§2/5/12/14; AS-013-C03/C04/C06; P10-V07 | P10-S02-T002-VERIFY-001 |
| P10-S02-T002-AC-002 | Serialize normal/derived-zero/historical report rows and matching metadata | Exact identities/nulls/current-recorded types/visibleGroupsFullMatch≤100/safe numeric/revision/date/meta and fixed complete-file header contract, no raw BSON/BigInt/private fields | D29/30; P10-V10/V12/V22; NFR-004/010 | P10-S02-T002-VERIFY-002 |
| P10-S02-T002-AC-003 | Inspect actual reports/inventory/low/UI exports and action classification | Existing S01 low/movement/inventory contracts reused, reports owns export/read adapter; both-plan views/private Pro export, no duplicate report engine/ledger/journal/schema | D04/23/24/30/31; master §7.11 | P10-S02-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T002-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T002-AC-001; D30 §§2/5/12/14; AS-013-C03/C04/C06; P10-V07 | Shared schema/parser/URL-to-body/export boundary assertions. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact D30 route-specific schema/adapters/closed non-paginated export, no widened query/client workspace/Idempotency-Key action or guessed timestamp variant | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T002-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T002-AC-002; D29/30; P10-V10/V12/V22; NFR-004/010 | Meaningful DTO/export/header/serialization tests. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact identities/nulls/current-recorded types/visibleGroupsFullMatch≤100/safe numeric/revision/date/meta and fixed complete-file header contract, no raw BSON/BigInt/private fields | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T002-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T002-AC-003; D04/23/24/30/31; master §7.11 | Actual ownership/export/consumer review. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Existing S01 low/movement/inventory contracts reused, reports owns export/read adapter; both-plan views/private Pro export, no duplicate report engine/ledger/journal/schema | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T002; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-001/002/003; FR-APP-002; BR-024; NFR-004/010; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | D23 §§5–9; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15; D31 §16.1; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T002 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T002 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | D23 §§5–9; D28 §§5/9; D29 §§2/15–18; D30 §§2–5/12/14–15; D31 §16.1; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T003 completes canonical report family; T005 encoder and T006 server pipeline consume these exact inputs/projections. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T003

**Complete four canonical report queries and coherent JSON observations**

- [ ] P10-S02-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver actual current-inventory, low-stock, outstanding-purchase and movement report APIs using the earned S01 read platform and source public collaborators. Report rows, counts and finite group/context totals share one bounded primary observation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Deliver actual current-inventory, low-stock, outstanding-purchase and movement report APIs using the earned S01 read platform and source public collaborators. Report rows, counts and finite group/context totals share one bounded primary observation. | FR-REP-001/002; FR-INV-001/002/003 supporting; BR-001/002/018/024; AS-013-C01/C02/C03/C07 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D17/18/23 §§3/5–8; D29 §§7–13/15–18; D30 §§3/5/12; D31 §16.1; D34 §12; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/002; FR-INV-001/002/003 supporting; BR-001/002/018/024; AS-013-C01/C02/C03/C07 | D17/18/23 §§3/5–8; D29 §§7–13/15–18; D30 §§3/5/12; D31 §16.1; D34 §12 | Four normal independent row sets; Finite full-match coherent metadata; Reusable full-matching query boundary | P10-S02-T003-AC-001; P10-S02-T003-AC-002; P10-S02-T003-AC-003 | T004 normal report screens and T006 full export collection consume the same public readers and exact predicates. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T002 | entry | Integrate exact four-report, export-input and response contracts; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/reports/ reports.routes/controller/query/public/mapper equivalents | Planned owner; reuse actual S01 low report adapter/view | GET four exact /reports/<kind> finite queries, full matching counts/visible-group summaries | No duplicated stock/low/movement models or controller imports |
| Existing inventory/low/movement and purchasing/product/location source public reads | Actual S01/current normal source capability required | Same normalized predicate/projection/order/session/deadline plus eligible PO-line reader | JSON pagination and future bounded export consume same predicate, not current page |
| backend/tests/integration/reports.queries.test.ts; focused policy tests | Planned normal four-family/source/date/group assertions | Independent expected IDs/quantities/historical/status/zero snapshots and failure/no-effect | UI T004, full shared observation/static 26 T008 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse canonical inventory/low/movement readers and early low route in the same owner; complete all four exact report endpoints. No change to S01 dashboard/low-stock formulas/URLs or extra report feature.
2. Current inventory retains persisted/warehouseZero/binZero identities and active/archive/all/low-before-bin semantics; LowRow active product/warehouse inclusive A<=threshold, purchase-only incoming and inbound/outbound transit separate from availability and additive bin totals.
3. OutstandingQuery returns one positive receivable line only from Issued/Partially Received, recorded supplier/product/unit/warehouse/required expected Day and ordered/received/closed/open values. Draft/Received/Closed/Cancelled excluded. Unbounded date default includes overdue; malformed persisted expected Day is DATA_INTEGRITY, not omitted supply/undated workflow.
4. Movement report reuses immutable recorded affected-location nonzero physical rows and exact source/actor/reason/time/type/identity order; netChange is change over filtered window, not reconstructed closing stock or a pseudo-event.
5. Apply exact validated literal filters/order before pagination. Full matching row/pair/PO/product counts and full-match totals for exactly visible group keys≤100/caption/totalsScope/warehouse context≤100 under same bounded primary read session/timezone. No page sum or all-groups-embedded claim.
6. Separate core normalized predicate/projection/order from pagination so T006 can collect full matching rows at a new export-time observation with sentinel/budget; no export built from JSON page/cache or independent divergent filter helper.
7. Expose actual safe errors/no-store/observation metadata and fail required component queries as unavailable/overflow/integrity rather than partial/zero. Verify normal four-family current/archive/source/known-zero/parent/date/group and invalid query/no-business-effect cases.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T003-AC-001 | Normal legal F34-09/source/archived label/zero/PO-status/physical fixture through current report API | Exact stock-row/pair/eligible PO line/nonzero-contribution sets/H/R/A/supply/history/unit labels/source links, no status/availability/granularity substitution or new persisted truth | AS-013-C01; P10-V02/V03/V06; D23 §5 | P10-S02-T003-VERIFY-001 |
| P10-S02-T003-AC-002 | Normal >page/>100groups/same product across bins/warehouses/dates and invalid/required read cases | Exact defaults/sorts/pages/full counts/visible-key full-match groups/context/caption/timezone single observation or unavailable, no page sums/overlong embedded arrays/failed-as0/broadened filter | AS-013-C02/C03/C07; P10-V07–V10/V22 | P10-S02-T003-VERIFY-002 |
| P10-S02-T003-AC-003 | Inspect actual JSON reader and export collection caller contract | Single canonical normalized predicate/order/projection and scoped public session/deadline, later export full matching rows independent of page; no duplicate stock/low engine/business/control writes | FR-REP-002/003; D23 §7/D30 §12/D31 §16.1 | P10-S02-T003-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T003-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T003-AC-001; AS-013-C01; P10-V02/V03/V06; D23 §5 | Real scoped normal API/replica independent source/ID/quantity oracle. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact stock-row/pair/eligible PO line/nonzero-contribution sets/H/R/A/supply/history/unit labels/source links, no status/availability/granularity substitution or new persisted truth | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T003-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T003-AC-002; AS-013-C02/C03/C07; P10-V07–V10/V22 | Actual API/replica query/serialization/required-failure cases. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact defaults/sorts/pages/full counts/visible-key full-match groups/context/caption/timezone single observation or unavailable, no page sums/overlong embedded arrays/failed-as0/broadened filter | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T003-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T003-AC-003; FR-REP-002/003; D23 §7/D30 §12/D31 §16.1 | Actual interface/source/query/no-effect checks; real export integration T006/T008. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Single canonical normalized predicate/order/projection and scoped public session/deadline, later export full matching rows independent of page; no duplicate stock/low engine/business/control writes | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T003; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-001/002; FR-INV-001/002/003 supporting; BR-001/002/018/024; AS-013-C01/C02/C03/C07; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | D17/18/23 §§3/5–8; D29 §§7–13/15–18; D30 §§3/5/12; D31 §16.1; D34 §12; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T003 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T003 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | D17/18/23 §§3/5–8; D29 §§7–13/15–18; D30 §§3/5/12; D31 §16.1; D34 §12; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T004 normal report screens and T006 full export collection consume the same public readers and exact predicates. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T004

**Complete all report screens, applied filters and authoritative states**

- [ ] P10-S02-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver the actual four-report navigation/views and applied URL/query/filter/group/observation behavior, reusing S01's low-stock destination. Export dispatch is integrated only with the real T006 pipeline in T007.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Deliver the actual four-report navigation/views and applied URL/query/filter/group/observation behavior, reusing S01's low-stock destination. Export dispatch is integrated only with the real T006 pipeline in T007. | FR-REP-001/002; FR-APP-002; NFR-006/007/008; AS-013-C01/C02/C03/C07; AS-017-C01/C07/C08/C09/C10 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D07/08/13/23 §§6–7/10; D26/27/28 §§5/9; D30 query/meta/errors; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/002; FR-APP-002; NFR-006/007/008; AS-013-C01/C02/C03/C07; AS-017-C01/C07/C08/C09/C10 | D07/08/13/23 §§6–7/10; D26/27/28 §§5/9; D30 query/meta/errors | Normal four-view consumer and labels; Applied URL and compatible switching; Current state lifetime and deferred export integration | P10-S02-T004-AC-001; P10-S02-T004-AC-002; P10-S02-T004-AC-003 | T005/T006 provide complete backend CSV, T007 composes real report-state export; full current UI evidence T013. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T003 | entry | Complete four canonical report queries and coherent JSON observations; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/reports/; features/reports/; S01 low-stock feature and shared read views | Planned actual family, low view must be reused not cloned | Four exact routes plus /app/reports compatible redirect, finite API-backed tables/filters/captions/history links | No client stock/report engine or alternate low page |
| Shared URL/query/search/date/select/table/pagination/access/tokens/status owners | Actual S01/common platform required | Canonical applied keys/scope/report-kind transitions/stale states and epoch guards | No private DTO/forms/CSV bytes/tokens in persistent caches |
| tests/e2e/reports.filters.spec.ts; frontend/tests/ | Planned normal full-family actual browser/query assertions | URL/back-forward/reset/compatible state/zero/date/groups/error/real source links | Full browser/AT matrix T013 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Expose all four D28 report routes/navigation and /app/reports redirect preserving only compatible validated state. Reuse current low view; both private plans retain all report reads and safe fixed demo counterparts through owning context.
2. URL owns applied report/filter/query/sort/order/page/pageSize, local temporary search until application. Canonical input/IME/debounce/Enter, parent bin invalidation, apply resets page 1 and reload/back/forward/direct links exact.
3. On report-kind switch retain only deliberate compatible validated warehouse/product/search context; reset incompatible sort/page/date/bin/supplier/archive/type values and show newly applied scope. Unsupported outgoing warehouseScope on outstanding cannot silently broaden.
4. Render truthful row/pair/distinctSKU/PO-line/document/movement counts, full matching visible-group caption, grouped units and warehouse-wide supply context. Stock versus low full-warehouse basis and event timezone versus expected-day date labels visible, source history recorded.
5. Show loading/real zero/no matches/unavailable/offline/invalid filters/denied/stale background separately. Old results only visibly stale within same authorized exact applied filter/context, no cross-query placeholder or locally recomputed totals.
6. Wire current access-scoped QueryClient/keys/epochs/source/threshold/archive/plan/timezone invalidation without optimistic H/R/group totals. Retire late DTO/cache/toast/nav on logout/demo/relogin/context change; safe source links stay current context.
7. Provide accurate Starter CSV explanation/simulated billing destination and sample CSV unavailable banner; no fake export enabled before actual pipeline+client integration. T007 adds complete real dispatch/file outcomes rather than a stub.
8. Verify actual normal all-family filter/source/row/group/empty/error/stale/current lifetime cases with correct URL/body state boundaries; T008/T011/T013 earn full source/race/security/native/AT qualification.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T004-AC-001 | Actual API-backed family/current zero/history/source/group states on Starter/Pro | Four exact routes/captions/granularities/date/timezone/source links/observations authoritative, S01 low retained; no client totals, unsupported read gate or fake export | FR-REP-001/002; AS-013-C01; P10-V06/V10 | P10-S02-T004-VERIFY-001 |
| P10-S02-T004-AC-002 | Real search/IME/select/date/sort/page/apply/parent change/report switch/reload/back-forward/invalid shape | Exact compatible preserved state/explicit resets/defaults/page 1/max 100/beyond-range and safe invalid errors, no silent unfiltered report or borrowed incompatible filters | AS-013-C02/C03/C07; P10-V07/V08; D28 §5 | P10-S02-T004-VERIFY-002 |
| P10-S02-T004-AC-003 | Failed/delayed query after new filter/private-demo/logout/relogin/plan/timezone change | Zero/empty/unavailable/stale/denied distinct, no retired data/token/cache/toast/nav/private persistence; readable plan/export explanation but no fake download success before T007 | AS-017-C07–C10; D07/13/23 §10; P10-V18/V19/V21 | P10-S02-T004-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T004-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T004-AC-001; FR-REP-001/002; AS-013-C01; P10-V06/V10 | Actual normal browser/network/API/replica source comparison. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Four exact routes/captions/granularities/date/timezone/source links/observations authoritative, S01 low retained; no client totals, unsupported read gate or fake export | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T004-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T004-AC-002; AS-013-C02/C03/C07; P10-V07/V08; D28 §5 | Actual current browser/URL/query/response assertions. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact compatible preserved state/explicit resets/defaults/page 1/max 100/beyond-range and safe invalid errors, no silent unfiltered report or borrowed incompatible filters | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T004-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T004-AC-003; AS-017-C07–C10; D07/13/23 §10; P10-V18/V19/V21 | Actual normal controlled browser/network/storage/context cases. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Zero/empty/unavailable/stale/denied distinct, no retired data/token/cache/toast/nav/private persistence; readable plan/export explanation but no fake download success before T007 | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T004; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-001/002; FR-APP-002; NFR-006/007/008; AS-013-C01/C02/C03/C07; AS-017-C01/C07/C08/C09/C10; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | D07/08/13/23 §§6–7/10; D26/27/28 §§5/9; D30 query/meta/errors; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T004 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T004 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | D07/08/13/23 §§6–7/10; D26/27/28 §§5/9; D30 query/meta/errors; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T005/T006 provide complete backend CSV, T007 composes real report-state export; full current UI evidence T013. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T005

**Implement fixed typed CSV projections and safe byte encoding**

- [ ] P10-S02-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide one bounded report encoder with exact D23 fixed schemas/format/typed formula defenses and actual UTF-8 byte accounting. Meaningful encoder proof is separate from real authenticated export and supported spreadsheet import integration.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Provide one bounded report encoder with exact D23 fixed schemas/format/typed formula defenses and actual UTF-8 byte accounting. Meaningful encoder proof is separate from real authenticated export and supported spreadsheet import integration. | FR-REP-003; NFR-004/010/017; AS-013-C05/C06 |
| Current consumer and later boundary | Bounded encoder provider; T006 actual protected full pipeline/T007 normal browser/T009 real supported import prove their own consumer scope. | D23 §9; D29/30 safe scalars/CSV projection; D34 §§7/12.3/15; selected locked serializer; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-003; NFR-004/010/017; AS-013-C05/C06 | D23 §9; D29/30 safe scalars/CSV projection; D34 §§7/12.3/15; selected locked serializer | Fixed projection and format provider; Typed formula and byte guard; Provider and normal consumer boundary | P10-S02-T005-AC-001; P10-S02-T005-AC-002; P10-S02-T005-AC-003 | T006 consumes encoder in complete current export; T009 independently qualifies bytes, persisted-valid cases and actual supported import. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T002 | entry | Integrate exact four-report, export-input and response contracts; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T003 | entry | Complete four canonical report queries and coherent JSON observations; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| Assigned provider→actual normal backend/browser consumers | before action / exit | Build exact bounded encoder/pipeline/browser outcome producer, then qualify real normal source/current transfer/security/checkpoint/bytes at required layer | NOT RUN | No future consumer PASS prerequisite to develop own provider; no stub/typed helper result as complete endpoint/file/import acceptance | Implement complete guarded current outcome, earn corresponding normal integration before handoff |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/reports/ CSV projection/encoder owner and focused tests | Planned reusable owner; csv-stringify installed pin must be inspected | Four fixed ordered header/type projections, format/formula guard and byte ceiling | No parallel encoder/raw JSON response/guessed monetary column |
| packages/contracts report types/constants; normal report row mappers | Actual T002/T003 finite DTO/type interface | Canonical type-safe numeric/text/instant/day/optional-empty/zero data cells | Do not stringify numeric negatives before serializer |
| backend/tests/unit/reports.csv.test.ts; independent test-only parser/byte vectors | Planned meaningful pure and later normal integration oracles | Independent literal expected headers/parsed cells/UTF-8 bytes | Encoder-only invalid-domain characters labeled; actual normal/import qualification T009 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read actual installed csv-stringify/lockfile behavior and D23 §9 literal header arrays; implement fixed per-kind projection with common Observed at UTC and Workspace timezone followed by exact ordered semantic columns. No arbitrary selected columns/extra title/filter preamble/totals footer/error row.
2. Emit UTF-8 BOM, comma delimiter, double-quote escaping and CRLF records. Canonical ISO UTC instants/date-only days/plain whole-number quantities, optional empty cells, numeric 0, no localized grouping/unit suffix or invented bin for warehouseZero.
3. Validate numeric cell type/range/exactness and pass genuine numeric values through serializer; numeric movement -3 remains numeric, text -3 protected, no nonfinite/fraction/unsafe integer/text in numeric column or premature string coercion.
4. Apply schema-aware text protection before serialization: ASCII/fullwidth =,+,-,@, leading tab/CR/LF and dangerous prefix after leading whitespace/control. Prepend one apostrophe to original content without trimming/deleting it, keep escape_formulas:true defense and prevent double-prefixing.
5. Preserve identifiers/SKU000123 as strings without formula-format workaround; CSV import has no universal type schema, document import-as-text help. No emails/phones/addresses/credentials/private controls/operation key/digest/raw request columns.
6. Count actual complete encoded UTF-8 bytes including BOM/header/quoting/escaping/CRLF/formula expansion/multibyte before success; bounded collection/buffer≤10,485,760 and terminal overflow signal to T006, no partial valid file on error.
7. Verify meaningful typed literal policy/header/byte/zero-row unit corpus with independent parser/byte oracle. CRLF/control cases rejected by domain remain encoder-only, never seeded as normal records. T006 earns actual normal server consumer; T009 earns normal browser/parser/import and exact boundary evidence.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T005-AC-001 | Four legal finite report row types/zero matches/optional/derived-zero/time cells | Exact literal columns/order/common observation fields/BOM/comma/CRLF/escaping/canonical typed values and header-only zero valid, no footer/preamble/error/money/private fields | D23 §9; P10-V12; AS-013-C05 | P10-S02-T005-VERIFY-001 |
| P10-S02-T005-AC-002 | ASCII/fullwidth/whitespace/control/quote/multibyte/text -3/numeric -3/SKU000123 cases and bounded output | Single safe text prefix preserving original content, numeric negative untouched, exact actual UTF-8 count/ceiling and no stringification/double-prefix/formula-format workaround | NFR-010; D23 §9; P10-V13/V14 | P10-S02-T005-VERIFY-002 |
| P10-S02-T005-AC-003 | Inspect actual projection callback/size/error behavior used by server | One existing report owner, bounded typed byte/error contract consumable by T006; unit proof not real authorization/full transfer/import PASS or future consumer self-gate | D04/23/30; master §7.11; protocol | P10-S02-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T005-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T005-AC-001; D23 §9; P10-V12; AS-013-C05 | Meaningful encoder/type/literal header/independent parser-byte unit assertions. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact literal columns/order/common observation fields/BOM/comma/CRLF/escaping/canonical typed values and header-only zero valid, no footer/preamble/error/money/private fields | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T005-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T005-AC-002; NFR-010; D23 §9; P10-V13/V14 | Installed serializer/policy/independent byte assertions; invalid-domain vectors explicitly encoder-only. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Single safe text prefix preserving original content, numeric negative untouched, exact actual UTF-8 count/ceiling and no stringification/double-prefix/formula-format workaround | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T005-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T005-AC-003; D04/23/30; master §7.11; protocol | Actual provider/interface review; real pipeline T006, qualification T009. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | One existing report owner, bounded typed byte/error contract consumable by T006; unit proof not real authorization/full transfer/import PASS or future consumer self-gate | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T005; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-003; NFR-004/010/017; AS-013-C05/C06; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | D23 §9; D29/30 safe scalars/CSV projection; D34 §§7/12.3/15; selected locked serializer; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T005 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T005 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | D23 §9; D29/30 safe scalars/CSV projection; D34 §§7/12.3/15; selected locked serializer; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T006 consumes encoder in complete current export; T009 independently qualifies bytes, persisted-valid cases and actual supported import. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T006

**Deliver complete bounded private Pro export preparation and response**

- [ ] P10-S02-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement real protected non-keyed report export from normalized full matching data through bounded snapshot/encoding/current eligibility/checkpoint/headers/delivery. Complete all guards before any attachment output.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Implement real protected non-keyed report export from normalized full matching data through bounded snapshot/encoding/current eligibility/checkpoint/headers/delivery. Complete all guards before any attachment output. | FR-REP-003; BR-024/026; NFR-003/004/009/010/017; AS-013-C04/C06 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D23 §§7–11; D24 CSV checkpoint; D30 §§2–3/12/14–15; D31 §§14.3/16.1; D35 §§8.4/9; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-003; BR-024/026; NFR-003/004/009/010/017; AS-013-C04/C06 | D23 §§7–11; D24 CSV checkpoint; D30 §§2–3/12/14–15; D31 §§14.3/16.1; D35 §§8.4/9 | Actual all-matching complete endpoint; Admission and complete pre-output guards; Fresh final checkpoint and no recall; Header/transfer and cleanup boundary | P10-S02-T006-AC-001; P10-S02-T006-AC-002; P10-S02-T006-AC-003; P10-S02-T006-AC-004 | T007 composes real browser dispatch/full-file validation; T008–T012 prove matching/bounds/fault/eligibility/resource branches on actual normal sources. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T003 | entry | Complete four canonical report queries and coherent JSON observations; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T005 | entry | Implement fixed typed CSV projections and safe byte encoding; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| Assigned provider→actual normal backend/browser consumers | before action / exit | Build exact bounded encoder/pipeline/browser outcome producer, then qualify real normal source/current transfer/security/checkpoint/bytes at required layer | NOT RUN | No future consumer PASS prerequisite to develop own provider; no stub/typed helper result as complete endpoint/file/import acceptance | Implement complete guarded current outcome, earn corresponding normal integration before handoff |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/reports/ reports.routes/controller/export service/admission equivalents | Planned actual report owner/current query+encoder prerequisites | POST /api/v1/reports/:kind/export protected Pro read, four fixed kinds, complete byte response/typed failure | No K action/ledger/journal/job/download URL/persistent file |
| Current session/workspace/plan/security/limiter owners; canonical report public readers; database read helpers | Actual normal services required | Current admission/final fresh authority, workspace/process permit, shared deadline/scope/snapshot and safe cleanup | No raw plan flag, stock/plan fence held through browser transfer or bypass identity |
| backend/tests/integration/reports.export.test.ts; actual response/header/byte owner | Planned normal endpoint and negative guard cases | Independent complete source/predicate/bytes/checkpoint/no-effect consumer assertion | Broad fault/race/limit matrix T008–T012, actual browser T007 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact authenticated current private workspace/Pro/session, protected Origin/CSRF, fixed report kind/body/no Idempotency-Key and D30 applicable admission/rate policies before new preparation. Starter denies, fixed demo recognized export denies irrespective of owner cookie/Pro sample.
2. Acquire one preparing permit per workspace and per initial API process, no queue; exact EXPORT_BUSY/Retry-After 1. Use existing bounded limiter semantics/capacity rather than extra service/multi-instance assumption. Track actual preparation and request resources to terminal settlement.
3. Collect/validate full matching projected rows with same normalized GET predicate/sort at one new bounded primary snapshot, no page/pageSize/selectedRows/browser cache/group-page truncation. Bounded 10,001st sentinel rejects over 10,000 data rows, no unbounded upfront cartesian/master materialization.
4. Enforce 5s read and 10s total preparation from admission including encoding/final checks with actual driver/pool/cursor/selection bounds. Close read snapshot/cursors before browser delivery; no business/control/stock/plan mutation or accepted operation created.
5. Use T005 fixed typed encoding, count complete actual bytes≤10,485,760 including all formatting and fail whole output on row/byte/projection/timeout before attachment. Zero-match normal success is header-only with observation headers, not failed-query fallback.
6. After complete valid bytes and released DB snapshot, freshly re-resolve current session/workspace/Pro immediately before success headers. Visible revocation/downgrade discards output with owning 401/403; checkpoint first may admit file despite later change, no recall/stock/plan lock through transfer.
7. Send exact text/csv;charset=utf-8, uncompressed actual Content-Length, safe ASCII stockroom-<kind>-<UTC yyyyMMddTHHmmssZ>.csv, no-store/no-transform/no app CSV compression, X-Request-ID/X-Report-Kind/X-Report-Observed-At/X-Workspace-Timezone/X-Report-Row-Count. No raw search/contact/path in headers/name, no JSON envelope/footer.
8. Before output return exact typed problem/no attachment; after output error abort response, never append JSON/save partial success/error row. Release actual permit/cursor/session/buffers safely on all success/failure/abort/disconnect paths after owned work settles; keep delivery buffer lifecycle tracked.
9. Verify real normal full endpoint for each report, private Pro/nonzero/zero matching and baseline denial/schema/limit/checkpoint/media/header/no-effect cases before T007 browser consumes it. Own current full runtime qualification remains T008–T012, not a future PASS entry to develop pipeline.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T006-AC-001 | Normal eligible private Pro four reports, static source/sort and real normal data/zero matches | One new full matching export observation and exact complete fixed typed bytes/headers, never page-only/current cache/selected rows/summary projection; valid header-only zero and no business/control/source/accepted change | AS-013-C04/C06; P10-V11/V12/V24; D30 §12 | P10-S02-T006-VERIFY-001 |
| P10-S02-T006-AC-002 | Current Starter/demo/security/body/permit/over-row/over-byte/read/encode failure | Exact safe typed denial/limit/timeout/busy before attachment, strict non-keyed read/no journal/ledger/job and no truncated success/partial output/unbounded prep | BR-024/026; P10-V14/V15/V17/V19 | P10-S02-T006-VERIFY-002 |
| P10-S02-T006-AC-003 | Normal encoding paused before fresh session/workspace/Pro check versus checkpoint first then later lawful change | Revoked/lost-Pro before checkpoint discards bytes/no attachment, checkpoint first may finish; no stale client flag/current source snapshot changes/relabeling bytes/locks through transfer | P10-V16; AS-013-C06; D24/D31 §14.3 | P10-S02-T006-VERIFY-003 |
| P10-S02-T006-AC-004 | Actual normal full representation and preparation/disconnect/output error path | Exact uncompressed length/media/safe name/observation/no-store/no-transform; before-output Problem vs after-output abort/no appended JSON, actual resources owned/released and no private retained file | P10-V17/V18/V24; D35 §8.4; NFR-010/017 | P10-S02-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T006-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T006-AC-001; AS-013-C04/C06; P10-V11/V12/V24; D30 §12 | Actual normal API/replica independent row/byte/header/source before-after assertion. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | One new full matching export observation and exact complete fixed typed bytes/headers, never page-only/current cache/selected rows/summary projection; valid header-only zero and no business/control/source/accepted change | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T006-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T006-AC-002; BR-024/026; P10-V14/V15/V17/V19 | Direct actual API/normal service/guard and bounded resource assertions. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact safe typed denial/limit/timeout/busy before attachment, strict non-keyed read/no journal/ledger/job and no truncated success/partial output/unbounded prep | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T006-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T006-AC-003; P10-V16; AS-013-C06; D24/D31 §14.3 | Real normal current authority/plan ordering, full race matrix T011. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Revoked/lost-Pro before checkpoint discards bytes/no attachment, checkpoint first may finish; no stale client flag/current source snapshot changes/relabeling bytes/locks through transfer | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T006-VERIFY-004 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T006-AC-004; P10-V17/V18/V24; D35 §8.4; NFR-010/017 | Actual local API/network/resource behavior; full browser T007, edge P13. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact uncompressed length/media/safe name/observation/no-store/no-transform; before-output Problem vs after-output abort/no appended JSON, actual resources owned/released and no private retained file | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T006; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-003; BR-024/026; NFR-003/004/009/010/017; AS-013-C04/C06; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | D23 §§7–11; D24 CSV checkpoint; D30 §§2–3/12/14–15; D31 §§14.3/16.1; D35 §§8.4/9; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T006 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T006 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | D23 §§7–11; D24 CSV checkpoint; D30 §§2–3/12/14–15; D31 §§14.3/16.1; D35 §§8.4/9; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T007 composes real browser dispatch/full-file validation; T008–T012 prove matching/bounds/fault/eligibility/resource branches on actual normal sources. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T007

**Integrate real export dispatch, full-file verification and current browser lifetime**

- [ ] P10-S02-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Complete actual report-state-to-export UX with native Fetch, accurate outcomes, full bounded byte/media/length validation and scoped Blob/object URL cleanup. Export is a fresh protected read, not a posting replay.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Complete actual report-state-to-export UX with native Fetch, accurate outcomes, full bounded byte/media/length validation and scoped Blob/object URL cleanup. Export is a fresh protected read, not a posting replay. | FR-REP-003; NFR-006/007/008/010; AS-013-C04/C06; AS-017-C07/C08/C09/C10 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D07/08/13/23 §10; D26/27/28 report behavior; D30 §§2/12/14; D35 §8.4; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-003; NFR-006/007/008/010; AS-013-C04/C06; AS-017-C07/C08/C09/C10 | D07/08/13/23 §10; D26/27/28 report behavior; D30 §§2/12/14; D35 §8.4 | Real applied full export offer; Truthful error and transfer state; Current scope and buffer disposal | P10-S02-T007-AC-001; P10-S02-T007-AC-002; P10-S02-T007-AC-003 | T008–T011 qualify full source/date/boundary/fault/scope behavior; T013 complete actual supported current browser/AT/style matrix. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T004 | entry | Complete all report screens, applied filters and authoritative states; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T006 | entry | Deliver complete bounded private Pro export preparation and response; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| Assigned provider→actual normal backend/browser consumers | before action / exit | Build exact bounded encoder/pipeline/browser outcome producer, then qualify real normal source/current transfer/security/checkpoint/bytes at required layer | NOT RUN | No future consumer PASS prerequisite to develop own provider; no stub/typed helper result as complete endpoint/file/import acceptance | Implement complete guarded current outcome, earn corresponding normal integration before handoff |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/reports/ export adapter/hook/state; actual report page/shared action/status/dialog owners | Actual T004 report family and T006 endpoint required | Applied normalized full predicate/sort dispatch, plan/sample messaging and complete download outcomes | No export job/key/marker, auto background queue or optimistic report mutation |
| Existing native Fetch/current auth/CSRF/access epoch/abort/Blob utilities | Actual platform inspect/reuse | Same-origin protected read, client 60s total file deadline, bounded complete byte verification and current-context offer | No private bytes/DTO/token in local/session/service-worker storage |
| tests/e2e/reports.export.spec.ts; frontend/tests/ | Planned real normal endpoint/browser/network cases | Matching full file/media/length/source/retired-state/URL cleanup oracle | Complete normal fault/matrix T010/T011/T013 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Construct exact ExportInput from applied report kind/filter/sort/order excluding pagination/selection/columns and unsaved temporary search; export from page 2 requests all matching rows. Show export-time data may differ from current view, selected bounds and current observation context.
2. Starter retains all report views with reachable simulated Pro/billing explanation; fixed sample visible readonly/no CSV. Pro real action shows idle/preparing/busy/limit/access/problem/complete-offered/aborted states, not a stub or hidden control-only authorization.
3. Native Fetch current same-origin/CSRF/Origin policy and client 60s complete export budget; inspect status and expected CSV media before creating any Blob/link. Parse pre-output Problem Details, reject HTML login/JSON-as CSV/wrong media/unbounded response.
4. Read complete bounded bytes and verify actual uncompressed declared Content-Length/metadata against contract before file offer; no browser download event alone/partial body/byte mismatch as complete. Actual provider transform proof remains P13, not inferred from Fetch decompression.
5. Validate captured current access epoch/principal/workspace/mode/report action lifetime before buffer offer/toast/navigation/link trigger; abort/discard on retirement/navigation/logout/demo/relogin as documented. Revoke object URLs and release buffers after use/unmount; private CSV/data/token not persisted.
6. Prevent repeated accidental preparation while pending; deliberate retry obtains new observation/current eligibility/permit. No operation key/minimal posting journal/frozen posting body/reconstructed replay/automatic reconnect/offline queue or stock state change.
7. Known accepted stock posting followed by failed report refresh stays accepted. Browser success means complete prepared/offered file, not saved/imported proof. Verify real normal full family/static 26/zero row/error/current scope integration with independent bytes.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T007-AC-001 | Normal real Pro report on page 1/page 2/applied search/filter/sort with complete endpoint output | Exact no-pagination applied body, full matching bytes/schema/media/length verified before Blob/link, correct bounds/new-observation copy/plan/demo explanations and no fake saved/imported claim | AS-013-C04; P10-V11/V12/V18; D23 §10 | P10-S02-T007-VERIFY-001 |
| P10-S02-T007-AC-002 | Typed pre-output failure/HTML/JSON/wrong media/truncated/length mismatch/abort/busy/deadline case | Actionable correct error/limit/no corrupt file offer or partial success, client 60s/shared resource lifetime respected, no new stock/journal/replay/automatic mutation queue | AS-013-C06; P10-V17/V18; NFR-010 | P10-S02-T007-VERIFY-002 |
| P10-S02-T007-AC-003 | Late private response after logout/demo/relogin/principal/workspace/navigation, cleanup after offer/failure | No retired DTO/cache/toast/nav/private file offer/persistent payload, actual abort/disposal/object URL revocation, deliberate retry fresh read/current authorization | AS-017-C07–C10; D07/13; P10-V18/V19 | P10-S02-T007-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T007-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T007-AC-001; AS-013-C04; P10-V11/V12/V18; D23 §10 | Actual normal browser/network/server/independent CSV byte/row assertions. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact no-pagination applied body, full matching bytes/schema/media/length verified before Blob/link, correct bounds/new-observation copy/plan/demo explanations and no fake saved/imported claim | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T007-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T007-AC-002; AS-013-C06; P10-V17/V18; NFR-010 | Actual normal endpoint/browser/transport fault and state assertions. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Actionable correct error/limit/no corrupt file offer or partial success, client 60s/shared resource lifetime respected, no new stock/journal/replay/automatic mutation queue | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T007-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T007-AC-003; AS-017-C07–C10; D07/13; P10-V18/V19 | Actual current browser/network/storage/URL/epoch lifecycle evidence. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | No retired DTO/cache/toast/nav/private file offer/persistent payload, actual abort/disposal/object URL revocation, deliberate retry fresh read/current authorization | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T007; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-003; NFR-006/007/008/010; AS-013-C04/C06; AS-017-C07/C08/C09/C10; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | D07/08/13/23 §10; D26/27/28 report behavior; D30 §§2/12/14; D35 §8.4; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T007 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T007 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | D07/08/13/23 §10; D26/27/28 report behavior; D30 §§2/12/14; D35 §8.4; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T008–T011 qualify full source/date/boundary/fault/scope behavior; T013 complete actual supported current browser/AT/style matrix. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T008

**Prove report oracles, exact matching 26 and per-response observation semantics**

- [ ] P10-S02-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify all report/query/export source sets and snapshot/new-request/date/group semantics using independent normal fixtures. Finish S01 deferred full report/CSV matching integration without substituting the public sample.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Qualify all report/query/export source sets and snapshot/new-request/date/group semantics using independent normal fixtures. Finish S01 deferred full report/CSV matching integration without substituting the public sample. | FR-REP-001/002/003; BR-001/002/018/024; AS-013-C01/C02/C03/C04/C07; AS-017-C06 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | P10-V02–V11; SG-05; D23 §§5–7/12; D30 §§3/5/12; D31 §16.1; D32 §16; D34 §12.1–12.2; V31-14/V34-14/15; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/002/003; BR-001/002/018/024; AS-013-C01/C02/C03/C04/C07; AS-017-C06 | P10-V02–V11; SG-05; D23 §§5–7/12; D30 §§3/5/12; D31 §16.1; D32 §16; D34 §12.1–12.2; V31-14/V34-14/15 | Independent complete four-report source oracle; Static matching 26 full export; Date and finite group boundaries; One response versus new request | P10-S02-T008-AC-001; P10-S02-T008-AC-002; P10-S02-T008-AC-003; P10-S02-T008-AC-004 | T009 independent encoding/import/bounds, T010 resources/faults and T011 current eligibility/security complement matching/source evidence. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T003 | entry | Complete four canonical report queries and coherent JSON observations; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T004 | entry | Complete all report screens, applied filters and authoritative states; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T006 | entry | Deliver complete bounded private Pro export preparation and response; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T007 | entry | Integrate real export dispatch, full-file verification and current browser lifetime; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/reports.observation.test.ts; normal source/clock/replica fixtures; e2e report filter/export journey | Planned real normal reports/CSV source and read snapshot cases | Independent complete source/quantity/ID/group/date/export matching oracles | No raw H/R/plan/PO-state/movement insert/self-filter expected set |
| Canonical four reader/export/date/normalization owners | Actual T003/T006/T007 consumers required | Fix true shared predicate/snapshot/group/date/source/status defects | No duplicate CSV filter engine/business repair |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Construct legal F34-09 combined normal stock/greedy reservation/receipt/closed/transfer fixture; independent A H12/R5/A7, B H5/R1/A4, known-zero Z and threshold 5 yield low SKU=2 / pairs=3, incoming B = 7 + 2 = 9 and transit 3 separate. Genuine source statuses/history, no setup stock counted twice.
2. Independently assert all four report sets/current versus recorded labels/archive/units/eligible positive PO lines/default overdue/movement physical contributions; current inventory known-zero/low-before-bin and visible-group context exact.
3. Use separate static F34-10 normal private Pro 26 included IDs plus warehouse/day/foreign exclusions, equal-time stable ties. Hold writes fixed: page 1=25/page 2=1/total 26 and CSV from either page exact 26 once/same selected order; direct export pagination/selection/column override rejects. Sample 30 cannot substitute.
4. Independently enumerate Kolkata 2026-12-03 and New York 2026-03-08/2026-11-01 event boundaries before/start/last millisecond/end; Day expected-date comparisons inclusive, overdue no-bound included. Invalid/reversed/unresolvable maximum-next-day rejects, persisted invalid required expected Day integrity failure, no fixed 24h.
5. Pause actual internal rows/counts/group/source/timezone reads while normal source/master/threshold action commits: each JSON/export collection response one coherent primary snapshot or unavailable, with bounded visible-key groups/context. No mocks-only observation proof.
6. Post normal work between screen/page/refetch/export requests and compare independent oracle at each actual observation; metadata/filename/content snapshot truthful, same predicate not held cross-request data. New export may legitimately differ from viewed rows.
7. Exercise greater than page/100group keys with same product across bins/warehouses; counts full matching, only visible group keys' full-filter totals≤100/caption and warehouseContext≤100 separate before bin narrowing. Export remains full row projection not summary grouping.
8. Retain exact strict query/sort/page/beyond-range/search/parent filters and no business/control/source/evidence changes by reports. Fix/rerun affected true source/read defects, preserve prior unchanged valid S01 evidence and record precise family contribution.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T008-AC-001 | Real legal F34-09/current/archive/PO-status/physical/reservation/source fixtures | Exact row granularity/H/R/A/low/incoming 9/transit/history/source/date/group labels and eligible counts across four families, no page/stock/supply/status/helper substitution | AS-013-C01; P10-V02/V03/V06/V10; SG-05 | P10-S02-T008-VERIFY-001 |
| P10-S02-T008-AC-002 | Normal unchanged F34-10 IDs/exclusions/ties across both pages and current real CSV | Exact 25+1/total 26/CSV 26 from either page in selected order, no excluded/foreign/duplicate/visible-page-only row; strict pagination/selection/column export input rejects | AS-013-C02/C03/C04; P10-V07/V11; V31-14 | P10-S02-T008-VERIFY-002 |
| P10-S02-T008-AC-003 | Trusted event before/start/end/DST/day/max vectors and >page/>100keys/same-product summary fixture | Independent 23/24/25h event versus stored Day rules/invalid cases, exact full matching visible groups/context/counts/captions, no page sums/default UTC/undated supply or embedded all-group claim | AS-013-C07; P10-V07/V08/V10; D34 §12 | P10-S02-T008-VERIFY-003 |
| P10-S02-T008-AC-004 | Normal source/post/master change during internal read, separately between viewed page and export | Single bounded primary coherent JSON/export observation or unavailable, later request new observation/same predicate not frozen snapshot; no failed-as0/no read business/control/stock/source/accepted effects | AS-013-C07; P10-V09/V24; V31-14 | P10-S02-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T008-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T008-AC-001; AS-013-C01; P10-V02/V03/V06/V10; SG-05 | Actual normal API/replica/browser independent source/physical/ID/quantity sets. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact row granularity/H/R/A/low/incoming 9/transit/history/source/date/group labels and eligible counts across four families, no page/stock/supply/status/helper substitution | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T008-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T008-AC-002; AS-013-C02/C03/C04; P10-V07/V11; V31-14 | Actual normal query/browser/server file with independent literal IDs/parser. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact 25+1/total 26/CSV 26 from either page in selected order, no excluded/foreign/duplicate/visible-page-only row; strict pagination/selection/column export input rejects | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T008-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T008-AC-003; AS-013-C07; P10-V07/V08/V10; D34 §12 | Pure independent date/overflow vectors plus real normal API/replica/browser. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Independent 23/24/25h event versus stored Day rules/invalid cases, exact full matching visible groups/context/counts/captions, no page sums/default UTC/undated supply or embedded all-group claim | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T008-VERIFY-004 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T008-AC-004; AS-013-C07; P10-V09/V24; V31-14 | Actual replica separate-session read barrier/normal writer plus browser new-observation/no-effect oracle. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Single bounded primary coherent JSON/export observation or unavailable, later request new observation/same predicate not frozen snapshot; no failed-as0/no read business/control/stock/source/accepted effects | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T008; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-001/002/003; BR-001/002/018/024; AS-013-C01/C02/C03/C04/C07; AS-017-C06; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | P10-V02–V11; SG-05; D23 §§5–7/12; D30 §§3/5/12; D31 §16.1; D32 §16; D34 §12.1–12.2; V31-14/V34-14/15; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T008 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T008 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | P10-V02–V11; SG-05; D23 §§5–7/12; D30 §§3/5/12; D31 §16.1; D32 §16; D34 §12.1–12.2; V31-14/V34-14/15; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T009 independent encoding/import/bounds, T010 resources/faults and T011 current eligibility/security complement matching/source evidence. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T009

**Qualify typed CSV parsing, supported import and exact row/byte limits**

- [ ] P10-S02-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Independently prove real CSV schemas/cells/bytes and supported import behavior, including typed formula protections, legal persisted values, zero rows and whole-output row/byte boundaries. Keep encoder-only vectors honestly scoped.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Independently prove real CSV schemas/cells/bytes and supported import behavior, including typed formula protections, legal persisted values, zero rows and whole-output row/byte boundaries. Keep encoder-only vectors honestly scoped. | FR-REP-003; NFR-004/010/012/017; AS-013-C05/C06 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D23 §§8–9; D30 §12; D32 §16.3; D34 §§7/12.3/15; F34-13/W34-L/B; P10-V12–V14/V22; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-003; NFR-004/010/012/017; AS-013-C05/C06 | D23 §§8–9; D30 §12; D32 §16.3; D34 §§7/12.3/15; F34-13/W34-L/B; P10-V12–V14/V22 | Fixed schema/zero/complete independent bytes; Typed formula and supported import; Whole matching row limit; Exact encoded byte guard | P10-S02-T009-AC-001; P10-S02-T009-AC-002; P10-S02-T009-AC-003; P10-S02-T009-AC-004 | T010 time/permit/response faults and T011 current access/checkpoint qualify whole pipeline beyond byte correctness. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T005 | entry | Implement fixed typed CSV projections and safe byte encoding; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T006 | entry | Deliver complete bounded private Pro export preparation and response; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T007 | entry | Integrate real export dispatch, full-file verification and current browser lifetime; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T008 | entry | Prove report oracles, exact matching 26 and per-response observation semantics; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/unit/ encoder policy and independent parser/byte vectors; backend/tests/integration/reports.csv-boundaries.test.ts | Planned actual unit and normal endpoint qualification | Literal expected headers/cells/UTF-8 bytes/typed policy and sentinel/buffer ceiling | Production encoder configuration not expected-value oracle |
| tests/e2e/reports.export.spec.ts and existing manual import/evidence owner | Actual normal server/browser CSV required | Full bytes/schema/rows in supported spreadsheet import with actual app/version/settings | No universal typing/saved-file promise/new tool install by this plan |
| Actual report encoder/collector/query/serializer owners | Normal pipeline T005/T006 prerequisite | Fix true projection/type/guard/buffer defects at canonical owner | No invalid persisted names/stock to manufacture shape |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use independent reviewed literal four-header arrays/common observation columns and test-only CSV parser/byte oracle, not production encoder configuration or naive comma/newline split. Verify BOM/comma/quote/CRLF/cell counts/order/metadata for normal 0/1/25/26 rows.
2. Persist valid formula-prefix/Unicode/quote/name/identifier fixtures through normal domain rules. Test ASCII/fullwidth=,+,-,@/leading whitespace and control guard/prefix once, numeric movement -3 versus text -3/SKU000123. Domain-invalid CRLF/control vectors stay encoder-only with explicit expected scope.
3. Inspect actual installed locked serializer's original numeric/formula behavior; verify numeric cells stay numeric through serialization and canonical exact integers. No premature numeric stringification, silent content trimming/deletion/double-apostrophe or executable ="..." formatting.
4. Inspect actual supported spreadsheet import with recorded application/version/locale/import options and identifier columns as text; compare independent intended parsed values/protected formula text/numeric negative/leading-zero behavior. Browser file event or parser-only pass not actual import proof; missing required import lane remains open.
5. Use normal bounded W34-L row fixture,100 opening transactions of 100 lines for 10,000 positive tuples then separate positive product 1001 tuple for 10,001 without extra derived-zero row. Verify whole endpoint row boundary/header excluded/sentinel exact/no silent first 10,000 truncation while JSON page remains truthful.
6. Build independent exact complete encoded 10,485,760 and +1 byte vectors incl BOM/header/escaping/formula/multibyte/CRLF. Validate normal-domain shape for integration; if selected legal shape cannot reach a ceiling, demonstrate guard separately plus largest actual legal endpoint shape/limits, no corrupted storage/false boundary PASS.
7. Compare complete current API/browser bytes/media/uncompressed local length and actual row IDs/source facts, no extra summary/error/footer/payload. Record parser/import/byte/normal-versus-encoder-only results separately; actual edge wire transform still P13.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T009-AC-001 | Actual normal four-report 0/1/25/26 file outputs, independently reviewed headers/parser | Exact ordered typed schema/common observation/BOM/comma/CRLF/escaping/optional/zero/header-only file and full matching row identity, no production encoder self-oracle or valid-empty/query-failure confusion | AS-013-C05/C06; P10-V12; D34 §12.3 | P10-S02-T009-VERIFY-001 |
| P10-S02-T009-AC-002 | Persisted-valid prefix/Unicode/identifier/numeric cases, labeled encoder-only invalid-domain vectors and actual import software | One safe text prefix preserving content, numeric -3 unaffected/text -3 protected/SKU000123 text settings, supported actual import compared; no universal compatibility/formula-format workaround or invalid-domain normal proof | NFR-010; AS-013-C05; P10-V13 | P10-S02-T009-VERIFY-002 |
| P10-S02-T009-AC-003 | Normal W34-L 10,000 rows then 10,001st sentinel under same predicate | At max full valid file, over bound 422 REPORT_ROW_LIMIT with no attachment/truncation/extra row and truthful report JSON; setup legal bounded services, no huge opening/raw import | AS-013-C06; P10-V14; D30 §12 | P10-S02-T009-VERIFY-003 |
| P10-S02-T009-AC-004 | Independent 10,485,760-byte versus+1 complete UTF-8/format/escape expansion, legal actual endpoint shapes and separate unreachable-vector case | Correct byte-bound success versus REPORT_BYTE_LIMIT/no attachment as actually reachable, header/BOM included, no character-count shortcut or invalid storage; scope/actual largest legal shape and low-level guard limits honest | NFR-010/017; P10-V14/V22; D34 §12.3 | P10-S02-T009-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T009-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T009-AC-001; AS-013-C05/C06; P10-V12; D34 §12.3 | Actual normal API/browser plus independent literal CSV parser/byte oracle. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact ordered typed schema/common observation/BOM/comma/CRLF/escaping/optional/zero/header-only file and full matching row identity, no production encoder self-oracle or valid-empty/query-failure confusion | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T009-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T009-AC-002; NFR-010; AS-013-C05; P10-V13 | Installed-library/unit plus real normal file/browser/actual supported import evidence. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | One safe text prefix preserving content, numeric -3 unaffected/text -3 protected/SKU000123 text settings, supported actual import compared; no universal compatibility/formula-format workaround or invalid-domain normal proof | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T009-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T009-AC-003; AS-013-C06; P10-V14; D30 §12 | Actual normal owned replica/API/browser row/limit/source assertion. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | At max full valid file, over bound 422 REPORT_ROW_LIMIT with no attachment/truncation/extra row and truthful report JSON; setup legal bounded services, no huge opening/raw import | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T009-VERIFY-004 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T009-AC-004; NFR-010/017; P10-V14/V22; D34 §12.3 | Independent byte oracle plus real normal endpoint where legal, explicit bounded guard proof otherwise. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Correct byte-bound success versus REPORT_BYTE_LIMIT/no attachment as actually reachable, header/BOM included, no character-count shortcut or invalid storage; scope/actual largest legal shape and low-level guard limits honest | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T009; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-003; NFR-004/010/012/017; AS-013-C05/C06; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | D23 §§8–9; D30 §12; D32 §16.3; D34 §§7/12.3/15; F34-13/W34-L/B; P10-V12–V14/V22; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T009 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T009 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | D23 §§8–9; D30 §12; D32 §16.3; D34 §§7/12.3/15; F34-13/W34-L/B; P10-V12–V14/V22; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T010 time/permit/response faults and T011 current access/checkpoint qualify whole pipeline beyond byte correctness. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T010

**Prove preparation permits, deadlines, faults and transfer cleanup**

- [ ] P10-S02-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify actual synchronous report export admission/resource boundaries and every meaningful pre-output versus post-output failure. A timer or partial browser event is not complete-transfer or cancellation proof.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Qualify actual synchronous report export admission/resource boundaries and every meaningful pre-output versus post-output failure. A timer or partial browser event is not complete-transfer or cancellation proof. | FR-REP-003; NFR-009/010/012/014/017; AS-013-C06 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D23 §§8/10–11; D30 §§2/12/14; D31 read deadlines; D34 §§12.3/15.3; D35 §§8.4/9; P10-V14/V15/V17/V24; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-003; NFR-009/010/012/014/017; AS-013-C06 | D23 §§8/10–11; D30 §§2/12/14; D31 read deadlines; D34 §§12.3/15.3; D35 §§8.4/9; P10-V14/V15/V17/V24 | Real permit and rate/capacity admission; Actual read/preparation deadline and resources; Before-output complete failure boundary; After-output interruption and cleanup | P10-S02-T010-AC-001; P10-S02-T010-AC-002; P10-S02-T010-AC-003; P10-S02-T010-AC-004 | T011 current session/plan checkpoint/race and isolation, T012 measured normal capacity, T013 complete browser/AT matrix. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T006 | entry | Deliver complete bounded private Pro export preparation and response; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T007 | entry | Integrate real export dispatch, full-file verification and current browser lifetime; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T008 | entry | Prove report oracles, exact matching 26 and per-response observation semantics; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T009 | entry | Qualify typed CSV parsing, supported import and exact row/byte limits; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/reports.export-faults.test.ts; owned read/encoder/permit barrier harness | Planned normal pipeline faults/current resource observation | Same-workspace/process permit, strict real budgets/counter capacity, actual tracked cursor/buffer settlement | No public fault header/job queue/paid service |
| Actual report collector/encoder/admission/HTTP response and shared read/limiter owners | Real normal endpoint and bounded driver context required | Fix true scheduling/cancellation/buffer/headers/permit lifecycle defects | No nested stock/plan transaction or early attachment |
| tests/e2e/reports.export-failure.spec.ts; independent byte/network client | Actual normal API/browser transport cases | Pre-output problem versus interrupted representation/current UI outcome | No HTML/JSON-as CSV or saved-success assertion |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Hold actual normal export preparation, contend same private workspace and then distinct authorized internal/private contexts for process permit. Assert one preparing/workspace+process, EXPORT_BUSY Retry-After 1, no queue/multi-workspace product privilege exposed, both permit owners released correctly.
2. Qualify applicable fixed-window general/expensive-read/CSV 3 attempts per workspace/min policies, remaining-window RATE_LIMITED Retry-After≥1 and bounded 8,192-key store/capacity 503. Inject clocks only for labeled policy/component tests; real normal paced capacity never bypasses limiter/security.
3. Delay actual read/acquire/cursor/projection/encoding/finalcheck to exercise 5s snapshot and 10s total admitted preparation, actual pool/selection/driver command bounds and no further application scheduling after deadline. Timer/Promise.race/Fetch abort alone does not cancel work; keep request resources/permit owned until prep actually settles.
4. Inject before headers at each applicable query/aggregate/projection/encoder/byte/checkpoint/output-admission boundary; exact safe Problem Details and no attachment/partial successful file, full private output discarded on error, stock/source/accepted/control unchanged.
5. Interrupt actual client during preparation and after headers/midbody, including drain where safely supported by existing harness. After output abort stream/connection, no appended JSON/nondata row/fake complete response or UI save success; verify actual partial bytes/media/length mismatch rejected.
6. Track and assert snapshot/cursor/session/permit/buffer/connection/object URL cleanup under success/error/timeout/disconnect/retired context, separately prep completion versus delivery buffer. Settle all in-flight work before finite owned test cleanup; do not free admission unsafely while old prep still running.
7. Retain exact actual local resource/late read limits and failure history. Actual host edge/drain/proxy behavior remains P13; local controlled transfer failure evidence not actual deployment qualification or unknown-stock no-effect oracle.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T010-AC-001 | Actual held normal prep vs same workspace and distinct-scope process contender, fixed-window/counter boundary cases | One prep/workspace+process/no queue, exact 429 busy/Retry-After 1/rate remaining window/capacity 503, no active-key eviction/privilege expansion; safe permit release on every terminal path | P10-V15; D30 §2.2; AS-013-C06 | P10-S02-T010-VERIFY-001 |
| P10-S02-T010-AC-002 | Normal read/encode/checkpoint delay/disconnect and real driver resource activity | 5s read / 10s total prep honored, no hidden scheduling/unbounded retained work, actual cursor/session/buffer/permit settlement verified; timeout not successful normal file and timer alone not cancellation | P10-V14/V17/V23; NFR-009/017 | P10-S02-T010-VERIFY-002 |
| P10-S02-T010-AC-003 | Query/projection/encoder/bounds/finalcheck fault before headers | Exact safe problem/no attachment or partial CSV, no business/control/source/accepted change/errorrow/buffer leak; previous independent stock evidence intact | AS-013-C06; P10-V17/V24; D23 §8 | P10-S02-T010-VERIFY-003 |
| P10-S02-T010-AC-004 | Actual midbody transport abort after valid admission, closed client/retired scope/drain harness case | Connection aborted/no JSON appended/partial-as-complete UI, client whole bytes/length rejects; actual resources/buffers/object URLs/permits settled with local limits recorded | AS-013-C06; P10-V17/V18; D35 §8.4 | P10-S02-T010-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T010-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T010-AC-001; P10-V15; D30 §2.2; AS-013-C06 | Real normal API/process admission plus explicitly labeled bounded policy vectors. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | One prep/workspace+process/no queue, exact 429 busy/Retry-After 1/rate remaining window/capacity 503, no active-key eviction/privilege expansion; safe permit release on every terminal path | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T010-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T010-AC-002; P10-V14/V17/V23; NFR-009/017 | Actual owned replica/API/driver/request lifecycle measurements. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | 5s read / 10s total prep honored, no hidden scheduling/unbounded retained work, actual cursor/session/buffer/permit settlement verified; timeout not successful normal file and timer alone not cancellation | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T010-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T010-AC-003; AS-013-C06; P10-V17/V24; D23 §8 | Real normal API/fault/canonical before-after/output header and byte assertions. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact safe problem/no attachment or partial CSV, no business/control/source/accepted change/errorrow/buffer leak; previous independent stock evidence intact | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T010-VERIFY-004 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T010-AC-004; AS-013-C06; P10-V17/V18; D35 §8.4 | Actual normal server/browser/network byte/resource failure evidence, actual edge later P13. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Connection aborted/no JSON appended/partial-as-complete UI, client whole bytes/length rejects; actual resources/buffers/object URLs/permits settled with local limits recorded | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T010; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-003; NFR-009/010/012/014/017; AS-013-C06; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | D23 §§8/10–11; D30 §§2/12/14; D31 read deadlines; D34 §§12.3/15.3; D35 §§8.4/9; P10-V14/V15/V17/V24; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T010 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T010 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | D23 §§8/10–11; D30 §§2/12/14; D31 read deadlines; D34 §§12.3/15.3; D35 §§8.4/9; P10-V14/V15/V17/V24; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T011 current session/plan checkpoint/race and isolation, T012 measured normal capacity, T013 complete browser/AT matrix. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T011

**Qualify final Pro checkpoint, private/demo isolation and retired access**

- [ ] P10-S02-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Prove authoritative report/export access at admission, snapshot joins, final pre-header checkpoint and browser offer under reachable normal plan/auth sequences. Both-plan report reads and authorized history remain available.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Prove authoritative report/export access at admission, snapshot joins, final pre-header checkpoint and browser offer under reachable normal plan/auth sequences. Both-plan report reads and authorized history remain available. | FR-REP-001/003; FR-PLN-004 supporting; BR-024/026; NFR-003/004/007/008; AS-010-C01/C02/C03/C04/C05/C06; AS-011-C01/C02/C03; AS-013-C06; AS-017-C07/C08/C09/C10 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D12/13/23/24/25/28; D30 §§3/5/12/14–15; D31 §§14.3–14.4/16; P10-V16/V18–V20; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/003; FR-PLN-004 supporting; BR-024/026; NFR-003/004/007/008; AS-010-C01/C02/C03/C04/C05/C06; AS-011-C01/C02/C03; AS-013-C06; AS-017-C07/C08/C09/C10 | D12/13/23/24/25/28; D30 §§3/5/12/14–15; D31 §§14.3–14.4/16; P10-V16/V18–V20 | Both-plan current protection; Reachable fresh pre-header plan/auth ordering; Private/demo linked-resource non-disclosure; Retired context and legal retained history | P10-S02-T011-AC-001; P10-S02-T011-AC-002; P10-S02-T011-AC-003; P10-S02-T011-AC-004 | T012 current measured workload and T013 actual supported UI/AT matrix must pass independently; full P11 billing/demo and P13 host/security remain open. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T004 | entry | Complete all report screens, applied filters and authoritative states; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T006 | entry | Deliver complete bounded private Pro export preparation and response; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T007 | entry | Integrate real export dispatch, full-file verification and current browser lifetime; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T008 | entry | Prove report oracles, exact matching 26 and per-response observation semantics; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T009 | entry | Qualify typed CSV parsing, supported import and exact row/byte limits; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T010 | entry | Prove preparation permits, deadlines, faults and transfer cleanup; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/reports.security-checkpoint.test.ts; actual report/plan/auth/source/master owners | Planned two-private/both-plan/current security/race cases | Current scope at rows/counts/groups/export/header checkpoints and exact denial/projections | No raw plan patch/key authority/public privilege or impossible downgrade fixture |
| tests/e2e/reports.access.spec.ts; shared current epoch/query/download owners | Actual normal reports/current full file consumers required | Private-demo/logout/relogin/filter retirement and Blob/cache/toast/navigation lifetime | No private persistent CSV/token/body or cookie elevation |
| Actual archive/transfer/plan history services and existing safe demo setup | Normal domain fixture capability required | Legal exact-one downgrade/read retention, fixed finite demo report surface/no export | Full billing/accepted transfer replay/public canonical seed publication remains owners |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Build isolated normal current Starter/Pro private contexts and legitimate synthetic upgrade before export/second warehouse. All four report JSON reads remain both plans, Starter direct export denied and UI explanation reachable; no stale client Pro flag/client ID/workspace header authority.
2. Scope every row/count/group/context/linked supplier/product/bin/warehouse/source/movement/CSV observation and safe problem to current server principal/workspace. Foreign/missing/wrong-parent/stale selector/security/session/authVersion/origin/CSRF/method/body/header cases exact D30, no stored payload/digest/raw driver/private actor leak.
3. Use a normal Pro one-active-warehouse/no-unfinished fixture for reachable downgrade while prepared bytes paused before final checkpoint; separately revoke session/user/workspace authority. Loss visible before fresh check discards output/owning 401 or403/no attachment; checkpoint first then later change allows already admitted file, new export denies.
4. Do not fake a valid two-active-warehouse downgrade or stock-plan transaction spanning transfer. Policy/anomaly vectors explicitly separate; actual current check after closed snapshot/encoding, observation timezone/content not relabeled to later settings.
5. Fixed demo only exact supported safe report GET/HEAD projections/current sample binding. Recognized CSV GET/HEAD/POST attempts return DEMO_EXPORT_DISABLED even owner cookie/sample Pro; no file preparation/private entitlement/result/lookup proxy or private links. Full canonical sample positive/publication belongs P11 if not yet actual, no private fallback.
6. Exercise current private-demo/logout/relogin/principal/workspace/navigation/filter retirement with delayed JSON/CSV/security result: current epoch before cache/toast/nav/Blob/link, matching private data hidden/discarded, storage/object URL cleanup actual, no age-unlock or persistent private report/file state.
7. Legitimately complete received transfer/history and clear/archive extra source warehouse only after all stock/open guards before downgrade to exact-one; both-plan reports/current archived source/history still readable. New CSV denies, but report read does not prove old accepted transfer-key replay (source/P11 owner).
8. Record actual normal API/browser/replica current security/checkpoint/plan ordering and safe finite projection limitations; no complete source mutation/billing/session/proxy/global security certification from current scope.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T011-AC-001 | Real Starter/Pro report reads/new CSV and current session/security/strict input failures | Included report reads both plans, Pro required on server export/new checkpoint; exact current auth/CSRF/origin/method/schema safe denial, no fake flag/partial output | AS-011-C01/C02/C03; AS-013-C06; P10-V19 | P10-S02-T011-VERIFY-001 |
| P10-S02-T011-AC-002 | Normal Pro one active/no unfinished, encoded file pause then lawful downgrade/revoke versus checkpoint-first | Fresh current check before headers blocks revoked/lostPro and discards bytes, admitted file may finish after later change/no recall/held plan-stock lock; no impossible downgrade fixture or relabeled snapshot | P10-V16; BR-026; D24/D31 §14.3 | P10-S02-T011-VERIFY-002 |
| P10-S02-T011-AC-003 | Two private scopes/foreign parent/filter/group/source IDs and exact safe demo reports/owner-cookie CSV probes | All JSON/meta/join/source/header/file data scoped, safe exact errors/no foreign details; finite demo projection/no private link/CSV regardless cookie/sample Pro, full public sample limits honest | AS-010-C01–C06; P10-V19; D30 §15 | P10-S02-T011-VERIFY-003 |
| P10-S02-T011-AC-004 | Delayed old JSON/CSV/private-demo/relogin/current epoch, actual legally cleared/archive/downgrade history | No retired cache/toast/nav/private Blob/file/persistent payload; buffers/URLs disposed, both-plan history/source snapshots retained after lawful downgrade, no transit erasure or report-read-as-replay claim | AS-017-C07–C10; FR-PLN-004 supporting; P10-V18/V20 | P10-S02-T011-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T011-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T011-AC-001; AS-011-C01/C02/C03; AS-013-C06; P10-V19 | Actual normal two-plan direct API/current browser/source checks. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Included report reads both plans, Pro required on server export/new checkpoint; exact current auth/CSRF/origin/method/schema safe denial, no fake flag/partial output | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T011-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T011-AC-002; P10-V16; BR-026; D24/D31 §14.3 | Real normal plan/auth/replica/HTTP/browser barrier orderings. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Fresh current check before headers blocks revoked/lostPro and discards bytes, admitted file may finish after later change/no recall/held plan-stock lock; no impossible downgrade fixture or relabeled snapshot | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T011-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T011-AC-003; AS-010-C01–C06; P10-V19; D30 §15 | Actual current API/binding/guard plus explicit projection checks; full canonical sample positive P11 if absent. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | All JSON/meta/join/source/header/file data scoped, safe exact errors/no foreign details; finite demo projection/no private link/CSV regardless cookie/sample Pro, full public sample limits honest | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T011-VERIFY-004 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T011-AC-004; AS-017-C07–C10; FR-PLN-004 supporting; P10-V18/V20 | Actual normal browser/network/storage/archive/plan/history API evidence. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | No retired cache/toast/nav/private Blob/file/persistent payload; buffers/URLs disposed, both-plan history/source snapshots retained after lawful downgrade, no transit erasure or report-read-as-replay claim | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T011; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-001/003; FR-PLN-004 supporting; BR-024/026; NFR-003/004/007/008; AS-010-C01/C02/C03/C04/C05/C06; AS-011-C01/C02/C03; AS-013-C06; AS-017-C07/C08/C09/C10; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | D12/13/23/24/25/28; D30 §§3/5/12/14–15; D31 §§14.3–14.4/16; P10-V16/V18–V20; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T011 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T011 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | D12/13/23/24/25/28; D30 §§3/5/12/14–15; D31 §§14.3–14.4/16; P10-V16/V18–V20; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T012 current measured workload and T013 actual supported UI/AT matrix must pass independently; full P11 billing/demo and P13 host/security remain open. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T012

**Measure report/export workload, numeric precision and bounded resources**

- [ ] P10-S02-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify actual current report/CSV query/encoding/admission/deadline/memory behavior on documented safe workloads and legal boundaries. Local measurements do not qualify deployed edge resources or unlimited capacity.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Qualify actual current report/CSV query/encoding/admission/deadline/memory behavior on documented safe workloads and legal boundaries. Local measurements do not qualify deployed edge resources or unlimited capacity. | NFR-004/009/010/012/014/017; AS-018-C04/C05; AS-013-C01/C06/C07 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D29 §§2/15–18; D30 §§2/5/12; D31 read boundaries; D34 §§4/7/15–16; D35 §§7.3/9/14; P10-V22–V24; V34-22; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-004/009/010/012/014/017; AS-018-C04/C05; AS-013-C01/C06/C07 | D29 §§2/15–18; D30 §§2/5/12; D31 read boundaries; D34 §§4/7/15–16; D35 §§7.3/9/14; P10-V22–V24; V34-22 | Actual measured local profile and workload; Precision and finite shape guards; Resource/admission and deployment limits | P10-S02-T012-AC-001; P10-S02-T012-AC-002; P10-S02-T012-AC-003 | T013 real browser/keyboard/AT/import style/state matrix; T014 integrated family and current phase reconciliation. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T003 | entry | Complete four canonical report queries and coherent JSON observations; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T006 | entry | Deliver complete bounded private Pro export preparation and response; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T007 | entry | Integrate real export dispatch, full-file verification and current browser lifetime; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T008 | entry | Prove report oracles, exact matching 26 and per-response observation semantics; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T009 | entry | Qualify typed CSV parsing, supported import and exact row/byte limits; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T010 | entry | Prove preparation permits, deadlines, faults and transfer cleanup; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T011 | entry | Qualify final Pro checkpoint, private/demo isolation and retired access; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Existing normal workload builders/fixtures and targeted backend report/export integration/measurement owners | Planned actual W34-R/L/B/F cases, reuse valid S01 setup/evidence | Independent exact physical/source/row profile, queries/plans/bytes/RSS/heap/time/cursors/rates | No mutated frozen profile/patched data/setup time hidden as latency |
| Actual canonical report queries/collector/encoder/limiter/index migration/public read owners | Real current pipeline prerequisite | Fix genuine expensive predicate/join/sort/known-zero/byte/numeric/resource defects | No speculative search service/report cache/paid scaling or lowered limits |
| Existing Evidence/monitoring owners | Future actual sanitized artifacts only | Recorded exact versions/topology/process/resources/warm-cold/read/prep/transport/errors/limits | No current provider claim from foundation or local numbers |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Build or reuse valid unchanged owned normal W34-R through legitimate Starter→Pro/source services: 1,000 products/2 active Pro warehouses / 10 bins / 9,500 balances / 9,600 default inventory rows / 9,680 movements / 745 accepted operations and exact declared source states. Setup one writer/30 min cap with bounded ≤100-line actions; no raw import or arbitrary profile changes.
2. Measure all four report search/filter/sort/first/deep/max/no-match JSON and full matching CSV, plus source-metric consistency. Actual scoped explain plans separately from actual snapshot latency; literal search/known-zero/computed low/cross-source sort not assumed index-only.
3. For each normal read 3 warmups+20 measured at concurrency 1 paced within real 30/120/300 windows; CSV 1 warmup+20 preparations over enough real 3/min windows and permits. Record setup/pacing separately, no fake clock/disabled rate/security for end-to-end capacity.
4. Record p50/p95/max/every error plus DB observation/encoding/preparation/full client/actual encoded bytes/rows/RSS/heap/connection/cursor/buffer/permit cleanup and one-process/OS/topology/resolved library/runtime context. Cold startup/restart distinct.
5. Normal cases meet 5s DB/10s total preparation/client 8s JSON/client 60s file; intentional fault unknown/unavailable may prove failure policy but not successful capacity. No hidden timeouts/response-limit/truncated-success sample or unapproved paid fallback.
6. Verify safe integer/BSON/aggregation/lean/JSON/CSV number/revision conversion and overflow independently; strict request 262,144 / depth 12 / query 32 / target 4,096 / JSON 2,097,152 / application BSON 1,048,576 bytes boundaries at right layer/actual legal shapes. No raw BigInt/wrappers/rounding/invalid huge stock fixture.
7. Only justified affected query/index/setup migration changes under D29/33, remeasure changed/failed predicates/resources; reuse valid unchanged evidence, no broad rerun after cosmetic edits. Actual V35-13 deployed measurement remains P13 with explicit target/task/limit binding.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T012-AC-001 | Normal owned W34-R with independent source/physical/row manifest, real paced all-report/CSV cases | Exact declared profile and read 3 + 20/CSV 1 + 20 samples under real security/rates, actual plans/timing/byte/resource/error/context recorded and current normal budgets met, not setup or timeout disguised success | P10-V23; AS-018-C04; D34 §15 | P10-S02-T012-VERIFY-001 |
| P10-S02-T012-AC-002 | Independent numeric/parser/serialization/boundary vectors and actual maximum legal rows/groups/results | Safe exact counts/quantities/revisions/CSV negative types/output/DTO sizes, overflow fails without truncated result/no rawBSON/float; guard proof scope distinguished from actual endpoint shape | P10-V22; NFR-004/017; D29/30 | P10-S02-T012-VERIFY-002 |
| P10-S02-T012-AC-003 | Actual current driver/pool/cursor/buffer/permit/rate/deadline workload/cleanup and affected index changes | No retained unbounded work/memory/permit or limit bypass, relevant failures visible/fixed/retested; measured local single-process scope not global deployed/edge/multi-member capacity | P10-V23/V24; V34-22; D35 V35-13 later | P10-S02-T012-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T012-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T012-AC-001; P10-V23; AS-018-C04; D34 §15 | Actual normal replica/API/browser/client measurement and independent profile oracle. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact declared profile and read 3 + 20/CSV 1 + 20 samples under real security/rates, actual plans/timing/byte/resource/error/context recorded and current normal budgets met, not setup or timeout disguised success | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T012-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T012-AC-002; P10-V22; NFR-004/017; D29/30 | Meaningful unit/DB-expression/real API/CSV serialization and shape assertions. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Safe exact counts/quantities/revisions/CSV negative types/output/DTO sizes, overflow fails without truncated result/no rawBSON/float; guard proof scope distinguished from actual endpoint shape | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T012-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T012-AC-003; P10-V23/V24; V34-22; D35 V35-13 later | Actual local resource/evidence review plus precise later-target handoff. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | No retained unbounded work/memory/permit or limit bypass, relevant failures visible/fixed/retested; measured local single-process scope not global deployed/edge/multi-member capacity | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T012; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | NFR-004/009/010/012/014/017; AS-018-C04/C05; AS-013-C01/C06/C07; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | D29 §§2/15–18; D30 §§2/5/12; D31 read boundaries; D34 §§4/7/15–16; D35 §§7.3/9/14; P10-V22–V24; V34-22; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T012 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T012 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | D29 §§2/15–18; D30 §§2/5/12; D31 read boundaries; D34 §§4/7/15–16; D35 §§7.3/9/14; P10-V22–V24; V34-22; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T013 real browser/keyboard/AT/import style/state matrix; T014 integrated family and current phase reconciliation. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T013

**Qualify actual report/download browsers, keyboard, AT and visual states**

- [ ] P10-S02-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify every changed report/filter/download/error/current-lifetime screen at required actual initial browser/engine/keyboard/AT/viewport/style layers with normal API data and complete file evidence. Component/DOM/screenshot tests alone cannot prove native behavior.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Verify every changed report/filter/download/error/current-lifetime screen at required actual initial browser/engine/keyboard/AT/viewport/style layers with normal API data and complete file evidence. Component/DOM/screenshot tests alone cannot prove native behavior. | NFR-006/007/008/012; AS-017-C01/C07/C08/C09/C10; AS-013-C03/C04/C05/C06; V34-18; P10-V21 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | D07/08/13/23 §10/26/27/28; D34 §13/current Evidence policy; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/008/012; AS-017-C01/C07/C08/C09/C10; AS-013-C03/C04/C05/C06; V34-18; P10-V21 | D07/08/13/23 §10/26/27/28; D34 §13/current Evidence policy | Actual complete route/download state matrix; Keyboard and actual assistive operation; Visual/style and claim boundary | P10-S02-T013-AC-001; P10-S02-T013-AC-002; P10-S02-T013-AC-003 | T014 reconciles actual report/CSV/S01 phase outcomes; T015/T016 precise downstream and record agreement. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T004 | entry | Complete all report screens, applied filters and authoritative states; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T007 | entry | Integrate real export dispatch, full-file verification and current browser lifetime; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T008 | entry | Prove report oracles, exact matching 26 and per-response observation semantics; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T009 | entry | Qualify typed CSV parsing, supported import and exact row/byte limits; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T010 | entry | Prove preparation permits, deadlines, faults and transfer cleanup; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T011 | entry | Qualify final Pro checkpoint, private/demo isolation and retired access; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T012 | entry | Measure report/export workload, numeric precision and bounded resources; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual four-report/low/S01 shared route/filter/table/date/summary/action/dialog/status/current access owners | Actual normal reports/export prerequisite | Complete family filter/read/export/limit/busy/denied/error/abort/current epoch focus/semantic/reflow fixes | No cloned component gallery/palette/raw fixtures or fake download target |
| tests/e2e/report*.spec.ts; frontend/tests/ and existing manual/native/AT/import evidence owners | Planned actual required target matrix | Normal complete bytes/media/rows/current state evidence across recorded browsers/AT/styles | No native Safari/device/AT proof inferred from emulation or screenshots |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Run current stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit normal report routes/current inventory/low/outstanding/movement/filter/direct/reload/back-forward/export journeys; record actual OS/binary/version/locale/timezone/DPR/input/viewport.
2. Each changed screen narrow 390 and desktop 1440 plus applicable 320×800/390×844/768×1024/1024×768/1440×900, Chromium/WebKit 390 touch portrait/landscape labeled emulation. Actual native extension evidence required before Safari/mobile/other OS/AT claims, not guessed from engines.
3. Exercise full family navigation/report compatibility/IME/debounce/Enter/date/page/group/current/archive/source links plus loading/known zero/no match/invalid/unavailable/stale/Starter/sample/Pro/pending/busy/row-byte/read/final eligibility/pre-output problem/partial abort/retired download states.
4. Inspect actual complete CSV media/declared bytes/independent rows alongside browser events/UI offered state; a successful event/dialog/screenshot not actual byte completeness, saved/imported proof or actual provider representation.
5. Verify keyboard landmarks/headings/skip/filter/select/table/pagination/action/dialog child Escape/close/return focus and reachable denied/limit explanations. Actual NVDA+Edge current labels/errors/applied scope/date/group captions/one live status announcement; no toast-only correction summary/color-only signs.
6. Check assembled contrast/focus/target sizes, actual 200% text/320 CSS reflow/user spacing/forced colors/reduced motion with usable local table scroll/no clipped essential actions, not CSS scale proxy. Retire object URLs/private state/current epoch after cancel/unmount/context change as documented.
7. Record actual source/revision/route/normal dataset/browser/style/AT/import/bytes/expected-observed/results/limits, fix/retest affected defects. Required current missing lane remains NOT RUN blocks its assertion, no blanket P12 waiver/native overclaim; reuse unchanged valid S01 evidence only where context supports.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T013-AC-001 | Real API-backed four reports and normal/error/boundary/context routes across required current native/engine widths | Exact query/page/report-switch/source/filter/caption/current file outcomes and full bytes at actual required layers, no stub/hidden problem/partial file or unsupported scope | AS-013-C03/C04/C06; P10-V21; D34 §13 | P10-S02-T013-VERIFY-001 |
| P10-S02-T013-AC-002 | Real filter/date/table/page/export/denied/error/dialog/current epoch interactions | Reachable semantic labels/captions/summary/one announcement/focus/restoration/close actions with actual NVDA+Edge/keyboard evidence, not DOM-only PASS | NFR-006/007; AS-017-C01; D08/26/27 | P10-S02-T013-VERIFY-002 |
| P10-S02-T013-AC-003 | Actual contrast/zoom/spacing/forced-color/motion/touch emulation/native-extension qualification scope | No clipped essential content/actions/focus, truthful current target/style/AT/engine/import/byte limitations; missing required current lane open, no emulation→native/Safari/AT or offered→saved/imported inference | P10-V21; AS-018-C07 supporting; D34 §13 | P10-S02-T013-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T013-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T013-AC-001; AS-013-C03/C04/C06; P10-V21; D34 §13 | Actual normal browser/engine/native/manual plus server/byte/row assertions. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact query/page/report-switch/source/filter/caption/current file outcomes and full bytes at actual required layers, no stub/hidden problem/partial file or unsupported scope | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T013-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T013-AC-002; NFR-006/007; AS-017-C01; D08/26/27 | Actual current keyboard/AT/manual interaction proof. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Reachable semantic labels/captions/summary/one announcement/focus/restoration/close actions with actual NVDA+Edge/keyboard evidence, not DOM-only PASS | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T013-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T013-AC-003; P10-V21; AS-018-C07 supporting; D34 §13 | Actual assembled-screen visual/style/normal file checks with exact limits. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | No clipped essential content/actions/focus, truthful current target/style/AT/engine/import/byte limitations; missing required current lane open, no emulation→native/Safari/AT or offered→saved/imported inference | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T013; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | NFR-006/007/008/012; AS-017-C01/C07/C08/C09/C10; AS-013-C03/C04/C05/C06; V34-18; P10-V21; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | D07/08/13/23 §10/26/27/28; D34 §13/current Evidence policy; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T013 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T013 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | D07/08/13/23 §10/26/27/28; D34 §13/current Evidence policy; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T014 reconciles actual report/CSV/S01 phase outcomes; T015/T016 precise downstream and record agreement. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T014

**Reconcile independent full report/CSV outcomes and current P10 phase exits**

- [ ] P10-S02-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate real normal four-report/full-file/source/current UI results and both-sprint P10 contributions. Reuse valid evidence, close every assigned current independent branch and retain exact later actual-target obligations.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Integrate real normal four-report/full-file/source/current UI results and both-sprint P10 contributions. Reuse valid evidence, close every assigned current independent branch and retain exact later actual-target obligations. | FR-REP-001/002/003; FR-INV-001/002/003 and FR-DSH-001/002 contribution; NFR-018; AS-013-C01/C02/C03/C04/C05/C06/C07; AS-018-C07 |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | P10 §§3/8–9/12; master §7.11; D23/29–35; protocol/D37; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/002/003; FR-INV-001/002/003 and FR-DSH-001/002 contribution; NFR-018; AS-013-C01/C02/C03/C04/C05/C06/C07; AS-018-C07 | P10 §§3/8–9/12; master §7.11; D23/29–35; protocol/D37 | All independent report/current file branches; Both-sprint phase/consumer consistency; Current versus actual-target boundary | P10-S02-T014-AC-001; P10-S02-T014-AC-002; P10-S02-T014-AC-003 | T015 supplies concrete real consumer/edge qualification handoff; T016 reconciles actual existing records. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T008 | entry | Prove report oracles, exact matching 26 and per-response observation semantics; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T009 | entry | Qualify typed CSV parsing, supported import and exact row/byte limits; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T010 | entry | Prove preparation permits, deadlines, faults and transfer cleanup; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T011 | entry | Qualify final Pro checkpoint, private/demo isolation and retired access; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T012 | entry | Measure report/export workload, numeric precision and bounded resources; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| P10-S02-T013 | entry | Qualify actual report/download browsers, keyboard, AT and visual states; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01/S02 canonical code/query/source/API/UI/byte/current evidence and phase gates | Normal earned current capabilities required | Whole four-report/source/group/date/page/CSV/checkpoint/privacy/current matrix proof and actual phase contribution | No duplicate expected helper/recomputed page oracle or broad unnecessary reruns |
| Parent P10 phase and current traceability/Evidence/progress/handoff owners | Existing owners; no runtime evidence from authoring | Every P10-V01–V26 and assigned current exit tied to actual task/AC/procedure/results or explicit later owner | No whole M4/requirement/release pass from current file/local file event |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual normal S01 stock/zero/movement/low/dashboard/all-target read evidence and S02 report/predicate/summary/date/current full CSV/encoding/import/row-byte/time/permit/fault/checkpoint/privacy/current UI/workload results. Reuse unchanged valid evidence, rerun affected/failed or missing required integration only.
2. Run complete normal report views→filter/page→Pro export from either page→independent complete parsed bytes with current source/clock/scope. Verify F34-09 legal source quantities/incoming 9/transit 3 and F34-10 static 26/exclusions, separate new-observation/failure/lifetime cases without page/helper/self-encoder oracle.
3. Map all AS-013-C01–C07 independent child clauses and relevant AS-010/011/017/018/current P10-V01–V26/phase exits to actual source/task/AC/procedure/result/evidence/revision/environment. Parent earlier UNBOUND/absence is historical snapshot, not task reset/completion authority.
4. Keep current required normal fixture/source/replica/import/initial browser/AT/workload/deadline/safe encoding/fault/checkpoint branches open on FAIL/NOT RUN; no generic family PASS or phase-completion percentage hiding missing work.
5. Explicitly classify P10-V25/actual V35-10/V35-13 as later target qualification if actual host absent; current complete local implementation required, actual uncompressed edge/negotiation/bytes/deployed resources not inferred from no-transform/Fetch-decompressed length.
6. Verify early S01 low reader/view reused, four-report/export same normalized canonical predicates/public observations/types/current access, no duplicate stock/report engine/writer/job/ledger or unsynchronized consumer.
7. Record exact earned current normal interface/result/evidence/limitations and next dependency-ready P11/P12/P13 capability or UNBOUND atomic association; full canonical sample/public captures/global/native-extension/provider/backup/restore/release remain independently earned.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T014-AC-001 | Actual real report/filter/group/source/page/date/CSV/encoding/import/limits/permit/fault/security/UI/resource results | Every assigned current AS-013 child and relevant P10 procedure/consumer has actual independent required-layer evidence; same canonical S01 reader/view reused, no hidden current gap or generic family-only PASS | AS-013-C01–C07; P10-V01–V24/V26; phase current exits | P10-S02-T014-VERIFY-001 |
| P10-S02-T014-AC-002 | Compare actual S01/S02/phase/contracts/current results/evidence and canonical public interfaces | Actual current complete P10 implementation and consumers agree, prior valid evidence preserved, no duplicate readers/ledger/mutation/cache or missing cross-file association counted complete | P10 §§8–9/12; D23/29–31; NFR-018 | P10-S02-T014-VERIFY-002 |
| P10-S02-T014-AC-003 | Inspect P10-V25/V35-10/V35-13 and remaining public/global/native/recovery ownership | Exact later target/task/procedure/limits remain NOT RUN until actual evidence; local CSV/current screen evidence not full FR-REP-003/M4/global sample/native/provider/restore/release PASS | AS-018-C07; master §7.11; P10 §12 | P10-S02-T014-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T014-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T014-AC-001; AS-013-C01–C07; P10-V01–V24/V26; phase current exits | Actual normal integration and source/task/contract/procedure/evidence review. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Every assigned current AS-013 child and relevant P10 procedure/consumer has actual independent required-layer evidence; same canonical S01 reader/view reused, no hidden current gap or generic family-only PASS | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T014-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T014-AC-002; P10 §§8–9/12; D23/29–31; NFR-018 | Actual source/consumer/task/current phase/evidence reconciliation. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Actual current complete P10 implementation and consumers agree, prior valid evidence preserved, no duplicate readers/ledger/mutation/cache or missing cross-file association counted complete | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T014-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T014-AC-003; AS-018-C07; master §7.11; P10 §12 | Actual current/later source/target/consumer binding review. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact later target/task/procedure/limits remain NOT RUN until actual evidence; local CSV/current screen evidence not full FR-REP-003/M4/global sample/native/provider/restore/release PASS | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T014; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-001/002/003; FR-INV-001/002/003 and FR-DSH-001/002 contribution; NFR-018; AS-013-C01/C02/C03/C04/C05/C06/C07; AS-018-C07; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | P10 §§3/8–9/12; master §7.11; D23/29–35; protocol/D37; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T014 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T014 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | P10 §§3/8–9/12; master §7.11; D23/29–35; protocol/D37; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T015 supplies concrete real consumer/edge qualification handoff; T016 reconciles actual existing records. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T015

**Validate downstream report interfaces and actual-edge qualification handoff**

- [ ] P10-S02-T015 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Hand complete current report/CSV implementations to billing/sample/global/operations consumers with precise earned interfaces and unqualified actual-target requirements. Developing this producer needs no future consumer PASS.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Hand complete current report/CSV implementations to billing/sample/global/operations consumers with precise earned interfaces and unqualified actual-target requirements. Developing this producer needs no future consumer PASS. | FR-REP-001/002/003; FR-PLN-004 supporting; NFR-010/017/018; AS-018-C04/C07 |
| Current consumer and later boundary | Earned current canonical interface plus exact later actual-host/global sample/recovery owner, no operational target action by this document. | P10 §12; master §7.11; schedule P10-S02→P11-S01/P11-S02; D23–25/30/32/34–36; V35-10/V35-13; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-REP-001/002/003; FR-PLN-004 supporting; NFR-010/017/018; AS-018-C04/C07 | P10 §12; master §7.11; schedule P10-S02→P11-S01/P11-S02; D23–25/30/32/34–36; V35-10/V35-13 | Consumable current report/export interface; Precise actual edge and workload remaining check; Honest full sample/global/recovery handoff | P10-S02-T015-AC-001; P10-S02-T015-AC-002; P10-S02-T015-AC-003 | T016 updates existing records during actual implementation; continue only authorized dependency-ready P11/P12/P13 work after their own tasks/readiness exist. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T014 | entry | Reconcile independent full report/CSV outcomes and current P10 phase exits; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Canonical report/public queries/finite types/export/plan/access/current frontend owners | Actual normal complete current interfaces/evidence required | Fixed four-family predicate/source/group/date/full-byte/checkpoint/no-effect/current UI boundary | P11/P12/P13 reuse same owners, not new report/stock engine |
| Planned P11/P12/P13 locators and actual existing phase/control/evidence owners | Later atomic task/actual target associations UNBOUND until authored/qualified | Exact local result/edge-negotiation/resources/normal public dataset/native/security/recovery remaining procedure | No deploy/provider config/purchase/publication/backup action now |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify real current report reader/export inputs/finite output/observation/date/group/stock/source/context/private Pro/current-security/public-denial/current Blob lifecycle and no-business-effect interfaces plus actual local evidence are consumable.
2. Provide P11-S01 complete entitlement consumers/current final-check/no-recall/historical read facts for whole billing integration; old accepted transfer replay remains its source consumer. No frontend plan switch/raw seed privilege.
3. Provide P11-S02 actual query/report/source services and exact safe fixed demo projection/no CSV for full D32 manifest/binding/rerun/private preservation/publication, P11-S03 real verified screens for actual captures. No future whole sample PASS to develop read/export producer or fictional published data.
4. Provide P12 current all-child/layer evidence plus exact global/no-opening/cross-feature/native-extension/whole-system/workload gaps; P13 actual one-writer/provider/proxy/security/multi-member/backup/custody/coherent restore/accepted-tail requirements remain actual targets.
5. Bind actual P13 V35-10 procedure: ordinary browser Accept-Encoding and gzip/br/identity negotiation, success/error/below-at-over row-byte/midtransfer disconnect, raw delivered Content-Encoding/uncompressed accurate Content-Length/complete wire/download bytes. Local Supertest/no-transform header/Fetch-decompressed body/browser event not edge proof.
6. Bind V35-13 actual deployed W34-S/R/L/B/F resource/deadline/rate/row/byte/query/memory evidence, cold startup separate. If target transforms/removes length or cannot meet bounds, keep unqualified and reconcile supported configuration/alternative in owning D35 before release; no silent contract weakening/unapproved paid proxy.
7. Record exact actual producer evidence/limitations/next authorized ready task or missing target/atomic binding UNBOUND. This handoff records later obligation, not running/deploying/publishing/recovering anything or marking global FR-REP-003 complete.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T015-AC-001 | Inspect actual normal code/API/current UI/security/source/byte evidence and consumer contracts | Complete exact canonical report/filter/source/group/date/full matching byte/checkpoint/typed error/retired epoch interface with no hidden current prerequisite; same owners reused downstream | P10 §12; master §7.11; D23/30/31 | P10-S02-T015-VERIFY-001 |
| P10-S02-T015-AC-002 | Review target/atomic task/procedure/readiness/current local results for V35-10/V35-13 | Actual raw encoding/length/body/negotiation/disconnect and deployed resources qualified only on earned target evidence; otherwise exact NOT RUN owner/target/next step, no assumed transform compliance | FR-REP-003 global remaining; P10-V25; V35-10/V35-13 | P10-S02-T015-VERIFY-002 |
| P10-S02-T015-AC-003 | Review actual current phase output versus P11/P12/P13 remaining obligations | Exact full canonical seed/private preservation/publication/capture/global/native/provider/multi-member/custody/backup/restore/accepted-tail checks retained, missing atomic association UNBOUND and no full M4/release inference | NFR-018; AS-018-C07; D32/34–37 | P10-S02-T015-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T015-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T015-AC-001; P10 §12; master §7.11; D23/30/31 | Actual normal source/contract/consumer/evidence readback. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Complete exact canonical report/filter/source/group/date/full matching byte/checkpoint/typed error/retired epoch interface with no hidden current prerequisite; same owners reused downstream | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T015-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T015-AC-002; FR-REP-003 global remaining; P10-V25; V35-10/V35-13 | Current-versus-actual-target procedure/binding review, no deployment by authoring. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Actual raw encoding/length/body/negotiation/disconnect and deployed resources qualified only on earned target evidence; otherwise exact NOT RUN owner/target/next step, no assumed transform compliance | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T015-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T015-AC-003; NFR-018; AS-018-C07; D32/34–37 | Actual scope/consumer/target/evidence/next-action review. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Exact full canonical seed/private preservation/publication/capture/global/native/provider/multi-member/custody/backup/restore/accepted-tail checks retained, missing atomic association UNBOUND and no full M4/release inference | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T015; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | FR-REP-001/002/003; FR-PLN-004 supporting; NFR-010/017/018; AS-018-C04/C07; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | P10 §12; master §7.11; schedule P10-S02→P11-S01/P11-S02; D23–25/30/32/34–36; V35-10/V35-13; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T015 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T015 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | P10 §12; master §7.11; schedule P10-S02→P11-S01/P11-S02; D23–25/30/32/34–36; V35-10/V35-13; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | T016 updates existing records during actual implementation; continue only authorized dependency-ready P11/P12/P13 work after their own tasks/readiness exist. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P10-S02-T016

**Reconcile task evidence, traceability and the resumable phase handoff**

- [ ] P10-S02-T016 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Close current S02/P10 records only when requirements, contracts, actual consumers and applicable current verification/evidence agree. This file request defines planned task records and updates no sibling implementation controls.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Assigned current complete contribution | Close current S02/P10 records only when requirements, contracts, actual consumers and applicable current verification/evidence agree. This file request defines planned task records and updates no sibling implementation controls. | NFR-018; AS-018-C07; FR-REP-001/002/003 and current P10 supporting requirements |
| Current consumer and later boundary | Complete assigned current API/query/CSV/UI/verification outcome; actual global/full sample/native/provider/edge/backup/restore/release checks remain precise actual owners. | Protocol; D37 §14; Evidence README; P10 §§9/12; sprint/task record ownership; master §7.11 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-REP-001/002/003 and current P10 supporting requirements | Protocol; D37 §14; Evidence README; P10 §§9/12; sprint/task record ownership | Actual canonical current task/check agreement; Traceability and true phase boundary; Resumable existing handoff | P10-S02-T016-AC-001; P10-S02-T016-AC-002; P10-S02-T016-AC-003 | Only actual authorized ready next work may proceed after complete current P10 exits; current request generates only this S02 document. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 T013–T015 handoff/current P02/P04/source/master/plan/read capabilities and assigned protocol scope | entry / before runtime action | Earned canonical inventory/low/movement/dashboard/public context/observation and current owner/session/CSRF/workspace/timezone/legitimate Pro/safe normal fixtures as required | Foundation/plans inspected; P10 runtime evidence NONE RECORDED | T001 maps exact missing source/target/resource branch; independent authorized readiness/schema/provider assessment can begin without its future success | Claim only authorized one active task, preserve unrelated work; no model/raw stock/plan/source fixture as proof |
| P10-S02-T015 | entry | Validate downstream report interfaces and actual-edge qualification handoff; actual consumed usable interface/results, not planned path or checked record alone | NOT RUN; NONE RECORDED | Inspect exact producer code/contract/normal results before consuming runtime capability | Start dependent work only when actual consumed prerequisite is usable |
| All local assigned current AC/VERIFY and applicable sprint integration/exits | exit | Actual complete implementation/consumers/normal required layers/results/evidence/current records agree; exact later target owner explicit | NOT RUN; NONE RECORDED | Required current missing source/replica/import/browser/AT/resource/fault/checkpoint stays open, not generic future P12 waiver | Earn own exit after implementation; future global/actual edge/seed/native/restore not inferred |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This S02 canonical task blocks/index; S01 and parent P10 phase | Requested S02 authored now; actual state changes future | Real task/state/checkbox/check/phase summary and required current exit agreement | No competing task tracker/reset of actual earlier results |
| Existing PROGRESS/HANDOFF/BLOCKERS_AND_OPEN_QUESTIONS/DECISIONS_LOG; affected owning specs/D37 | Existing controls preserved during authoring | Exact actual source/consumer/AC/AS/V/procedure/result/evidence/revision/environment/limits/next action | No sibling writes/invented issue resolution or global pass now |
| Existing Evidence directory/policy | No runtime artifacts created by authoring | Actual sanitized current proof and precise remaining global/edge/provider/restore scope | No placeholder filename/run/URL/commit/key/digest/body/credential/session/contact dump |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual current task/result/checkbox/source/consumer/assertion/evidence and retained FAIL history; required current missing source/target/import/replica/browser/AT/workload/fault/checkpoint or unknown condition keeps affected completion open.
2. Bind real requirement/child/task/AC/V/procedure/source/revision/environment/date/independent expected-observed/result/actual artifact/limitation in existing owners. Task count/central day/CSV event/family heading not implementation acceptance.
3. Synchronize canonical task/index/S01 contribution/parent phase/progress/D37/affected contracts/current decisions/blockers only during authorized implementation, preserving unrelated user/P00/P01/P07/P08/P09/S01 and valid local DEC-021 evidence.
4. DEC-019/C32-01 source correction already reconciled; record actual runtime outcomes separately, no unrelated report correction/reset. Keep exact current P10 versus actual-host/global/seed/native/recovery requirement status and prior failure context.
5. Write existing HANDOFF actual active/completed work/branch/worktree/revision/change context, code/consumer/check/evidence, failed/notrun/unknown/blocker/target limits and exact next authorized ready task/capability or UNBOUND atomic association.
6. Set task/sprint/phase DONE only when their exact assigned current implementation/verification/evidence/records agree. P10 local completion does not certify actual edge/global FR-REP-003/M4/full sample/release/restore. This one-file authoring executes none of these updates.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P10-S02-T016-AC-001 | Review all S02 current task/AC/integration/exit/source/consumer/results | Single task status/checkbox/index and actual current implementation/required proof/evidence agree, failures/gaps preserved, no hidden current layer/source or invented run | Sprint current exits; protocol; P10-V26 | P10-S02-T016-VERIFY-001 |
| P10-S02-T016-AC-002 | Reconcile actual S01/S02/P10/owning contracts/progress/D37/current versus later requirements | Real associations/consumers/results/limitations synchronized, unrelated prior results preserved and actual edge/full sample/global/native/restore/release scopes honest | NFR-018; D37 §14; AS-018-C07 | P10-S02-T016-VERIFY-002 |
| P10-S02-T016-AC-003 | End authorized actual implementation session | Existing HANDOFF exact context/implementation/check/evidence/unknown/blocker/target/next authorized ready task or UNBOUND capability, no unrequested publication/deployment/data repair | Protocol/Evidence; AS-018-C07 | P10-S02-T016-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P10-S02-T016-VERIFY-001 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T016-AC-001; Sprint current exits; protocol; P10-V26 | Actual source/task/check/evidence readback. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Single task status/checkbox/index and actual current implementation/required proof/evidence agree, failures/gaps preserved, no hidden current layer/source or invented run | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T016-VERIFY-002 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T016-AC-002; NFR-018; D37 §14; AS-018-C07 | Actual cross-record/source/consumer/evidence review. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Real associations/consumers/results/limitations synchronized, unrelated prior results preserved and actual edge/full sample/global/native/restore/release scopes honest | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |
| P10-S02-T016-VERIFY-003 — PLANNED; actual affected normal test/read/encoder/UI/manual owner in section 4 | P10-S02-T016-AC-003; Protocol/Evidence; AS-018-C07 | Actual existing control/artifact-reference readback. Use owned synthetic normal source/real replica/current API/browser/import/AT layer as required; explicit policy/anomaly/encoder-only vectors remain bounded proof. | Existing HANDOFF exact context/implementation/check/evidence/unknown/blocker/target/next authorized ready task or UNBOUND capability, no unrequested publication/deployment/data repair | NOT RUN | NONE RECORDED; no execution revision/environment/date/run/artifact | Required current assertion needs its actual normal layer/target. Missing source/import/byte/resource/current browser proof not passed by mock/helper/event/static evidence. Exact later actual edge/full seed/global/native/restore scope remains unqualified until earned. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical task and derived sprint index | During authorized implementation claim/update actual status/steps/results/checkbox only when required work passes | P10-S02-T016; local AC/VERIFY register | NOT STARTED; no execution or implementation record update by authoring |
| Parent P10/current PROGRESS/affected owning specifications/D37 | Bind actual current requirement/child/task/check/source/consumer/result/evidence and earned phase scope, preserve exact later owner | NFR-018; AS-018-C07; FR-REP-001/002/003 and current P10 supporting requirements; actual normal code/context/procedure/results | UNBOUND cross-file associations until actually updated, no sibling writes now |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Record actual material discrepancy/missing source/target/limit/outcome and exact resolution when relevant, no invented new policy/gap | Protocol; D37 §14; Evidence README; P10 §§9/12; sprint/task record ownership; source DEC-019 already reconciled | No runtime issue/decision resolution fabricated |
| Existing Evidence policy and HANDOFF | Actual date/revision/environment/independent expected-observed/procedure/result/limitations/next ready action | P10-S02-T016 and actual sanitized artifact only | NONE RECORDED; no placeholder run/key/digest/credential/session/CSRF/private payload/contact/CSV dump |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| Documentation authoring only; no actual task run/change context | Task planned; no API/DB/browser/test/export/source/config/seed/operator/commit/deploy procedure performed | P10-S02-T016 acceptance/verification register | Future expected assertions defined; actual behavior not exercised | NOT RUN | NONE RECORDED; inspect exact actual dependencies before implementation |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current implementer | Unassigned; NOT STARTED; no earned current runtime outcome | Protocol; D37 §14; Evidence README; P10 §§9/12; sprint/task record ownership; actual prerequisite evidence required | All assigned current assertions/consumers/verification/evidence/owning records | Claim only authorized dependency-ready scope |
| Next consumer / remaining owner | Only actual authorized ready next work may proceed after complete current P10 exits; current request generates only this S02 document. | NONE RECORDED; actual interface/source/results/evidence required | No hidden current source/layer/file/fault/eligibility gap; full sample/global/native/edge/backup/restore precise remaining owner | During implementation write exact earned interface/limits/next action in existing HANDOFF |
| Current one-file authoring request | Only this requested S02 definition authored | User request/root/protocol boundary | No sibling/control/spec/source/test/config/evidence/DB/browser/export/operational work | Review document content/path/consistency; no application build/test needed |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P10-S02-INTEGRATION-001 — actual canonical four-report/source oracle | T001–T004/T008/T014; AS-013-C01; P10-V02/V03/V06; SG-05 | Real legal F34-09/D32 combined bounded stock/greedy reservation/receipt/closure/transfer/history fixture, independent source/physical/active reservation facts and current/archived labels | Exact stock-row/low-pair/positive eligible PO line/nonzero movement sets, H/R/A/low SKU versus pair/source-history units/labels; purchase incoming 7 + 2 = 9 and transit 3 separate from A/context/bin totals, no invalid partial-close/setup-stock double count | NOT RUN | NONE RECORDED; source DEC-019 already reconciled, runtime not proved; no raw H/R/plan/source rows/self-filter/page oracle |
| P10-S02-INTEGRATION-002 — strict filters/date/page/group/full metadata | T002/T003/T004/T008; AS-013-C02/C03/C07; P10-V07/V08/V10/V22 | Exact supported/unsupported route queries/export body/parser/scalars, normal >page/>100group keys across bins/warehouses, independent Kolkata/New York 23/25h/event versus stored expected Day boundary vectors | Literal normalized filters/finite sorts/stable ties/default 1 / 25 / max 100/beyond range/strict errors and URL resets exact; full matching counts/exact visible-key full-match groups/context≤100/caption and calendar dates correct, no page sums/undated supply/fixed 24h | NOT RUN | NONE RECORDED; no low bin/date/archive/generic outstanding warehouseScope/arbitrary columns/explicit export pagination, safe integer/finite output checked |
| P10-S02-INTEGRATION-003 — matching 26 from either page to full CSV | T006/T007/T008; AS-013-C04; F34-10; P10-V11; V31-14/V34-15 | Separate unchanged normal private Pro 26 literal matching physical IDs/equal-time identity ties plus one warehouse/day/foreign exclusion each; real API/browser and independent CSV parser | Page 25 + 1/total 26, export page 1/page 2 exact same 26 once/sort/exclusions absent, body has no pagination/selection/columns/cache/page summary; independent source IDs not implementation helper | NOT RUN | NONE RECORDED; public sample 30 not 26; concurrent new-observation case separate, no first-page-only file |
| P10-S02-INTEGRATION-004 — one response versus new export observation | T003/T006/T008; AS-013-C07; P10-V09; V31-14 | Actual primary read snapshot/same session internal query pause while normal source/master/threshold/timezone change commits, separate new write between viewed page and export | Within one JSON/export collection rows/counts/context/groups/timezone coherent or unavailable, later request gets new observation/same normalized predicate and truthful content/metadata; no retained navigation token/commit watermark/mixed failed-as0 | NOT RUN | NONE RECORDED; actual replica normal writer required, no mocks-only observation proof/business-control fence or private stale cross-query placeholder |
| P10-S02-INTEGRATION-005 — fixed typed CSV/zero/header/schema/parser | T005/T006/T007/T009; AS-013-C05/C06; P10-V12 | Actual normal four-report 0/1/25/26 files and optional/derived-zero/date/instant/numeric fields; literal independently reviewed header arrays/test-only parser/UTF-8 byte oracle | Exact ordered common observation+report columns/BOM/comma/quote/CRLF/canonical values/empty optionals/numeric 0, valid zero-match header-only with observation headers; no JSON/preamble/footer/error/contact/control column | NOT RUN | NONE RECORDED; failed query not empty-file success, production encoder config/download event not independent byte/parser oracle |
| P10-S02-INTEGRATION-006 — formula/type/identifier and actual import | T005/T009/T013; NFR-010; AS-013-C05; P10-V13; F34-13 | Normal-domain valid prefix/Unicode/quoted text/identifier labels and numeric physical -3/text -3/SKU000123, separate encoder-only CRLF/control corpus; actual supported import app/version/settings | One apostrophe guard on dangerous ASCII/fullwidth/after-whitespace/control without trim/delete/double-prefix, numeric negative not protected as text; independent parsed intended values and actual supported import behavior, identifiers import as text | NOT RUN | NONE RECORDED; no executable formatting formula/universal spreadsheet typing or invalid-domain normal proof; actual import missing remains open |
| P10-S02-INTEGRATION-007 — exact row/encoded-byte bounds | T006/T009/T012; AS-013-C06; P10-V14/V22; W34-L/B | Normal bounded W34-L 10,000 stock tuples+10,001st, independent exact 10,485,760/+1 encoded byte vectors including all format/multibyte/formula/escape expansion, real endpoint legal shapes | At max valid full representation; over row/actual byte bound exact 422/no attachment/truncation/retained partial file, JSON truthful. Sentinel/intermediates/buffer bounded, byte count not characters; unreachable legal shape clearly low-level guard+largest actual endpoint evidence | NOT RUN | NONE RECORDED; no raw import/over 100-line opening/corrupted storage/invalid domain fixture to force overflow or low-level vector as actual endpoint PASS |
| P10-S02-INTEGRATION-008 — permit/rate/capacity/deadline/resource admission | T006/T010/T012; AS-013-C06; P10-V14/V15/V23; V34-22 | Actual held normal prep and same workspace/distinct authorized contexts process contender, actual read/encode/checkpoint delay/pool/cursor/limit windows and tiny fault/bounded store vectors | One preparing/workspace+process/no queue, EXPORT_BUSY/Retry-After 1, CSV 3/min/applicable read/general fixed window remaining retry/capacity 8,192 → 503;5s read / 10s prep and actual settlement/cursor/buffer/permit cleanup, no unowned late work/timer-as-cancel | NOT RUN | NONE RECORDED; injected clock only labeled policy proof, no disabled security/rate for normal capacity or multi-process coordination service/queued job |
| P10-S02-INTEGRATION-009 — pre-output and post-output faults | T006/T007/T010; AS-013-C06; P10-V17/V18/V24 | Actual query/projection/encode/finalcheck/bounds fault before headers, disconnected prep and real midbody transport interruption; normal source before-after and browser complete-byte assertions | Before output exact Problem/no attachment; after output abort/no appended JSON/error row, no partial-as-complete/file offer/saved claim. Actual resources settled/URLs revoked, independent source/control/stock/accepted facts unchanged | NOT RUN | NONE RECORDED; timer/Fetch abort not driver cancellation proof, no source repair/retry queue or accepted-stock rollback; actual edge/drain later |
| P10-S02-INTEGRATION-010 — fresh final current eligibility ordering | T006/T011; BR-026; AS-013-C06; P10-V16; D24/D31 §14.3 | Normal Pro one active/no unfinished downgrade fixture, file paused after read/encode and before headers, legitimate auth/user/workspace revoke versus checkpoint first | Current Pro admission and fresh session/workspace/Pro final check; loss before checkpoint discards owning 401/403/no attachment, checkpoint first admitted file may finish after later change and next export denies; no held lock/recall/inconsistent observation relabel | NOT RUN | NONE RECORDED; no raw plan/two-active valid downgrade/demo exception, pure anomaly policy not normal race proof; full billing/replay owner P11/source |
| P10-S02-INTEGRATION-011 — both-plan private/demo/linked scope/history | T003/T004/T006/T011; AS-010-C01–C06; AS-011-C01/C02/C03; P10-V19/V20 | Two normal private current contexts/Starter+legitPro; foreign/wrong-parent row/count/group/source/filter/CSV/history, exact fixed demo safe projections/owner-cookie GET-HEAD-POST export probes; lawful archive/downgrade | All reports both plans/current own scoped finite data, Starter export denied, fixed sample no CSV/private result/owner elevation; historical labels/Pro-era source reads retained after legitimate exact-one downgrade, safe exact problems/no foreign/raw payload | NOT RUN | NONE RECORDED; full canonical sample positive/publication later P11 if absent, no private fallback; report read not accepted transfer-key replay proof |
| P10-S02-INTEGRATION-012 — complete current browser lifetime and offered file | T004/T007/T011/T013; AS-017-C07–C10; AS-013-C06; P10-V18 | Actual normal Pro full response/media/length/client 60s plus HTML/JSON/wrong media/truncation/mismatch/busy/error, delayed response after private-demo/logout/relogin/navigation/filter/principal retirement; storage/object URL inspection | Whole bounded bytes/status/media/declared uncompressed length/current epoch before Blob/link/toast/nav, no retired cache/private persisted payload/file or automatic queue/posting journal. Actual abort/dispose/URL revoke; success means complete offered only, deliberate retry new observation | NOT RUN | NONE RECORDED; browser event alone not complete byte/saved/imported/edge transform proof; known stock acceptance unaffected by report refresh failure |
| P10-S02-INTEGRATION-013 — measured normal workload/numeric guards/current UI layers | T012/T013; P10-V21/V22/V23; V34-18/22; AS-018-C04 | Documented normal one-process real replica W34-R profile/independent counts, separate L/B/F;3 warmups+20 paced reads and CSV 1 + 20over real 3/minwindows, all required current Windows/engine/keyboard/NVDA+Edge/viewport/style targets | Actual precise numeric/finite query/group/bytes/current 5s read / 10s preparation/client 8s/60s and resource/latency/error context, no normal error as success; complete four-report/filter/file/current error/AT/reflow behavior at actual layers | NOT RUN | NONE RECORDED; no index-only substring/security disable/profile mutation/hidden paid scaling, missing required current import/browser/AT/resource remains open; actual deployed V35-13 later |
| P10-S02-INTEGRATION-014 — true phase/no-business-effect/logs/later target handoff | T014/T015/T016; P10-V24/V25/V26; AS-018-C05/C07; V35-10/V35-13 | Actual current S01/S02/source/API/UI/CSV/independent results/contract/control/evidence readback with coherent before-after business facts/safe logs; exact later actual target/procedure binding | Reports/export no source/H/R/reservation/control/use/currency/movement/accepted change; allowlisted useful correlation/count/byte/duration/status without sensitive URLs/body/CSV/token. Every current P10 clause/result/record agrees and precise full sample/global/native/edge/deployed/recovery next owner retained | NOT RUN | NONE RECORDED; local no-transform/Fetch decompression/event not actual uncompressed edge qualification/global FR-REP-003/M4/release, required current missing gap cannot hide in future prose |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P10-S02-EXIT-001 | Actual normal four-report views/strict applied filters/date/sort/page/finite groups and complete private Pro matching CSV/new observation/typed encoding/bounds/permit/current eligibility/checkpoint/full bytes/current browser lifetime pass required independent local source/API/replica/parser/import/UI/AT/workload checks with exact current records and explicit actual-host/global/seed/recovery remainder | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P10-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P10-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P10-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P10-S02-EXIT-005 | Actual S01 canonical read/early low/current source/access/legitimate plan/safe fixture and strict shared report/export contracts usable | T001–T003; ENTRY-003–006; P10-V01/V02/V07; SG-05 | NONE RECORDED | NOT RUN | No model/plan/checkbox/raw Pro or invalid partial closed source as proof; source correction already reconciled |
| P10-S02-EXIT-006 | Four report sets/source/history/known zero/full-warehouse low/incoming/transit and coherent bounded full matching metadata/group/date filters independently exact | T003/T004/T008; AS-013-C01/C02/C03/C07; P10-V03/V06–V10 | NONE RECORDED | NOT RUN | No duplicate low/stock engine/page sums/all-groups embedding/failed-as0/unfiltered fallback/undated required source |
| P10-S02-EXIT-007 | Static matching 26 JSON 25 + 1 and complete eligible CSV 26 from either page/same selected predicate/order with exclusions absent | T006/T007/T008; AS-013-C04; P10-V11; V31-14 | NONE RECORDED | NOT RUN | No visiblepage/cache/selected-row/column/pagination body, sample 30/helper oracle or false cross-request snapshot |
| P10-S02-EXIT-008 | Fixed four typed CSV schemas/headers/BOM/comma/CRLF/optional/zero file/observation values and formula/text/numeric safety independently verified with actual supported import | T005/T009/T013; AS-013-C05; P10-V12/V13 | NONE RECORDED | NOT RUN | No quotes-only/double-prefix/numeric-stringification/executable format/universal import or encoder-invalid-domain normal proof |
| P10-S02-EXIT-009 | Actual whole row/encoded-byte bounds and bounded collection/intermediates/sentinel/format expansion reject without attachment or truncation | T006/T009; AS-013-C06; P10-V14 | NONE RECORDED | NOT RUN | 10,000 / 10,001 and 10,485,760/ +1 bytes, header/BOM included, unreachable legalshape guard proof honesty/no corrupt fixture |
| P10-S02-EXIT-010 | Real permit/rate/capacity/read/preparation/deadline/cancellation/resource/fault lifecycle passes at required layer | T006/T010/T012; P10-V14/V15/V17/V23; V34-22 | NONE RECORDED | NOT RUN | One preparing/workspace+process/no queue, exact 429/503/RetryAfter,5s read / 10s preparation with actual settlement, no timer-only proof/disabled limiters/unowned late work |
| P10-S02-EXIT-011 | Current private Pro admission and fresh final session/workspace/Pro checkpoint with reachable legitimate plan/auth orderings exact | T006/T011; BR-026; AS-013-C06; P10-V16 | NONE RECORDED | NOT RUN | Before checkpoint revoke discards/no headers, checkpoint first may finish after later change/new request denied, no raw plan/held transfer lock/recall promise |
| P10-S02-EXIT-012 | Preheader errors exact/no attachment, after headers failure abort/no appended JSON; normal source/evidence unchanged and current browser no partial success | T006/T007/T010; AS-013-C06; P10-V17/V24 | NONE RECORDED | NOT RUN | Every applicable real query/encode/checkpoint/response/transport fault and resources/buffers/cursors/permits tracked/quiescent, no repair/accepted-stock undo |
| P10-S02-EXIT-013 | Real client status/media/whole bounded uncompressed bytes/length/current epoch checks before offer with correct cleanup/URL/storage/retry semantics | T007/T011/T013; P10-V18; AS-017-C07–C10 | NONE RECORDED | NOT RUN | No HTML/JSON/partial-as CSV/retired cache/Blob/toast/nav/private persistence/posting journal/automatic queue, offered not saved/imported proof |
| P10-S02-EXIT-014 | Both-plan report inclusion/private Pro export/current scoped filters/joins/counts/groups/source/file/demo/read history direct API/browser enforce exact authority | T011; AS-010-C01–C06; AS-011-C01/C02/C03; P10-V19/V20 | NONE RECORDED | NOT RUN | No private cookie elevates sample/foreign echo or illegal archive/downgrade, full sample positive/replay/billing exact later owner |
| P10-S02-EXIT-015 | Required actual current numeric/query/bytes/resource/workload/import/browser/engine/keyboard/AT/viewport/style normal evidence passes with actual context | T009/T012/T013; P10-V21–V23; NFR-004/006/009/010/017 | NONE RECORDED | NOT RUN | Missing required current layer remains NOT RUN blocks acceptance, no static DOM/event/emulated-native/import inference or broad P12 waiver |
| P10-S02-EXIT-016 | Actual complete normal report/CSV/S01 consumers/current P10 phase assertions/evidence agree, shared owners retained and safe redacted diagnosis/no-business-effect verified | T014; AS-013-C01–C07; P10-V01–V24/V26 | NONE RECORDED | NOT RUN | No hidden current branch/failure/source/normal layer, valid unchanged evidence retained without unnecessary rerun/family-only PASS |
| P10-S02-EXIT-017 | Precise earned P11/P12/P13 canonical interface and actual-edge/deployed-resource/full seed/global/native/backup/restore/release binding retained honestly | T015; P10-V25/V26; V35-10/V35-13; master §7.11 | NONE RECORDED | NOT RUN | Actual raw encoding/length/bytes/negotiation/host measurements NOT RUN until real target; no local no-transform/Fetch/Supertest/event global FR-REP-003 claim |
| P10-S02-EXIT-018 | Canonical task/index/phase/progress/D37/contracts/decisions/blockers/Evidence/HANDOFF actual states/results/limits/next authorized action synchronized | T016; protocol/D37; AS-018-C07 | NONE RECORDED | NOT RUN | No fabricated task/artifact/commit/target/result, unrelated user/prior evidence preserved, no complete M4/release by authored document |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Canonical exact report/export shared contracts/public read/query/route projection | PLANNED; foundation/common contracts exist, operational P10 implementation unproved | T002/T003; exact D23/29/30/31/scoped current observation and same normalized full matching predicate | NONE RECORDED |
| Real four report family/filter/source/group/date/URL/current-state UI | PLANNED; S01 low reader/view reused when actual, not copied | T003/T004/T008/T011/T013; current real normal source/API/browser/layer evidence | NONE RECORDED |
| Complete bounded private Pro synchronous typed CSV server and native browser offer | PLANNED guarded pipeline, no file artifact generated now | T005–T007/T009–T013; full matching bytes/checkpoint/format/limits/error/complete transfer/current lifetime | NONE RECORDED; actual edge transform/length V35-10 remains P13 |
| Independent actual normal reports/source/parser/import/byte/limit/permit/fault/scope/plan/resource/current browser/AT proof | PLANNED, not foundation script/model inference | T008–T014 and exact section 7/current exits with expected-observed/revision/environment/procedure/limits | NONE RECORDED |
| Earned current P10 phase/record agreement and exact later consumer/target interface | Future authorized implementation updates existing owners only | T014–T016; P11/P12/P13 scope/actual target/remaining checks and next action, no global PASS | NONE RECORDED; no placeholder evidence/sibling/control/source/test/config files created |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| S01/current canonical inventory/movement/low/dashboard and source owners | Actual reused same strict query/DTO/group/observation/context/source/history/low-view predicates with full family/export integration; no-business-read effects | T003/T008/T014 actual source/normal current evidence | Full independent source/mutation/replay/master/read recovery scopes remain actual owners, no report-owned balance patch/engine | Reuse canonical public interfaces/session/deadline and preserve genuine earlier source/history/evidence |
| Planned P11-S01 billing/entitlement integration; atomic association UNBOUND | All report/export consumers current: both-plan reads/private Pro admission/fresh final checkpoint/no recall/retained lawful history | T006/T011/T014/T015; D23/24/30 exact earned current results | Complete billing/usage/warehouse cap/downgrade/unfinished source/accepted key replay integration remains P11/source owner | Use existing early authoritative plan services/current interfaces, no raw plan switch/export job/replay policy |
| Planned P11-S02 full seed/demo and P11-S03 landing; atomic associations UNBOUND | Real all-report/current full-file private behavior, exact safe fixed demo finite projection/links/public export denial/source/read interfaces and actual screens | T003–T014 normal code/API/UI/parser/source/current safety evidence; D23/25/30/32 | Full canonical dataset 34 accepted operations / 30 movements/seed rerun/private preservation/binding/redaction/publication/actual WebP captures NOT RUN until actual full manifest/screens verified | Build through canonical services/exact frozen manifest when authorized; no partial public seed/private fallback/mock screenshot or future full-sample PASS development gate |
| Planned P12 global hardening/current native extension; atomic associations UNBOUND | Actual full report/CSV/all AS-013 current clause/filter/date/observation/group/typed bytes/import/limits/checkpoint/current epoch/source/no-effect/matrix evidence | T008–T015 actual source/revision/environment/results/limits | Whole-system/cross-feature/full sample/all-screen/native-extension/global workload/security/recovery families remain exact later procedure if not executed | Bind independent missing child/layer/normal fixture/target, no generic family or local current evidence as entire release |
| Planned P13-S01 actual edge/deployed resources/operations; atomic associations UNBOUND | Complete local uncompressed exact-byte response/Content-Length/checkpoint/no-transform/current browser validation/resource policy and actual current limits | T006/T009–T015 local evidence; D35 §8.4/14 | V35-10 ordinary/gzip/br/identity raw delivered encoding/length/bytes/row-byte/disconnect and V35-13 deployed workload/resource NOT RUN until actual target earned; full native/proxy/security/multi-member/backup/custody/coherent restore/accepted-tail separate | Establish authorized real target/readiness then measure; unsupported transform/length/budget reconciled in owning specs before release, no weakened contract/unapproved paid proxy |
| Existing phase/progress/D37/Evidence/HANDOFF owners | Actual task/AC/child/V/procedure/source/result/revision/environment/date/independent expected-observed/limits/current-versus-later owner/next ready action | T014/T015/T016; protocol/current existing records | No authored/current file offered event makes whole P10/M4/global FR-REP-003/full sample/native/provider/restore/release verified | During authorized implementation synchronize existing owners and preserve unrelated work; current one-file request writes only this S02 |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| S01/read/current Pro/session/source capability assumed from authored plans/models | T001; ENTRY-003/004; runtime consumers | Master actual S01/current P02/P04/source/public-interface readiness, exact safe targets/manifests/results | NOT RUN; actual current missing producer/layer gates affected work, no raw source/plan or whole future consumer PASS to build provider |
| C32-01/DEC-019 older pending prose overrides current reconciled legal source | T001/T003/T008; SG-05 | D23 §12 corrected open 7 + open 2 = 9, DEC-019 source RECONCILED 2026-12-07/D32 normal construction | Runtime actual oracle still NOT RUN; no invalid partial-close/direct row or new source correction/approval gate |
| Four report/source/zero/history/low/incoming/transit/group/count granularities drift from shared S01 reader | T002/T003/T004/T008 | D17/23/29/30 exact same normalized canonical source predicates/current-recorded labels/zero identity/full matching visible groups/context | No duplicated low/stock engine/page sums/mixed units/supply added to A/archived stock hidden/required query failure as zero |
| Query/export body/sort/date/current URL compatibility broadens filters or page-only file | T002–T004/T006–T008 | Closed D30 per-kind filters/no pagination/selection/columns, strict literal search/W/B/date; same predicate/new observation/static 26 independent IDs | No generic outstanding warehouseScope/low date/bin/archive/unknown fallback/default UTC/fixed 24h/cache/group-summary export or sample 30 substitution |
| Schema-aware formula/numeric/text/format/byte/import proof incorrect | T005/T009; NFR-010 | Locked serializer verified by type, one text guard preserving content, exact fixed schemas/UTF-8/CRLF/byte oracle/parser/actual import | No numeric negative apostrophe/stringification/double-prefix/quotes-only/executable format/universal import claim; domain-invalid corpus encoder-only |
| Boundary/resource/permit/rate/cancellation tests superficially green | T006/T009/T010/T012 | Actual sentinel/complete encoded bytes/bounded intermediates/read+total prep/current driver resources/one preparing workspace+process/no queue/limits | No unbounded upfront load/hidden scheduling/permit early-free/leak/timer-as-cancel/disabled security or fake clocks for normal capacity, no service/job/paid fallback |
| Final Pro/session checkpoint and lawful downgrade reachability confused | T006/T011; P10-V16 | Current admission+fresh final check after complete encoded output and closed snapshot; one-active/no unfinished normal downgrade, independent policy anomaly labeled | Before checkpoint loss discards, checkpoint first file may finish/new export denied; no raw plan/two-active valid downgrade/held lock/recall/observation relabel |
| Pre-output/partial output/HTML/problem/retired body offered as complete private file | T006/T007/T010/T011/T013 | Exact before headers Problem/no attachment vs after headers abort, media/full bytes/uncompressed length/current epoch before Blob/link/offer | No JSON appended/partial-as-complete/old cache/toast/nav/private file persistence or posting journal/automatic reconnect queue; offered not saved/imported |
| Current foreign/demo/history authority leaks via linked rows/groups/source/file/headers | T003/T004/T006/T011 | Trusted current scope all joins/errors/summaries, finite safe demo transform/recognized CSV denial even owner cookie and legitimate history after archive/downgrade | No client ID/key/plan/mode authority/private fallback/same-owner cookie elevation/unfinished transit erase, report read not accepted-key replay proof |
| Encoder or pipeline requires future normal consumer verification before developing provider | T005→T006→T007/T009–T011 | Stage bounded provider development and actual complete normal endpoint/browser/import qualifications before handoff/promotion, no self-dependency | Typed/component/policy proof not normal complete file/security/current bytes; no enabled stub or future whole sample PASS gate |
| Required actual current import/replica/browser/AT/workload/layer missing or wrong scope | T008–T014; all current exits | D34 actual normal source/independent parser/import/literal 26/limits/initial native+engine/AT/current local workload contracts | Required FAIL/NOT RUN stays open, no no-R/helper/static DOM/screenshot/event/emulation-native substitute/wholesale P12 waiver |
| Actual provider automatically transforms CSV or deployed capacity misses selected limits | T012/T014/T015; P10-V25; V35-10/V35-13 | D35 actual authorized target raw Content-Encoding/uncompressed Content-Length/body/Accept-Encoding/boundary/disconnect/resource evidence | NOT RUN actual target; local no-transform/Supertest/Fetch-decompressed body not proof. Keep unqualified/reconcile supported owner settings before release, no silent weaken/paid proxy |
| Global report/sample/phase/M4/release/restore state inflated or historical UNBOUND resets real results | T014–T016 | Current actual contracts/consumers/checks/evidence/record agreement and precise P11/P12/P13 later source/target/atomic binding | Preserve actual earlier evidence/unrelated work, no global FR-REP-003/full seed/public capture/native/provider/backup/restore claim from local scope |
| Relative 3/4/5 D077–D080 estimate used to drop branches or expand authority | All tasks/central schedule owner | Reforecast centrally during implementation if justified, keep exact current scope/required exits and one-active-task protocol | No per-task duration/calendar/staff/service/branch/commit/DB/browser/export/import/seed/deploy/sibling/subagent action created by authoring |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

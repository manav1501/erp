# P03-S03 - Warehouses, bins and archive constraints

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-04 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md\
> Phase: P03 - Catalog, contacts and warehouse setup\
> Milestone(s): M1 - Foundation\
> Implementation status: IN PROGRESS (0 of 15 task records DONE; 12 IN PROGRESS and 3 NOT STARTED; per-row VERIFY binding and manual NVDA+Edge sign-off pending)
> Sprint exit verification: NOT RUN (per-row VERIFY bindings unbound; aggregate automated observations in `EV-P03-EXIT-20261209T072000Z-r01` @ `5a8ed6f` are supporting only); manual NVDA+Edge NOT RUN\
> Execution/evidence: [EV-P03-EXIT-20261209T072000Z-r01](../Evidence/P03/P03-EXIT/20261209T072000Z-r01/README.md) (`0ab1c69`, `f5f95a2`, `5a8ed6f`).


**Current record reconciliation (2026-12-09):** canonical task states and their exact VERIFY rows govern completion. Earlier authoring-only availability statements are historical. P01/P02 local code and scoped passes are preserved; they do not close missing assertions. P03 has existing partial API/UI implementation. Current task totals and next work are in [PROGRESS](../PROGRESS.md) and [HANDOFF](../HANDOFF.md). No application checks ran during this update.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver real warehouse/bin setup, metadata, scoped browsing and checked archival, with retained canonical codes/parentage, server-enforced active warehouse capacity, genuine plan/parent/dependency controls and actual necessary stock/movement read composition. New locations do not create stock or default bins; archive does not move goods or clear work.

This file defines **15 planned tasks**, all NOT STARTED, Unassigned and unchecked. Runtime checks are NOT RUN; execution/evidence NONE RECORDED. Authoring the sprint starts no application task and changes no sibling control/specification/evidence file. Existing parent/index/progress text retains its historical snapshot until authorized implementation reconciles it.

The central schedule owns the **2 / 3 / 4 effort-day** optimistic/reference/conservative assumption and **D026-D028** reference window, within P03's **6 / 9 / 10** envelope and **D020-D028** window. These are relative forecasts, not calendar promises or acceptance waivers. The hard sprint prerequisite is actual P02-S02 shared capability; products/contacts and successful future posting are not blanket extra entry gates. Exact consumed public interfaces must be ready at their action boundary. Follow central default order within actual authorization and reforecast there when justified.

Required observable sprint outcomes:

1. Exact warehouse/nested-bin contracts, canonical models and actual installed archived-inclusive unique indexes enforce immutable code/workspace/parent relationships.
2. Actual scoped reads/metadata APIs and seven protected screens distinguish active new admission, archived history, zero setup, missing context, empty results and unavailable data.
3. Starter 1/Pro 3 canonical all-active limits hold through actual guarded plan service, real final-slot/create/archive/plan races and full rollback; bins/history/sample do not consume private warehouse slots.
4. Active-parent bin creation and canonical warehouse/bin selection/retain guards prevent active orphans, stale reselection or implicit relocation while preserving source facts.
5. Complete direct-bin and broader warehouse predicates power bounded read-only previews and final transactional archive rechecks, with already archived children required and identity/zero/history retained.
6. Actual canonical stock/movement queries support location detail without read-side materialization, page-derived/mixed-unit totals, inflated availability or fabricated populated history.
7. Required real current API/replica/control/fault/UI/browser/keyboard/AT/style/security assertions and existing records agree; precise normal stock/source/transit/public/host obligations remain later.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Identity, read and metadata lifecycle | Workspace warehouse code and workspace/parent bin code uniqueness across archives; correct parent/status/revision/null/name/description/search/pagination | FR-WHS-001/002; BR-024/025; D16 |
| Current plan/capacity integration | Real P02 service/control and all canonical active usage; cap 1/3, empty locations counted, genuine create/archive/plan ordering and no counters | BR-022/026/027; AS-011 scoped; AS-012 scoped; D24/D31 |
| Location selection and recorded facts | Current reviewed select versus exact saved retain, trusted same caller session and correct active parent; no snapshot/live-label cascade | BR-006/024; AS-009-C06 supporting; D29-D31 |
| Distinct complete archive checks | All product stock/commitment and actual direct bin references; warehouse additionally all active children/broader PO/SO/both transfer legs/counts | BR-020; AS-009-C03/C06; D16 sections 7-9 |
| Read-only preview/final archive | All safe categories/counts/examples, no preview lease; final genuine controls/revision/current full predicates/atomic no-op/stale/rollback | D30 section 8; D31 sections 6/14.1 |
| Actual location stock/history context | Existing canonical bounded inventory/movement contract and group/count/zero/archived/error/threshold/source-link behavior | FR-WHS-002; AS-017-C04/C06 supporting; D17/D23/D30 |
| Real web and current verification | Exact D28 routes/URL/forms/usage/dirty/blocker/accepted/unknown/context retirement and required initial browser/AT/style lanes | D07/D13/D26-D28/D34; AS-017-C04/C07..C10 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Activation/restoration, code rename/reuse, delete, reparent, archive-all/force/cascade | Not included; generic earlier master wording does not introduce excluded endpoints | D16/D29/D30/D31 exact selected contract |
| Default bin/opening stock/balance editor or temporary stock/accepted writer | Normal P04 accepted mechanism/owning domain services later; no physical mutation here | SG-04; D17/D31; no fake movement/operation/history fixture |
| Zones/racks/maps/capacity optimization/staff assignment/barcodes/per-location currency/timezone/import/export | Deferred or unselected; no bin-count/lifetime-history cap invented | D16 section 2; D11; no unlimited service claim |
| Product and contact management | S01/S02 retain their own outcomes; exact public inputs consumed when needed | No blanket product/contact-first gate or automatic sibling work |
| Full normal order/reservation/transfer/count mutation and populated posted history | P04-P09/P12 normal producers reuse these canonical controls/queries | Current primitive/policy/query/metadata proof not normal accepted stock/source acceptance |
| Complete billing/transfer/CSV/demo/report/deployment/recovery/release | P08/P10-P13 owning work; actual P02 plan service needed now and recognized demo-write denial still required | No live payments/paid services/public captures/native-host proof from this sprint |
| Other files/operations during this request | Only requested Markdown; no source/test/control/evidence scaffolding, install/DB/reset/branch/commit/deploy | Current authoring authorization |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [D16 sections 2-13](../../16_Warehouses_and_Bins_Spec.md) | Primary identity/active parent/capacity/stock/selection/distinct archive/search/UI/no-effect requirements | All tasks |
| [D24 sections 3-9/11-12](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md) | Canonical all-active/current plan and guarded simulated service, exact-one/no-unfinished downgrade and retained access | T001/T003/T004/T010/T014; later P08/P11 full transfer/billing scope |
| [D29 sections 2-4/6.3/7/15-17](../../29_Data_Model_Spec.md) | Exact fields/types/indexes/immutable parent/revisions/zero IDs and source/stock contracts | T002-T011 |
| [D30 sections 2-8/12/14-15](../../30_API_Contract_Spec.md) | Exact finite location/nested routes/DTO/query/error/headers/non-keyed policy and canonical read rows/summary | T002-T014 |
| [D31 sections 4/6/14.1/14.3/15/16.1](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Actual bounded current user/workspace/plan/sorted master controls, original review, full predicates/rollback and primary observation | T004-T011/T014; D31 selects no persisted usage counters |
| [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D18](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D19](../../19_Sales_Orders_and_Reservations_Spec.md), [D20](../../20_Picking_and_Shipment_Confirmation_Spec.md), [D21](../../21_Inter_Warehouse_Transfers_Spec.md), [D22](../../22_Stock_Counts_and_Adjustments_Spec.md), [D23](../../23_Dashboard_Reports_and_CSV_Export_Spec.md) | Canonical source/direct allocation/commitment/stock/transit/count/terminal dependencies and full read meanings | T007-T011; actual normal producers extend same code later |
| [D12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md), [D07](../../07_State_Management_Architecture.md) | Current private scope/security/demo denial/epochs, exact nonphysical outcomes and cache isolation | T001/T003-T014 |
| [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28 sections 5-6/8.3](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Real route/URL/form/table/selector/dialog/usage/context/dirty/outcome consumers | T012-T014 |
| [D04](../../04_Project_Structure.md), [D33](../../33_Development_and_Agent_Coding_Standards.md), [D34](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [Evidence](../Evidence/README.md) | One warehouses owner for both models, narrow public source reads, actual commands/isolated constraints/races/browser/AT/context | Every task, especially T001/T014 |
| [D37 section 14](../../37_Requirements_Traceability_Matrix.md), [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) | Actual source/requirement/AS/task/AC/VERIFY/V/evidence bindings, DEC-005/010/012 and exact remaining consumer scope | T015 and each record section; C32-01 correction remains downstream report-owned |

Use the central P03-S03 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-WHS-001; BR-024/025; AS-017-C04; V34-06 | Actual exact identity/metadata/create/read/search/parent/null/no-op/stale/unique retention/no-default/no-stock assertions | [P03-S03-T002](#p03-s03-t002) through [P03-S03-T007](#p03-s03-t007), [P03-S03-T012](#p03-s03-t012), [P03-S03-T014](#p03-s03-t014); local AC/VERIFY rows | Normal saved/frozen/stock/count/source consumers P04-P09/P12; no whole family pass |
| BR-022/026/027; AS-011-C02..C05; AS-012 scoped; V31-12/V34-21 | Actual Starter/Pro cap/current all-active usage/final-slot/guarded plan/create/archive/zero setup/exact-one ordering; plan settings provenance distinct | [P03-S03-T001](#p03-s03-t001), [P03-S03-T003](#p03-s03-t003), [P03-S03-T004](#p03-s03-t004), [P03-S03-T005](#p03-s03-t005), [P03-S03-T010](#p03-s03-t010), [P03-S03-T014](#p03-s03-t014) | Actual unfinished transfer/resolution/accepted result/CSV and complete billing UI P08/P10/P11; anomaly fixture labeled |
| BR-020/024; AS-009-C03/C06 scoped; V31-11 | Complete direct-bin versus broader warehouse predicates, parent-child/write controls/read-only preview/final recheck/current race/fault/no-op/retention | [P03-S03-T005](#p03-s03-t005) through [P03-S03-T010](#p03-s03-t010), [P03-S03-T013](#p03-s03-t013), [P03-S03-T014](#p03-s03-t014) | Normal stock/reservation/count/source/both-leg transfer/admission/removal/posted-history races P04-P09/P12 |
| BR-006/024; AS-009-C06 supporting; P03-EXIT-015 | Exact current-select/saved-retain/parent/version/control interface, no source snapshot or count/balance freshness reset | [P03-S03-T006](#p03-s03-t006), [P03-S03-T007](#p03-s03-t007), [P03-S03-T011](#p03-s03-t011), [P03-S03-T014](#p03-s03-t014) | Actual saved/frozen locations/durable zero/away-back count freshness/immutable movements P04-P09/P12 |
| FR-WHS-002; BR-001/002; AS-017-C04/C06 supporting; V31-13 | Actual needed canonical read scope/zero/setup/error/IDs/units/whole-match group count/threshold/incoming-transit distinction | [P03-S03-T003](#p03-s03-t003), [P03-S03-T011](#p03-s03-t011), [P03-S03-T012](#p03-s03-t012), [P03-S03-T014](#p03-s03-t014) | Full populated incoming/transit/low-stock/source/movement/report data P04-P10/P12 |
| AS-010 scoped; AS-017-C04/C07..C10; NFR-003/008/014 | Actual current private API/method/security/demo mutation denial and seven screens/search/dirty/blocker/unknown/accepted-refresh/accessibility/privacy | [P03-S03-T003](#p03-s03-t003) through [P03-S03-T014](#p03-s03-t014) as applicable | Full public sample projection/seed/landing P11 and integrated/native-host/recovery P12/P13 |
| NFR-018; AS-018-C07; P03-EXIT-010..018 contribution | Actual local assertion/procedure/context/evidence and existing records agree; hard next capability and missing exact owner visible | [P03-S03-T001](#p03-s03-t001), [P03-S03-T015](#p03-s03-t015) and all task record rows | Whole P03 needs S01/S02/S03 required exits; final release separate; authoring no application credit |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.


### 3.1 Exact contract and scope checklist

These names locate existing authoritative specifications; they do not replace their schemas, lifecycle mappings or validation precedence. Reconcile a material actual conflict in the owning source and existing decisions/blockers before dependent implementation.

| Concern | Exact consumed boundary | Required independent observation |
| --- | --- | --- |
| Location code identity | D16/D29/D30 trim and ASCII uppercase then `[A-Z0-9][A-Z0-9._-]{0,63}`; warehouse unique workspace+code and bin unique workspace+warehouse+code across active/archived | Actual `uq_warehouses_workspace_code` and `uq_bins_workspace_warehouse_code`; same code in distinct legitimate parents allowed, names nonunique, no rename/reuse/reparent |
| Fields and wire | WarehouseCreate code/name(1-160)/nullable description(1-500); BinCreate code/nullable name(1-120)/nullable description(1-500); exact trim/NFC/code-point/control rules, parent from path | Sparse metadata PATCH plus original opaque expectedRevision and at least one editable field; omission unchanged/null only declared nullable, no privileged/code/parent/status/stock fields |
| Read queries | WarehouseQuery/BinQuery q/state plus L; active default, code asc then stable code/ID ties, name allowed, page 1/25/max 100; fixed parent on nested bins | Literal normalized <=100 code-point code/name matching, accent-sensitive/case-insensitive, unknown/duplicate/raw-operator filters reject; no client-only scope |
| Usage read | Warehouse list summary is all canonical active workspace warehouses and current cap 1/3, unaffected by row search/state/page; exact D30 DTO/meta projection | Required plan/count failure unavailable, not zero/free slot; detail may read actual billing separately with honest response observation, no invented usage property on Warehouse/Bin |
| Genuine plan admission | D31 user then workspace eligibility+applicable planControlRevision before current plan/canonical active count; no persisted usage counters | Empty/binless warehouses consume capacity, bins/archives/foreign sample do not; genuine sorted master controls and same bounded session; no no-op fence/cached plan/page |
| Scope refinement | Earlier master “activation controls” is generic; D16/D29/D30 provide create/eligible archive only. Older conditional-counter wording is resolved by D31's canonical counts/no counters | No restore/activate/delete/bulk-child/force endpoint, new lock service or counter schema; both plans retain ordinary in-capacity location operations |
| Select and retain | Exact WarehouseSelect/Retain and BinSelect/Retain under trusted current caller context/session; new select checks current reviewed revision/active correct parent | Stale new select MASTER_CHANGED, no same-code substitution; valid source retain preserves saved labels while rechecking owning lifecycle/eligibility, removal touches old dependencies too |
| Bin archive | All products' H/R zero/no unmatched active reservation; exact nonterminal **direct** saved bin allocation/reference/count scope | Warehouse-only unallocated PO/transfer destination is not every-bin blocker; no invented pending receipt schema; zero A insufficient |
| Warehouse archive | All children already legitimately archived and all parent/child/product stock/commitments/receiving PO/SO/source and destination transfer/count dependencies clear | Draft/InTransit both transfer legs block even source on hand zero; archived-child hidden stock/read failure/integrity deny; no child cascade or physical cleanup |
| Terminal preservation | D31 exact terminal received/cancelled/closed PO, shipped/cancelled SO with resolved commitments, received/cancelled transfer, posted/cancelled count | History and durable zero balance/count IDs/revisions alone do not block or get removed; no fake movement for zero variance or metadata action |
| Preview/final/no-op | Exact ArchivePreview/BlockerGroup/TargetRef, maximum 10 distinct groups/25 examples total while preserving all true counts and truncation | Preview read-only, no lease/control/session/balance write; final whole-scope after real controls/original revision; current already-archived changed:false preserves material provenance, stale conflicts, correct parent lookup always required |
| Capacity versus downgrade | Starter cap1, Pro cap3; legitimately clear last archive may produce zero setup on either plan; effective Pro downgrade exactly 1 active and no draft/inTransit transfer | Actual guarded P02 POST /billing/change-plan uses original planRevision; no implicit warehouse, auto-archive/receipt, false slot or plan/settings provenance advance for usage changes |
| Inventory context | Exact D30 InventoryRow balance/warehouseZero/binZero and null/real identity/displayKey, same-response full matching visible-group totals/counts | Real required successful query before zeros; no GET materialization/mixed-unit sum/page-total; full active product/warehouse threshold before bin narrowing, incoming/transit context separate; archived nonzero H/R DATA_INTEGRITY |
| Non-keyed outcome | Location CRUD/archive has no K posting ledger/replay marker; unexpected Idempotency-Key is 422 UNEXPECTED_IDEMPOTENCY_KEY | After uncertainty inspect canonical exact workspace/parent/code or current target/revision/usage/blockers; existence alone not original request proof, no automatic retry/alternate-code clone/new-parent intent |

### 3.2 Required current proof and later normal-service integration

T007/T008/T011 must implement useful real canonical eligibility, complete predicate and read code now. Independent exact query/policy/DTO vectors and actual current empty/coherent nonstock metadata/read-failure/API/current-writer procedures establish their named scope. A caller-contract witness uses an explicitly trusted isolated coherent nonstock composition with all required controls/schema/session; an abort-only observation is labeled. No orphan positive balance, free-floating use fact, fake accepted PO/receipt/shipment/movement/operation/count/transit or temporary production writer is an acceptable fixture.

Actual normal first materialization, durable zero/count freshness, reservation/physical stock, PO/SO/saved location snapshots, both transfer legs/unresolved transit, normal admission/removal/state-versus-archive and full populated stock/history/report cases remain P04-P10/P12 obligations through these same canonical interfaces. P08/P11 additionally own actual unfinished-transfer/downgrade/accepted-result/complete billing integration. Receiving atomic IDs remain UNBOUND until authored/bound.

Reachable current races include Starter 0 or Pro 2 final-slot contenders, Pro 1 second warehouse create versus effective downgrade, clean two-to-one archive versus downgrade, last-to-zero archive versus downgrade and bin create versus clear parent archive. Use independent fixtures for each valid ordering; do not test impossible premises. A labeled unfinished-transfer-only pure-policy/anomaly check is distinct from a reachable workflow; normal unfinished transfers retain two active warehouse dependencies, so illegally archiving one cannot manufacture a downgrade fixture.

Future successful posting cannot become a reversed master/read prerequisite. Current required capacity/plan/parent/control/archive/real-query/API/UI/browser/keyboard/NVDA/style checks remain current sprint exits; missing required lanes stay open. Documentation authoring itself performs only content/path/consistency review.

### 3.3 Planned route and file map

These are expected implementation destinations under D04, not observed files or instructions to scaffold every path. Reuse actual equivalents; task file tables own responsibilities. Both backend location models stay in warehouses; no top-level bin module or duplicate inventory store.

| Browser route | Thin planned page under frontend/src/pages/warehouses/ | Real consumer |
| --- | --- | --- |
| /app/warehouses | WarehousesPage.tsx | List/query/current canonical usage; no capacity from visible page |
| /app/warehouses/new | WarehouseCreatePage.tsx | Actual capacity-guarded create, canonical code review |
| /app/warehouses/:warehouseId | WarehouseDetailPage.tsx | Scoped bins, stock/history links, setup and current archive blockers |
| /app/warehouses/:warehouseId/edit | WarehouseEditPage.tsx | Exact name/description metadata and original revision |
| /app/warehouses/:warehouseId/bins/new | BinCreatePage.tsx | Fixed active parent, no hidden parent/code substitution |
| /app/warehouses/:warehouseId/bins/:binId | BinDetailPage.tsx | Unambiguous parent/code, stock/history/current archive |
| /app/warehouses/:warehouseId/bins/:binId/edit | BinEditPage.tsx | Exact optional metadata, immutable code/parent |

Backend expected files remain in `backend/src/modules/warehouses/`: `warehouses.routes.ts`, `warehouses.controller.ts`, `warehouses.public.ts`, `warehouses.validation.ts`, `warehouses.mapper.ts`, `models/warehouse.model.ts`, `models/bin.model.ts`, their canonical repositories and task-named services. Contracts live in `packages/contracts/src/warehouses/` with compiled public exports. T011 reuses/implements actual canonical `inventory.public.ts` and owned read services; source dependency reads stay in purchasing/sales/transfers/counts/inventory public owners.

Feature API/query/forms/components live in `frontend/src/features/warehouses/`; routing remains in the existing app router. Archive dialogs bind real server previews/final actions. Stock/history and related reads have their own bounded pagination and response observations; warehouse detail URL bin-list state does not silently become the stock/movement query. Task-specific test paths and actual manual browser/AT procedures remain planned until implemented/executed.


## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Authoring context | 2026-12-04 Asia/Calcutta; D:/POC/ERP; Git master with no resolvable HEAD; root/proposal/Documents untracked | Preserve files; do not invent commit/remote/integration branch |
| Actual file baseline | 65 non-.git files before addition; reviewed previous specifications/plans have unchanged hashes | Only this target added; final hashes verify all existing files unchanged |
| P03 availability | 00_Phase_Plan.md, S01 and S02 exist; requested S03 absent before this write | Earlier sprints' planned tasks remain unexecuted; parent/index uncreated wording is historical, not current availability |
| Implementation and environments | No actual application manifests/lockfile/source/tests/runtime evidence or established DB/browser/AT/deployed target | All implementation/test paths/procedures below are planned; actual capabilities must be earned |
| Authority and current contracts | Root AGENTS, proposal/agreed tree, master/schedule/protocol/templates, D16/D24 and relevant exact source/UX/testing contracts reviewed | Final D29-D31 refine older conditional counter/activation wording; no new endpoint/service or provider/version selection |
| Control snapshots | Existing D37/PROGRESS/HANDOFF/parent/index retain earlier authoring/unbound snapshots | No sibling update now; later implementation binds actual outcomes honestly |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S03-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P03-S03-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P03-S03-ENTRY-003 | Actual current private/CSRF/control/runner/contracts/schema/shared UI and guarded plan service consumable | Actual P01/P02; central P02-S02 dependency; [P03-S03-T001](#p03-s03-t001) | NONE RECORDED | NOT RUN | Inspect real producer task/source/assertions; no checkbox-only readiness |
| P03-S03-ENTRY-004 | Independent owned safe run/app/DB/worker/ports/constraint and cleanup capability before action | D34 section 4; D35 section 6; real P01/P02 harness | NONE RECORDED | NOT RUN | No private/deployed/ordinary development/demo fallback or prefix-only cleanup |
| P03-S03-ENTRY-005 | Exact current needed location/source/read interface and ready task selected without dependency cycle | D16/D24/D29-D31; phase sections 3.3/6 | NONE RECORDED | NOT RUN | No successful future posting/product/contact blanket entry; actual consumed public contract still required |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P03-GATE-001 / SG-03 | Entry before consumed work | Actual P01/P02 -> T001/selected task | Real owner/CSRF/typed contracts/UI/runner/schema/harness and guarded plan command | NOT RUN; upstream planned/unexecuted | Verify real capability before consuming; no duplicate plan service |
| P03-GATE-002/006 | Before warehouse create/archive/plan race | P02 controls + T004/T010 -> canonical usage | User/workspace eligibility and planControlRevision genuinely incremented before current plan/all-active counts | NOT RUN | No in-memory/no-op fence/cached page/raw plan patch/counter |
| P03-GATE-007 | Before child create/edit/archive/new reference | T005/T006/T007 -> parent/bin actions | Correct active parent/immutable relation and genuine sorted parent/bin controls in same session | NOT RUN | No same-code substitute/reparent/active orphan/default bin |
| P03-GATE-008 | Before final archive | T008 -> T009/T010/T013 | Whole direct-bin or parent scope current predicates after genuine controls and original target revision | NOT RUN | Preview not lease; no filtered-page/zero A/source-zero transit/history cleanup clearance |
| P03-GATE-009 | Before stock/history acceptance | Canonical inventory/source reads + T011 -> T012 | Actual bounded exact read rows/counts/groups/known-zero/error/links, no stubs | NOT RUN | Implement needed read support in canonical owner now, populated normal proof later |
| P03-GATE-010/011 / SG-04 | Downstream before normal reference/first physical effect | T007/real products+locations -> P04-P09 | Same complete source/control protocols; full accepted identity/effect/marker/lookup/recovery before first opening | UNBOUND receiving atomic tasks; NOT RUN | No reversed future-posting gate or temporary stock/accepted writer |
| P03-GATE-012/014 | Before current UI/check/fixture action and sprint exit | T001/T014 -> exact safe procedure | Required actual real replica/race/browser/AT/context proof; independent owned action/cleanup context | NOT RUN | No mock-to-real pass, current lane postponed to P12 or unsettled cleanup as rollback |
| Other P03 and downstream hard dependencies | Independent/actual receiving capability | S01 products/S02 contacts; P04-S01 product+location; P08-S01 P04-S02+locations | Central dependencies distinct from default single-lane order and whole-phase DONE | S01/S02 authored/unexecuted; receiving atomic tasks UNBOUND | Only authorized ready work; no automatic next file/task or blanket contacts-first prerequisite |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P03-S03-T001](#p03-s03-t001) | Verify actual location, plan-service and safe test prerequisites | Actual P01/P02 consumed capability; T001 inspection | NOT STARTED; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T002](#p03-s03-t002) | Implement exact location contracts, canonical models and retained uniqueness | [P03-S03-T001](#p03-s03-t001) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T003](#p03-s03-t003) | Implement scoped warehouse/bin reads and canonical usage summaries | [P03-S03-T002](#p03-s03-t002) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T004](#p03-s03-t004) | Implement atomic warehouse creation and server-enforced active capacity | [P03-S03-T002](#p03-s03-t002), [P03-S03-T003](#p03-s03-t003) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T005](#p03-s03-t005) | Implement nested bin creation with genuine active-parent admission | [P03-S03-T002](#p03-s03-t002), [P03-S03-T003](#p03-s03-t003), [P03-S03-T004](#p03-s03-t004) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T006](#p03-s03-t006) | Implement atomic warehouse/bin metadata edits and snapshot preservation | [P03-S03-T002](#p03-s03-t002), [P03-S03-T003](#p03-s03-t003), [P03-S03-T004](#p03-s03-t004), [P03-S03-T005](#p03-s03-t005) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T007](#p03-s03-t007) | Implement canonical location select/retain and dependency controls | [P03-S03-T003](#p03-s03-t003), [P03-S03-T004](#p03-s03-t004), [P03-S03-T005](#p03-s03-t005), [P03-S03-T006](#p03-s03-t006) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T008](#p03-s03-t008) | Implement distinct complete bin/warehouse predicates and read-only previews | [P03-S03-T003](#p03-s03-t003), [P03-S03-T007](#p03-s03-t007) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T009](#p03-s03-t009) | Implement atomic bin archive and retained parent-scoped history | [P03-S03-T005](#p03-s03-t005), [P03-S03-T006](#p03-s03-t006), [P03-S03-T007](#p03-s03-t007), [P03-S03-T008](#p03-s03-t008) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T010](#p03-s03-t010) | Implement atomic warehouse archive with plan/usage coordination | [P03-S03-T004](#p03-s03-t004), [P03-S03-T006](#p03-s03-t006), [P03-S03-T007](#p03-s03-t007), [P03-S03-T008](#p03-s03-t008), [P03-S03-T009](#p03-s03-t009) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T011](#p03-s03-t011) | Implement canonical warehouse/bin stock and movement read composition | [P03-S03-T002](#p03-s03-t002), [P03-S03-T003](#p03-s03-t003) | IN PROGRESS; canonical read producer implemented in `f5f95a2`; VERIFY rows NOT RUN | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T012](#p03-s03-t012) | Build real warehouse/bin routes, forms, usage and stock context | [P03-S03-T003](#p03-s03-t003), [P03-S03-T004](#p03-s03-t004), [P03-S03-T005](#p03-s03-t005), [P03-S03-T006](#p03-s03-t006), [P03-S03-T007](#p03-s03-t007), [P03-S03-T011](#p03-s03-t011) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T013](#p03-s03-t013) | Build distinct archive dialogs and honest location outcome recovery | [P03-S03-T008](#p03-s03-t008), [P03-S03-T009](#p03-s03-t009), [P03-S03-T010](#p03-s03-t010), [P03-S03-T012](#p03-s03-t012) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T014](#p03-s03-t014) | Qualify real capacity, hierarchy, archive, read and accessible UI invariants | [P03-S03-T001](#p03-s03-t001), [P03-S03-T002](#p03-s03-t002), [P03-S03-T003](#p03-s03-t003), [P03-S03-T004](#p03-s03-t004), [P03-S03-T005](#p03-s03-t005), [P03-S03-T006](#p03-s03-t006), [P03-S03-T007](#p03-s03-t007), [P03-S03-T008](#p03-s03-t008), [P03-S03-T009](#p03-s03-t009), [P03-S03-T010](#p03-s03-t010), [P03-S03-T011](#p03-s03-t011), [P03-S03-T012](#p03-s03-t012), [P03-S03-T013](#p03-s03-t013) | NOT STARTED; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |
| [P03-S03-T015](#p03-s03-t015) | Reconcile location sprint evidence, phase scope and stock/transfer handoff | [P03-S03-T001](#p03-s03-t001), [P03-S03-T002](#p03-s03-t002), [P03-S03-T003](#p03-s03-t003), [P03-S03-T004](#p03-s03-t004), [P03-S03-T005](#p03-s03-t005), [P03-S03-T006](#p03-s03-t006), [P03-S03-T007](#p03-s03-t007), [P03-S03-T008](#p03-s03-t008), [P03-S03-T009](#p03-s03-t009), [P03-S03-T010](#p03-s03-t010), [P03-S03-T011](#p03-s03-t011), [P03-S03-T012](#p03-s03-t012), [P03-S03-T013](#p03-s03-t013), [P03-S03-T014](#p03-s03-t014) | NOT STARTED; inspect canonical task state and scoped evidence | P03 location contribution to exits 010..018; exact local AC/VERIFY below |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P03-S03-T001

**Verify actual location, plan-service and safe test prerequisites**

- [ ] P03-S03-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Establish real consumed P01/P02 contracts, authority, bounded runner, guarded plan service, UI and owned test context without inventing a product/contact/future-posting prerequisite.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Establish real consumed P01/P02 contracts, authority, bounded runner, guarded plan service, UI and owned test context without inventing a product/contact/future-posting prerequisite. | FR-WHS-001/002; BR-026; NFR-003/018; AS-018-C01/C07; SG-03 |
| Exact consumed contracts | P03 sections 3.3/4-7; master/schedule/protocol; D04/D12/D13/D16/D24/D29-D31/D34/D35 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T002 onward consume actual verified P01/P02 capability; S01/S02 remain separate masters, and full normal stock/source/host proof stays later. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001/002; BR-026; NFR-003/018; AS-018-C01/C07; SG-03 | P03 sections 3.3/4-7; master/schedule/protocol; D04/D12/D13/D16/D24/D29-D31/D34/D35 | Independent required branches below | P03-S03-T001-AC-001, P03-S03-T001-AC-002, P03-S03-T001-AC-003, P03-S03-T001-AC-004 | T002 onward consume actual verified P01/P02 capability; S01/S02 remain separate masters, and full normal stock/source/host proof stays later. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P01 schema/runner/harness/contracts and P02-S01/S02 protected UI/workspace/guarded plan service | Entry before consumed action | P03-ENTRY-003/SG-03; central P03-S03 dependency | Planned/unexecuted producers; NOT RUN | Inspect actual producer task/source/evidence | Begin this readiness inspection; do not require its own future output as entry |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P01/P02 manifests, schema/runner/harness, auth/workspaces public entries, planPolicy.ts and shared UI/transport | Inspect actual equivalents | Required safe producer capabilities and evidence | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| This task and existing control records | Existing docs; no runtime evidence | Future execution readiness only; no sibling changes now | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual instructions/worktree/status/source and prerequisite tasks/evidence; preserve unrelated work and claim one active task only during authorized execution.
2. Verify current owner/session/origin/CSRF/workspace and genuine user/workspace controls, compiled contracts, installed constraints, real replica/runner and shared form/query/table/dialog/outcome capabilities.
3. Verify real P02 guarded simulated plan service and canonical usage query contract before Pro fixtures or capacity integration; never raw-patch plan or duplicate billing logic.
4. Establish independent owned run/app/worker/database/ports/origin/currency/timezone/session/constraint and cleanup capability before mutable tests; no private/deployed/ordinary-dev/demo fallback.
5. Read exact separate warehouse/bin identities, active-parent and distinct archive predicates; D31 owns canonical counts without persisted usage counters, and no activation/restoration is included.
6. Inspect current public inventory/source dependency reads; necessary missing narrow reads are implemented in canonical owners here, not hardcoded empty.
7. Separate consumed current interfaces from normal later stock/order/transfer/count qualification; central P03-S03 entry is actual P02-S02, not successful future posting.
8. Record actual capability, exact missing owner/context and next dependency-ready action; authoring this file executes none of these application tasks.
9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T001-AC-001 | Actual producer inspected | Consumed security/control/runner/schema/plan/UI capability verified or exact missing scope left open | AS-018-C01; P03-ENTRY-003 | P03-S03-T001-VERIFY-001 |
| P03-S03-T001-AC-002 | Guarded Pro fixture prepared | Real plan change/canonical usage used; no raw plan patch or cached entitlement | SG-03; D24/D31 | P03-S03-T001-VERIFY-002 |
| P03-S03-T001-AC-003 | Independent target established | Exact isolated resource/app/DB/worker capability verified before action/cleanup | D34 section 4; D35 section 6 | P03-S03-T001-VERIFY-003 |
| P03-S03-T001-AC-004 | Readiness boundary recorded | No reversed future-posting dependency or fake read result; precise actual next step and missing context | AS-018-C07; P03-GATE-009/011 | P03-S03-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T001-VERIFY-001 - Actual producer inspected | P03-S03-T001-AC-001; AS-018-C01; P03-ENTRY-003 | Actual source/installed constraints/producer assertions, not authored checkbox. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Consumed security/control/runner/schema/plan/UI capability verified or exact missing scope left open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T001-VERIFY-002 - Guarded Pro fixture prepared | P03-S03-T001-AC-002; SG-03; D24/D31 | Inspect actual P02 service/public interface and safe fresh synthetic setup. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Real plan change/canonical usage used; no raw plan patch or cached entitlement | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T001-VERIFY-003 - Independent target established | P03-S03-T001-AC-003; D34 section 4; D35 section 6 | Independent expected versus actual target/constraints/ownership. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact isolated resource/app/DB/worker capability verified before action/cleanup | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T001-VERIFY-004 - Readiness boundary recorded | P03-S03-T001-AC-004; AS-018-C07; P03-GATE-009/011 | Review actual dependency/interface/evidence/handoff map. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No reversed future-posting dependency or fake read result; precise actual next step and missing context | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T001; P03-S03-T001-AC-001, P03-S03-T001-AC-002, P03-S03-T001-AC-003, P03-S03-T001-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | T002 onward consume actual verified P01/P02 capability; S01/S02 remain separate masters, and full normal stock/source/host proof stays later. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T001-AC-001, P03-S03-T001-AC-002, P03-S03-T001-AC-003, P03-S03-T001-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T001 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | T002 onward consume actual verified P01/P02 capability; S01/S02 remain separate masters, and full normal stock/source/host proof stays later. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T002

**Implement exact location contracts, canonical models and retained uniqueness**

- [ ] P03-S03-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Provide exact browser-safe warehouse/bin schemas and canonical warehouse-owned persistence with immutable scoped codes/parentage, checked revisions and safe DTOs.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Provide exact browser-safe warehouse/bin schemas and canonical warehouse-owned persistence with immutable scoped codes/parentage, checked revisions and safe DTOs. | FR-WHS-001; BR-024/025; NFR-004/011; AS-017-C04; V34-06 |
| Exact consumed contracts | D16 sections 3/10-13; D29 sections 2-4/6.3/15-17; D30 sections 2-6/8/14-15; D04 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | All later task consumers use these exact canonical models/contracts; source selection/stock read fields are not independent balance or plan stores. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-024/025; NFR-004/011; AS-017-C04; V34-06 | D16 sections 3/10-13; D29 sections 2-4/6.3/15-17; D30 sections 2-6/8/14-15; D04 | Independent required branches below | P03-S03-T002-AC-001, P03-S03-T002-AC-002, P03-S03-T002-AC-003, P03-S03-T002-AC-004 | All later task consumers use these exact canonical models/contracts; source selection/stock read fields are not independent balance or plan stores. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T001](#p03-s03-t001) | Before consuming earned capability | Verify actual location, plan-service and safe test prerequisites | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/warehouses/index.ts and owned schemas/types/tests | PLANNED compiled public contracts | Warehouse/Bin/Create/Patch/Query/Select/Retain/Expected/ArchivePreview exact shapes | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/src/modules/warehouses/warehouses.validation.ts, warehouses.mapper.ts, models/warehouse.model.ts, models/bin.model.ts, repositories/warehouse.repository.ts, repositories/bin.repository.ts | PLANNED on real P01 schema | One canonical warehouse owner, exact types/null/search/revision and parent scope | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/unit/locationContracts.test.ts; actual schema/index mapping integration checks | PLANNED | Independent normalization/constraint/BSON/DTO oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse actual P01 models/schema/export owners; inspect installed uq_warehouses_workspace_code and uq_bins_workspace_warehouse_code including archives, not only declarations.
2. Implement trim/ASCII-uppercase code grammar and 1-64 length; trimmed NFC name/description bounds and nullable bin name/description under D16/D29/D30. Duplicate names remain legal.
3. Implement exact WarehouseCreate and BinCreate; parent derives from path, no client ownership/plan/status/stock or default-bin fields.
4. PATCH requires original expectedRevision and at least one permitted name/description field; no code/parent/status changes, omitted unchanged/null clears only nullable fields/non-null blank invalid.
5. Use explicit safe Core/revision/archive/parent DTO mapping, server-derived search keys and exact numeric bounds; no raw controls/BSON/driver error.
6. Expose exact WarehouseSelect/Retain and BinSelect/Retain types; keep HTTP request DTOs distinct from trusted caller context and persisted snapshots.
7. Keep bins inside warehouses module and separate canonical collections; no embedded bin/stock arrays, standalone top-level bin store or new persisted usage counter.
8. Run independent scalar/unknown/null/immutability/import/type/index/BSON mapping assertions; real API consumers follow.
9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T002-AC-001 | Exact boundary parsed | Canonical code/text/null/allowed field and opaque revision shapes match authoritative contracts | AS-017-C04; D30 section 8 | P03-S03-T002-VERIFY-001 |
| P03-S03-T002-AC-002 | Installed identity inspected | Actual workspace warehouse and workspace/parent bin unique indexes retain archived codes; duplicate names valid | BR-025; D29 section 15 | P03-S03-T002-VERIFY-002 |
| P03-S03-T002-AC-003 | Ownership/DTO consumed | One warehouse module owns both models; safe browser public exports/DTOs expose no internal fields | D04/D29/D30; AS-018-C01 | P03-S03-T002-VERIFY-003 |
| P03-S03-T002-AC-004 | No competing architecture introduced | No activation/reparent/code edit/default bin/stock array/usage counter or source snapshot rewrite | D16 decisions 01-09; D31 section 6 | P03-S03-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T002-VERIFY-001 - Exact boundary parsed | P03-S03-T002-AC-001; AS-017-C04; D30 section 8 | Independent literal min/max/adjacent/Unicode/blank/null/privileged input vectors. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Canonical code/text/null/allowed field and opaque revision shapes match authoritative contracts | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T002-VERIFY-002 - Installed identity inspected | P03-S03-T002-AC-002; BR-025; D29 section 15 | Isolated metadata/type inspection plus actual positive/negative constraint cases; no auto-DDL. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual workspace warehouse and workspace/parent bin unique indexes retain archived codes; duplicate names valid | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T002-VERIFY-003 - Ownership/DTO consumed | P03-S03-T002-AC-003; D04/D29/D30; AS-018-C01 | Actual graph/type/build/serialization review. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | One warehouse module owns both models; safe browser public exports/DTOs expose no internal fields | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T002-VERIFY-004 - No competing architecture introduced | P03-S03-T002-AC-004; D16 decisions 01-09; D31 section 6 | Actual schema/write surface/public interface inspection. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No activation/reparent/code edit/default bin/stock array/usage counter or source snapshot rewrite | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T002; P03-S03-T002-AC-001, P03-S03-T002-AC-002, P03-S03-T002-AC-003, P03-S03-T002-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | All later task consumers use these exact canonical models/contracts; source selection/stock read fields are not independent balance or plan stores. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T002-AC-001, P03-S03-T002-AC-002, P03-S03-T002-AC-003, P03-S03-T002-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T002 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | All later task consumers use these exact canonical models/contracts; source selection/stock read fields are not independent balance or plan stores. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T003

**Implement scoped warehouse/bin reads and canonical usage summaries**

- [ ] P03-S03-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Deliver actual bounded warehouse and nested-bin list/detail reads, active selectors and authoritative current usage without confusing list filters, parent scope or read failures.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Deliver actual bounded warehouse and nested-bin list/detail reads, active selectors and authoritative current usage without confusing list filters, parent scope or read failures. | FR-WHS-001/002; BR-024/026; NFR-003/007; AS-017-C04; AS-010-C01; V31-13 |
| Exact consumed contracts | D16 sections 4/6/10-12; D24 section 4; D30 sections 3-5/8; D31 section 16.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T004-T013 consume exact scope/query/DTOs; actual stock/movement composition is T011, never a widened unbounded warehouse DTO. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001/002; BR-024/026; NFR-003/007; AS-017-C04; AS-010-C01; V31-13 | D16 sections 4/6/10-12; D24 section 4; D30 sections 3-5/8; D31 section 16.1 | Independent required branches below | P03-S03-T003-AC-001, P03-S03-T003-AC-002, P03-S03-T003-AC-003, P03-S03-T003-AC-004 | T004-T013 consume exact scope/query/DTOs; actual stock/movement composition is T011, never a widened unbounded warehouse DTO. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/warehouses.routes.ts, warehouses.controller.ts, warehouses.public.ts, canonical read repositories/services/listWarehouses.ts, getWarehouse.ts, listBins.ts, getBin.ts | PLANNED | Exact warehouse and nested-bin HTTP/public queries | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Actual workspaces/plan public usage read collaborator and canonical warehouse count | PLANNED/reuse P02 | List summary and current plan from one bounded primary observation; no page-derived usage | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/locationReads.test.ts; backend/tests/unit/locationQueries.test.ts | PLANNED | Independent parent/filter/search/page/count/usage/method/no-effect assertions | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact /api/v1/warehouses collection/detail and /warehouses/:warehouseId/bins collection/detail; every lookup includes trusted workspace and correct fixed parent.
2. Apply finite WarehouseQuery/BinQuery q/state/common L: default active/code asc/page 1/25/max100, name allowed, stable code/ID ties; no arbitrary global bin code lookup.
3. Literal trim/NFC <=100 search on code/name, case-insensitive accent-sensitive and escaped operators; reject unsupported/repeated filters/query values instead of broadening.
4. Return exact DTOs/meta/full matching counts; warehouse list summary counts all canonical active warehouses and current cap, regardless of search/state/page, from the same bounded observation.
5. Allow authorized archived-parent/child historical browsing under owning contracts; new operational selectors require active correct parent/child, never history status as new-action permission.
6. Use actual billing/current plan reads where detail needs context; separate response observations honestly. Unknown/unavailable usage never becomes a zero/free slot.
7. Implement exact GET/HEAD/OPTIONS/Allow/no-store/404 and required-read errors without control/session/balance materialization.
8. Test safe foreign/wrong-parent/same-code/different-parent IDs and 26-bin pagination; warehouse history pagination uses legitimately created/archived records, never over-cap active fixtures.
9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T003-AC-001 | Authorized hierarchy read | Only scoped fixed-parent rows/detail/counts; same bin code across parents distinguishable, foreign/wrong parent safe | AS-010-C01; BR-024 | P03-S03-T003-VERIFY-001 |
| P03-S03-T003-AC-002 | Search/page/state varied | Exact literal matching/ties/applied query/beyond-range empty and full matching counts | D16 section 10; D30 section 5 | P03-S03-T003-VERIFY-002 |
| P03-S03-T003-AC-003 | Usage list filtered | All active/binless canonical workspace usage and accepted cap unaffected by list filter/page; failure not zero | BR-026; D24 section 4 | P03-S03-T003-VERIFY-003 |
| P03-S03-T003-AC-004 | Read versus admission classified | Archived history readable, active selector distinct, exact method/security/error/no-effect behavior | AS-017-C04; V31-13 | P03-S03-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T003-VERIFY-001 - Authorized hierarchy read | P03-S03-T003-AC-001; AS-010-C01; BR-024 | Real authenticated API with independent ID/parent/scope oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Only scoped fixed-parent rows/detail/counts; same bin code across parents distinguishable, foreign/wrong parent safe | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T003-VERIFY-002 - Search/page/state varied | P03-S03-T003-AC-002; D16 section 10; D30 section 5 | Independent 26-bin and legitimate archived-warehouse vectors; no 26-active over-cap setup. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact literal matching/ties/applied query/beyond-range empty and full matching counts | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T003-VERIFY-003 - Usage list filtered | P03-S03-T003-AC-003; BR-026; D24 section 4 | Actual primary read on current plan plus independent canonical count. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | All active/binless canonical workspace usage and accepted cap unaffected by list filter/page; failure not zero | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T003-VERIFY-004 - Read versus admission classified | P03-S03-T003-AC-004; AS-017-C04; V31-13 | Real empty/archived/foreign/failed query/HEAD/OPTIONS and complete relevant before/after. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Archived history readable, active selector distinct, exact method/security/error/no-effect behavior | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T003; P03-S03-T003-AC-001, P03-S03-T003-AC-002, P03-S03-T003-AC-003, P03-S03-T003-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | T004-T013 consume exact scope/query/DTOs; actual stock/movement composition is T011, never a widened unbounded warehouse DTO. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T003-AC-001, P03-S03-T003-AC-002, P03-S03-T003-AC-003, P03-S03-T003-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T003 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | T004-T013 consume exact scope/query/DTOs; actual stock/movement composition is T011, never a widened unbounded warehouse DTO. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T004

**Implement atomic warehouse creation and server-enforced active capacity**

- [ ] P03-S03-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Create one active warehouse only when current canonical usage is below Starter 1/Pro 3 under the real plan conflict boundary, preserving identity and all no-stock/no-partial-effect guarantees.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Create one active warehouse only when current canonical usage is below Starter 1/Pro 3 under the real plan conflict boundary, preserving identity and all no-stock/no-partial-effect guarantees. | FR-WHS-001; BR-022/025/026; AS-011-C02/C03/C04/C05; AS-017-C04; V31-12/V34-06 |
| Exact consumed contracts | D16 sections 3-5/9; D24 sections 4-7; D29 section 6.3; D30 sections 7-8; D31 sections 6/14.3/15 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T005 may create bins without consuming a warehouse slot; T010/T014 use the same real plan/usage boundary and existing plan service. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-022/025/026; AS-011-C02/C03/C04/C05; AS-017-C04; V31-12/V34-06 | D16 sections 3-5/9; D24 sections 4-7; D29 section 6.3; D30 sections 7-8; D31 sections 6/14.3/15 | Independent required branches below | P03-S03-T004-AC-001, P03-S03-T004-AC-002, P03-S03-T004-AC-003, P03-S03-T004-AC-004, P03-S03-T004-AC-005 | T005 may create bins without consuming a warehouse slot; T010/T014 use the same real plan/usage boundary and existing plan service. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/createWarehouse.ts and canonical route/controller/repository/mapper | PLANNED | Actual capacity/unique insert in same bounded transaction | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Existing workspaces plan control/public context and backend/src/policies/planPolicy.ts | Reuse actual P02 owners | Genuine workspace planControlRevision before canonical count; no competing billing coordinator | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/warehouseCreate.test.ts, warehouseCapacityConcurrency.test.ts | PLANNED | Actual plan service and independent capacity/constraint/rollback oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact WarehouseCreate/current private security and reject unexpected Idempotency-Key/privileged stock/plan/usage fields.
2. In actual runner acquire genuine current-user/workspace eligibility plus planControlRevision, then read authoritative plan and all canonical active warehouses in same session.
3. Check accepted cap 1/3 including empty/binless records, excluding bins/archives/other workspace/sample; do not use cached page/count or persisted usage counter.
4. Insert one canonical active identity with exact initial revision/provenance under installed uniqueness; no default bin, stock, reservation, movement or currency lock/blocker.
5. Return committed safe Warehouse 201/Location/meta only after acceptance; at cap exact 403 PLAN_LIMIT with no partial warehouse/control change.
6. Use actual guarded P02 upgrade for Pro fixtures. Test Starter 0 final-slot and Pro 2 final-slot different-code races; at most one accepted.
7. Test actual same-code uniqueness with nonbinding capacity so a plan denial cannot mask missing unique protection; retained archived code cannot be reused and foreign same code remains independent.
8. Exercise genuine after-insert failure/control exhaustion, and create versus effective downgrade both legal orders with original plan review. Usage change does not masquerade as owner plan/settings revision/time edit.
9. After uncertain create inspect canonical code/current identity/usage before a deliberate action; existence alone not request ownership, no replacement-code clone or automatic retry.
10. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T004-AC-001 | Valid in-capacity create | One correct active warehouse/201/Location, no default bin/stock/currency or plan-provenance side effect | FR-WHS-001; AS-017-C04 | P03-S03-T004-VERIFY-001 |
| P03-S03-T004-AC-002 | Cap reached/extra fields | 403 PLAN_LIMIT or exact validation/security rejection with no partial row/control/usage effect | AS-011-C02/C03; D30 section 8 | P03-S03-T004-VERIFY-002 |
| P03-S03-T004-AC-003 | Final-slot contenders | Starter 0/Pro 2 distinct-code requests admit at most one and reconcile canonical usage | AS-011-C04; V31-12 | P03-S03-T004-VERIFY-003 |
| P03-S03-T004-AC-004 | Unique/archived/foreign/fault | Actual scope-specific uniqueness or whole definite rollback; no code reuse or foreign disclosure | BR-025; NFR-005 | P03-S03-T004-VERIFY-004 |
| P03-S03-T004-AC-005 | Plan race/uncertainty | One legal current plan/usage ordering; no stale plan bypass or automatic duplicate after response loss | AS-011-C05; NFR-008 | P03-S03-T004-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T004-VERIFY-001 - Valid in-capacity create | P03-S03-T004-AC-001; FR-WHS-001; AS-017-C04 | Actual real API/DB independent full relevant state. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | One correct active warehouse/201/Location, no default bin/stock/currency or plan-provenance side effect | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T004-VERIFY-002 - Cap reached/extra fields | P03-S03-T004-AC-002; AS-011-C02/C03; D30 section 8 | Actual Starter 1/Pro 3 and malformed/raw requests; failed reads not free slots. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | 403 PLAN_LIMIT or exact validation/security rejection with no partial row/control/usage effect | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T004-VERIFY-003 - Final-slot contenders | P03-S03-T004-AC-003; AS-011-C04; V31-12 | Separate real sessions/pre-gate barriers and independent count/material/control oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Starter 0/Pro 2 distinct-code requests admit at most one and reconcile canonical usage | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T004-VERIFY-004 - Unique/archived/foreign/fault | P03-S03-T004-AC-004; BR-025; NFR-005 | Nonbinding-capacity duplicate race, retained-code and after-real-insert fault. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual scope-specific uniqueness or whole definite rollback; no code reuse or foreign disclosure | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T004-VERIFY-005 - Plan race/uncertainty | P03-S03-T004-AC-005; AS-011-C05; NFR-008 | Real P02 change-plan versus create and separate commit-response-loss/current lookup. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | One legal current plan/usage ordering; no stale plan bypass or automatic duplicate after response loss | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T004; P03-S03-T004-AC-001, P03-S03-T004-AC-002, P03-S03-T004-AC-003, P03-S03-T004-AC-004, P03-S03-T004-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | T005 may create bins without consuming a warehouse slot; T010/T014 use the same real plan/usage boundary and existing plan service. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T004-AC-001, P03-S03-T004-AC-002, P03-S03-T004-AC-003, P03-S03-T004-AC-004, P03-S03-T004-AC-005 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T004 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | T005 may create bins without consuming a warehouse slot; T010/T014 use the same real plan/usage boundary and existing plan service. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T005

**Implement nested bin creation with genuine active-parent admission**

- [ ] P03-S03-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Create a canonical active bin only under its correct active parent with parent-scoped uniqueness and real parent-archive exclusion, without consuming another warehouse slot.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Create a canonical active bin only under its correct active parent with parent-scoped uniqueness and real parent-archive exclusion, without consuming another warehouse slot. | FR-WHS-001; BR-024/025; AS-009-C06; AS-017-C04; V31-11/V34-06 |
| Exact consumed contracts | D16 sections 3/5.2/9; D29 section 6.3; D30 section 8; D31 sections 6/14.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | All later bin management/reference actions use this immutable parent and genuine parent eligibility; no standalone top-level bin module. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-024/025; AS-009-C06; AS-017-C04; V31-11/V34-06 | D16 sections 3/5.2/9; D29 section 6.3; D30 section 8; D31 sections 6/14.1 | Independent required branches below | P03-S03-T005-AC-001, P03-S03-T005-AC-002, P03-S03-T005-AC-003, P03-S03-T005-AC-004 | All later bin management/reference actions use this immutable parent and genuine parent eligibility; no standalone top-level bin module. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/createBin.ts, canonical nested routes/controller and bin/warehouse repositories | PLANNED | Real parent gate and immutable workspace/warehouse relationship | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/binCreate.test.ts, locationParentConcurrency.test.ts | PLANNED | Actual constrained hierarchy/duplicate/parent archive/rollback oracles | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Resolve trusted workspace/parent path and exact BinCreate; no body parent/workspace/status/stock, hidden default location or plan-gated bin count.
2. Acquire current user/workspace and genuine warehouse eligibility before parent-active and canonical bin-code checks in the same bounded transaction.
3. Create one active bin with immutable parent/code under uq_bins_workspace_warehouse_code; parent may be binless beforehand and workspace may be at its warehouse cap.
4. Return committed safe Bin 201 and exact nested Location; do not alter warehouse active usage/public plan revision or stock/currency facts.
5. Allow same code in two legitimate warehouses and duplicate names; same-parent active/archived code remains reserved.
6. Test parent missing/foreign/wrong-context/archived, scalar/privileged fields and after-insert failure without partial bin/control write.
7. Qualify actual bin-create versus parent warehouse archive using shared controls: child accepted first blocks parent, parent accepted first denies child; no active orphan.
8. Keep canonical response-loss code lookup scoped to parent; no clone under a new parent or alternate code.
9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T005-AC-001 | Valid same-parent bin | One correct active nested identity/Location at warehouse cap, no usage/default-stock/currency side effect | AS-017-C04; D16 section 5.2 | P03-S03-T005-VERIFY-001 |
| P03-S03-T005-AC-002 | Duplicate/retained/different parent | Installed same-parent uniqueness, archived code retained and same code in distinct legitimate warehouses valid | BR-025; V34-06 | P03-S03-T005-VERIFY-002 |
| P03-S03-T005-AC-003 | Parent archive competes | Only one valid accepted ordering, no active child beneath archived parent or partial controls | AS-009-C06; V31-11 | P03-S03-T005-VERIFY-003 |
| P03-S03-T005-AC-004 | Invalid/foreign/fault/unknown | Safe rejection/full definite rollback; uncertain accepted bin never automatically cloned | BR-024; NFR-005/008 | P03-S03-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T005-VERIFY-001 - Valid same-parent bin | P03-S03-T005-AC-001; AS-017-C04; D16 section 5.2 | Actual API/DB with independent parent/code/usage state. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | One correct active nested identity/Location at warehouse cap, no usage/default-stock/currency side effect | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T005-VERIFY-002 - Duplicate/retained/different parent | P03-S03-T005-AC-002; BR-025; V34-06 | Real duplicate requests and guarded Pro setup for two-parent positive case. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Installed same-parent uniqueness, archived code retained and same code in distinct legitimate warehouses valid | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T005-VERIFY-003 - Parent archive competes | P03-S03-T005-AC-003; AS-009-C06; V31-11 | Separate actual create/archive requests with barriers before shared fence. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Only one valid accepted ordering, no active child beneath archived parent or partial controls | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T005-VERIFY-004 - Invalid/foreign/fault/unknown | P03-S03-T005-AC-004; BR-024; NFR-005/008 | Real raw requests/after-write fault and separate response-loss/current-parent lookup. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Safe rejection/full definite rollback; uncertain accepted bin never automatically cloned | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T005; P03-S03-T005-AC-001, P03-S03-T005-AC-002, P03-S03-T005-AC-003, P03-S03-T005-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | All later bin management/reference actions use this immutable parent and genuine parent eligibility; no standalone top-level bin module. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T005-AC-001, P03-S03-T005-AC-002, P03-S03-T005-AC-003, P03-S03-T005-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T005 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | All later bin management/reference actions use this immutable parent and genuine parent eligibility; no standalone top-level bin module. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T006

**Implement atomic warehouse/bin metadata edits and snapshot preservation**

- [ ] P03-S03-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Edit only permitted metadata under original target revision and current hierarchy, preserving codes/parentage, source location facts, durable balance/count identity and usage.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Edit only permitted metadata under original target revision and current hierarchy, preserving codes/parentage, source location facts, durable balance/count identity and usage. | FR-WHS-001; BR-006/024; NFR-004/005; AS-017-C04; AS-009-C06 supporting |
| Exact consumed contracts | D16 sections 3/5.3/9; D29 section 4/6.3; D30 sections 6/8; D31 sections 6/14.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T007 selectors preserve reviewed recorded facts; T009/T010 share the same eligibility/revision rules and no-op distinction. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-006/024; NFR-004/005; AS-017-C04; AS-009-C06 supporting | D16 sections 3/5.3/9; D29 section 4/6.3; D30 sections 6/8; D31 sections 6/14.1 | Independent required branches below | P03-S03-T006-AC-001, P03-S03-T006-AC-002, P03-S03-T006-AC-003, P03-S03-T006-AC-004 | T007 selectors preserve reviewed recorded facts; T009/T010 share the same eligibility/revision rules and no-op distinction. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T005](#p03-s03-t005) | Before consuming earned capability | Implement nested bin creation with genuine active-parent admission | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/updateWarehouse.ts, updateBin.ts and owned routes/repositories/mappers | PLANNED | Current user/workspace/warehouse/bin control ordering and exact permitted PATCH | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/locationEdit.test.ts; backend/tests/unit/locationSnapshots.test.ts | PLANNED | Independent material/no-op/stale/parent/fault/write-set oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact WarehousePatch/BinPatch: original expectedRevision and at least one name/description field, nullable only where declared, no code/status/parent/stock/usage mutation.
2. Revalidate current authority and active target; bin management requires correct active parent, under genuine user/workspace then sorted warehouse/bin controls in one caller session.
3. Apply whole valid candidate atomically. Effective metadata change advances proper public revision/time; fresh semantic no-op preserves material fields/revision/time, stale same-value still conflicts.
4. Do not advance plan intent/settings provenance merely because metadata/control changes; use only applicable controls, not fabricated usage counters.
5. Preserve immutable codes/workspace/parent and saved location snapshots, durable zero balance IDs/revisions/count generations and source/movement records; no stock writer or history re-label cascade.
6. Test nullable clear/omitted/required warehouse-name cases, archived/foreign/wrong-parent and current edit/edit or edit/archive conflicts.
7. Inject after-write failure/control or public revision exhaustion and compare complete relevant state before/after; no cleanup to simulate rollback.
8. Hand exact accepted/no-op/stale response and non-keyed current-state inspection to UI; dirty baselines cannot silently rebase.
9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T006-AC-001 | Permitted material/no-op save | Whole correct metadata save/public revision or fresh unchanged material result, no usage/plan intent churn | AS-017-C04; D30 section 6 | P03-S03-T006-VERIFY-001 |
| P03-S03-T006-AC-002 | Immutable/null/archived/parent cases | Invalid/forbidden/foreign/wrong-parent/archived edits safely reject whole payload; active bin parent rechecked | BR-024; NFR-004 | P03-S03-T006-VERIFY-002 |
| P03-S03-T006-AC-003 | Concurrent/faulted edit | Original review and genuine controls allow legal ordering or complete definite rollback | AS-009-C06 supporting; NFR-005 | P03-S03-T006-VERIFY-003 |
| P03-S03-T006-AC-004 | Historical/freshness facts inspected | No source snapshot/stock/zero-identity/count freshness rewrite or automatic replay | BR-006; D16 section 9; D29/D31 | P03-S03-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T006-VERIFY-001 - Permitted material/no-op save | P03-S03-T006-AC-001; AS-017-C04; D30 section 6 | Real both-target API/DB independent candidate/revision/provenance oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Whole correct metadata save/public revision or fresh unchanged material result, no usage/plan intent churn | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T006-VERIFY-002 - Immutable/null/archived/parent cases | P03-S03-T006-AC-002; BR-024; NFR-004 | One-factor raw input/current hierarchy and exact typed error cases. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Invalid/forbidden/foreign/wrong-parent/archived edits safely reject whole payload; active bin parent rechecked | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T006-VERIFY-003 - Concurrent/faulted edit | P03-S03-T006-AC-003; AS-009-C06 supporting; NFR-005 | Actual separate sessions/edit/archive overlap plus after-material-write failure. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Original review and genuine controls allow legal ordering or complete definite rollback | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T006-VERIFY-004 - Historical/freshness facts inspected | P03-S03-T006-AC-004; BR-006; D16 section 9; D29/D31 | Independent write-set/snapshot vectors/current metadata; full normal posted source/count proof later. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No source snapshot/stock/zero-identity/count freshness rewrite or automatic replay | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T006; P03-S03-T006-AC-001, P03-S03-T006-AC-002, P03-S03-T006-AC-003, P03-S03-T006-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | T007 selectors preserve reviewed recorded facts; T009/T010 share the same eligibility/revision rules and no-op distinction. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T006-AC-001, P03-S03-T006-AC-002, P03-S03-T006-AC-003, P03-S03-T006-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T006 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | T007 selectors preserve reviewed recorded facts; T009/T010 share the same eligibility/revision rules and no-op distinction. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T007

**Implement canonical location select/retain and dependency controls**

- [ ] P03-S03-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Expose trusted same-session warehouse/bin selection and retained-source collaborators with exact active parent/review semantics and no automatic relocation or snapshot refresh.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Expose trusted same-session warehouse/bin selection and retained-source collaborators with exact active parent/review semantics and no automatic relocation or snapshot refresh. | BR-006/024; NFR-005; AS-009-C06 supporting; P03-EXIT-015; V31-11 |
| Exact consumed contracts | D16 sections 6/9/13; D29 section 3.2; D30 section 6; D31 sections 6/14.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | P04-P09 coordinators must consume these exact controls with full required business source/effect/recovery transactions; primitive proof is not full normal-source acceptance. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-006/024; NFR-005; AS-009-C06 supporting; P03-EXIT-015; V31-11 | D16 sections 6/9/13; D29 section 3.2; D30 section 6; D31 sections 6/14.1 | Independent required branches below | P03-S03-T007-AC-001, P03-S03-T007-AC-002, P03-S03-T007-AC-003, P03-S03-T007-AC-004 | P04-P09 coordinators must consume these exact controls with full required business source/effect/recovery transactions; primitive proof is not full normal-source acceptance. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T005](#p03-s03-t005) | Before consuming earned capability | Implement nested bin creation with genuine active-parent admission | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T006](#p03-s03-t006) | Before consuming earned capability | Implement atomic warehouse/bin metadata edits and snapshot preservation | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/warehouses.public.ts, services/resolveWarehouseSelection.ts, resolveBinSelection.ts and canonical repositories | PLANNED | Nonoptional trusted workspace/actor/session/deadline and genuine ordered parent/bin guards | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/unit/locationSelection.test.ts; backend/tests/integration/locationEligibility.test.ts | PLANNED | Independent select/retain/parent/version/snapshot and real controlled caller proof | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact WarehouseSelect/Retain and BinSelect/Retain with canonical IDs; require trusted current context/session/deadline and no nested commit or sessionless fallback.
2. Acquire genuine master eligibility after current user/workspace, in D31 collection/ID order; new bin admission requires correct active parent plus active bin.
3. New select checks original reviewed public revision; winning metadata edit yields MASTER_CHANGED rather than silently selecting newest label or same-code other parent.
4. Retain only exact existing source dependency/snapshot, rechecking owning current lifecycle/parent eligibility; valid permitted dependency removal also touches old masters under owning source rules.
5. Project required immutable location label/snapshot fields only; no raw client snapshot, reparent, redirected placement, balance materialization or stock effect.
6. Changing warehouse in a new intent invalidates incompatible bins; retain mode cannot hide a different/new parent or authorize archived new work.
7. Test current/missing/foreign/archived/wrong-parent/stale/select-versus-retain and old recorded/new current label vectors.
8. Qualify actual same-session edit/archive/guard overlap through explicitly labeled coherent trusted nonstock caller-contract witness or abort-only observation; no temporary production posting/source writer.
9. Assign normal receipt/reservation/transfer/count/materialization/cleanup/removal/archive races and real frozen locations to P04-P09/P12 on the same interface.
10. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T007-AC-001 | Current new location selected | Correct scoped active reviewed warehouse/bin parent accepted, stale/foreign/wrong-parent denied | BR-024; D30 section 6 | P03-S03-T007-VERIFY-001 |
| P03-S03-T007-AC-002 | Saved dependency retained | Only same-source saved labels/relationships retained under current owning rules; no live rename/parent substitution | BR-006; D31 section 14.1 | P03-S03-T007-VERIFY-002 |
| P03-S03-T007-AC-003 | Caller/control overlap | Genuine sorted same-session controls preserve original review and legal ordering/full rollback | AS-009-C06 supporting; V31-11 | P03-S03-T007-VERIFY-003 |
| P03-S03-T007-AC-004 | No source/stock shortcut | No raw snapshot/stock/default location writer or new archived admission; later normal source checks owned explicitly | P03-GATE-010/011; D04 | P03-S03-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T007-VERIFY-001 - Current new location selected | P03-S03-T007-AC-001; BR-024; D30 section 6 | Independent literal ID/revision/parent/snapshot corpus plus actual controlled collaborator. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Correct scoped active reviewed warehouse/bin parent accepted, stale/foreign/wrong-parent denied | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T007-VERIFY-002 - Saved dependency retained | P03-S03-T007-AC-002; BR-006; D31 section 14.1 | Independent old/new name/select/retain/removal vectors and actual metadata edits. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Only same-source saved labels/relationships retained under current owning rules; no live rename/parent substitution | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T007-VERIFY-003 - Caller/control overlap | P03-S03-T007-AC-003; AS-009-C06 supporting; V31-11 | Actual separate caller-contract attempts/pre-gate barriers/after-write faults, declared witness layer. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Genuine sorted same-session controls preserve original review and legal ordering/full rollback | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T007-VERIFY-004 - No source/stock shortcut | P03-S03-T007-AC-004; P03-GATE-010/011; D04 | Actual import/type/write-set review and receiving consumer assertion map. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No raw snapshot/stock/default location writer or new archived admission; later normal source checks owned explicitly | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T007; P03-S03-T007-AC-001, P03-S03-T007-AC-002, P03-S03-T007-AC-003, P03-S03-T007-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | P04-P09 coordinators must consume these exact controls with full required business source/effect/recovery transactions; primitive proof is not full normal-source acceptance. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T007-AC-001, P03-S03-T007-AC-002, P03-S03-T007-AC-003, P03-S03-T007-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T007 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | P04-P09 coordinators must consume these exact controls with full required business source/effect/recovery transactions; primitive proof is not full normal-source acceptance. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T008

**Implement distinct complete bin/warehouse predicates and read-only previews**

- [ ] P03-S03-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Implement all canonical location archive checks with different direct-bin versus whole-warehouse scope, truthful full blocker counts and read-only previews that never grant eligibility.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Implement all canonical location archive checks with different direct-bin versus whole-warehouse scope, truthful full blocker counts and read-only previews that never grant eligibility. | FR-WHS-002; BR-020/024; AS-009-C03/C06 scoped; V31-11/V34-06 |
| Exact consumed contracts | D16 sections 7-10; D17-D22 source/read rules; D29 source/balance/reservation models; D30 section 8; D31 sections 14.1/16.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T009/T010 must repeat these current distinct predicates after genuine controls; full actual stock/source/transit history qualification stays with normal producers. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-020/024; AS-009-C03/C06 scoped; V31-11/V34-06 | D16 sections 7-10; D17-D22 source/read rules; D29 source/balance/reservation models; D30 section 8; D31 sections 14.1/16.1 | Independent required branches below | P03-S03-T008-AC-001, P03-S03-T008-AC-002, P03-S03-T008-AC-003, P03-S03-T008-AC-004, P03-S03-T008-AC-005 | T009/T010 must repeat these current distinct predicates after genuine controls; full actual stock/source/transit history qualification stays with normal producers. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T007](#p03-s03-t007) | Before consuming earned capability | Implement canonical location select/retain and dependency controls | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/checkBinArchiveEligibility.ts, checkWarehouseArchiveEligibility.ts, getBinArchivePreview.ts, getWarehouseArchivePreview.ts | PLANNED | Full distinct predicates and exact ArchivePreview | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Canonical inventory/purchasing/sales/transfers/counts public dependency/read queries | PLANNED early read support if absent | Actual scoped quantity/commitment/nonterminal/child counts in owning modules | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/unit/locationArchivePolicy.test.ts; backend/tests/integration/locationArchivePreview.test.ts | PLANNED | Independent all-category/state/direct-versus-parent/scope/failure/count/no-effect oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. For a bin, query all products' physical H/R and active unmatched reservations plus actual direct saved bin allocations/references/counts under exact canonical source states.
2. Do not treat unallocated warehouse-only PO or destination transfer as referencing every bin; do not invent pending receipt records. Future placements must still select active eligible bins.
3. For warehouse, query all child bins for active status and every product/bin stock/commitment including inconsistent archived-child data; all children must already be legitimately archived.
4. Include receiving PO draft/issued/partiallyReceived/positive incoming, SO draft/confirmed/picked/active commitments, source OR destination transfer draft/inTransit and count draft/reviewed anywhere in parent scope.
5. Zero available with H/R nonzero, hidden product/page, source-zero unresolved transit and mismatched commitment/relationship cannot clear archive. Required query/integrity failure denies safely.
6. Terminal history/posted zero-variance counts/durable zero identities alone do not block or get deleted; no auto-cancel/close/transfer/count cleanup.
7. Implement actual narrow canonical public queries with trusted read/session/deadline context; avoid sibling model imports, cached UI scans, static empty success and unbounded dependency dumps.
8. Expose exact warehouse/nested-bin GET archive-preview under one bounded primary observation, no user/workspace/master/session/balance write or reservation/lease.
9. Return all applicable exact categories/counts, safe TargetRef examples/truncation within maximum 10 groups/25 examples total. Product/location filters and visible pages cannot narrow final eligibility.
10. Test independent complete state/predicate/query-expression corpus and actual available coherent nonstock witnesses/empty/foreign/read-failure cases; real nonzero/reserved/transit/posted-history proof through normal P04-P09/P12 later.
11. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T008-AC-001 | Direct bin evaluated | Every actual bin H/R/commitment/direct-reference/count blocks, warehouse-only unassigned work does not blanket-block unused bins | AS-009-C03; D16 section 7 | P03-S03-T008-VERIFY-001 |
| P03-S03-T008-AC-002 | Whole warehouse evaluated | Active children and all broader stock/nonterminal/incoming/both-leg transfer/count predicates checked across full scope | AS-009-C03; D16 section 8 | P03-S03-T008-VERIFY-002 |
| P03-S03-T008-AC-003 | Zero/terminal/inconsistent state differs | Zero A not clearance; terminal/zero history alone allowed; required read/relationship/reservation failure never eligible | BR-020/024; NFR-007 | P03-S03-T008-VERIFY-003 |
| P03-S03-T008-AC-004 | Preview/count bounds observed | Exact read-only DTO retains every true category/count, global example bound/truncation and safe links | D30 ArchivePreview; D31 section 16.1 | P03-S03-T008-VERIFY-004 |
| P03-S03-T008-AC-005 | Canonical dependency boundary reviewed | Actual scoped source queries, no stub/duplicate model/preview lease, later normal producers share controls | P03-GATE-008/009/010; D04 | P03-S03-T008-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T008-VERIFY-001 - Direct bin evaluated | P03-S03-T008-AC-001; AS-009-C03; D16 section 7 | Independent per-factor canonical query/policy vectors and actual available coherent metadata; normal physical proof later. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Every actual bin H/R/commitment/direct-reference/count blocks, warehouse-only unassigned work does not blanket-block unused bins | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T008-VERIFY-002 - Whole warehouse evaluated | P03-S03-T008-AC-002; AS-009-C03; D16 section 8 | Independent each source/state/child/hidden-page/product/archived-child matrix, actual canonical query code. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Active children and all broader stock/nonterminal/incoming/both-leg transfer/count predicates checked across full scope | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T008-VERIFY-003 - Zero/terminal/inconsistent state differs | P03-S03-T008-AC-003; BR-020/024; NFR-007 | Actual read-failure/empty/coherent witness checks plus labeled independent quantity/integrity vectors. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Zero A not clearance; terminal/zero history alone allowed; required read/relationship/reservation failure never eligible | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T008-VERIFY-004 - Preview/count bounds observed | P03-S03-T008-AC-004; D30 ArchivePreview; D31 section 16.1 | Actual GET/HEAD/OPTIONS/foreign/missing and relevant no-effect state; over-page counts/foreign-canary corpus. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact read-only DTO retains every true category/count, global example bound/truncation and safe links | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T008-VERIFY-005 - Canonical dependency boundary reviewed | P03-S03-T008-AC-005; P03-GATE-008/009/010; D04 | Actual import/session/query/read-write review and receiving assertion map. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual scoped source queries, no stub/duplicate model/preview lease, later normal producers share controls | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T008; P03-S03-T008-AC-001, P03-S03-T008-AC-002, P03-S03-T008-AC-003, P03-S03-T008-AC-004, P03-S03-T008-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | T009/T010 must repeat these current distinct predicates after genuine controls; full actual stock/source/transit history qualification stays with normal producers. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T008-AC-001, P03-S03-T008-AC-002, P03-S03-T008-AC-003, P03-S03-T008-AC-004, P03-S03-T008-AC-005 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T008 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | T009/T010 must repeat these current distinct predicates after genuine controls; full actual stock/source/transit history qualification stays with normal producers. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T009

**Implement atomic bin archive and retained parent-scoped history**

- [ ] P03-S03-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Archive an eligible bin atomically under correct parent/revision and direct dependency checks, preserving code/zero/history facts without freeing a warehouse slot or moving goods.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Archive an eligible bin atomically under correct parent/revision and direct dependency checks, preserving code/zero/history facts without freeing a warehouse slot or moving goods. | FR-WHS-002; BR-020/022/024/025; AS-009-C03/C06 scoped; V31-11 |
| Exact consumed contracts | D16 sections 7/9/11; D29 archive/zero identity; D30 sections 6/8; D31 sections 4/6/14.1/15 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T010 may archive parent only after all children legitimately archived plus every broader blocker cleared; T013 displays real retained bin outcomes. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-020/022/024/025; AS-009-C03/C06 scoped; V31-11 | D16 sections 7/9/11; D29 archive/zero identity; D30 sections 6/8; D31 sections 4/6/14.1/15 | Independent required branches below | P03-S03-T009-AC-001, P03-S03-T009-AC-002, P03-S03-T009-AC-003, P03-S03-T009-AC-004 | T010 may archive parent only after all children legitimately archived plus every broader blocker cleared; T013 displays real retained bin outcomes. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T005](#p03-s03-t005) | Before consuming earned capability | Implement nested bin creation with genuine active-parent admission | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T006](#p03-s03-t006) | Before consuming earned capability | Implement atomic warehouse/bin metadata edits and snapshot preservation | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T007](#p03-s03-t007) | Before consuming earned capability | Implement canonical location select/retain and dependency controls | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T008](#p03-s03-t008) | Before consuming earned capability | Implement distinct complete bin/warehouse predicates and read-only previews | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/archiveBin.ts, nested routes/controller and canonical parent/bin repositories/public guard | PLANNED | Exact Expected non-keyed current-authority/fence/predicate/status action | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/binArchive.test.ts, locationArchiveConcurrency.test.ts | PLANNED | Real current writer/preview-stale/fault/repeat/retention assertions | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact Expected/current security/nested parent and non-keyed contract; no mandatory reason, force/delete/restore or arbitrary status/stock patch.
2. Within bounded runner acquire current user/workspace then required sorted parent/bin genuine eligibility controls, preserve original reviewed revision and exact current lifecycle/parent classification.
3. For a new active-bin archive require active correct parent and re-evaluate T008 full direct-bin predicates in the same session after controls; discard preview/preloaded/filtered authority.
4. Commit only required bin archive/material revision/provenance and controls; retain code/parent/IDs/source/history/durable zero facts. Bin archive frees no warehouse capacity.
5. Apply D30 fresh already-archived changed:false versus stale conflict without material time/revision/archive-provenance churn; correct parent scope remains mandatory and no history read becomes new admission.
6. Definite blocker/fault/zero-match aborts all tentative material/control work. Never relocate stock, release reservations, delete balance/history or post adjustment to satisfy predicate.
7. Qualify actual edit/archive/canonical caller-guard overlap and preview-then-state-change using separate attempts; normal stock/reservation/count/transfer admission races extend same code later.
8. Test archived code retention/active selector exclusion, readable parent-scoped history, no-op/stale/key/method rejection, after-write abort and separate response-loss/current state inspection.
9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T009-AC-001 | Clear bin archived | Atomic correct-parent archived identity/provenance and unchanged warehouse usage/stock/history facts | AS-009-C03; D16 section 7 | P03-S03-T009-VERIFY-001 |
| P03-S03-T009-AC-002 | Preview/direct reference changes | Final same-session full predicate/current revision rejects or orders with genuine current writer | AS-009-C06 scoped; V31-11 | P03-S03-T009-VERIFY-002 |
| P03-S03-T009-AC-003 | Repeated/stale/foreign/forbidden | Exact current changed:false or stale/scope/security denial; code reserved, no reason/restore/delete/parent bypass | D30 section 8; BR-024/025 | P03-S03-T009-VERIFY-003 |
| P03-S03-T009-AC-004 | Fault/unknown outcome | Definite after-write abort complete; uncertain delivery remains inspected current identity, no clone or prior-no-effect inference | NFR-005/008; D31 | P03-S03-T009-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T009-VERIFY-001 - Clear bin archived | P03-S03-T009-AC-001; AS-009-C03; D16 section 7 | Real constrained API/replica full relevant state; actual durable posted history later. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Atomic correct-parent archived identity/provenance and unchanged warehouse usage/stock/history facts | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T009-VERIFY-002 - Preview/direct reference changes | P03-S03-T009-AC-002; AS-009-C06 scoped; V31-11 | Real preview/interleaved metadata/coherent caller witness and pre-gate barriers. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Final same-session full predicate/current revision rejects or orders with genuine current writer | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T009-VERIFY-003 - Repeated/stale/foreign/forbidden | P03-S03-T009-AC-003; D30 section 8; BR-024/025 | Actual nested API/current/stale/repeat/foreign/wrong-parent/header/method and retained-code cases. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact current changed:false or stale/scope/security denial; code reserved, no reason/restore/delete/parent bypass | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T009-VERIFY-004 - Fault/unknown outcome | P03-S03-T009-AC-004; NFR-005/008; D31 | Real after-bin-write fault and separate commit-response-loss/current read. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Definite after-write abort complete; uncertain delivery remains inspected current identity, no clone or prior-no-effect inference | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T009; P03-S03-T009-AC-001, P03-S03-T009-AC-002, P03-S03-T009-AC-003, P03-S03-T009-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | T010 may archive parent only after all children legitimately archived plus every broader blocker cleared; T013 displays real retained bin outcomes. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T009-AC-001, P03-S03-T009-AC-002, P03-S03-T009-AC-003, P03-S03-T009-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T009 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | T010 may archive parent only after all children legitimately archived plus every broader blocker cleared; T013 displays real retained bin outcomes. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T010

**Implement atomic warehouse archive with plan/usage coordination**

- [ ] P03-S03-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Archive only a wholly clear warehouse with already archived children, atomically release its active slot and preserve all identity/history under the same real plan-change control boundary.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Archive only a wholly clear warehouse with already archived children, atomically release its active slot and preserve all identity/history under the same real plan-change control boundary. | FR-WHS-002; BR-020/022/024/026/027; AS-009-C03/C06; AS-011-C05; AS-012 scoped; V31-11/V31-12 |
| Exact consumed contracts | D16 sections 4/8-9/11; D24 sections 4-8; D29 section 6.3; D30 section 8; D31 sections 6/14.1/14.3/15 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | Real location capacity/plan service integration earned here feeds P04/P08; full transfer/CSV/billing/public/host acceptance remains explicitly later. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-020/022/024/026/027; AS-009-C03/C06; AS-011-C05; AS-012 scoped; V31-11/V31-12 | D16 sections 4/8-9/11; D24 sections 4-8; D29 section 6.3; D30 section 8; D31 sections 6/14.1/14.3/15 | Independent required branches below | P03-S03-T010-AC-001, P03-S03-T010-AC-002, P03-S03-T010-AC-003, P03-S03-T010-AC-004, P03-S03-T010-AC-005 | Real location capacity/plan service integration earned here feeds P04/P08; full transfer/CSV/billing/public/host acceptance remains explicitly later. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T006](#p03-s03-t006) | Before consuming earned capability | Implement atomic warehouse/bin metadata edits and snapshot preservation | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T007](#p03-s03-t007) | Before consuming earned capability | Implement canonical location select/retain and dependency controls | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T008](#p03-s03-t008) | Before consuming earned capability | Implement distinct complete bin/warehouse predicates and read-only previews | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T009](#p03-s03-t009) | Before consuming earned capability | Implement atomic bin archive and retained parent-scoped history | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/archiveWarehouse.ts, canonical routes/controller/repositories and current workspace plan public collaborator | PLANNED | Genuine workspace planControlRevision plus warehouse/applicable master controls and complete current predicates | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/warehouseArchive.test.ts, warehousePlanConcurrency.test.ts, locationParentConcurrency.test.ts | PLANNED | Actual child/create/plan/archive/current revision/fault/usage/retention oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact Expected/current protected context and non-keyed policy; do not create force/cascade/activation/cleanup/reason endpoints.
2. Acquire genuine current-user/workspace eligibility and planControlRevision before authoritative plan/usage and predicates, then required sorted master controls in same bounded caller session.
3. Recheck original warehouse revision and T008 entire parent/child/products/commitments/PO/SO/source-destination transfer/count scope; active children or read/integrity failure block even if UI is empty.
4. Persist eligible warehouse archive/material revision/actor/time and controls atomically; canonical active count changes from status, no persisted counter or plan/public settings revision/provenance fabrication.
5. Allow legitimately clear last warehouse to archive to zero setup on either plan; that is not an effective Pro-to-Starter downgrade, which separately requires exactly one/no unfinished transfers.
6. Preserve all child/bin/code/balance/source/movement/count identities/history; never bulk-archive children, erase source-zero transit, shift goods or reset freshness.
7. Apply fresh already-archived material no-op/stale rules exactly; no slot released twice, no material provenance churn, no new stock effect.
8. Exercise actual warehouse archive versus child creation/current edit and P02 effective plan change both legal orders, including archive from one to zero versus downgrade and clear two-to-one versus downgrade.
9. Use reachable clean metadata/normal services; unfinished-transfer-only anomaly is a labeled policy test, never illegal warehouse archive. Actual transfer completion/history/result lookup races stay P08/P11/P12.
10. Prove after-real-archive-write rollback and actual response-loss/current status/usage/blocker inspection without treating later plan/auth/stale denial as earlier failure.
11. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T010-AC-001 | Whole clear warehouse archived | Atomic retained identity and canonical slot release only after all children/broader blockers clear | AS-009-C03; D16 section 8 | P03-S03-T010-VERIFY-001 |
| P03-S03-T010-AC-002 | Child/current source wins | Parent final recheck sees blocker or child/new admission denied after parent win, no active orphan/cascade | AS-009-C06; V31-11 | P03-S03-T010-VERIFY-002 |
| P03-S03-T010-AC-003 | Plan/usage ordering varies | Genuine shared plan controls yield legal canonical usage/plan, exact-one downgrade and zero setup distinction | AS-011-C05; AS-012 scoped; V31-12 | P03-S03-T010-VERIFY-003 |
| P03-S03-T010-AC-004 | Fresh repeat/stale/fault | Exact changed:false/current material no-op or typed conflict; failure leaves archive/usage/control whole and history intact | D30 section 8; NFR-005 | P03-S03-T010-VERIFY-004 |
| P03-S03-T010-AC-005 | Retained/downgraded/unknown read | Archived hierarchy remains readable after legal plan change; uncertain archive uses current reads, no automatic cleanup/replay | BR-027; NFR-008 | P03-S03-T010-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T010-VERIFY-001 - Whole clear warehouse archived | P03-S03-T010-AC-001; AS-009-C03; D16 section 8 | Real archive/API/DB child/usage/provenance oracle and independent full predicate vectors. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Atomic retained identity and canonical slot release only after all children/broader blockers clear | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T010-VERIFY-002 - Child/current source wins | P03-S03-T010-AC-002; AS-009-C06; V31-11 | Actual child-create/edit/archive/guard ordering and canonical query proof. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Parent final recheck sees blocker or child/new admission denied after parent win, no active orphan/cascade | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T010-VERIFY-003 - Plan/usage ordering varies | P03-S03-T010-AC-003; AS-011-C05; AS-012 scoped; V31-12 | Actual P02 plan command versus archive/create, independent count/plan revision/provenance oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Genuine shared plan controls yield legal canonical usage/plan, exact-one downgrade and zero setup distinction | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T010-VERIFY-004 - Fresh repeat/stale/fault | P03-S03-T010-AC-004; D30 section 8; NFR-005 | Actual repeat/stale/after-write fault and raw relevant before/after state. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact changed:false/current material no-op or typed conflict; failure leaves archive/usage/control whole and history intact | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T010-VERIFY-005 - Retained/downgraded/unknown read | P03-S03-T010-AC-005; BR-027; NFR-008 | Actual metadata archive/downgrade/read and response suppression; full transfer/accepted-result branch later. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Archived hierarchy remains readable after legal plan change; uncertain archive uses current reads, no automatic cleanup/replay | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T010; P03-S03-T010-AC-001, P03-S03-T010-AC-002, P03-S03-T010-AC-003, P03-S03-T010-AC-004, P03-S03-T010-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | Real location capacity/plan service integration earned here feeds P04/P08; full transfer/CSV/billing/public/host acceptance remains explicitly later. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T010-AC-001, P03-S03-T010-AC-002, P03-S03-T010-AC-003, P03-S03-T010-AC-004, P03-S03-T010-AC-005 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T010 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | Real location capacity/plan service integration earned here feeds P04/P08; full transfer/CSV/billing/public/host acceptance remains explicitly later. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T011

**Implement canonical warehouse/bin stock and movement read composition**

- [ ] P03-S03-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations`; canonical read implementation `f5f95a2` (defect fixes `0ab1c69`, tests/UI `5a8ed6f`); merged to `main` at `fca208d` |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate automated observations in `EV-P03-EXIT-20261209T072000Z-r01` are supporting only |
| Execution/evidence | Implementation commit `f5f95a2`; aggregate automated run `Evidence/P03/P03-EXIT/20261209T072000Z-r01` (not bound to these VERIFY rows) |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** related master CRUD code exists, but the full canonical stock/movement or contact-related order/shipment read composition was not found in the inspected service/routes/pages. This task remains NOT STARTED. Implement its real scoped read producer; do not infer zero/empty/success from an absent endpoint or substitute unrelated archive predicates. Every AC/VERIFY remains open.

#### 1. Objective and scope

Provide actual finite canonical inventory/movement queries for location detail with correct parent scope, per-product units, known-zero/empty/error distinction and full matching counts.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Provide actual finite canonical inventory/movement queries for location detail with correct parent scope, per-product units, known-zero/empty/error distinction and full matching counts. | FR-WHS-002; BR-001/002; NFR-003/007; AS-017-C04/C06 supporting; V31-13 |
| Exact consumed contracts | D16 sections 6/10; D14 section 7; D17/D23; D29 balances/movements; D30 sections 5/12; D31 section 16.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T012 uses real location detail reads; P04-P10/P12 own actual populated balance/commitment/transit/movement/report integration, not duplicated read implementations. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-001/002; NFR-003/007; AS-017-C04/C06 supporting; V31-13 | D16 sections 6/10; D14 section 7; D17/D23; D29 balances/movements; D30 sections 5/12; D31 section 16.1 | Independent required branches below | P03-S03-T011-AC-001, P03-S03-T011-AC-002, P03-S03-T011-AC-003, P03-S03-T011-AC-004 | T012 uses real location detail reads; P04-P10/P12 own actual populated balance/commitment/transit/movement/report integration, not duplicated read implementations. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/inventory.public.ts, inventory.routes.ts/controller/mapper and actual canonical read repositories/services/listInventory.ts, listMovements.ts, getMovement.ts | PLANNED/reuse actual S01 read support if present | Exact exposed D30 inventory/movement contracts without duplicate model | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Warehouse/bin detail composition and narrow product/location/source public read dependencies | PLANNED | Trusted stable IDs/parent/context filters, no unbounded stock arrays on location DTO | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/locationStockContext.test.ts; independent inventory-query/projection/policy tests | PLANNED | Actual empty/known-zero/metadata/scope/error oracle; populated normal stock/history later | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse actual S01/current inventory read implementation when available; implement missing necessary actual queries in inventory owner with full exact finite D30 DTO/query/method/error contract if exposed.
2. Require authorized product/location/parent relationships; correct warehouse/bin filter cannot silently fall back to All. No top-level arbitrary bin API or second location balance store.
3. Successful active missing rows derive exact warehouseZero/binZero null balance identities/revisions/display keys only after all required queries succeed; no default bin/GET balance insertion.
4. Zero warehouses/zero bins/no products/no matches and failed stock/history/usage are distinct setup/read states; archived history has no derived archive zeros and unexpected archived nonzero H/R is DATA_INTEGRITY.
5. Return H/R/A per product/unit and full matching visible-group totals/counts before pagination in one bounded primary observation; no mixed-unit grand sum or page-derived eligibility.
6. Compute lowStock on full active product/warehouse available<=threshold before bin narrowing; keep warehouse-wide incoming/inbound/outbound transit separate, no per-bin unallocated expectation or double addition.
7. Map exact movement/history/recorded source/location labels and safe filtered links, workspace-local posting-date query; no generated movement for metadata/reservation/picking/zero-count completion.
8. Test actual no-warehouse/binless/no-product/coherent known-zero/scope/filter/read-failure/no-effect paths and independent row/group/count/date/threshold/archived-query vectors without fake accepted history.
9. Where actual product facts are consumed, verify that exact public interface/fixture capability at that point; do not add blanket product CRUD or successful future posting entry dependency.
10. Hand populated nonzero/reserved/incoming/transit/posted movement/frozen locations to normal P04-P10/P12 services, reusing these same read owners.
11. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T011-AC-001 | Actual location read succeeds | Correct finite scoped rows/known-zero/setup and real/null identity, no materialization or fake balance | FR-WHS-002; D30 section 12 | P03-S03-T011-VERIFY-001 |
| P03-S03-T011-AC-002 | Filter/count/unit/threshold applied | Full matching visible-group totals and counts, per-product units, warehouse threshold and separate incoming/transit before bin narrowing | AS-017-C06 supporting; D14/D30 | P03-S03-T011-VERIFY-002 |
| P03-S03-T011-AC-003 | Archived/foreign/failed query | Scope/parent/integrity/unavailable not empty/zero/clearance; archived nonzero not hidden | NFR-003/007; D30/D31 | P03-S03-T011-VERIFY-003 |
| P03-S03-T011-AC-004 | Movement/source context used | Actual bounded canonical reads and recorded-versus-current labels/links without extra endpoint or synthesized stock effect | D16 section 6; D17/D30 | P03-S03-T011-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T011-VERIFY-001 - Actual location read succeeds | P03-S03-T011-AC-001; FR-WHS-002; D30 section 12 | Actual isolated canonical queries/DB/API with independent metadata/ID/read-effect oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Correct finite scoped rows/known-zero/setup and real/null identity, no materialization or fake balance | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T011-VERIFY-002 - Filter/count/unit/threshold applied | P03-S03-T011-AC-002; AS-017-C06 supporting; D14/D30 | Independent exact query-expression/projection/boundary vectors and actual available metadata. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Full matching visible-group totals and counts, per-product units, warehouse threshold and separate incoming/transit before bin narrowing | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T011-VERIFY-003 - Archived/foreign/failed query | P03-S03-T011-AC-003; NFR-003/007; D30/D31 | Real required-query failure/current scope checks plus labeled integrity vectors. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Scope/parent/integrity/unavailable not empty/zero/clearance; archived nonzero not hidden | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T011-VERIFY-004 - Movement/source context used | P03-S03-T011-AC-004; D16 section 6; D17/D30 | Actual empty/history-query code and independent mapper/date/source vectors; full posted proof later. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual bounded canonical reads and recorded-versus-current labels/links without extra endpoint or synthesized stock effect | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T011; P03-S03-T011-AC-001, P03-S03-T011-AC-002, P03-S03-T011-AC-003, P03-S03-T011-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | T012 uses real location detail reads; P04-P10/P12 own actual populated balance/commitment/transit/movement/report integration, not duplicated read implementations. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T011-AC-001, P03-S03-T011-AC-002, P03-S03-T011-AC-003, P03-S03-T011-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T011 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | T012 uses real location detail reads; P04-P10/P12 own actual populated balance/commitment/transit/movement/report integration, not duplicated read implementations. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T012

**Build real warehouse/bin routes, forms, usage and stock context**

- [ ] P03-S03-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Deliver actual seven protected location screens, parent-scoped bin list/detail, exact metadata forms and truthful capacity/stock/setup states using shared P02 components.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Deliver actual seven protected location screens, parent-scoped bin list/detail, exact metadata forms and truthful capacity/stock/setup states using shared P02 components. | FR-WHS-001/002; FR-APP-001/002; NFR-006/007/008; AS-017-C04/C07/C08/C09 |
| Exact consumed contracts | D16 section 12; D07; D26/D27; D28 sections 5-6/8.3; D30 locations/inventory | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T013 supplies deliberate archive/blocker and uncertain outcome consumers; full inventory/movement/report pages remain their owning phases. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001/002; FR-APP-001/002; NFR-006/007/008; AS-017-C04/C07/C08/C09 | D16 section 12; D07; D26/D27; D28 sections 5-6/8.3; D30 locations/inventory | Independent required branches below | P03-S03-T012-AC-001, P03-S03-T012-AC-002, P03-S03-T012-AC-003, P03-S03-T012-AC-004 | T013 supplies deliberate archive/blocker and uncertain outcome consumers; full inventory/movement/report pages remain their owning phases. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T005](#p03-s03-t005) | Before consuming earned capability | Implement nested bin creation with genuine active-parent admission | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T006](#p03-s03-t006) | Before consuming earned capability | Implement atomic warehouse/bin metadata edits and snapshot preservation | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T007](#p03-s03-t007) | Before consuming earned capability | Implement canonical location select/retain and dependency controls | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T011](#p03-s03-t011) | Before consuming earned capability | Implement canonical warehouse/bin stock and movement read composition | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/warehouses/api.ts, queryKeys.ts, queries.ts, forms/WarehouseForm.tsx, BinForm.tsx, components/WarehousesTable.tsx, BinsTable.tsx, WarehouseDetail.tsx, BinDetail.tsx | PLANNED | Typed exact API/query/form/read consumers in one location feature | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| frontend/src/pages/warehouses/WarehousesPage.tsx, WarehouseCreatePage.tsx, WarehouseDetailPage.tsx, WarehouseEditPage.tsx, BinCreatePage.tsx, BinDetailPage.tsx, BinEditPage.tsx; actual router | PLANNED | Thin D28 route wrappers, no standalone bins administration | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| frontend/tests/warehouses/LocationForms.test.tsx; tests/e2e/locations.spec.ts | PLANNED | Actual backend/identity/URL/usage/dirty/parent/setup/error/stock-read assertions | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact D28 /app/warehouses list/new/:warehouseId/edit and nested bins new/:binId/edit routes under Inventory, reusing real auth/query/transport/tokens/table/form primitives.
2. List warehouse code/name/state and actual active usage/cap, detail parent/bin code context and bounded bin list; q/state/page/sort URL/reset/back-forward and 300 ms IME-safe search use exact scopes.
3. New warehouse reviews canonical immutable code/name/nullable description/current capacity; new bin fixes parent by path and reviews canonical code/optional name/description. No default bin/opening stock/activation/parent selector.
4. Edit displays immutable code/parent and submits only permitted metadata/original revision; blank optional deliberate null, required warehouse name cannot clear; dirty refetch never changes baseline.
5. Render actual T011 H/R/A/unit/context/filtered history and independent list/stock read states; setup zero warehouses/binless/no products and read failure never imply free capacity or archive eligibility.
6. At cap show current authoritative usage/plan/billing explanation; bins still allowed under active parent, Starter not logged out or denied ordinary reads. Failed usage remains unavailable.
7. Prevent duplicate local submission and automatic mutation retry; known acceptance resets exact DTO/current-scope invalidation for lists/details/selectors/current implemented inventory/product/usage/billing views.
8. Do not mutate saved source snapshots/dirty forms or optimistically stock/status-clear. Changing a parent context visibly retires incompatible bins, queries and late callbacks; no same-code substitution.
9. Actual accepted save survives refresh failure; T013 completes non-keyed unknown and archive dialogs. Run real API/browser/request/DB cases; no mock backend as completed flow.
10. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T012-AC-001 | All routes/context navigated | Actual seven protected screens, fixed parent/unambiguous bin labels and correct scoped URL/history/read links | AS-017-C04/C07; D28 | P03-S03-T012-VERIFY-001 |
| P03-S03-T012-AC-002 | Create/edit payload accepted/rejected | Exact canonical/nullable/immutable/revision behavior, no stock/activation/default-bin input or invalid partial save | FR-WHS-001; AS-017-C04 | P03-S03-T012-VERIFY-002 |
| P03-S03-T012-AC-003 | Usage/setup/read states vary | Real plan cap/active usage and binless/zero/no matches/H/R/A/error distinguished; bins not warehouse slots | AS-011 scoped; NFR-007 | P03-S03-T012-VERIFY-003 |
| P03-S03-T012-AC-004 | Dirty/accepted/scope lifecycle | Original review preserved; accepted-refresh warning distinct and old parent/private callbacks cannot overwrite new context | AS-017-C07/C08; AS-010-C05 | P03-S03-T012-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T012-VERIFY-001 - All routes/context navigated | P03-S03-T012-AC-001; AS-017-C04/C07; D28 | Real isolated browser/API IDs/parent/filter/sort/back-forward and direct/reload GET-no-effect oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual seven protected screens, fixed parent/unambiguous bin labels and correct scoped URL/history/read links | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T012-VERIFY-002 - Create/edit payload accepted/rejected | P03-S03-T012-AC-002; FR-WHS-001; AS-017-C04 | Actual both-target forms/API/DB and scalar/foreign/archived/stale cases. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact canonical/nullable/immutable/revision behavior, no stock/activation/default-bin input or invalid partial save | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T012-VERIFY-003 - Usage/setup/read states vary | P03-S03-T012-AC-003; AS-011 scoped; NFR-007 | Actual guarded plan/create/archive and canonical stock/usage query failure with independent results. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Real plan cap/active usage and binless/zero/no matches/H/R/A/error distinguished; bins not warehouse slots | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T012-VERIFY-004 - Dirty/accepted/scope lifecycle | P03-S03-T012-AC-004; AS-017-C07/C08; AS-010-C05 | Actual refetch/edit/delay/response/family-parent/access epoch request and state assertions. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Original review preserved; accepted-refresh warning distinct and old parent/private callbacks cannot overwrite new context | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T012; P03-S03-T012-AC-001, P03-S03-T012-AC-002, P03-S03-T012-AC-003, P03-S03-T012-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | T013 supplies deliberate archive/blocker and uncertain outcome consumers; full inventory/movement/report pages remain their owning phases. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T012-AC-001, P03-S03-T012-AC-002, P03-S03-T012-AC-003, P03-S03-T012-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T012 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | T013 supplies deliberate archive/blocker and uncertain outcome consumers; full inventory/movement/report pages remain their owning phases. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T013

**Build distinct archive dialogs and honest location outcome recovery**

- [ ] P03-S03-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Connect actual bin/warehouse preview/final archive and non-keyed create/edit/archive outcomes, preserving current blockers, retained history and identity/usage uncertainty.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Connect actual bin/warehouse preview/final archive and non-keyed create/edit/archive outcomes, preserving current blockers, retained history and identity/usage uncertainty. | FR-WHS-002; NFR-006/008/014; AS-009-C03; AS-017-C04/C07/C08/C09 |
| Exact consumed contracts | D16 sections 7-8/11-12; D07/D13; D27 dialogs/outcomes; D28 locations; D30 section 8 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | Current nonphysical location outcome only; no automatic transfer/count/balance repair, stock ledger/journal or replacement-code intent. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; NFR-006/008/014; AS-009-C03; AS-017-C04/C07/C08/C09 | D16 sections 7-8/11-12; D07/D13; D27 dialogs/outcomes; D28 locations; D30 section 8 | Independent required branches below | P03-S03-T013-AC-001, P03-S03-T013-AC-002, P03-S03-T013-AC-003, P03-S03-T013-AC-004 | Current nonphysical location outcome only; no automatic transfer/count/balance repair, stock ledger/journal or replacement-code intent. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T008](#p03-s03-t008) | Before consuming earned capability | Implement distinct complete bin/warehouse predicates and read-only previews | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T009](#p03-s03-t009) | Before consuming earned capability | Implement atomic bin archive and retained parent-scoped history | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T010](#p03-s03-t010) | Before consuming earned capability | Implement atomic warehouse archive with plan/usage coordination | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T012](#p03-s03-t012) | Before consuming earned capability | Build real warehouse/bin routes, forms, usage and stock context | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/warehouses/components/ArchiveBinDialog.tsx, ArchiveWarehouseDialog.tsx and actual shared outcome hooks/list/detail consumers | PLANNED | Correct target/parent/revision, all safe blocker groups/counts and actual result | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| frontend/tests/warehouses/LocationArchiveDialog.test.tsx; tests/e2e/locationArchive.spec.ts, locationOutcomes.spec.ts | PLANNED | Real backend preview/final/response-loss/accepted-refresh/access/focus checks | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Show controlled confirmation identifying warehouse/bin parent/code and retained-history effect; query actual read-only preview and all applicable category/count/example/truncation links.
2. Warehouse dialog includes active-child and broad warehouse blockers; bin dialog describes only direct applicable blockers. No generic zero A/empty-page clearance, force/archive-all/cleanup/reason command.
3. Failed/pending/stale/blocked/current-eligible/already-archived states stay distinct; final actual Expected uses original reviewed target revision and current security, not preview token or silent rebase.
4. Apply authoritative archived/current no-op response without optimistic stock/history removal; warehouse archive refreshes actual usage, bin archive must not claim a freed slot.
5. Use route-lived nonphysical outcome owner and accessible reachable Close view while pending/unknown; navigation/abort does not undo an admitted transaction.
6. After uncertain create inspect canonical code under exact workspace/parent and current record/usage/provenance; existence alone not proof original request, no automatic retry/alternate-code clone/other-parent create.
7. After uncertain edit/archive read current target/revision/status/usage/blockers before deliberate next intent; later plan/auth/stale error cannot settle prior unknown.
8. Keep known accepted action accepted when refetch fails, retry reads only; retire old private/demo/parent epochs/callbacks/toasts/navigation and persist no stock/form/private payload.
9. Run actual preview-then-state-change/current recheck, child blocked/clear/repeat/stale/read-error/commit-response-loss/refresh-failed/dialog/keyboard/scope cases.
10. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T013-AC-001 | Distinct target preview/dialog | Correct parent/code/effect/full safe blockers and no error/page/zero A-as-eligible or force/cleanup/reason loophole | AS-009-C03; D30 section 8 | P03-S03-T013-VERIFY-001 |
| P03-S03-T013-AC-002 | Final/repeat/current state | Original review rechecked server-side; archived/no-op/conflict and actual warehouse-versus-bin usage effect correct | AS-017-C04/C08; D31 section 14.1 | P03-S03-T013-VERIFY-002 |
| P03-S03-T013-AC-003 | Uncertain non-keyed command | Current scoped identity/state inspected; no clone/key/retry/cleanup or later-error previous-no-effect claim | NFR-008; D16 section 11 | P03-S03-T013-VERIFY-003 |
| P03-S03-T013-AC-004 | Accepted/close/retirement | Accepted-refresh warning separate, route-lived reachable outcome/focus and no retired private/storage leak | AS-017-C07/C08/C09; AS-010-C05 | P03-S03-T013-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T013-VERIFY-001 - Distinct target preview/dialog | P03-S03-T013-AC-001; AS-009-C03; D30 section 8 | Actual bin/warehouse API/browser with independent group/count/link/no-effect oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Correct parent/code/effect/full safe blockers and no error/page/zero A-as-eligible or force/cleanup/reason loophole | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T013-VERIFY-002 - Final/repeat/current state | P03-S03-T013-AC-002; AS-017-C04/C08; D31 section 14.1 | Actual preview/interleaved writer/final and persisted target/usage observations. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Original review rechecked server-side; archived/no-op/conflict and actual warehouse-versus-bin usage effect correct | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T013-VERIFY-003 - Uncertain non-keyed command | P03-S03-T013-AC-003; NFR-008; D16 section 11 | Actual commit/response suppression and independent request count/current DB/API results. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Current scoped identity/state inspected; no clone/key/retry/cleanup or later-error previous-no-effect claim | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T013-VERIFY-004 - Accepted/close/retirement | P03-S03-T013-AC-004; AS-017-C07/C08/C09; AS-010-C05 | Actual browser navigation/refetch/epoch/keyboard plus storage/log/privacy review. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Accepted-refresh warning separate, route-lived reachable outcome/focus and no retired private/storage leak | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T013; P03-S03-T013-AC-001, P03-S03-T013-AC-002, P03-S03-T013-AC-003, P03-S03-T013-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | Current nonphysical location outcome only; no automatic transfer/count/balance repair, stock ledger/journal or replacement-code intent. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T013-AC-001, P03-S03-T013-AC-002, P03-S03-T013-AC-003, P03-S03-T013-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T013 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | Current nonphysical location outcome only; no automatic transfer/count/balance repair, stock ledger/journal or replacement-code intent. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T014

**Qualify real capacity, hierarchy, archive, read and accessible UI invariants**

- [ ] P03-S03-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Run required independent current contract/API/real-replica/slot-plan-parent/archive/fault/browser/AT checks, fixing introduced defects while keeping later normal-source/populated/native-host proof explicit.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Run required independent current contract/API/real-replica/slot-plan-parent/archive/fault/browser/AT checks, fixing introduced defects while keeping later normal-source/populated/native-host proof explicit. | FR-WHS-001/002; BR-020/022/024..027; NFR-003..008/011/012/014/018; AS-009-C03/C06; AS-011/AS-012 scoped; AS-017-C04/C07..C10; V34-06/V34-21/V31-11/V31-12/V31-13 |
| Exact consumed contracts | P03 sections 3.3/8-9; D16 section 13.2; D24; D34 sections 3-5/7/9/11/13/17; D35; Evidence/README | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T015 reconciles earned sprint/phase contributions; every normal source/stock/transit/populated report/public/native-host/recovery requirement remains separately owned. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001/002; BR-020/022/024..027; NFR-003..008/011/012/014/018; AS-009-C03/C06; AS-011/AS-012 scoped; AS-017-C04/C07..C10; V34-06/V34-21/V31-11/V31-12/V31-13 | P03 sections 3.3/8-9; D16 section 13.2; D24; D34 sections 3-5/7/9/11/13/17; D35; Evidence/README | Independent required branches below | P03-S03-T014-AC-001, P03-S03-T014-AC-002, P03-S03-T014-AC-003, P03-S03-T014-AC-004, P03-S03-T014-AC-005, P03-S03-T014-AC-006 | T015 reconciles earned sprint/phase contributions; every normal source/stock/transit/populated report/public/native-host/recovery requirement remains separately owned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T001](#p03-s03-t001) | Before consuming earned capability | Verify actual location, plan-service and safe test prerequisites | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T005](#p03-s03-t005) | Before consuming earned capability | Implement nested bin creation with genuine active-parent admission | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T006](#p03-s03-t006) | Before consuming earned capability | Implement atomic warehouse/bin metadata edits and snapshot preservation | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T007](#p03-s03-t007) | Before consuming earned capability | Implement canonical location select/retain and dependency controls | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T008](#p03-s03-t008) | Before consuming earned capability | Implement distinct complete bin/warehouse predicates and read-only previews | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T009](#p03-s03-t009) | Before consuming earned capability | Implement atomic bin archive and retained parent-scoped history | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T010](#p03-s03-t010) | Before consuming earned capability | Implement atomic warehouse archive with plan/usage coordination | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T011](#p03-s03-t011) | Before consuming earned capability | Implement canonical warehouse/bin stock and movement read composition | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T012](#p03-s03-t012) | Before consuming earned capability | Build real warehouse/bin routes, forms, usage and stock context | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T013](#p03-s03-t013) | Before consuming earned capability | Build distinct archive dialogs and honest location outcome recovery | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Affected canonical contracts/location/workspace/source-read/frontend code/tests from T002-T013 | PLANNED prior outputs | Relevant inspected scripts/type/build/unit/API/DB/browser checks and actual fixes | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Existing backend/tests/support/ owned harness/barriers/faults; tests/e2e/locationAccessibility.spec.ts and real manual AT/style procedures | PLANNED | Genuine safe target, separate clients, full current matrix | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Actual task-owned Evidence artifacts under existing rules | Absent runtime evidence at authoring | Real source/target/context/layer/oracle/results/limits and retained failures | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual scripts/lockfiles/source/evidence; run affected format/lint/typecheck/build/unit/integration/browser nonempty assertion selectors and reuse valid unchanged P02 evidence, not repeat unrelated full suites.
2. Use actual owner/session/location/guarded plan services with independent owned replica/app/worker targets and installed constraints; no raw plan/status/unit/stock patch or fake accepted history.
3. Qualify all exact scalar/code/scope/nullable/retained-index/parent/material/no-op/stale/foreign/security/header/method cases and real full after-write rollback.
4. Exercise same-code uniqueness with nonbinding capacity, Starter 0 and Pro 2 distinct-code final-slot races, actual create/archive versus guarded upgrade/downgrade, and bin create versus parent archive/current metadata.
5. Use separate requests/ClientSessions, barriers before genuine user/workspace fences, independent first-writer-A/B/simultaneous fixtures and additional bounded 10-iteration fresh-fixture overlap per affected critical race. Never wait for both past a correctly serialized fence.
6. Prove current active count from all canonical records after plan control, no persisted counter/cached page, no slot from bin archive, correct planRevision/settings provenance and legitimate zero setup/exact-one downgrade.
7. Qualify complete direct-bin versus whole-warehouse archive source/quantity/commitment/active-child/count/predicate/query/error matrix and actual available coherent nonstock witness; normal positive stock/transit/posted history/admission/removal races stay P04-P09/P12.
8. Use real legal clear metadata workflow for two-to-one archive/downgrade and last-to-zero versus downgrade ordering. Unfinished-transfer-only is labeled pure policy/anomaly, not illegal archive; actual transfer/CSV/result-history/complete billing UI remains P08/P10/P11.
9. Exercise actual canonical reads/setup/known-zero/filter/count/DTO/links/error and independent threshold/group/integrity/date vectors; no fake durable balance or hidden archived nonzero as success.
10. Test direct current access/CSRF/origin/scope/method/no-store/unknown field/non-keyed-key errors, recognized demo mutation denial even with owner cookie, and private bundle/log/storage boundaries; full public projection/seed remains disabled/unqualified until P11.
11. Run actual API-backed seven-screen/URL/forms/dirty/stale/plan/blocker/history/unknown/accepted-refresh/late-context journeys in stable Windows Chrome/Edge/Firefox and matching Playwright Chromium/Firefox/WebKit.
12. Cover applicable 320x800/390x844/768x1024/1024x768/1440x900 CSS states, every screen at least 390/1440; Chromium/WebKit 390x844 portrait/landscape touch emulation labeled. Real keyboard/NVDA+Edge, contrast, 200% zoom/text, 320 CSS px reflow, user spacing, forced colors and reduced motion required.
13. Record actual OS/browser/channel/binary/viewport/DPR/input/AT/timezone/target/constraints/oracle/source/layer/results and limits. Required unavailable current lane remains NOT RUN; static/DOM/emulation not native/device/AT/host proof.
14. Capture/quiesce/reconcile unknown effects before cleanup; revalidate exact ownership/capability, preserve FAIL history/unsafe unresolved context and redact credentials/session/private payloads.
15. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T014-AC-001 | Exact API/storage corpus runs | Required canonical uniqueness/parent/scalar/null/current state/security/no-effect assertions pass real installed contracts | V34-06; AS-018-C01 | P03-S03-T014-VERIFY-001 |
| P03-S03-T014-AC-002 | Capacity/plan contention runs | Current real controls preserve cap 1/3, canonical usage, original plan review and legal create/archive/plan ordering | AS-011-C04/C05; AS-012 scoped; V31-12 | P03-S03-T014-VERIFY-002 |
| P03-S03-T014-AC-003 | Parent/archive/fault runs | No active orphan/stale preview/incomplete predicate/no-op fence/partial material-control effects | AS-009-C03/C06; V31-11/V34-21 | P03-S03-T014-VERIFY-003 |
| P03-S03-T014-AC-004 | Read/proof scope bounded | Actual setup/known-zero/query/error/count/group/DTO/links qualified; normal posted/incoming/transit/history/source proof not fabricated | P03-EXIT-012/014/015 contribution | P03-S03-T014-VERIFY-004 |
| P03-S03-T014-AC-005 | Actual UI/matrix qualified | Seven actual routes/forms/usage/archive/outcome lifetimes and required browser/keyboard/NVDA/style lanes pass current scope | AS-017-C04/C07..C10; D34 section 13 | P03-S03-T014-VERIFY-005 |
| P03-S03-T014-AC-006 | Safe truthful evidence checked | No secret/private leak/unsafe fixture/cleanup/fake native-host-result; real current proof and later limits retained | NFR-014/018; D34/D35/Evidence | P03-S03-T014-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T014-VERIFY-001 - Exact API/storage corpus runs | P03-S03-T014-AC-001; V34-06; AS-018-C01 | Inspected actual nonempty scripts/API/DB/type/index oracles and safe target. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Required canonical uniqueness/parent/scalar/null/current state/security/no-effect assertions pass real installed contracts | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T014-VERIFY-002 - Capacity/plan contention runs | P03-S03-T014-AC-002; AS-011-C04/C05; AS-012 scoped; V31-12 | Actual P02 service/real independent counts, pre-gate first-A/B/simultaneous and 10 fresh overlap cases. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Current real controls preserve cap 1/3, canonical usage, original plan review and legal create/archive/plan ordering | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T014-VERIFY-003 - Parent/archive/fault runs | P03-S03-T014-AC-003; AS-009-C03/C06; V31-11/V34-21 | Actual current writer/caller witness/parent archive/fault plus complete independent source-state matrix. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No active orphan/stale preview/incomplete predicate/no-op fence/partial material-control effects | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T014-VERIFY-004 - Read/proof scope bounded | P03-S03-T014-AC-004; P03-EXIT-012/014/015 contribution | Actual read/current metadata plus labeled policy/query/witness vectors and precise future consumer assertions. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual setup/known-zero/query/error/count/group/DTO/links qualified; normal posted/incoming/transit/history/source proof not fabricated | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T014-VERIFY-005 - Actual UI/matrix qualified | P03-S03-T014-AC-005; AS-017-C04/C07..C10; D34 section 13 | Actual app/API/browser/AT/context/request/DB and manual/computed observations; required missing lane stays open. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Seven actual routes/forms/usage/archive/outcome lifetimes and required browser/keyboard/NVDA/style lanes pass current scope | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T014-VERIFY-006 - Safe truthful evidence checked | P03-S03-T014-AC-006; NFR-014/018; D34/D35/Evidence | Actual graph/artifact/log/storage/resource/context review with retained FAIL/NOT RUN. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No secret/private leak/unsafe fixture/cleanup/fake native-host-result; real current proof and later limits retained | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T014; P03-S03-T014-AC-001, P03-S03-T014-AC-002, P03-S03-T014-AC-003, P03-S03-T014-AC-004, P03-S03-T014-AC-005, P03-S03-T014-AC-006 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | T015 reconciles earned sprint/phase contributions; every normal source/stock/transit/populated report/public/native-host/recovery requirement remains separately owned. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T014-AC-001, P03-S03-T014-AC-002, P03-S03-T014-AC-003, P03-S03-T014-AC-004, P03-S03-T014-AC-005, P03-S03-T014-AC-006 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T014 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | T015 reconciles earned sprint/phase contributions; every normal source/stock/transit/populated report/public/native-host/recovery requirement remains separately owned. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S03-T015

**Reconcile location sprint evidence, phase scope and stock/transfer handoff**

- [ ] P03-S03-T015 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile actual code/contracts/task assertions/evidence/records and hand exact product-plus-location prerequisites and remaining normal stock/source/plan obligations to the next authorized consumer.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Reconcile actual code/contracts/task assertions/evidence/records and hand exact product-plus-location prerequisites and remaining normal stock/source/plan obligations to the next authorized consumer. | NFR-018; AS-018-C07; P03-EXIT-010..018 contribution; SG-03/04 |
| Exact consumed contracts | P03 sections 8-12; master/schedule/protocol; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | D16/D24/D29/D30/D31 retain authority |
| Later boundary | Next actual authorized dependency-ready task or precise missing context; complete normal accepted stock path before first physical effect, and all later global scope remains separately earned. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; P03-EXIT-010..018 contribution; SG-03/04 | P03 sections 8-12; master/schedule/protocol; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | Independent required branches below | P03-S03-T015-AC-001, P03-S03-T015-AC-002, P03-S03-T015-AC-003, P03-S03-T015-AC-004 | Next actual authorized dependency-ready task or precise missing context; complete normal accepted stock path before first physical effect, and all later global scope remains separately earned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T001](#p03-s03-t001) | Before consuming earned capability | Verify actual location, plan-service and safe test prerequisites | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T005](#p03-s03-t005) | Before consuming earned capability | Implement nested bin creation with genuine active-parent admission | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T006](#p03-s03-t006) | Before consuming earned capability | Implement atomic warehouse/bin metadata edits and snapshot preservation | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T007](#p03-s03-t007) | Before consuming earned capability | Implement canonical location select/retain and dependency controls | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T008](#p03-s03-t008) | Before consuming earned capability | Implement distinct complete bin/warehouse predicates and read-only previews | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T009](#p03-s03-t009) | Before consuming earned capability | Implement atomic bin archive and retained parent-scoped history | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T010](#p03-s03-t010) | Before consuming earned capability | Implement atomic warehouse archive with plan/usage coordination | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T011](#p03-s03-t011) | Before consuming earned capability | Implement canonical warehouse/bin stock and movement read composition | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T012](#p03-s03-t012) | Before consuming earned capability | Build real warehouse/bin routes, forms, usage and stock context | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T013](#p03-s03-t013) | Before consuming earned capability | Build distinct archive dialogs and honest location outcome recovery | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T014](#p03-s03-t014) | Before consuming earned capability | Qualify real capacity, hierarchy, archive, read and accessible UI invariants | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint, parent phase, Documents/37_Requirements_Traceability_Matrix.md and existing Implementation/PROGRESS.md, HANDOFF.md, DECISIONS_LOG.md, BLOCKERS_AND_OPEN_QUESTIONS.md | Existing docs | Actual execution updates only; no sibling change by this authoring request | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Actual safe task evidence and receiving canonical interfaces | Runtime evidence absent; future receiving atomic IDs UNBOUND | Source/revision-or-worktree/target/layer/procedure/result/limits and concrete next action | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual T001-T014 required outcomes and sprint exits; this inspection does not require its own prior DONE or whole phase completion as entry.
2. Resolve real domain/data/wire/control/plan/parent/archive/query/UI discrepancies in owning sources/DEC/BLK during execution, not by weakening contract or hiding unrun branches.
3. Bind exact source/requirement/AS/task/local AC/VERIFY/V/context/safe artifact in D37 section 14; retain failures and every remaining normal-source/physical-history/public/host assertion.
4. Derive sprint index/phase/PROGRESS from actual canonical records. Phase DONE requires all S01/S02/S03 required exits and reconciled phase evidence; authored documents alone do not complete P03.
5. Assess actual central next-task hard prerequisites separately from whole phase status: P04-S01 needs verified products and locations, P05/P06 need contacts plus stock core, P08 needs Pro/locations/stock.
6. Hand P04-S01/S02 exact active warehouse/bin/select-retain/eligibility/read/plan controls with actual P03-S01 product capability; complete accepted identity/source/effect/marker/lookup/recovery before first physical/keyed action.
7. Hand P05-P09 normal source callers same parent/bin/current controls and retained snapshots; P08 must qualify actual both-leg transit/archive/plan/unfinished/result-history races, P10/P11 reports/billing/demo and P12 integration remain explicit.
8. Update existing HANDOFF with actual branch/worktree/task, earned/remaining checks, precise resource/block/outcome uncertainty and next ready task or UNBOUND locator/input/authority.
9. Check task/sprint only after current implementation/required verification/evidence/records agree. No automatic next document, new feature, source seed/reset/deploy or blanket release/phase PASS.
10. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T015-AC-001 | Actual sprint/phase record reviewed | Current required implementation/assertions/checkbox/index/progress/phase contribution agree, phase completion only on all required exits | AS-018-C07; completion rule | P03-S03-T015-VERIFY-001 |
| P03-S03-T015-AC-002 | Traceability/evidence bound | Exact source/AS/task/AC/procedure/V/context/safe actual artifact and retained failures associated | D37 section 14; Evidence/README | P03-S03-T015-VERIFY-002 |
| P03-S03-T015-AC-003 | Next consumer gate assessed | Actual ready task or exact missing context/authority/UNBOUND locator; product+location and accepted-path gate preserved | Master/schedule; P03-GATE-015; SG-04 | P03-S03-T015-VERIFY-003 |
| P03-S03-T015-AC-004 | Remaining scope retained | Same canonical controls/reads reused; full normal stock/order/transit/count/report/public/host proof remains owned/open | BR-020/024/026/027; NFR-018 | P03-S03-T015-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T015-VERIFY-001 - Actual sprint/phase record reviewed | P03-S03-T015-AC-001; AS-018-C07; completion rule | Independent actual code/task/check/exit/record comparison, no authored percentage as proof. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Current required implementation/assertions/checkbox/index/progress/phase contribution agree, phase completion only on all required exits | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T015-VERIFY-002 - Traceability/evidence bound | P03-S03-T015-AC-002; D37 section 14; Evidence/README | Inspect real artifact/source/worktree/target/layer/privacy and forward/reverse bindings. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact source/AS/task/AC/procedure/V/context/safe actual artifact and retained failures associated | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T015-VERIFY-003 - Next consumer gate assessed | P03-S03-T015-AC-003; Master/schedule; P03-GATE-015; SG-04 | Inspect real receiving record/capability; no invented external atomic ID or reversed future-posting cycle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual ready task or exact missing context/authority/UNBOUND locator; product+location and accepted-path gate preserved | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T015-VERIFY-004 - Remaining scope retained | P03-S03-T015-AC-004; BR-020/024/026/027; NFR-018 | Review exact receiving assertion matrix and phase/requirement/release boundaries. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Same canonical controls/reads reused; full normal stock/order/transit/count/report/public/host proof remains owned/open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived index | Actual owner/status/change context/AC/check/evidence/limits | P03-S03-T015; P03-S03-T015-AC-001, P03-S03-T015-AC-002, P03-S03-T015-AC-003, P03-S03-T015-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED |
| Parent phase / existing PROGRESS | Derive actual location contribution and required exits from real results | P03-EXIT-010..018 as applicable | Future authorized implementation only; no sibling change now |
| D37 / owning specs / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence and exact conflict/blocker | References above; D37 section 14 | No invented binding, waived acceptance or competing tracker |
| Existing Evidence / HANDOFF | Actual source/target/context/procedure/expected/actual/result/limits and next action | Next actual authorized dependency-ready task or precise missing context; complete normal accepted stock path before first physical effect, and all later global scope remains separately earned. | Only real execution creates artifacts/record updates; no placeholder evidence now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P03-S03-T015-AC-001, P03-S03-T015-AC-002, P03-S03-T015-AC-003, P03-S03-T015-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification capability | P03-S03-T015 and dependency register | All current required checks remain unrun | Inspect prerequisites and claim one authorized task with real context |
| Receiving owner | Next actual authorized dependency-ready task or precise missing context; complete normal accepted stock path before first physical effect, and all later global scope remains separately earned. | Actual evidence absent; missing downstream association UNBOUND | Normal accepted source/history/public/host obligations separately open | Transfer exact interface/result/limits and next dependency-ready action during implementation |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P03-S03-INT-001 - exact canonical identity/metadata | T002-T006/T014; FR-WHS-001; BR-024/025; AS-017-C04; V34-06 | Independent code/text/Unicode/null/unknown/immutable/foreign/parent/retained-index/BSON vectors; actual API/installed constraints | One exact in-scope record or whole safe rejection; names may duplicate, archived codes retained and same bin code in legitimate different warehouses valid; no default bin/stock/currency side effect | NOT RUN | NONE RECORDED; actual scripts/targets/source/constraints not established |
| P03-S03-INT-002 - actual capacity and plan control | T001/T003/T004/T010/T014; AS-011-C02..C05; AS-012 scoped; V31-12 | Actual guarded P02 plan service, Starter 0 and Pro 2 distinct-code final-slot fixtures, nonbinding-capacity unique race; Pro 1 second create versus downgrade, reachable clear archive/downgrade orders | Canonical all-active cap 1/3 maintained after real plan control; one legal ordering/no partial row-control effect, no cached plan/page/counter, no plan/settings provenance masquerade | NOT RUN | NONE RECORDED; ending real transfer/CSV/accepted-result/full billing integration remains P08/P10/P11 |
| P03-S03-INT-003 - parent/selection/current-writer atomicity | T005-T007/T009/T010/T014; AS-009-C06 supporting; V31-11/V34-21 | Separate actual bin-create/parent-archive/edit and labeled coherent nonstock caller witnesses; barriers before fences, both first-writer orders/simultaneous plus 10 fresh overlap cases | No active orphan/stale new selection, exact same-source retained labels, original revision and full definite rollback; no nested/no-op fence or relocation | NOT RUN | NONE RECORDED; actual normal receipt/reservation/transfer/count/admission/removal races P04-P09/P12 required later |
| P03-S03-INT-004 - distinct complete archive scope | T008-T010/T013/T014; BR-020/024; AS-009-C03/C06; V31-11 | Independent all-products H/R/commitment/direct-bin versus broader parent/active-child/PO/SO/source-destination transfer/count/terminal/query/integrity/read-failure matrix; actual current preview/final/witness/fault | Whole scope and every applicable true category/count checked; bounded safe examples/read-only preview, final genuine current recheck; no zero A/empty page/source-zero transit clearance or destructive cleanup, fresh no-op/stale and identities retained | NOT RUN | NONE RECORDED; full normal nonzero/reserved/incoming/transit/posted/durable zero/history proof P04-P09/P12 remains open |
| P03-S03-INT-005 - actual scoped stock/movement reads | T003/T011/T012/T014; FR-WHS-002; AS-017-C04/C06 supporting; V31-13 | Actual canonical no-warehouse/binless/no-product/known-zero/current metadata/required-query failure plus independent exact row/group/page/count/threshold/date/context/projection vectors | No read materialization/fake balance IDs or failure-as-zero; authorized parent and units, full matching visible-group totals/counts, full warehouse threshold before bin narrowing, incoming/transit separate and archived integrity not hidden | NOT RUN | NONE RECORDED; normal populated read/report/source/movement integration P04-P10/P12 separately owned |
| P03-S03-INT-006 - direct security and truthful outcomes | T003-T013/T014; AS-010 scoped; NFR-003/008/014; D13/D30 | Actual session/CSRF/origin/current status/foreign/wrong-parent/method/key/error/no-store and owner-cookie recognized demo mutation attempts; real commit-response loss/accepted-refresh/retired parent/access | Safe exact direct denial/no leak; no CRUD ledger/journal/automatic retry/alternate-code clone, existence not request proof, later plan/auth/stale cannot settle original unknown; accepted stays accepted | NOT RUN | NONE RECORDED; disabled demo is not full public projection/seed/access acceptance |
| P03-S03-INT-007 - real seven-screen UI and accessibility | T012-T014; AS-017-C04/C07..C10; D34 section 13 | Actual list/detail/new/edit/nested-bin screens/search/usage/setup/stock/blocker/dirty/unknown on stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit; applicable 320/390/768/1024/1440, each 390/1440, touch emulation, keyboard/NVDA+Edge/zoom/spacing/forced colors/motion/contrast | Correct actual accessible controls/read/parent/outcome behavior and all required initial lanes pass; unavailable current lane stays open, emulation/DOM/static not native/AT/host proof | NOT RUN | NONE RECORDED; exact versions/viewport/input/AT/source/target/layer recorded only when run |
| P03-S03-INT-008 - phase and downstream record consistency | T015; NFR-018; AS-018-C07; D37 section 14 | Actual source/contracts/task/AC/VERIFY/check/evidence/exits/phase/PROGRESS/HANDOFF/DEC/BLK cross-review and receiving capability | Required current scope agrees or exact gap open; phase DONE only all three sprints/phase exits, next actual hard product+location/accepted path honored and normal source/public/host branches retained | NOT RUN | NONE RECORDED; current authoring changes no sibling/control record |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S03-EXIT-001 | Actual protected warehouse/bin setup, list/detail/search/metadata/archive and needed stock/history context work with canonical retained identities, current parent eligibility and server capacity on both plans | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P03-S03-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P03-S03-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P03-S03-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P03-S03-EXIT-005 | Exact identity/parent/setup/metadata and real current Starter/Pro canonical capacity/guarded plan/create/archive/final-slot proof pass | INT-001/002/003; P03-EXIT-010/011 contribution | NONE RECORDED | NOT RUN | No direct plan patch, no-op fence, counter or missing actual current race |
| P03-S03-EXIT-006 | Complete distinct archive predicates/read-only preview/current final checks/child exclusion/rollback/no-op/stale/identity retention pass | INT-003/004; P03-EXIT-012/013/015 contribution | NONE RECORDED | NOT RUN | Keep full normal accepted source/stock/transit/durable history/admission races explicitly later |
| P03-S03-EXIT-007 | Actual canonical location stock/movement scope/known-zero/error/IDs/full-match group counts/threshold/context and API/UI consumers pass | INT-005/006; P03-EXIT-014/016 contribution | NONE RECORDED | NOT RUN | No read stub/error-as-zero/hidden archived stock or postponed current consumer |
| P03-S03-EXIT-008 | Required actual current API/replica/control/fault/browser/keyboard/NVDA/style lanes pass with safe exact context | INT-001..007; P03-EXIT-017 contribution; D34 | NONE RECORDED | NOT RUN | Required FAIL/NOT RUN blocks sprint; no mock/native/host substitution |
| P03-S03-EXIT-009 | Actual task/requirement/procedure/evidence/phase/progress/handoff and exact next consumer agree without overclaim | T015/INT-008; P03-EXIT-018; SG-03/04 | NONE RECORDED | NOT RUN | Whole P03 and normal source/global/public/host/release scope separately earned, missing receiving association remains UNBOUND |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Exact warehouse/bin shared contracts and canonical warehouse-owned models/public entries | PLANNED source; not present application | T002-T010; exact D29/D30/D31 | NONE RECORDED |
| /api/v1/warehouses and nested /:warehouseId/bins list/create/detail/patch/archive-preview/archive endpoints | PLANNED real non-keyed scoped API | T003-T010; exact DTO/query/meta/headers/errors/parent/capacity | NONE RECORDED |
| Actual current guarded plan/canonical usage/parent/dependency collaboration | PLANNED integration on real P02 service | T004/T005/T007-T010/T014; no counter/new billing service | NONE RECORDED |
| Actual necessary canonical inventory/movement read support | PLANNED/reuse S01 implementation where actual | T011; INT-005; no stock writer/duplicate model | NONE RECORDED |
| Seven real location routes/forms/details/usage/stock/archive/outcome consumers | PLANNED web implementation on shared P02 primitives | T012/T013; exact D28 paths | NONE RECORDED |
| Meaningful unit/API/real DB/race/fault/browser/AT/style procedures and safe evidence | PLANNED; no application check run now | Every local AC/VERIFY; T014/INT-001..007 | NONE RECORDED |
| This sprint plan and future actual phase/control/traceability/handoff reconciliation | Only this Markdown authored now | T015/INT-008 during implementation | No runtime evidence or sibling change |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Actual next authorized P03/phase record review | Earned location outcomes plus actual S01/S02 scope, when verified | T015/current evidence NONE RECORDED | Whole phase not complete by authoring final planned sprint; other required exits must pass | Inspect actual next hard capability and central order, no automatic new file/task |
| Planned [P04-S01 core/opening](../Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md) and [P04-S02 consistency](../Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) | Actual active scoped product+warehouse/bin IDs, eligibility/select-retain/read/plan/parent controls | S01 and T004-T011/T014 evidence when earned; D14/D16/D29-D31; SG-04 | Receiving atomic tasks UNBOUND; complete accepted source/effect/marker/lookup/recovery and actual stock/zero identity/first-use/races unimplemented | Verify real products+locations, then complete safe accepted path before first physical/keyed effect; no temporary opening |
| Planned P05-P07 purchasing/sales/fulfillment and P09 counts | Same current parent/bin/source-snapshot/dependency controls and narrow actual reads | T006-T011 interfaces and real evidence when earned | Normal receipt/reservation/pick/ship/count/durable zero/freshness/frozen location/source admission/removal/archive races NOT RUN; atomic IDs UNBOUND | Reuse same controls and run real complete source/effect/rollback/retained-history cases |
| Planned [P08-S01 transfers](../Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md) and later receipt | Actual distinct active locations/parent/canonical usage/current Pro interfaces; P04-S02 stock prerequisite | T004-T011 and actual guarded P02 plan producer evidence | Actual Draft/InTransit/both-leg/archive/plan/dispatch/receipt/result-history races NOT RUN; receiving atomic IDs UNBOUND | Use real normal transfer services, no source-zero transit clearance or dispatched cancellation/illegal archive to satisfy downgrade |
| Planned P10 reports, P11 billing/public sample, P12 integrated acceptance | Exact stock/group/threshold/scope/retained-label/capacity and current private proof only | Actual canonical reads/controls/source/evidence context when earned | Populated reports/CSV/full billing/transfer downgrade/seed/redacted demo/captures/global child proof NOT RUN | Reuse same owners, preserve C32-01 report-only correction and exact remaining normal-service assertions |
| Planned P13 host/recovery/release | Typed canonical contracts and safe local evidence context only | D35/D36 plus actual source/evidence; no host proof now | Actual native device/provider/proxy/TLS/backup/restore/security/tail/release gates NOT RUN | Qualify actual target at correct layer; no local/fixture/UI pass as deployment/restore acceptance |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Older counter/activation wording imported as new scope | T001/T002/T004/T010 | D16/D29/D30/D31 exact selected contract: create/archive only and canonical counts/no persisted usage counters | NOT RUN; no inferred reactivation endpoint/extra service or approval gate |
| Unique test masked by capacity, wrong scope or code reuse | T002/T004/T005/INT-001 | Actual named archived-inclusive indexes, nonbinding-capacity duplicate fixture and correct parent | NOT RUN; same bin code across legitimate Pro warehouses valid, archived code retained |
| Cached plan/page/count or no-op write permits excess warehouse | T004/T010/INT-002; DEC-012 | Real guarded P02 service and genuine planControlRevision before all-active canonical count | NOT RUN; actual final-slot/create/archive/plan races and independent usage/provenance oracle |
| Bin child admitted under archived parent or wrong-parent same code substituted | T005-T010/INT-003 | Immutable parent plus genuine sorted current parent/bin controls and exact select/retain | NOT RUN; real parent-create/archive ordering, no reparent/default bin |
| Bin versus warehouse blockers conflated or hidden stock/transit ignored | T008-T010/INT-004 | Direct bin references versus all-parent/all-product/active-child/both-transfer-leg scope, fail closed | NOT RUN; no zero A/source-zero/page/read-failure clearance/history cleanup |
| Future source cycle, fake accepted fixture or static empty read | T001/T007/T008/T011 | Actual narrow canonical query/guard support now, normal accepted/populated proof later | NOT RUN; no direct balance/plan/unit-use patch/temporary writer or requirement for successful future posting before masters |
| Zero setup mistaken for downgrade/slot, metadata changes plan intent or freshness | T004-T006/T009/T010 | D24 exact-one/no-unfinished effective downgrade and distinct public/internal/balance revisions | NOT RUN; no bin slot, no archive twice-release, no stock/count generation reset |
| Response loss produces clone or accepted-refresh reversed | T012/T013; NFR-008 | Current canonical exact-scope inspection, existence not request ownership, route-lived non-keyed outcome | NOT RUN; no alternate-code/parent/key/replay/automatic cleanup |
| Unsafe target/evidence or missing current required UI lane | T001/T014 | Independent owned capability before action/cleanup and actual D34 initial browsers/keyboard/AT/style | NOT RUN; no private fallback/unsettled cleanup/DOM-emulation-native inference/current lane waiver |
| Forecast/final sprint creates false full phase/release completion | T015/all exits | Schedule owns forecast; actual three-sprint/phase/traceability/evidence/handoff gates separate from requirements/release | NOT RUN; retain exact later normal-source/global/host obligations and existing record ownership; no sibling updates now |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

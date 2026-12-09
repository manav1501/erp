# P03-S01 - Products, categories, units and pricing

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-04 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md\
> Phase: P03 - Catalog, contacts and warehouse setup\
> Milestone(s): M1 - Foundation\
> Implementation status: IN PROGRESS (0 of 13 task records DONE; 10 IN PROGRESS and 3 NOT STARTED; per-row VERIFY binding and manual NVDA+Edge sign-off pending)
> Sprint exit verification: NOT RUN (per-row VERIFY bindings unbound; aggregate automated observations in `EV-P03-EXIT-20261209T072000Z-r01` @ `5a8ed6f` are supporting only); manual NVDA+Edge NOT RUN\
> Execution/evidence: [EV-P03-EXIT-20261209T072000Z-r01](../Evidence/P03/P03-EXIT/20261209T072000Z-r01/README.md) (`0ab1c69`, `f5f95a2`, `5a8ed6f`).


**Current record reconciliation (2026-12-09):** canonical task states and their exact VERIFY rows govern completion. Earlier authoring-only availability statements are historical. P01/P02 local code and scoped passes are preserved; they do not close missing assertions. P03 has existing partial API/UI implementation. Current task totals and next work are in [PROGRESS](../PROGRESS.md) and [HANDOFF](../HANDOFF.md). No application checks ran during this update.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver the real private product workflow: canonical retained SKU, searchable and paginated catalog, detail with authoritative stock context, create/edit, exact whole-unit threshold and default prices, current-currency admission, monotonic unit-use safeguards, archive preview and final guarded archival. Categories and units are product text attributes; this sprint creates no category/unit administration or physical stock.

This is a planned execution document. All 13 tasks are NOT STARTED, unassigned and unchecked; all runtime verification is NOT RUN with evidence NONE RECORDED. The one-file request authors this plan only. The parent phase and existing control records retain their inspected historical snapshots until separately authorized implementation updates them.

The central schedule supplies an optimistic/reference/conservative effort assumption of **2 / 3 / 3 effort days**, reference window **D020-D022**, within P03's **6 / 9 / 10** envelope and **D020-D028** reference window. These are relative planning assumptions, not calendar dates, elapsed-time promises, velocity, authorization for additional agents or grounds to waive acceptance. Reforecast in the schedule when actual effort justifies it.

Required observable sprint outcomes:

1. Actual exact product schemas, installed canonical uniqueness, safe DTOs and scoped product list/detail/create/edit/archive APIs work on both Starter and Pro.
2. Money stays exact; zero-valued product defaults still create currency-bearing data. Actual product admission/edit versus effective workspace-currency changes use the same genuine conflict boundary; product creation alone does not set the permanent posting lock.
3. Real product selection/retain/snapshot/unit-use collaborators preserve reviewed facts and monotonic use. Unit edits cannot race independently with admitted first use; actual normal source admission remains explicitly assigned later.
4. Archive preview is read-only and complete across the authorized product's scope. Final archive rechecks all applicable canonical blockers in the real bounded business transaction after genuine controls, retains identity/history and handles stale/no-op/rollback honestly.
5. Actual necessary inventory/movement reads support product detail, including no-warehouse setup, genuine known-zero and failed-read distinctions, full scoped counts and exact DTO identities; no read creates stock.
6. Real product routes and shared forms/tables/dialogs provide search, stock context, validation, dirty/stale/blocker handling and truthful accepted/unknown outcomes, with required keyboard, browser, accessibility and security verification.
7. Actual task-local and integration evidence, traceability, phase/progress and handoff agree during execution, while later complete source/history/posting/public/host obligations stay owned and open.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Catalog identity and master lifecycle | Workspace-scoped immutable canonical SKU retained after archive; product name/category/unit/threshold/default costs/prices and active/archived reads | FR-CAT-001..003; BR-003/004/025; D14 sections 3-11 |
| Currency admission and exact edits | Actual P02 current-currency service/control integration, precise values/nullable category, original review and material/no-op/stale behavior | BR-005/022; AS-015-C03/C04/C06 product branches; D12/D29-D31 |
| Canonical eligibility, use and snapshots | Trusted same-session ProductSelect/ProductRetain, monotonic unitLocked and original reviewed snapshot version; no live-master cascade | BR-006/024; AS-009-C01/C06 and AS-015-C05 supporting; D31 sections 6/14.1 |
| Archive predicate, preview and final action | Whole authorized product source/stock/commitment scope and exact bounded safe blockers; real control/rollback/current-writer races and retained SKU/history | BR-020/022/024/025; AS-009-C04/C06 scoped; D14 section 8; D30 section 8 |
| Product stock and movement context | Real canonical inventory-owner read composition, active/archived/zero/error/filter/group/count behavior and safe destination references | FR-CAT-002; AS-017-C02/C06 supporting; D17/D29/D30/D31 |
| Actual web workflow and verification | /app/products, /new, /:productId, /:productId/edit; controlled archive dialog; current access/query/form/outcome primitives and required current UI/API/replica lanes | D07/D13/D26-D28/D34; AS-010 scoped; AS-017-C02/C07..C10 |
| Scoped records and next consumer | Task definitions here; actual evidence and existing control/traceability records only during implementation | NFR-018; AS-018-C07; protocol; D37 section 14 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Category/unit collections, conversions, variants, SKU rename/reuse, delete/restore, images/import/export, inventory valuation or product tax rules | Not included in this POC sprint; do not add from another repository | D14 section 2; D11; exact D29/D30 product contracts |
| Supplier/customer/address management and warehouse/bin CRUD/capacity | P03-S02 and P03-S03 retain their own actual tasks/acceptance; no automatic sibling generation | Parent phase and schedule; sibling atomic associations currently UNBOUND |
| Opening balances, physical balances/movements/reservations, accepted-key coordinator or temporary stock writer | P04 and owning normal business services; complete accepted path before first physical/keyed effect | SG-04; D17/D31; no fake accepted history or orphan positive stock as fixture |
| Actual PO/SO/receipt/shipment/transfer/count source admission, freeze and populated posted histories | P05-P09 normal producers and P04 prerequisites; current canonical collaborator proof is supporting | AS-009-C01/C05/C06; AS-015-C05; BR-006; later exact source/stock race coverage |
| Complete inventory/report/dashboard/CSV pages and report entitlement flows | Only actual read support needed for product detail is early; full consumers P04/P10/P11 | D17/D23/D24/D28/D30; no duplicated read model or speculative endpoint |
| Published demo/seed/landing/captures, live billing, deployed proxy/native host/recovery and release | P11-P13/owning contracts or explicitly deferred scope; direct recognized demo-write denial still required here | D25/D32/D35/D36; release checklist; disabled demo is not verified public projection |
| Application/control/evidence/sibling changes during this request | One requested Markdown only; no execution/progress claim | Current authoring authorization; root AGENTS.md |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [D14 sections 2-13](../../14_Product_Catalog_Spec.md) | Exact product fields/identity/prices/currency/unit/threshold/stock/archive/search/security/screens and required proof | [P03-S01-T002](#p03-s01-t002) through [P03-S01-T012](#p03-s01-t012) |
| [D12 section 10](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md) | Actual owner/CSRF/scope/current-currency/private/demo boundaries and safe errors | [P03-S01-T001](#p03-s01-t001), [P03-S01-T003](#p03-s01-t003), [P03-S01-T004](#p03-s01-t004), [P03-S01-T006](#p03-s01-t006), [P03-S01-T012](#p03-s01-t012) |
| [D29 sections 2-4/6.1/7/15-17](../../29_Data_Model_Spec.md) | Exact code/text/Qty/Minor/Currency/BSON, public versus control revisions, product index/identity/use and retained read facts | [P03-S01-T002](#p03-s01-t002) through [P03-S01-T009](#p03-s01-t009) |
| [D30 sections 2-6/8/12/14-15](../../30_API_Contract_Spec.md) | Exact ProductCreate/Patch/query/select/retain/ArchivePreview, inventory/movement DTOs, endpoints/methods/errors/meta and non-keyed policy | [P03-S01-T002](#p03-s01-t002) through [P03-S01-T012](#p03-s01-t012) |
| [D31 sections 4/6/14.1-14.2/15/16.1](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Real bounded runner, current authority and genuine ordered controls, original review, archive/currency/first-use conflict, atomic rollback/read observation | [P03-S01-T004](#p03-s01-t004) through [P03-S01-T009](#p03-s01-t009), [P03-S01-T012](#p03-s01-t012) |
| [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D18](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D19](../../19_Sales_Orders_and_Reservations_Spec.md), [D20](../../20_Picking_and_Shipment_Confirmation_Spec.md), [D21](../../21_Inter_Warehouse_Transfers_Spec.md), [D22](../../22_Stock_Counts_and_Adjustments_Spec.md), [D23](../../23_Dashboard_Reports_and_CSV_Export_Spec.md) | Canonical source states/dependency read predicates and stock/movement/low-stock context; actual later normal service and full report owners retained | [P03-S01-T005](#p03-s01-t005), [P03-S01-T007](#p03-s01-t007), [P03-S01-T008](#p03-s01-t008), [P03-S01-T009](#p03-s01-t009) |
| [D07](../../07_State_Management_Architecture.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Real query scope/epochs, exact route/URL/form/dialog/table/selectors and truthful nonphysical outcomes | [P03-S01-T010](#p03-s01-t010), [P03-S01-T011](#p03-s01-t011), [P03-S01-T012](#p03-s01-t012) |
| [D04](../../04_Project_Structure.md), [D33](../../33_Development_and_Agent_Coding_Standards.md), [D34](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [Evidence rules](../Evidence/README.md) | Existing source/module/public ownership, actual scripts/real safe targets/independent checks and honest browser/AT/environment evidence | [P03-S01-T001](#p03-s01-t001), [P03-S01-T012](#p03-s01-t012), [P03-S01-T013](#p03-s01-t013) |
| [D37 section 14](../../37_Requirements_Traceability_Matrix.md), existing decisions including DEC-005/010 and C32-01 correction | Actual requirement/child/task/AC/procedure/evidence binding; source snapshots and report-only correction retained, no invented global PASS | [P03-S01-T013](#p03-s01-t013) and every task's record section |

Use the central P03-S01 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-CAT-001; BR-003/004/025; AS-017-C02; AS-015-C04 scoped | Independent strict text/quantity/money/null/SKU/constraint/current/no-op/stale/API/UI assertions | [P03-S01-T002](#p03-s01-t002), [P03-S01-T004](#p03-s01-t004), [P03-S01-T006](#p03-s01-t006), [P03-S01-T010](#p03-s01-t010), [P03-S01-T012](#p03-s01-t012); their local AC/procedure rows | Later complete monetary line/history/stock consumers P04-P10/P12; V34-05/V31-15 scoped |
| FR-CAT-002; NFR-003/004/007; AS-017-C02/C06 supporting; V31-13 | Real authorized list/detail/search/sort/count and canonical stock/movement setup/zero/failure/filter/identity composition | [P03-S01-T003](#p03-s01-t003), [P03-S01-T009](#p03-s01-t009), [P03-S01-T010](#p03-s01-t010), [P03-S01-T012](#p03-s01-t012) | Full populated nonzero/incoming/transit/posted movement/low-stock/report integration P04-P10/P12 |
| FR-CAT-003; BR-020/022/024/025; AS-009-C04/C06 scoped; V31-11 | Every canonical archive predicate/category/query path; read-only bounded preview; genuine final recheck/race/abort/no-op/stale/retention | [P03-S01-T007](#p03-s01-t007), [P03-S01-T008](#p03-s01-t008), [P03-S01-T011](#p03-s01-t011), [P03-S01-T012](#p03-s01-t012) | P03-S02/S03 own other entity predicates; actual dependent source/stock admission and history races P04-P09/P12 |
| BR-005/022; FR-ACC-003 supporting; AS-015-C03/C06 product branches; V31-12 | Actual product create/price-context edit versus P02 effective currency save, both legal orders; zero/archived monetary blockers; no relabel/permanent-lock shortcut | [P03-S01-T004](#p03-s01-t004), [P03-S01-T006](#p03-s01-t006), [P03-S01-T012](#p03-s01-t012) | Actual P02 currency producer; first-posting/zero-count/PO/SO monetary lock and line history P04-P09 |
| BR-006/024; AS-009-C01/C06; AS-015-C05 supporting | Canonical same-session select/retain/monotonic unit-use and original reviewed snapshot; independent old 1250 versus new 1500 policy vectors; no master cascade | [P03-S01-T005](#p03-s01-t005), [P03-S01-T006](#p03-s01-t006), [P03-S01-T008](#p03-s01-t008), [P03-S01-T012](#p03-s01-t012) | Actual saved/frozen order/shipment snapshots, normal first reference and materialized-balance/control races P04-P09/P12; no primitive as full criterion |
| AS-010-C01; AS-017-C02/C07..C10; NFR-006/007/008/014 | Direct scope/method/security/demo mutation denial and real private UI/search/dirty/stale/blocker/unknown/accepted-refresh/accessibility | [P03-S01-T003](#p03-s01-t003) through [P03-S01-T012](#p03-s01-t012) as applicable | Full public sample projection/seed/landing/captures P11; comprehensive integrated/host/recovery release P12/P13 |
| NFR-018; AS-018-C07; P03-EXIT-007/008/012..018 contribution | Actual source/contract/task/AC/check/evidence and existing records agree; exact next capability and later owner remain visible | [P03-S01-T001](#p03-s01-t001), [P03-S01-T013](#p03-s01-t013); all task record rows | Whole P03 requires S02/S03; all release criteria/checklist remain separate; no authoring completion credit |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.


### 3.1 Contract checklist for this sprint

The following names locate existing contracts; their owning specifications retain authority. If an incompatibility appears in actual implementation, reconcile the owning source and existing decision/blocker records before dependent behavior. This table does not establish a new schema or endpoint.

| Concern | Exact consumed boundary | Required independent observation |
| --- | --- | --- |
| SKU | D14/D29/D30: outer trim, ASCII uppercase and `[A-Z0-9][A-Z0-9._-]{0,63}`; immutable after create; actual `uq_products_workspace_sku` includes active and archived products | Case/space duplicate, archived duplicate and distinct foreign-workspace identity; no rename, reuse or delete workaround |
| Text and attributes | D29/D30: outer-trimmed NFC text, name 1-160 code points, nullable category 1-80 when present, unit 1-24; exact control/Unicode rules; no label registry, automatic title case or conversion factor | Exact min/max/adjacent/blank/null/omitted/invalid Unicode cases; duplicate labels remain legal |
| Quantity, money and transport | D30 `InQty` and `InMinor` are canonical unsigned decimal **strings**; quantity 0..1,000,000,000 and amount 0..9,000,000,000,000. D29 owns BSON Long/exact arithmetic; D30 output `Qty`/`Minor` are checked safe JSON integer numbers and `Rev` is an opaque positive decimal string | Independent blank-versus-zero/fraction/exponent/coercion/overflow/JPY and other supported Currency vectors; no floating conversion/rounding or raw BigInt/BSON wrapper on the wire |
| Price context | ProductCreate includes exact reviewed `Currency={code,minorUnit}`; ProductPatch requires it iff either default amount is supplied and forbids it otherwise; SKU/status/stock/ownership forbidden | Full invalid payload rejects; zero defaults remain monetary data, archived monetary products remain blockers, no catalog action creates permanent posting lock |
| Select, retain and use | Exact ProductSelect/ProductRetain; genuinely controlled same caller session; new selection uses reviewed current revision, retain belongs to the same saved source; first actual persisted use sets unitLocked once | Independent old/new defaults and original descriptive snapshot revision; own first-use change does not stale its reviewed input; no unlock on zero/cancel/archive or standalone committed use fact |
| Archive | Whole product scope across all relevant bins/warehouses and canonical reservations/nonterminal PO/SO/transfer/count/receivable/transit facts; preview read-only, final recheck after controls | Required read/integrity failure denies; terminal history/zero rows alone allow; active commitments/stock/open work block; genuine transaction/no-op/stale/retained identity and no cleanup cascade |
| Blockers | Exact D30 ArchivePreview/BlockerGroup/TargetRef and applicable categories only; maximum 10 distinct groups and 25 examples **total**, retaining all true counts and truncation | Per-category exact count and independent total-bound/foreign-canary/link checks; no incoming/transit invented category or arbitrary href |
| Read composition | Exact D30 canonical inventory/movement DTO/query/metadata in their owning module; active missing combinations project exact known-zero/null balance identity; archived history has no derived archived zeros; archived unexpected nonzero H/R fails DATA_INTEGRITY | Full scope/count/group/filter observation before pagination; threshold is per active product/warehouse available <= threshold, independent incoming/transit context before bin filtering; no read-side insertion or failure-as-zero |
| Non-keyed outcome | Product CRUD/archive has no operation ledger/replay key; unexpected Idempotency-Key follows D30's 422 UNEXPECTED_IDEMPOTENCY_KEY; current canonical identity/revision/state inspection after uncertainty | Accepted result survives refetch failure; lost create response never causes automatic clone/new SKU/key; current existence alone cannot prove which request created a record |

### 3.2 Current proof and later normal-service qualification

T005/T007/T009 must implement actual canonical collaborators and queries now. Use independent exact policy/query/DTO vectors and real coherent current metadata/known-zero/read-failure/API cases. A positive caller-contract witness must be a trusted isolated composition with all required controls/schema/session and coherent **nonstock** source metadata; an abort-only observation must be labeled as such. Neither is a normal accepted purchase/count/shipment/stock action. Do not commit orphan balances, free-floating unit-use claims, fabricated accepted operations/movements/receipts/counts/transit or a temporary production source writer.

Actual normal PO/SO/count first admission, saved/frozen 1250-to-1500 order facts, materialized balance use, nonzero/reserved/incoming/in-transit and posted-history archive/read scenarios remain required through the same canonical interfaces in P04-P09/P10/P12. Receiving atomic task associations remain UNBOUND until authored and linked. Their absence does not reverse the dependency and require future successful posting before masters can be built. Current required currency/control/API/read/UI/browser/AT assertions remain current sprint exits.



### 3.3 Planned file ownership map

The paths below make the task destinations concrete under D04. They are **planned**, not observed application files. Each task's own file table supplies its change and consumer boundary. Inspect/reuse an actual equivalent before creating a file; preserve the canonical model/public owner, and record any justified placement adjustment in the task during execution. Do not scaffold every listed path or create a second implementation merely to match this map.

| Task | Expected implementation / verification files or exact existing record |
| --- | --- |
| [T001](#p03-s01-t001) | Inspect actual root/workspace manifests and lockfile, `backend/src/config/env.ts`, `backend/src/modules/auth/auth.public.ts`, `backend/src/modules/workspaces/workspaces.public.ts`, existing database runner/harness and P02 frontend providers/transport; exact actual names and proof recorded before use |
| [T002](#p03-s01-t002) | `packages/contracts/src/products/index.ts` and owned product schemas/types; `backend/src/modules/products/products.validation.ts`, `products.mapper.ts`, `models/product.model.ts`, `repositories/product.repository.ts`; `backend/tests/unit/productContracts.test.ts` and actual owned constraint/type integration checks |
| [T003](#p03-s01-t003) | `backend/src/modules/products/products.routes.ts`, `products.controller.ts`, `products.public.ts`, `services/listProducts.ts`, `services/getProduct.ts`, canonical repository; `backend/tests/integration/productReads.test.ts` |
| [T004](#p03-s01-t004) | `backend/src/modules/products/services/createProduct.ts`, existing product route/controller/repository and workspace currency collaborator; `backend/tests/integration/productCreate.test.ts`, `productCurrencyConcurrency.test.ts` |
| [T005](#p03-s01-t005) | `backend/src/modules/products/products.public.ts`, `services/resolveProductSelection.ts`, `services/markProductUsed.ts` and canonical repository; `backend/tests/unit/productSnapshots.test.ts`, `backend/tests/integration/productEligibility.test.ts`; no public unit-lock HTTP route |
| [T006](#p03-s01-t006) | `backend/src/modules/products/services/updateProduct.ts`, product route/controller/repository/mapper and actual workspace currency public collaborator; `backend/tests/integration/productEdit.test.ts`, `productCurrencyConcurrency.test.ts`, `productEligibility.test.ts` |
| [T007](#p03-s01-t007) | `backend/src/modules/products/services/getProductArchivePreview.ts`, `services/checkProductArchiveEligibility.ts`, canonical source-owner public/read-repository collaborators; `backend/tests/unit/productArchivePolicy.test.ts`, `backend/tests/integration/productArchivePreview.test.ts` |
| [T008](#p03-s01-t008) | `backend/src/modules/products/services/archiveProduct.ts`, product route/controller/public/repository; `backend/tests/integration/productArchive.test.ts`, `productArchiveConcurrency.test.ts` |
| [T009](#p03-s01-t009) | `backend/src/modules/inventory/inventory.public.ts`, `inventory.routes.ts`, `inventory.controller.ts`, `inventory.mapper.ts`, `services/listInventory.ts`, `services/listMovements.ts`, `services/getMovement.ts` and actual owned read repositories as needed; `backend/tests/integration/productStockContext.test.ts` with independent policy/query/mapper tests |
| [T010](#p03-s01-t010) | `frontend/src/features/products/api.ts`, `queryKeys.ts`, `queries.ts`, `forms/ProductForm.tsx`, `components/ProductsTable.tsx`, `components/ProductDetail.tsx`; thin `frontend/src/pages/products/ProductsPage.tsx`, `ProductDetailPage.tsx`, `ProductCreatePage.tsx`, `ProductEditPage.tsx`; actual router; `frontend/tests/products/ProductForm.test.tsx`, `tests/e2e/products.spec.ts` |
| [T011](#p03-s01-t011) | `frontend/src/features/products/components/ArchiveProductDialog.tsx`, actual shared outcome/query hooks and product list/detail consumers; `frontend/tests/products/ArchiveProductDialog.test.tsx`, `tests/e2e/productArchive.spec.ts`, `productOutcomes.spec.ts` |
| [T012](#p03-s01-t012) | Affected preceding canonical source/tests, existing `backend/tests/support/` owned harness/barriers/faults, `tests/e2e/productAccessibility.spec.ts` and actual browser/AT/style procedures; real Evidence artifacts only during authorized execution |
| [T013](#p03-s01-t013) | This sprint, `00_Phase_Plan.md`, existing `Documents/37_Requirements_Traceability_Matrix.md`, `Documents/Implementation/PROGRESS.md`, `HANDOFF.md`, relevant `DECISIONS_LOG.md` and `BLOCKERS_AND_OPEN_QUESTIONS.md`; future authorized execution only |


## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Repository inspection at authoring | 2026-12-04 Asia/Calcutta; D:/POC/ERP; Git master with no resolvable HEAD; root AGENTS.md, proposal MD/PDF and Documents untracked | Preserve existing files; do not assume commit/remote/integration branch or invent a revision; this request creates only its exact Markdown |
| Existing documentation and prerequisite plans | 63 existing non-.git files before this write; all previously authored files unchanged; P03 phase plan and exact contracts present | This sprint is newly authored; its 13 local tasks do not silently change parent/index/control snapshots |
| Prior authored atomic tasks | P00: 14; P01: 18; P02: 27; all NOT STARTED with no application execution evidence | Actual prerequisite capability is unverified; no claimed ready owner/API/UI/DB/runner merely from an authored task |
| Application and environment | No application manifests/lockfiles/source/tests/evidence or established local replica/browser/AT/deployed-host capability | All implementation paths, scripts, targets, binaries and test runs below are planned until actually inspected/established |
| Current P03 directory | 00_Phase_Plan.md exists; requested P03-S01 absent before authoring; S02/S03 planned and absent | Create this file only; future sibling atomic associations remain UNBOUND |
| Structural references and supporting source | Proposal Markdown is initial requirement baseline; companion PDF supporting; existing Stockroom docs own exact selected contracts | No new reference-repository policy/version/credential/feature or approval gate imported; no change to reference repositories |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P03-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P03-S01-ENTRY-003 | Actual consumed owner/session/security/workspace/currency/plan/public UI/query/contract/runner and exact product index capability | Actual P02-S01/P02-S02 and P01 tasks; [P03-S01-T001](#p03-s01-t001) | NONE RECORDED | NOT RUN | Verify real producer/source/assertions; missing consumed capability is a precise blocker, not a fake handoff |
| P03-S01-ENTRY-004 | Independent safe synthetic target/run/app/worker/origin/session/DB/installed constraints and cleanup capability before any mutable test | P01/P02 actual harness; D34 sections 4/9; D35 section 6; [P03-S01-T001](#p03-s01-t001) | NONE RECORDED | NOT RUN | Establish exact owned context; no ordinary development/private/deployed/demo database fallback |
| P03-S01-ENTRY-005 | Needed exact product/read/archive/source contracts reconciled; first required action has satisfied dependencies | D14/D29-D31; phase gates; source/read owners; [P03-S01-T001](#p03-s01-t001) | NONE RECORDED | NOT RUN | No future successful posting is needed to begin product masters; no missing read code replaced by static success |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P03-GATE-001 / SG-03 | Entry before consumed work | Actual P01/P02 producer -> S01 | Current access/security/typed public contracts/UI/runner/currency and real installed constraints | NOT RUN; authored upstream tasks unexecuted | T001 verifies actual capability; central schedule P02-S02 dependency remains |
| Canonical scoped list/detail contracts | Before actual create/edit/detail UI integration | T002/T003 -> T004/T006/T009/T010 | Exact SKU/Qty/Minor/Currency/Expected/query/DTO/public types and actual reads | NOT RUN | Keep strict shared owner, no copied feature DTO or mass assignment |
| Product/currency/use controls | Before monetary mutation, first use, unit edit or final archive | P02 current controls + T004/T005/T006 -> callers | Real user/workspace/applicable currency/sorted product increments, original revision, caller's same bounded session | NOT RUN | No in-memory/no-op fence, nested commit or untrusted session/workspace |
| Whole-scope dependency reads | Before preview/final eligibility | Canonical inventory/purchasing/sales/transfers/counts read owners + T007 -> T008/T011 | Actual complete canonical predicates and safe categories/counts; final read after controls | NOT RUN | Implement needed narrow real read support; failed/inconsistent read denies eligibility |
| Product stock/movement read composition | Before claimed actual detail context | T009 + canonical owners -> T010 | Full finite exposed D30 read contract, bounded observation, known-zero/setup/error and exact source links | NOT RUN | Independent of future posted history; no stub/unbounded product DTO/duplicate read model |
| Actual current and later proof | Before sprint exit versus downstream integration | T012 -> T013; P04-P09 normal producers later | Real current SKU/currency/control/archive/query/API/UI/AT checks now; real source admission/history/races later | NOT RUN; downstream atomic association UNBOUND | No fake accepted fixture, postponed current UI lane or full-family credit from a supporting primitive |
| P03-S02 contacts and P03-S03 locations | Independent scheduled work / downstream consumption as actually needed | Actual P02 producer -> respective sprints; no hard product prerequisite invented | Shared actual access/UI/control and exact required public read ports; product/party/location work distinct | Planned, uncreated; UNBOUND atomic task IDs | Follow central default order within actual authorization; no sibling file or task automatically started |
| P04 entry / SG-04 | Downstream before first opening/physical/keyed action | Actual P03-S01 + P03-S03 -> P04-S01/S02 | Actual eligible product/bin identities and complete accepted identity/source/effect/marker/lookup/recovery mechanism before first physical effect | UNBOUND actual P04 tasks; NOT RUN | No requirement for future postings before current master work; no temporary opening/stock writer |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P03-S01-T001](#p03-s01-t001) | Verify the actual P02/P01 product execution handoff | Actual P01/P02 consumed capability; inspect in T001 | NOT STARTED; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T002](#p03-s01-t002) | Implement exact product contracts, normalization and canonical persistence mapping | [P03-S01-T001](#p03-s01-t001) | IN PROGRESS; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T003](#p03-s01-t003) | Implement scoped product lists, details and active selection reads | [P03-S01-T002](#p03-s01-t002) | IN PROGRESS; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T004](#p03-s01-t004) | Implement transactional product creation and current-currency admission | [P03-S01-T002](#p03-s01-t002), [P03-S01-T003](#p03-s01-t003) | IN PROGRESS; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T005](#p03-s01-t005) | Implement canonical product selection, unit-use and snapshot collaborators | [P03-S01-T002](#p03-s01-t002), [P03-S01-T003](#p03-s01-t003), [P03-S01-T004](#p03-s01-t004) | IN PROGRESS; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T006](#p03-s01-t006) | Implement atomic product edits with unit, currency and revision guards | [P03-S01-T002](#p03-s01-t002), [P03-S01-T004](#p03-s01-t004), [P03-S01-T005](#p03-s01-t005) | IN PROGRESS; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T007](#p03-s01-t007) | Implement full canonical archive predicates and read-only preview | [P03-S01-T003](#p03-s01-t003), [P03-S01-T005](#p03-s01-t005) | IN PROGRESS; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T008](#p03-s01-t008) | Implement transactional archive, repeated archive and retained identity | [P03-S01-T005](#p03-s01-t005), [P03-S01-T006](#p03-s01-t006), [P03-S01-T007](#p03-s01-t007) | IN PROGRESS; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T009](#p03-s01-t009) | Implement canonical product stock and movement read composition | [P03-S01-T002](#p03-s01-t002), [P03-S01-T003](#p03-s01-t003) | IN PROGRESS; canonical read producer implemented in `f5f95a2`; VERIFY rows NOT RUN | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T010](#p03-s01-t010) | Implement real product list, detail and create/edit screens | [P03-S01-T003](#p03-s01-t003), [P03-S01-T004](#p03-s01-t004), [P03-S01-T005](#p03-s01-t005), [P03-S01-T006](#p03-s01-t006), [P03-S01-T009](#p03-s01-t009) | IN PROGRESS; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T011](#p03-s01-t011) | Implement archive confirmation, blocker resolution and honest CRUD outcomes | [P03-S01-T007](#p03-s01-t007), [P03-S01-T008](#p03-s01-t008), [P03-S01-T010](#p03-s01-t010) | IN PROGRESS; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T012](#p03-s01-t012) | Qualify real product currency, unit, archive, read and UI invariants | [P03-S01-T001](#p03-s01-t001), [P03-S01-T002](#p03-s01-t002), [P03-S01-T003](#p03-s01-t003), [P03-S01-T004](#p03-s01-t004), [P03-S01-T005](#p03-s01-t005), [P03-S01-T006](#p03-s01-t006), [P03-S01-T007](#p03-s01-t007), [P03-S01-T008](#p03-s01-t008), [P03-S01-T009](#p03-s01-t009), [P03-S01-T010](#p03-s01-t010), [P03-S01-T011](#p03-s01-t011) | NOT STARTED; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |
| [P03-S01-T013](#p03-s01-t013) | Reconcile product sprint evidence and exact master/stock consumer handoff | [P03-S01-T001](#p03-s01-t001), [P03-S01-T002](#p03-s01-t002), [P03-S01-T003](#p03-s01-t003), [P03-S01-T004](#p03-s01-t004), [P03-S01-T005](#p03-s01-t005), [P03-S01-T006](#p03-s01-t006), [P03-S01-T007](#p03-s01-t007), [P03-S01-T008](#p03-s01-t008), [P03-S01-T009](#p03-s01-t009), [P03-S01-T010](#p03-s01-t010), [P03-S01-T011](#p03-s01-t011), [P03-S01-T012](#p03-s01-t012) | NOT STARTED; inspect canonical task state and scoped evidence | Product portion of P03 exits 007/008/012..018 as applicable; local AC/procedures in canonical task block |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P03-S01-T001

**Verify the actual P02/P01 product execution handoff**

- [ ] P03-S01-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify real current-owner/CSRF/control/currency/UI/query/product-contract prerequisites and exact safe synthetic context. Neither future contact/location CRUD nor successful future stock posting is an entry condition for building product masters.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Verify real current-owner/CSRF/control/currency/UI/query/product-contract prerequisites and exact safe synthetic context. Neither future contact/location CRUD nor successful future stock posting is an entry condition for building product masters. | FR-CAT-001..003; NFR-005/011/012/018; AS-018-C01/C07; SG-03 |
| Consumed/produced exact contracts | P03 phase sections 2-6; P02-S01/S02 actual tasks/handoffs; P01 schema/Core/harness; master/schedule/protocol | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T002-T009 consume actual verified interfaces; P03-S02/S03 and full stock/history producers remain independent planned work. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001..003; NFR-005/011/012/018; AS-018-C01/C07; SG-03 | P03 phase sections 2-6; P02-S01/S02 actual tasks/handoffs; P01 schema/Core/harness; master/schedule/protocol | Verify real current-owner/CSRF/control/currency/UI/query/product-contract prerequisites and exact safe synthetic context. Neither future contact/location CRUD nor successful future stock posting is an entry condition for building product masters. | P03-S01-T001-AC-001, P03-S01-T001-AC-002, P03-S01-T001-AC-003, P03-S01-T001-AC-004 | T002-T009 consume actual verified interfaces; P03-S02/S03 and full stock/history producers remain independent planned work. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P02-S01 owner/session/workspace controls and P02-S02 UI/settings handoffs; P01 real schema/runner/harness | Entry/action gate before consuming each interface | See parent phase P03-ENTRY-003 and P03-GATE-001; verify actual authored predecessor tasks and required safe target | NOT RUN; existing planned tasks unexecuted | Inspect actual producer task/source/evidence; record exact missing capability | Verify consumed prerequisites; do not invent or implement a duplicate owner/control/runner |
| This task's readiness inspection | Earned output, not entry prerequisite | Actual readiness/safe context/source and next task identified | No earned output | Do not demand this task's own successful inspection before starting that inspection | Run only authorized read/qualification work; do not start dependent action prematurely |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P02/P01 source/config/contracts/schema/runner/UI/harness and evidence | No application artifacts at authoring | Inspect current access, same-session controls/currency/plan, compiled web/contracts and owned real target | Reuse canonical owners; no fake producer or duplicate infrastructure |
| This sprint and existing phase/D37/PROGRESS/HANDOFF/DEC/BLK | Existing documentation | Actual task/worktree/source/input/readiness during execution | Only requested Markdown now |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual instructions/Git/worktree/status and real needed P02/P01 source/API/DB/UI/check proof; preserve unrelated edits and one-active-task ownership.
2. Read exact D14/D12/D13/D29-D31 and P03 archive/read/fixture boundaries, then actual manifests/lockfile/scripts before commands. Categories/units remain text, not new modules.
3. Establish explicit synthetic owner/workspace/currency/timezone/origin/security inputs and independent exact replica/run/worker/app capability with installed constraints.
4. Require actual P02 guarded plan service for any Pro fixture; product CRUD works on both plans. Do not directly patch plan or infer real private settings.
5. Verify needed canonical read/eligibility ports stage by stage. Zero-warehouse setup and later supplier/location/stock service availability are not reversed entry dependencies; current required product/read functionality still needs real code.
6. Record exact source/context/missing producer/next action, retaining C32-01 report-only correction and every actually consumed contract; current authoring runs no implementation task.
7. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T001-AC-001 | Needed producer inspected | Actual current authority/security/currency/control/shared UI/real harness capability matches source; missing consumed scope stays open | P03-ENTRY-003; AS-018-C01 | P03-S01-T001-VERIFY-001 |
| P03-S01-T001-AC-002 | Safe synthetic target established | Explicit fixed inputs and independent run/app/DB descriptor/capability/constraints before action | D34 section 4; D35 | P03-S01-T001-VERIFY-002 |
| P03-S01-T001-AC-003 | Future service absent | No false entry cycle or fake stock/history/read/owner/plan success; exact needed current implementation owner identified | P03-GATE-009/011; SG-04 | P03-S01-T001-VERIFY-003 |
| P03-S01-T001-AC-004 | Readiness/handoff recorded | Actual task/worktree/source/evidence/limits and concrete next ready step, no runtime result invented | AS-018-C07; D37/protocol | P03-S01-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T001-VERIFY-001 - Needed producer inspected | P03-S01-T001-AC-001; P03-ENTRY-003; AS-018-C01 | Actual code/API/DB/UI/assertion inspection; authored records not proof. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual current authority/security/currency/control/shared UI/real harness capability matches source; missing consumed scope stays open | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T001-VERIFY-002 - Safe synthetic target established | P03-S01-T001-AC-002; D34 section 4; D35 | Compare actual target/context to independent expected values; no private/default demo fallback. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Explicit fixed inputs and independent run/app/DB descriptor/capability/constraints before action | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T001-VERIFY-003 - Future service absent | P03-S01-T001-AC-003; P03-GATE-009/011; SG-04 | Read interface/dependency/source map and distinguish missing consumed scope from future qualification. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No false entry cycle or fake stock/history/read/owner/plan success; exact needed current implementation owner identified | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T001-VERIFY-004 - Readiness/handoff recorded | P03-S01-T001-AC-004; AS-018-C07; D37/protocol | Review real associations and missing capability. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual task/worktree/source/evidence/limits and concrete next ready step, no runtime result invented | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T001; P03-S01-T001-AC-001, P03-S01-T001-AC-002, P03-S01-T001-AC-003, P03-S01-T001-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T002-T009 consume actual verified interfaces; P03-S02/S03 and full stock/history producers remain independent planned work. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T001-AC-001, P03-S01-T001-AC-002, P03-S01-T001-AC-003, P03-S01-T001-AC-004 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T001 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T002-T009 consume actual verified interfaces; P03-S02/S03 and full stock/history producers remain independent planned work. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T002

**Implement exact product contracts, normalization and canonical persistence mapping**

- [ ] P03-S01-T002 complete: required implementation, verification, evidence and owning record updates passed.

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

Implement meaningful product input/output/query/scalar mapping and canonical model/repository interfaces using actual installed P01 schemas/indexes. Do not duplicate the product model or create category/unit collections.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Implement meaningful product input/output/query/scalar mapping and canonical model/repository interfaces using actual installed P01 schemas/indexes. Do not duplicate the product model or create category/unit collections. | FR-CAT-001/002; BR-003/004/025; NFR-004/011; AS-017-C02; AS-015-C04 supporting |
| Consumed/produced exact contracts | D14 sections 3-5/9-10; D29 sections 2-4/6.1/15-16; D30 sections 2/4-6/8/14; D04 module/exports | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T003-T011 consume the same exact product schemas/model/public ports; no category/unit API, stock field, automatic index repair or duplicate validation. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001/002; BR-003/004/025; NFR-004/011; AS-017-C02; AS-015-C04 supporting | D14 sections 3-5/9-10; D29 sections 2-4/6.1/15-16; D30 sections 2/4-6/8/14; D04 module/exports | Implement meaningful product input/output/query/scalar mapping and canonical model/repository interfaces using actual installed P01 schemas/indexes. Do not duplicate the product model or create category/unit collections. | P03-S01-T002-AC-001, P03-S01-T002-AC-002, P03-S01-T002-AC-003, P03-S01-T002-AC-004, P03-S01-T002-AC-005 | T003-T011 consume the same exact product schemas/model/public ports; no category/unit API, stock field, automatic index repair or duplicate validation. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T001](#p03-s01-t001) | Before consuming that earned output | Verify the actual P02/P01 product execution handoff; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/ product/query/selection/preview public schemas and tests | PLANNED; reuse actual compiled package | Exact D30 ProductCreate/Patch/Product/ProductQuery/Expected/ArchivePreview boundaries and normalization | No copied feature Zod DTOs, server imports or invented wire fields/enums |
| backend/src/modules/products/ validation/mapper/model/repository/public owners | PLANNED on actual P01 product model/constraints | Exact scoped identity/Long/BigInt/nullable/text/currency/revision/search mapping | No request-time index setup, duplicate product store or mass assignment |
| contracts tests; backend unit/integration mapping/constraint checks | PLANNED | Independent canonical/boundary/BSON/null/precision/index oracle | Metadata/model intention alone not actual API/constraint proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual P01 products model/validator/uq_products_workspace_sku and public package exports; reuse them and correct consumed producer gaps in their owning source before claiming readiness.
2. Implement exact SKU outer-trim/ASCII uppercase/finite 64-character code, NFC/name/category/unit bounds, required whole threshold/default amounts and optional category null contract.
3. Keep required numeric blank invalid versus explicit 0 valid; exact source bounds/minor-unit Currency pair, no exponent/fraction/unsafe coercion, price>cost rule or universal two-decimal assumption.
4. Implement ProductCreate reviewed currency; ProductPatch forbids SKU/status/stock/ownership, requires currency iff either default amount supplied and forbids it otherwise. Require at least one editable field/original expectedRevision.
5. Provide explicit safe Product/public revision/status/unit-use/archived DTO and normalized query/error mappings without exposing raw Mongoose/controls/bigint/secret fields.
6. Use canonical model-scoped repository/public types with nonoptional trusted workspace/session/deadline for mutations, no sibling internals/sessionless fallback.
7. Run independent boundary/normalization/null/unknown/precision/BSON/public import/index checks, recording actual scope; real read/create/edit/archive consumers follow.
8. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T002-AC-001 | Product scalar/field parsed | Exact canonical/text/null/blank versus explicit zero/money/Currency representations and independent min-max-adjacent vectors, no arbitrary normalization | AS-017-C02; AS-015-C04 supporting | P03-S01-T002-VERIFY-001 |
| P03-S01-T002-AC-002 | Create/Patch shape differs | Exact currency-if-money/no-currency-otherwise, immutable/privileged fields rejected and original revision preserved | D30 section 8; NFR-004 | P03-S01-T002-VERIFY-002 |
| P03-S01-T002-AC-003 | Canonical storage/unique identity inspected | Actual same-workspace active+archived SKU index/types/search keys and safe mapper agree with D29 | BR-025; D29/D34 | P03-S01-T002-VERIFY-003 |
| P03-S01-T002-AC-004 | Runtime/owner boundary consumed | Public exports resolve in web/API; one canonical model and browser-safe schemas, no category/unit administration | AS-018-C01; D04/D14 | P03-S01-T002-VERIFY-004 |
| P03-S01-T002-AC-005 | Error/DTO mapping used | Finite exact safe codes/context/headers/meta and no raw controls/secret/foreign record leakage | NFR-003/014; D30 | P03-S01-T002-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T002-VERIFY-001 - Product scalar/field parsed | P03-S01-T002-AC-001; AS-017-C02; AS-015-C04 supporting | Independent literal input/output/BSON/bounds/JPY cases with actual compiled contracts. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact canonical/text/null/blank versus explicit zero/money/Currency representations and independent min-max-adjacent vectors, no arbitrary normalization | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T002-VERIFY-002 - Create/Patch shape differs | P03-S01-T002-AC-002; D30 section 8; NFR-004 | Independent field-presence/null/unknown/SKU/stock/price-context vectors. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact currency-if-money/no-currency-otherwise, immutable/privileged fields rejected and original revision preserved | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T002-VERIFY-003 - Canonical storage/unique identity inspected | P03-S01-T002-AC-003; BR-025; D29/D34 | Raw owned metadata/type inspection plus actual boundary writes, no auto-DDL. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual same-workspace active+archived SKU index/types/search keys and safe mapper agree with D29 | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T002-VERIFY-004 - Runtime/owner boundary consumed | P03-S01-T002-AC-004; AS-018-C01; D04/D14 | Actual type/build/import and source/bundle review. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Public exports resolve in web/API; one canonical model and browser-safe schemas, no category/unit administration | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T002-VERIFY-005 - Error/DTO mapping used | P03-S01-T002-AC-005; NFR-003/014; D30 | Independent serializer/problem/foreign-canary assertions; real HTTP consumers later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Finite exact safe codes/context/headers/meta and no raw controls/secret/foreign record leakage | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T002; P03-S01-T002-AC-001, P03-S01-T002-AC-002, P03-S01-T002-AC-003, P03-S01-T002-AC-004, P03-S01-T002-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T003-T011 consume the same exact product schemas/model/public ports; no category/unit API, stock field, automatic index repair or duplicate validation. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T002-AC-001, P03-S01-T002-AC-002, P03-S01-T002-AC-003, P03-S01-T002-AC-004, P03-S01-T002-AC-005 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T002 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T003-T011 consume the same exact product schemas/model/public ports; no category/unit API, stock field, automatic index repair or duplicate validation. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T003

**Implement scoped product lists, details and active selection reads**

- [ ] P03-S01-T003 complete: required implementation, verification, evidence and owning record updates passed.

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

Implement actual GET products/list/detail and narrow active-read interfaces with exact literal search/pagination/observation behavior. Stock/context composition is separately T009, not embedded unbounded history or fabricated catalog totals.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Implement actual GET products/list/detail and narrow active-read interfaces with exact literal search/pagination/observation behavior. Stock/context composition is separately T009, not embedded unbounded history or fabricated catalog totals. | FR-CAT-002; NFR-003/004/007; AS-017-C02; AS-010-C01; V34-05/V31-13 |
| Consumed/produced exact contracts | D14 sections 9-10; D30 sections 3-5/8/14-15; D31 section 16.1; D13 scoped queries | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T004-T008 use exact safe current data; T010 UI uses real list/detail. T009 adds canonical stock/movement support without changing Product DTO. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-002; NFR-003/004/007; AS-017-C02; AS-010-C01; V34-05/V31-13 | D14 sections 9-10; D30 sections 3-5/8/14-15; D31 section 16.1; D13 scoped queries | Implement actual GET products/list/detail and narrow active-read interfaces with exact literal search/pagination/observation behavior. Stock/context composition is separately T009, not embedded unbounded history or fabricated catalog totals. | P03-S01-T003-AC-001, P03-S01-T003-AC-002, P03-S01-T003-AC-003, P03-S01-T003-AC-004 | T004-T008 use exact safe current data; T010 UI uses real list/detail. T009 adds canonical stock/movement support without changing Product DTO. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ query/repository/service/controller/routes/public mapper | PLANNED | GET /api/v1/products and /:id, active selection read and finite query/meta/headers | No invented selector endpoint, client workspace/pipeline/sort expression or mutable read |
| backend/tests/unit/ query normalization and integration/ actual scoped reads | PLANNED | Independent canonical IDs/search/accent/filter/tie-break/page/count/security/no-effect oracle | No fake static empty success or undocumented query fallback |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact D30 ProductQuery list/default active/archive/all, literal SKU-or-name substring and deterministic allowlisted SKU/name sorting with stable tie-breakers.
2. Apply outer trim/NFC/max100 search and consistent case-insensitive/accent-sensitive normalization; escape regex/operator syntax and reject unknown/malformed/duplicate query values rather than broaden.
3. Scope rows/detail/counts/duplicate-related context to trusted current workspace and same bounded response observation. Return exact success arrays/meta/full matching counts and valid beyond-range empty.
4. Expose only needed active product public read/selection ports for future callers; archived/all browser filters never authorize archived new operational selection.
5. Implement actual GET/HEAD/OPTIONS/Allow/no-store/404 behavior with S01 security/classification; no session/stock/control/balance materialization from ordinary read.
6. Run real private/foreign/archived/same-name/same-SKU-other-workspace/Unicode/tie-break/25+1/beyond-page/failed-read cases and independent request/storage no-effect checks.
7. Hand safe Product DTO/query contract to UI; detailed inventory/movement/warehouse group semantics remain T009 exact canonical read owner.
8. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T003-AC-001 | Authorized list/detail read | Real matching scoped records/metadata and private 404 behavior, no foreign count/record/error leakage | FR-CAT-002; AS-010-C01 | P03-S01-T003-VERIFY-001 |
| P03-S01-T003-AC-002 | Search/status/sort/page varied | Exact literal case/accent/trim/NFC/status/tie-break/query/page25/max100 and out-of-range behavior, no raw operator or unfiltered fallback | D14 section 9; D30 | P03-S01-T003-VERIFY-002 |
| P03-S01-T003-AC-003 | New operational selection requested | Only active correct scoped identity; archived read remains available as history context, not new admission authority | BR-024; D14 sections 8-9 | P03-S01-T003-VERIFY-003 |
| P03-S01-T003-AC-004 | Read/method/query fails | Exact error/method/header/no-store semantics, no false empty/zero and no data/control/session mutation | NFR-004/007; D30/D31 | P03-S01-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T003-VERIFY-001 - Authorized list/detail read | P03-S01-T003-AC-001; FR-CAT-002; AS-010-C01 | Actual authenticated API with independent current/foreign product ID oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Real matching scoped records/metadata and private 404 behavior, no foreign count/record/error leakage | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T003-VERIFY-002 - Search/status/sort/page varied | P03-S01-T003-AC-002; D14 section 9; D30 | Independent explicit search/IDs/26-row/page/count/invalid filter vectors. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact literal case/accent/trim/NFC/status/tie-break/query/page25/max100 and out-of-range behavior, no raw operator or unfiltered fallback | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T003-VERIFY-003 - New operational selection requested | P03-S01-T003-AC-003; BR-024; D14 sections 8-9 | Public read/selector cases and real archived/missing/foreign targets. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Only active correct scoped identity; archived read remains available as history context, not new admission authority | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T003-VERIFY-004 - Read/method/query fails | P03-S01-T003-AC-004; NFR-004/007; D30/D31 | Real GET/HEAD/OPTIONS/unsupported/failed-required-query plus complete before/after relevant state. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact error/method/header/no-store semantics, no false empty/zero and no data/control/session mutation | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T003; P03-S01-T003-AC-001, P03-S01-T003-AC-002, P03-S01-T003-AC-003, P03-S01-T003-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T004-T008 use exact safe current data; T010 UI uses real list/detail. T009 adds canonical stock/movement support without changing Product DTO. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T003-AC-001, P03-S01-T003-AC-002, P03-S01-T003-AC-003, P03-S01-T003-AC-004 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T003 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T004-T008 use exact safe current data; T010 UI uses real list/detail. T009 adds canonical stock/movement support without changing Product DTO. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T004

**Implement transactional product creation and current-currency admission**

- [ ] P03-S01-T004 complete: required implementation, verification, evidence and owning record updates passed.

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

Implement POST products through real current authority/currency/unique constraints in one bounded transaction. Product defaults are currency-bearing even at zero, and catalog creation never opens stock or establishes permanent posting lock.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Implement POST products through real current authority/currency/unique constraints in one bounded transaction. Product defaults are currency-bearing even at zero, and catalog creation never opens stock or establishes permanent posting lock. | FR-CAT-001; BR-004/005/022/025; AS-017-C02; AS-015-C03/C06 supporting; V31-12 |
| Consumed/produced exact contracts | D14 sections 3-4; D12 section 10; D29 section 6.1; D30 sections 6/8; D31 sections 4/6/14.2/15 | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T005/T006 use real product creation; P02 settings now observes actual currency-bearing product. No inventory opening or whole-AS currency/posting proof is earned. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001; BR-004/005/022/025; AS-017-C02; AS-015-C03/C06 supporting; V31-12 | D14 sections 3-4; D12 section 10; D29 section 6.1; D30 sections 6/8; D31 sections 4/6/14.2/15 | Implement POST products through real current authority/currency/unique constraints in one bounded transaction. Product defaults are currency-bearing even at zero, and catalog creation never opens stock or establishes permanent posting lock. | P03-S01-T004-AC-001, P03-S01-T004-AC-002, P03-S01-T004-AC-003, P03-S01-T004-AC-004, P03-S01-T004-AC-005 | T005/T006 use real product creation; P02 settings now observes actual currency-bearing product. No inventory opening or whole-AS currency/posting proof is earned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ create service/route/controller and canonical workspaces currency/public collaborators | PLANNED | Current user/workspace/currency control and reviewed Currency, actual unique insert/201 Location | No direct workspace settings/plan patch, nested transaction or stock initializer |
| backend/tests/integration/ create/duplicate/currency-race/rollback cases; unit exact amount validation | PLANNED | Actual real API/replica and independent identity/currency/control/no-effect oracle | Both-plan eligibility; Pro fixtures through real plan service only |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact ProductCreate and current private session/CSRF/origin, rejecting client owner/plan/status/stock fields and unexpected Idempotency-Key under D30.
2. In actual P01 runner recheck current session, acquire genuine user/workspace/currency controls before authoritative Currency and data predicates, preserve frozen reviewed input and exact numeric bounds.
3. Insert one active canonical product with unitLocked=false/defaults/threshold/nullable category and exact BSON/revision/provenance under installed workspace SKU uniqueness; no physical balance/reservation/movement/default location.
4. Return committed safe Product, 201+Location/meta only after known acceptance; translate actual named unique conflict safely to same-workspace duplicate context without exposing foreign product.
5. Ensure zero defaults still block later effective different workspace currency; product create does not itself set currencyLock. Real race versus P02 settings yields accepted currency or typed stale/blocker, never relabel entered numbers.
6. Exercise real same/case/space duplicate concurrent creates, distinct foreign SKU acceptance, archived retained SKU, after-write failure and product-versus-settings both legal orders under D34.
7. Treat lost response as non-keyed current canonical SKU/state/revision inspection, not automatic retry/new SKU/ledger; existence alone not proof of which request created it.
8. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T004-AC-001 | Valid product created | One correct active canonical product/201+Location; exact values and no stock/reservation/movement/first-posting lock side effect | FR-CAT-001; AS-017-C02 | P03-S01-T004-VERIFY-001 |
| P03-S01-T004-AC-002 | Duplicate/archived/foreign SKU | Same-workspace canonical duplicate rejected by installed constraint, archived code retained; foreign identical SKU independent/non-disclosing | BR-025; V34-05 | P03-S01-T004-VERIFY-002 |
| P03-S01-T004-AC-003 | Currency admission races settings | One legal ordering with original exact Currency/money and zero-default guard; no partial product/settings or relabel | BR-005/022; AS-015-C03/C06 product branch | P03-S01-T004-VERIFY-003 |
| P03-S01-T004-AC-004 | Invalid/security/after-write failure | Exact safe validation/auth/method/key/integrity failure and full abort including controls, no partial stock/material write | NFR-004/005; D30/D31 | P03-S01-T004-VERIFY-004 |
| P03-S01-T004-AC-005 | Create delivery uncertain | No automatic duplicate/clone/key, current authorized canonical lookup used with honest provenance limits | NFR-008; D14 section 10 | P03-S01-T004-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T004-VERIFY-001 - Valid product created | P03-S01-T004-AC-001; FR-CAT-001; AS-017-C02 | Real authenticated API/replica and independent raw product/workspace/control/stock state. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | One correct active canonical product/201+Location; exact values and no stock/reservation/movement/first-posting lock side effect | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T004-VERIFY-002 - Duplicate/archived/foreign SKU | P03-S01-T004-AC-002; BR-025; V34-05 | Real separate create transactions and independent canonical identity/scope oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Same-workspace canonical duplicate rejected by installed constraint, archived code retained; foreign identical SKU independent/non-disclosing | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T004-VERIFY-003 - Currency admission races settings | P03-S01-T004-AC-003; BR-005/022; AS-015-C03/C06 product branch | Actual P02 currency save versus create, separate sessions/barriers/both orders/fresh variations. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | One legal ordering with original exact Currency/money and zero-default guard; no partial product/settings or relabel | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T004-VERIFY-004 - Invalid/security/after-write failure | P03-S01-T004-AC-004; NFR-004/005; D30/D31 | Independent raw/request cases and real post-insert failure; no cleanup to simulate rollback. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact safe validation/auth/method/key/integrity failure and full abort including controls, no partial stock/material write | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T004-VERIFY-005 - Create delivery uncertain | P03-S01-T004-AC-005; NFR-008; D14 section 10 | Real commit/response suppression plus canonical reread; frontend actual recovery T011. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No automatic duplicate/clone/key, current authorized canonical lookup used with honest provenance limits | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T004; P03-S01-T004-AC-001, P03-S01-T004-AC-002, P03-S01-T004-AC-003, P03-S01-T004-AC-004, P03-S01-T004-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T005/T006 use real product creation; P02 settings now observes actual currency-bearing product. No inventory opening or whole-AS currency/posting proof is earned. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T004-AC-001, P03-S01-T004-AC-002, P03-S01-T004-AC-003, P03-S01-T004-AC-004, P03-S01-T004-AC-005 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T004 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T005/T006 use real product creation; P02 settings now observes actual currency-bearing product. No inventory opening or whole-AS currency/posting proof is earned. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T005

**Implement canonical product selection, unit-use and snapshot collaborators**

- [ ] P03-S01-T005 complete: required implementation, verification, evidence and owning record updates passed.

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

Provide the one real product public interface for new reviewed selection, retained source snapshot and monotonic first unit use within the caller's complete transaction. Qualify the bounded collaborator without pretending later PO/SO/count/stock services already exist.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Provide the one real product public interface for new reviewed selection, retained source snapshot and monotonic first unit use within the caller's complete transaction. Qualify the bounded collaborator without pretending later PO/SO/count/stock services already exist. | BR-006/024; NFR-004/005; AS-009-C01/C06 supporting; AS-015-C05 supporting; P03-EXIT-008/015 |
| Consumed/produced exact contracts | D14 sections 5-6/12; D29 sections 3-4/6.1; D30 section 6; D31 sections 6/14.1; D04 public module boundaries | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T006/T008 share canonical product guard; P04-P09 must use this interface for every relevant admitted/retained/removed dependency and qualify real source/stock history. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-006/024; NFR-004/005; AS-009-C01/C06 supporting; AS-015-C05 supporting; P03-EXIT-008/015 | D14 sections 5-6/12; D29 sections 3-4/6.1; D30 section 6; D31 sections 6/14.1; D04 public module boundaries | Provide the one real product public interface for new reviewed selection, retained source snapshot and monotonic first unit use within the caller's complete transaction. Qualify the bounded collaborator without pretending later PO/SO/count/stock services already exist. | P03-S01-T005-AC-001, P03-S01-T005-AC-002, P03-S01-T005-AC-003, P03-S01-T005-AC-004, P03-S01-T005-AC-005 | T006/T008 share canonical product guard; P04-P09 must use this interface for every relevant admitted/retained/removed dependency and qualify real source/stock history. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T004](#p03-s01-t004) | Before consuming that earned output | Implement transactional product creation and current-currency admission; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ public eligibility/read/snapshot/unit-use services and scoped repository | PLANNED | Nonoptional current workspace/actor/session/deadline, genuine product control and exact select/retain behavior | No nested commit, standalone unit-lock endpoint, client snapshot acceptance or competing product model |
| backend/tests/unit/ snapshot policy and integration/ real collaborator/control cases | PLANNED | Independent reviewed version/unit/default/snapshot/control and bounded source-witness/abort/race vectors | Coherent nonstock test composition only, no fake physical history or production temporary source writer |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact ProductSelect/ProductRetain contract under actual user/workspace/currency context and genuine sorted product eligibility increment in caller's P01 business session.
2. New select validates in-scope active product/current reviewed public revision/unit/currency and copies only source-owned required fields. Retain is allowed only for same already-saved source identity, preserves saved descriptive/default/currency facts and rechecks owning lifecycle/unit rules.
3. Implement monotonic unitLocked=false->true on first actual persisted operational use with proper public material revision advancement once; repeated use touches only required controls. Preserve the originally reviewed descriptive ProductSnapshot version through this own lock advancement.
4. Never clear use fact due to zero/cancellation/archive or mutate stock/source/accepted history from a master collaborator. An impossible retained unit mismatch fails as exact integrity contract, not conversion or silent snapshot rewrite.
5. Qualify exact session/order/control/numeric and new/retain/stale/foreign/archived cases with independent expected snapshot objects, including saved 1250 vs new1500 default vectors.
6. For real positive use/race proof, use only an explicitly labeled trusted isolated caller-contract test with coherent nonstock metadata/source witness, full required controls and installed schemas, or abort-only transaction observations where appropriate. Do not commit a free-floating use claim or fabricate an accepted receipt/count/movement.
7. Keep actual normal PO/SO/count/materialized-balance first-reference/freeze/end-to-end races assigned to P04-P09 consumers on this same implementation. A primitive witness is not normal service acceptance.
8. Record exact public interface/frozen values/revision/session assertions and later consumer obligations; T006/T008 use same product fence.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T005-AC-001 | New reviewed product selected | Current active same-workspace reviewed product/unit/currency passes and exact source-required snapshot copied; foreign/stale/archived rejected | BR-024; D30 section 6/D31 section 14.1 | P03-S01-T005-VERIFY-001 |
| P03-S01-T005-AC-002 | Retained source selected | Only exact saved same source/product retains frozen values despite permitted current metadata/default change, required eligibility/unit still checked | BR-006; AS-009-C01 supporting | P03-S01-T005-VERIFY-002 |
| P03-S01-T005-AC-003 | First/repeated unit use | Monotonic true fact/proper one visible revision advance and genuine eligibility increments; own lock change does not stale/rewrite reviewed snapshot | D29 section 4/D31 section 6; P03-EXIT-008 | P03-S01-T005-VERIFY-003 |
| P03-S01-T005-AC-004 | Unit/metadata/control conflict | Separate real attempts yield valid ordered result/original review and complete rollback, no no-op fence/sessionless fallback or nested commit | AS-009-C06 supporting; NFR-005 | P03-S01-T005-VERIFY-004 |
| P03-S01-T005-AC-005 | Interface/history/privacy reviewed | No public lock/unlock/raw snapshot/stock side effect; future producers must use same complete context and controls | AS-015-C05 supporting; D04/D14 | P03-S01-T005-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T005-VERIFY-001 - New reviewed product selected | P03-S01-T005-AC-001; BR-024; D30 section 6/D31 section 14.1 | Real scoped collaborator/context tests plus independent snapshot/version oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Current active same-workspace reviewed product/unit/currency passes and exact source-required snapshot copied; foreign/stale/archived rejected | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T005-VERIFY-002 - Retained source selected | P03-S01-T005-AC-002; BR-006; AS-009-C01 supporting | Independent 1250/1500/name/unit/currency retain-vs-select vectors and real canonical metadata edit. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Only exact saved same source/product retains frozen values despite permitted current metadata/default change, required eligibility/unit still checked | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T005-VERIFY-003 - First/repeated unit use | P03-S01-T005-AC-003; D29 section 4/D31 section 6; P03-EXIT-008 | Real same-session caller-contract witness or explicit abort-only observation, exact declared layer; no free-floating committed reference. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Monotonic true fact/proper one visible revision advance and genuine eligibility increments; own lock change does not stale/rewrite reviewed snapshot | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T005-VERIFY-004 - Unit/metadata/control conflict | P03-S01-T005-AC-004; AS-009-C06 supporting; NFR-005 | Real pre-gate barriers/after-write faults/current collaborator state; normal future source races remain assigned. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Separate real attempts yield valid ordered result/original review and complete rollback, no no-op fence/sessionless fallback or nested commit | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T005-VERIFY-005 - Interface/history/privacy reviewed | P03-S01-T005-AC-005; AS-015-C05 supporting; D04/D14 | Actual code/type/import/write-set review and exact later consumer matrix; full frozen history unverified. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No public lock/unlock/raw snapshot/stock side effect; future producers must use same complete context and controls | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T005; P03-S01-T005-AC-001, P03-S01-T005-AC-002, P03-S01-T005-AC-003, P03-S01-T005-AC-004, P03-S01-T005-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T006/T008 share canonical product guard; P04-P09 must use this interface for every relevant admitted/retained/removed dependency and qualify real source/stock history. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T005-AC-001, P03-S01-T005-AC-002, P03-S01-T005-AC-003, P03-S01-T005-AC-004, P03-S01-T005-AC-005 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T005 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T006/T008 share canonical product guard; P04-P09 must use this interface for every relevant admitted/retained/removed dependency and qualify real source/stock history. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T006

**Implement atomic product edits with unit, currency and revision guards**

- [ ] P03-S01-T006 complete: required implementation, verification, evidence and owning record updates passed.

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

Implement PATCH product as one real non-keyed revision-protected atomic change with correct price-context and unit-use guards, no silent SKU/status/ownership update or historical cascade.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Implement PATCH product as one real non-keyed revision-protected atomic change with correct price-context and unit-use guards, no silent SKU/status/ownership update or historical cascade. | FR-CAT-001; BR-004/005/006/022/024; AS-017-C02; AS-015-C03/C06 scoped; V34-05/V31-12 |
| Consumed/produced exact contracts | D14 sections 3/5-6; D12 section 10; D29 section 6.1; D30 sections 6/8; D31 sections 6/14.1-14.2/15 | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T007/T008 operate on current exact Product revision; T010/T011 render true dirty/unit/currency/stale/outcome behavior using this service. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001; BR-004/005/006/022/024; AS-017-C02; AS-015-C03/C06 scoped; V34-05/V31-12 | D14 sections 3/5-6; D12 section 10; D29 section 6.1; D30 sections 6/8; D31 sections 6/14.1-14.2/15 | Implement PATCH product as one real non-keyed revision-protected atomic change with correct price-context and unit-use guards, no silent SKU/status/ownership update or historical cascade. | P03-S01-T006-AC-001, P03-S01-T006-AC-002, P03-S01-T006-AC-003, P03-S01-T006-AC-004, P03-S01-T006-AC-005 | T007/T008 operate on current exact Product revision; T010/T011 render true dirty/unit/currency/stale/outcome behavior using this service. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T004](#p03-s01-t004) | Before consuming that earned output | Implement transactional product creation and current-currency admission; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T005](#p03-s01-t005) | Before consuming that earned output | Implement canonical product selection, unit-use and snapshot collaborators; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ edit service/route/repository/mapper plus workspaces currency public collaborator | PLANNED | Current access, genuine user/workspace/product controls, original revision and exact ProductPatch | No mass assignment, independent per-field partial save, optimistic stock or code/price history rewrite |
| backend/tests/unit/ edit policy; integration/ actual edit/currency/unit/stale/no-op/rollback | PLANNED | Independent full product/workspace/source/control before/after state and real mutable-order assertions | Source-witness tests labeled; actual later order/posting integration not fabricated |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact ProductPatch with expectedRevision and one or more eligible fields: SKU/status/stock/ownership always forbidden; currency required iff any default amount supplied and forbidden otherwise.
2. Revalidate current session/security per body and acquire genuine user/workspace/applicable currency/product controls before reading mutable predicates in same P01 runner context.
3. Check active state/original public revision, exact reviewed Currency pair when money context supplied, checked amounts/threshold/text/null rules and unitLocked=false for an effective unit change. An unchanged unit may accompany other valid fields.
4. Apply all allowed material fields/revision/provenance atomically; fresh same-value changed:false preserves material public revision/time while required internal controls remain truthful. Stale same-value still conflicts.
5. Preserve immutable SKU/workspace/status/use facts and all existing source line/price/name/unit/currency/history values; edit never initializes balance/reservation/movement or creates currencyLock.
6. Run actual price-bearing edit versus effective currency settings, unit edit versus T005 admitted-use witness, competing metadata edit/archive when available, revision exhaustion and failure after material/control writes.
7. Keep original review through bounded retries, safe typed denial and no fallback save; actual normal source currency/first-use/frozen 1250 histories remain assigned later.
8. Map known acceptance before encoding/refresh and non-keyed response loss to current revision/state inspection, not automatic retry or ledger. Hand exact response/error contracts to UI.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T006-AC-001 | Permitted material edit/no-op | Whole correct allowed save or fresh unchanged result, proper public/internal revisions and no SKU/status/source/stock changes | FR-CAT-001; AS-017-C02 | P03-S01-T006-VERIFY-001 |
| P03-S01-T006-AC-002 | Price context absent/present/stale | Exact conditional currency fields/current pair; actual settings conflict cannot relabel defaults or partially apply name/category | BR-005/022; AS-015-C03/C06 product branch | P03-S01-T006-VERIFY-002 |
| P03-S01-T006-AC-003 | Unit locked/unlocked/unchanged | Effective change only before use, unchanged allowed; first-use/metadata race yields valid order without clearing lock or rejecting own snapshot change | BR-024; D14 section 6/D31 | P03-S01-T006-VERIFY-003 |
| P03-S01-T006-AC-004 | Invalid/archived/stale/foreign/fault | Safe exact 422/409/404/security/integrity mapping and complete material/control rollback, no silent field drop/rebase | NFR-004/005; D30/D31 | P03-S01-T006-VERIFY-004 |
| P03-S01-T006-AC-005 | History/outcome boundary checked | No existing snapshot/amount cascade, accepted edit distinct from refresh failure and later error does not settle earlier unknown | BR-006; NFR-008 | P03-S01-T006-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T006-VERIFY-001 - Permitted material edit/no-op | P03-S01-T006-AC-001; FR-CAT-001; AS-017-C02 | Real API/replica and independent product/workspace/control/write-set oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Whole correct allowed save or fresh unchanged result, proper public/internal revisions and no SKU/status/source/stock changes | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T006-VERIFY-002 - Price context absent/present/stale | P03-S01-T006-AC-002; BR-005/022; AS-015-C03/C06 product branch | Real P02 currency save versus edit with both orders/original reviewed context. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact conditional currency fields/current pair; actual settings conflict cannot relabel defaults or partially apply name/category | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T006-VERIFY-003 - Unit locked/unlocked/unchanged | P03-S01-T006-AC-003; BR-024; D14 section 6/D31 | Real canonical edit and explicitly labeled T005 caller-contract overlap; normal later use integration remains open. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Effective change only before use, unchanged allowed; first-use/metadata race yields valid order without clearing lock or rejecting own snapshot change | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T006-VERIFY-004 - Invalid/archived/stale/foreign/fault | P03-S01-T006-AC-004; NFR-004/005; D30/D31 | Independent one-factor raw inputs and real after-write failure/full before/after. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Safe exact 422/409/404/security/integrity mapping and complete material/control rollback, no silent field drop/rebase | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T006-VERIFY-005 - History/outcome boundary checked | P03-S01-T006-AC-005; BR-006; NFR-008 | Independent write-set/snapshot vectors and real commit/response-loss; UI T010/T011, full real order history later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No existing snapshot/amount cascade, accepted edit distinct from refresh failure and later error does not settle earlier unknown | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T006; P03-S01-T006-AC-001, P03-S01-T006-AC-002, P03-S01-T006-AC-003, P03-S01-T006-AC-004, P03-S01-T006-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T007/T008 operate on current exact Product revision; T010/T011 render true dirty/unit/currency/stale/outcome behavior using this service. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T006-AC-001, P03-S01-T006-AC-002, P03-S01-T006-AC-003, P03-S01-T006-AC-004, P03-S01-T006-AC-005 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T006 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T007/T008 operate on current exact Product revision; T010/T011 render true dirty/unit/currency/stale/outcome behavior using this service. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T007

**Implement full canonical archive predicates and read-only preview**

- [ ] P03-S01-T007 complete: required implementation, verification, evidence and owning record updates passed.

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

Implement complete product archive eligibility and GET archive-preview across canonical stock/commitment/open source scope, with exact bounded blockers and no read-side effects. Future source producer writes must consume the same controls and extend integration proof.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Implement complete product archive eligibility and GET archive-preview across canonical stock/commitment/open source scope, with exact bounded blockers and no read-side effects. Future source producer writes must consume the same controls and extend integration proof. | FR-CAT-003; BR-020/024; AS-009-C04/C06 supporting; V31-11; P03-EXIT-012 |
| Consumed/produced exact contracts | D14 section 8; D17-D22 lifecycle/read owners; D29 source models; D30 sections 8/14; D31 sections 6/14.1/16.1 | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T008 reuses the complete predicate inside real mutation controls. T009 may share canonical read owners; later P04-P09 producers extend actual physical/history/race assertions. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-003; BR-020/024; AS-009-C04/C06 supporting; V31-11; P03-EXIT-012 | D14 section 8; D17-D22 lifecycle/read owners; D29 source models; D30 sections 8/14; D31 sections 6/14.1/16.1 | Implement complete product archive eligibility and GET archive-preview across canonical stock/commitment/open source scope, with exact bounded blockers and no read-side effects. Future source producer writes must consume the same controls and extend integration proof. | P03-S01-T007-AC-001, P03-S01-T007-AC-002, P03-S01-T007-AC-003, P03-S01-T007-AC-004, P03-S01-T007-AC-005 | T008 reuses the complete predicate inside real mutation controls. T009 may share canonical read owners; later P04-P09 producers extend actual physical/history/race assertions. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T005](#p03-s01-t005) | Before consuming that earned output | Implement canonical product selection, unit-use and snapshot collaborators; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ archive policy/preview/read composition/public service | PLANNED | Whole authorized product scope, exact finite canonical dependencies and read-only ArchivePreview DTO | No visible-page/warehouse filter clearance, preview lease or duplicate stock/history store |
| inventory/purchasing/sales/transfers/counts/ canonical public dependency query collaborators | PLANNED early read support where absent | Actual scoped complete quantity/active commitment/nonterminal source queries using caller read/transaction context | No sibling-internal import, fake static empty result, temporary business writer or unbounded document dump |
| backend/tests/unit/ independent predicate matrix; integration/ actual preview/query/failure/no-effect cases | PLANNED | All source-state branches at honest actual query/policy/available-service layer with bounded examples/counts | No orphan positive stock/fake posted/transit history; normal physical/source cases later services |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement canonical product predicate: all bin H/R zero/no unmatched active reservation, no receivable PO/transit quantities and no nonterminal PO/SO/transfer/count including drafts, using exact D31 stored state families.
2. Read across entire authorized product workspace, every relevant bin/warehouse/source and full matching records, not caller UI filters/pages or sums of available alone.
3. Use narrow public queries in canonical inventory/purchasing/sales/transfers/counts owners under D29/D30, creating required actual read support there if absent. Keep source type/state/quantity validation and required reads fail-closed on integrity/unavailability.
4. Implement GET /products/:id/archive-preview with correct missing/foreign/current/alreadyArchived/eligible/blockers under one bounded read observation and no user/workspace/product control, session or balance writes.
5. Return every applicable exact D30 category/count and bounded safe TargetRef examples/truncation, maximum 10 groups/25 total examples; don't invent incoming/transit category enums or arbitrary hrefs.
6. Terminal history/zero rows/posted zero-count alone must not block, while zero A with nonzero H/R and source zero unresolved transit cannot clear. Catalog monetary data continues to block later currency change even after archive.
7. Test actual canonical query code/metadata and coherent available nonstock/zero fixtures plus independent policy/query-expression vectors for unavailable physical-history cases. No fake accepted operation/count/movement/transit or direct balance patch for coverage.
8. Run real read-only preview/no-effect/failure/scope/bounded count examples; final archive T008 must re-evaluate same predicate after genuine controls, never trust this preview.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T007-AC-001 | Eligible/blocking product evaluated | Complete exact stock/commitment/incoming/transit/nonterminal matrix covers full scope with correct terminal/zero-history distinction | FR-CAT-003; AS-009-C04; D31 section 14.1 | P03-S01-T007-VERIFY-001 |
| P03-S01-T007-AC-002 | Hidden bin/page/warehouse or required read fails | No incomplete-scope clearance or zero from failure; integrity/unavailable safe denial | BR-020/024; NFR-007 | P03-S01-T007-VERIFY-002 |
| P03-S01-T007-AC-003 | Preview called/method varied | Actual safe bounded read-only DTO/headers/status and no business/control/session/balance mutation | D30 section 8; D31 section 16.1 | P03-S01-T007-VERIFY-003 |
| P03-S01-T007-AC-004 | Blocker categories/count/examples exceed display | All categories/true full counts retained, exact source bounds/truncation/authorized links and no raw/foreign payload | D30 ArchivePreview/BlockerGroup | P03-S01-T007-VERIFY-004 |
| P03-S01-T007-AC-005 | Canonical collaborator boundary reviewed | Real source-owned queries/no stubs or duplicate storage; preview not a reservation and later producers must share eligibility controls | P03-GATE-008/009/010; D04 | P03-S01-T007-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T007-VERIFY-001 - Eligible/blocking product evaluated | P03-S01-T007-AC-001; FR-CAT-003; AS-009-C04; D31 section 14.1 | Independent per-factor query/policy oracle and real coherent available fixtures; actual later physical/history proof explicitly assigned. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Complete exact stock/commitment/incoming/transit/nonterminal matrix covers full scope with correct terminal/zero-history distinction | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T007-VERIFY-002 - Hidden bin/page/warehouse or required read fails | P03-S01-T007-AC-002; BR-020/024; NFR-007 | Real canonical query/scope/failure injections and independent unchanged state; no fake stock baseline. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No incomplete-scope clearance or zero from failure; integrity/unavailable safe denial | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T007-VERIFY-003 - Preview called/method varied | P03-S01-T007-AC-003; D30 section 8; D31 section 16.1 | Real authenticated GET/HEAD/OPTIONS/foreign/missing and complete relevant before/after counts/revisions. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual safe bounded read-only DTO/headers/status and no business/control/session/balance mutation | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T007-VERIFY-004 - Blocker categories/count/examples exceed display | P03-S01-T007-AC-004; D30 ArchivePreview/BlockerGroup | Independent over-page/bounded example/foreign-canary fixtures, not visible page length as count. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | All categories/true full counts retained, exact source bounds/truncation/authorized links and no raw/foreign payload | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T007-VERIFY-005 - Canonical collaborator boundary reviewed | P03-S01-T007-AC-005; P03-GATE-008/009/010; D04 | Source/type/session/read-write review and explicit later admission/race owner matrix. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Real source-owned queries/no stubs or duplicate storage; preview not a reservation and later producers must share eligibility controls | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T007; P03-S01-T007-AC-001, P03-S01-T007-AC-002, P03-S01-T007-AC-003, P03-S01-T007-AC-004, P03-S01-T007-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T008 reuses the complete predicate inside real mutation controls. T009 may share canonical read owners; later P04-P09 producers extend actual physical/history/race assertions. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T007-AC-001, P03-S01-T007-AC-002, P03-S01-T007-AC-003, P03-S01-T007-AC-004, P03-S01-T007-AC-005 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T007 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T008 reuses the complete predicate inside real mutation controls. T009 may share canonical read owners; later P04-P09 producers extend actual physical/history/race assertions. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T008

**Implement transactional archive, repeated archive and retained identity**

- [ ] P03-S01-T008 complete: required implementation, verification, evidence and owning record updates passed.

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

Implement final non-keyed product archive as a genuine controlled revision-protected transaction, preserving SKU/default currency/unit-use/history/zero identity with safe no-op/stale and no force/delete/restore.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Implement final non-keyed product archive as a genuine controlled revision-protected transaction, preserving SKU/default currency/unit-use/history/zero identity with safe no-op/stale and no force/delete/restore. | FR-CAT-003; BR-020/022/024/025; AS-009-C04/C06 scoped; V31-11/V34-05 |
| Consumed/produced exact contracts | D14 section 8; D29 archive/use/identity; D30 section 8; D31 sections 4/6/14.1/15 | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T010/T011 wire actual archive effects and preview/blockers. Every future product dependency uses T005 guard and must qualify real source/stock admission races. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-003; BR-020/022/024/025; AS-009-C04/C06 scoped; V31-11/V34-05 | D14 section 8; D29 archive/use/identity; D30 section 8; D31 sections 4/6/14.1/15 | Implement final non-keyed product archive as a genuine controlled revision-protected transaction, preserving SKU/default currency/unit-use/history/zero identity with safe no-op/stale and no force/delete/restore. | P03-S01-T008-AC-001, P03-S01-T008-AC-002, P03-S01-T008-AC-003, P03-S01-T008-AC-004, P03-S01-T008-AC-005 | T010/T011 wire actual archive effects and preview/blockers. Every future product dependency uses T005 guard and must qualify real source/stock admission races. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T005](#p03-s01-t005) | Before consuming that earned output | Implement canonical product selection, unit-use and snapshot collaborators; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T006](#p03-s01-t006) | Before consuming that earned output | Implement atomic product edits with unit, currency and revision guards; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T007](#p03-s01-t007) | Before consuming that earned output | Implement full canonical archive predicates and read-only preview; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ archive service/route/controller/public guard | PLANNED | POST /products/:id/archive exact Expected, controls then complete current predicates and atomic Archive state/provenance | No mandatory reason, cleanup action, Idempotency-Key/ledger or SKU release |
| backend/tests/integration/ actual archive/preview-stale/edit/use/control race/fault/repeat cases | PLANNED | Real available writer/guard overlap and independent identity/material/control/source preservation | Physical/posting/history/race extension through normal later services, not fabricated fixtures |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate current security/exact Expected and non-keyed contract. In P01 bounded runner reacquire current session, genuine user/workspace/product eligibility, original expectedRevision and exact state before new-action predicate reads.
2. Re-evaluate T007 full canonical blockers within same actual session after fences; never accept a stale successful preview, preloaded candidate set, selected warehouse/page or no-op fence.
3. On eligible active record atomically persist only required product archive/material revision/actor/time plus controls, retaining SKU/currency/defaults/unitLocked and every source/stock/zero/history reference.
4. Fresh current already-archived response follows exact changed:false semantics without material revision/time/provenance churn; stale still 409. Required integrity/relationship failure remains safe, no implicit restore.
5. Blocked/fault/zero-match aborts whole tentative material/control work; no line catch-and-continue, nested commit, direct stock/price/reference cleanup or fallback save.
6. Exercise real preview then competing canonical metadata/reference-witness admission, edit/archive contention, after-write failure and duplicate archived-SKU creation. Distinguish current collaborator proof from full later order/stock producer races.
7. Return known committed detail, 200 with correct meta/headers; after loss inspect current record/revision/state/blocks before deliberate resubmit, no stock marker/replay claim.
8. Hand archived detail/read/selector/no-op/blocked/unknown contracts to UI and future active selection consumers.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T008-AC-001 | Clear active product archived | Actual atomic archive/detail, 200 with identity/SKU/default currency/use/zero/source data retained and no stock/history cleanup | FR-CAT-003; AS-009-C04 | P03-S01-T008-VERIFY-001 |
| P03-S01-T008-AC-002 | Preview stale/blocker/current admission changed | Final same-session full recheck rejects after genuine fences; no retained preview grant or partial effect | BR-020/024; AS-009-C06 scoped | P03-S01-T008-VERIFY-002 |
| P03-S01-T008-AC-003 | Fresh repeated/stale/forbidden archive | Exact changed:false for current alreadyArchived, stale 409, no restore/delete/reason/key loophole or SKU reuse | D30 section 8; BR-025 | P03-S01-T008-VERIFY-003 |
| P03-S01-T008-AC-004 | Fault/competing writer/control fails | Whole material/provenance/control rollback or one valid ordered outcome; original revision kept, no no-op fence | NFR-005; D31 | P03-S01-T008-VERIFY-004 |
| P03-S01-T008-AC-005 | Archived reads/uncertain result consumed | Read-only/history-safe detail/new-select denial and honest current-authorized outcome inspection; no clone/key/delete workaround | NFR-008; D14 section 10 | P03-S01-T008-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T008-VERIFY-001 - Clear active product archived | P03-S01-T008-AC-001; FR-CAT-003; AS-009-C04 | Real constrained API/replica and independent full relevant before/after state. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual atomic archive/detail, 200 with identity/SKU/default currency/use/zero/source data retained and no stock/history cleanup | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T008-VERIFY-002 - Preview stale/blocker/current admission changed | P03-S01-T008-AC-002; BR-020/024; AS-009-C06 scoped | Real preview/interleaved metadata/coherent reference-witness and source read oracle; physical source races later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Final same-session full recheck rejects after genuine fences; no retained preview grant or partial effect | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T008-VERIFY-003 - Fresh repeated/stale/forbidden archive | P03-S01-T008-AC-003; D30 section 8; BR-025 | Real API current/stale/repeat/unsupported methods/key and actual duplicate retained-SKU create. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact changed:false for current alreadyArchived, stale 409, no restore/delete/reason/key loophole or SKU reuse | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T008-VERIFY-004 - Fault/competing writer/control fails | P03-S01-T008-AC-004; NFR-005; D31 | Real separate attempts/pre-gate barriers and after-real-archive-write injection. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Whole material/provenance/control rollback or one valid ordered outcome; original revision kept, no no-op fence | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T008-VERIFY-005 - Archived reads/uncertain result consumed | P03-S01-T008-AC-005; NFR-008; D14 section 10 | Actual read/selector/commit-response-loss plus current canonical state; UI T011. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Read-only/history-safe detail/new-select denial and honest current-authorized outcome inspection; no clone/key/delete workaround | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T008; P03-S01-T008-AC-001, P03-S01-T008-AC-002, P03-S01-T008-AC-003, P03-S01-T008-AC-004, P03-S01-T008-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T010/T011 wire actual archive effects and preview/blockers. Every future product dependency uses T005 guard and must qualify real source/stock admission races. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T008-AC-001, P03-S01-T008-AC-002, P03-S01-T008-AC-003, P03-S01-T008-AC-004, P03-S01-T008-AC-005 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T008 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T010/T011 wire actual archive effects and preview/blockers. Every future product dependency uses T005 guard and must qualify real source/stock admission races. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T009

**Implement canonical product stock and movement read composition**

- [ ] P03-S01-T009 complete: required implementation, verification, evidence and owning record updates passed.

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

Supply real canonical bounded stock/movement reads required by product detail, including successful known-zero/no-warehouse/error states. Reuse or complete existing exact read owners; do not add an undocumented product-stock API or depend on successful future posting to build a read interface.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Supply real canonical bounded stock/movement reads required by product detail, including successful known-zero/no-warehouse/error states. Reuse or complete existing exact read owners; do not add an undocumented product-stock API or depend on successful future posting to build a read interface. | FR-CAT-002; NFR-003/004/007; AS-017-C02/C06 supporting; P03-EXIT-014 |
| Consumed/produced exact contracts | D14 section 7; D17/D23 bounded stock/history observations; D29 balances/movements/source models; D30 sections 5/12; D31 section 16.1 | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T010 consumes genuine product-scoped stock/movement reads. P04/P10 extend/qualify same owner with normal accepted nonzero/incoming/transit/history; no inventory write/whole report acceptance earned. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-002; NFR-003/004/007; AS-017-C02/C06 supporting; P03-EXIT-014 | D14 section 7; D17/D23 bounded stock/history observations; D29 balances/movements/source models; D30 sections 5/12; D31 section 16.1 | Supply real canonical bounded stock/movement reads required by product detail, including successful known-zero/no-warehouse/error states. Reuse or complete existing exact read owners; do not add an undocumented product-stock API or depend on successful future posting to build a read interface. | P03-S01-T009-AC-001, P03-S01-T009-AC-002, P03-S01-T009-AC-003, P03-S01-T009-AC-004, P03-S01-T009-AC-005 | T010 consumes genuine product-scoped stock/movement reads. P04/P10 extend/qualify same owner with normal accepted nonzero/incoming/transit/history; no inventory write/whole report acceptance earned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ canonical public read/repository/mapper and exact existing D30 read routes as needed | PLANNED early supporting read code | Product-scoped calls to GET inventory/movements/detail contracts with genuine canonical rows/meta/known-zero identities | No duplicate read model, new product history endpoint, report/CSV/dashboard or stock writer |
| products/ detail read composition and frontend-compatible exact contracts | PLANNED | Explicit scoped bounded warehouse/bin/product filters and stable source/link identities | Product DTO not silently widened with unbounded stock/history arrays |
| backend/tests/integration/ current product/zero/foreign/read failure/observation and unit/query-expression oracles | PLANNED | Real coherent nonstock/zero metadata and exact independent DTO/group/page/count/query behavior | Full nonzero/accepted/incoming/transit/history integration later through real normal services |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect/reuse actual inventory public reads. Implement needed actual queries/projections under inventory owner and exact D17/D30 finite DTO/query/method/error contract if exposed now; no lax product-only substitute or ad hoc endpoint.
2. Query real canonical balances/movements plus authorized product/warehouse/bin identities. Successful missing eligible active rows project exact warehouseZero/binZero/null balanceId/revision/displayKey, never fake durable balance identities or GET materialization.
3. Handle zero active warehouses as explicit setup, active missing stock as authoritative known-zero only after all required reads succeed, and missing/foreign/archived/wrong-parent/data-integrity behavior exactly from source.
4. Maintain bounded primary observation for rows/full matching counts/full matching visible-group totals and separately warehouse-wide incoming/transit context before bin narrowing. No page-derived totals/cross-product-unit sum or failed query becomes 0.
5. Preserve warehouse available<=product threshold inclusive rule, not per-bin/global pooled threshold; incoming/transit do not inflate available. Do not add low-stock report/dashboard/export feature.
6. Implement exact scoped movement pagination/detail/link mapping and frozen-versus-current labels without synthesizing movements from reservation/use/catalog changes. Full posted DTO projection vectors labeled, no fake stored accepted history.
7. Test actual zero/no-warehouse/coherent metadata/foreign/filters/pagination/read failure/no-effect and independent policy/query-expression boundary cases. If location CRUD absent, use only guarded coherent test metadata or legitimate no-warehouse setup, not a production fixture endpoint.
8. Hand real read contracts to T010 and actual P04/P10 extension owners; final full populated low-stock/incoming/transit/movement/source integration remains required later.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T009-AC-001 | Real product stock query succeeds | Exact scoped finite DTO/groups/meta and real eligible known-zero/no-warehouse setup, no fake balance ID/revision or write | FR-CAT-002; D30 section 12 | P03-S01-T009-VERIFY-001 |
| P03-S01-T009-AC-002 | Warehouse/bin/page/low-stock filters apply | Correct product/unit/warehouse scope/full matching sums and inclusive active warehouse threshold before bin narrowing | AS-017-C06 supporting; D14 section 7 | P03-S01-T009-VERIFY-002 |
| P03-S01-T009-AC-003 | Read/linked state fails | Unavailable/integrity/not-found/foreign/wrong-parent errors not empty or zero; archived inconsistent nonzero not hidden | NFR-003/007; D30/D31 | P03-S01-T009-VERIFY-003 |
| P03-S01-T009-AC-004 | Movement/history read used | Exact bounded canonical reads/recorded labels/source links, no catalog/reservation-generated movement or new endpoint | FR-CAT-002; D17/D30 | P03-S01-T009-VERIFY-004 |
| P03-S01-T009-AC-005 | Canonical layer and consumer ready | Actual source-owned read code/no stubs/duplicate model, product/detail DTO finite and full exposed read contract upheld | P03-GATE-009; D04 | P03-S01-T009-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T009-VERIFY-001 - Real product stock query succeeds | P03-S01-T009-AC-001; FR-CAT-002; D30 section 12 | Actual isolated read/API/DB/query oracle on coherent zero metadata; independent full before/after no-effect. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact scoped finite DTO/groups/meta and real eligible known-zero/no-warehouse setup, no fake balance ID/revision or write | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T009-VERIFY-002 - Warehouse/bin/page/low-stock filters apply | P03-S01-T009-AC-002; AS-017-C06 supporting; D14 section 7 | Independent exact grouping/zero/threshold/context query-expression fixtures plus actual available metadata; full nonzero service later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Correct product/unit/warehouse scope/full matching sums and inclusive active warehouse threshold before bin narrowing | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T009-VERIFY-003 - Read/linked state fails | P03-S01-T009-AC-003; NFR-003/007; D30/D31 | Actual required-query failure and independent scope/state observations. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Unavailable/integrity/not-found/foreign/wrong-parent errors not empty or zero; archived inconsistent nonzero not hidden | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T009-VERIFY-004 - Movement/history read used | P03-S01-T009-AC-004; FR-CAT-002; D17/D30 | Real empty/scoped metadata reads plus independent mapper vectors, full accepted physical history later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact bounded canonical reads/recorded labels/source links, no catalog/reservation-generated movement or new endpoint | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T009-VERIFY-005 - Canonical layer and consumer ready | P03-S01-T009-AC-005; P03-GATE-009; D04 | Actual code/type/HTTP/projection/read-effect review and exact later P04/P10 handoff. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual source-owned read code/no stubs/duplicate model, product/detail DTO finite and full exposed read contract upheld | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T009; P03-S01-T009-AC-001, P03-S01-T009-AC-002, P03-S01-T009-AC-003, P03-S01-T009-AC-004, P03-S01-T009-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T010 consumes genuine product-scoped stock/movement reads. P04/P10 extend/qualify same owner with normal accepted nonzero/incoming/transit/history; no inventory write/whole report acceptance earned. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T009-AC-001, P03-S01-T009-AC-002, P03-S01-T009-AC-003, P03-S01-T009-AC-004, P03-S01-T009-AC-005 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T009 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T010 consumes genuine product-scoped stock/movement reads. P04/P10 extend/qualify same owner with normal accepted nonzero/incoming/transit/history; no inventory write/whole report acceptance earned. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T010

**Implement real product list, detail and create/edit screens**

- [ ] P03-S01-T010 complete: required implementation, verification, evidence and owning record updates passed.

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

Wire real /app/products list/new/detail/edit and current stock/history context to actual APIs/shared P02 UI, with correct SKU/unit/currency controls and no fake stock or category/unit administration. Archive UI follows T011.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Wire real /app/products list/new/detail/edit and current stock/history context to actual APIs/shared P02 UI, with correct SKU/unit/currency controls and no fake stock or category/unit administration. Archive UI follows T011. | FR-CAT-001/002; FR-APP-001/002; NFR-004/006/007/008; AS-017-C02/C07/C08/C09 |
| Consumed/produced exact contracts | D14 section 11; D07 query/forms/epoch/outcome; D26/D27; D28 sections 5-6/8.1; D30 exact product APIs | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T011 completes real archive/blocker/non-keyed recovery interaction. T012 qualifies complete product flows/browser/AT; later feature pages remain separate. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001/002; FR-APP-001/002; NFR-004/006/007/008; AS-017-C02/C07/C08/C09 | D14 section 11; D07 query/forms/epoch/outcome; D26/D27; D28 sections 5-6/8.1; D30 exact product APIs | Wire real /app/products list/new/detail/edit and current stock/history context to actual APIs/shared P02 UI, with correct SKU/unit/currency controls and no fake stock or category/unit administration. Archive UI follows T011. | P03-S01-T010-AC-001, P03-S01-T010-AC-002, P03-S01-T010-AC-003, P03-S01-T010-AC-004, P03-S01-T010-AC-005 | T011 completes real archive/blocker/non-keyed recovery interaction. T012 qualifies complete product flows/browser/AT; later feature pages remain separate. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T004](#p03-s01-t004) | Before consuming that earned output | Implement transactional product creation and current-currency admission; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T005](#p03-s01-t005) | Before consuming that earned output | Implement canonical product selection, unit-use and snapshot collaborators; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T006](#p03-s01-t006) | Before consuming that earned output | Implement atomic product edits with unit, currency and revision guards; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T009](#p03-s01-t009) | Before consuming that earned output | Implement canonical product stock and movement read composition; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/products/ api/queryKeys/queries/forms/components and pages/products/ thin route wrappers | PLANNED | Actual list/detail/create/edit and stock/movement reads/scoped links, exact URL/query/form baselines | No mutable global product clone, optimistic facts, stock input, category/unit registry or valuation view |
| frontend/tests/ and tests/e2e/ actual product CRUD/search/detail/error states | PLANNED | Independent API-backed results/dirty/refetch/invalid/duplicate/unit/currency/zero/setup/unknown cases | No mocked successful backend credited as full API/stock/history proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact D28 routes and P02 auth/query/transport/semantic form/table/selector/outcome primitives to real list/detail/create/edit contracts.
2. Implement literal SKU/name search and active/archived/all finite URL state, default stable sort/page 25/max 100, 300 ms IME-safe search/history/reset, truthful matching totals and no cross-query/scope placeholder.
3. Render canonical SKU/name/category/unit/status/current defaults/threshold and actual product-scoped warehouse/bin stock/context. Keep known-zero/no-warehouse/loading/empty/failure/stale distinct and source/filtered links scoped; future full inventory/movement pages not called complete.
4. Create form displays canonical immutable SKU/unit/current workspace currency, zero numeric valid/blank invalid and currency-data consequence. Do not add opening stock, per-product currency chooser, price>cost or irreversible posting review for ordinary catalog save.
5. Edit keeps SKU read-only and absent from PATCH, unit change only when eligible, exact conditional currency field when prices submitted, original public revision preserved through dirty refetch/stale 409.
6. Submit once via real create/edit services; reset only accepted values and invalidate current product/detail/list/selector/affected implemented reads and workspace currency eligibility inside original scope.
7. Preserve accepted result separately from refresh failure; no automatic retry/clone/new SKU or old response overwriting newer epoch/revision. T011 completes user-visible uncertain create/edit/archive and archive dialog.
8. Run actual backend/browser/keyboard/validation/dirty/method/URL/read-error/unit/currency/foreign detail cases; full matrix T012.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T010-AC-001 | Actual list/query/page navigated | Correct server results/scope/count/URL/default/reset/back-forward/IME and no false zero/old-filter rows | FR-CAT-002; AS-017-C02/C07 | P03-S01-T010-VERIFY-001 |
| P03-S01-T010-AC-002 | Create product submitted | Canonical SKU/value/currency consequence and exact payload, no stock/category/unit admin, real 201 success or useful safe feedback | FR-CAT-001; AS-017-C02 | P03-S01-T010-VERIFY-002 |
| P03-S01-T010-AC-003 | Edit dirty/stale/locked/current value | Original baseline retained, immutable SKU absent, effective unit/currency rules visible, rejection atomic/no silent rebase | AS-017-C02/C08; D14 section 5-6 | P03-S01-T010-VERIFY-003 |
| P03-S01-T010-AC-004 | Product detail stock/history consumed | Actual bounded read/setup/known-zero/error/recorded-vs-current labels and correct scoped links, no fake IDs/page totals | FR-CAT-002; NFR-007 | P03-S01-T010-VERIFY-004 |
| P03-S01-T010-AC-005 | Known acceptance and scope retire | Current correct DTO reset/invalidation; refresh warning separate, old callback/401/toast/nav cannot change newer context | AS-017-C07/C08; AS-010-C05 | P03-S01-T010-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T010-VERIFY-001 - Actual list/query/page navigated | P03-S01-T010-AC-001; FR-CAT-002; AS-017-C02/C07 | Actual isolated browser/API with independent product IDs/order/26-row query oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Correct server results/scope/count/URL/default/reset/back-forward/IME and no false zero/old-filter rows | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T010-VERIFY-002 - Create product submitted | P03-S01-T010-AC-002; FR-CAT-001; AS-017-C02 | Real provision/current-context/browser/DB create and invalid/duplicate/blank versus explicit zero/precision cases. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Canonical SKU/value/currency consequence and exact payload, no stock/category/unit admin, real 201 success or useful safe feedback | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T010-VERIFY-003 - Edit dirty/stale/locked/current value | P03-S01-T010-AC-003; AS-017-C02/C08; D14 section 5-6 | Real edit API/metadata and clearly labeled use/snapshot fixture layer with independent request/persisted state. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Original baseline retained, immutable SKU absent, effective unit/currency rules visible, rejection atomic/no silent rebase | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T010-VERIFY-004 - Product detail stock/history consumed | P03-S01-T010-AC-004; FR-CAT-002; NFR-007 | Real read/no-warehouse/zero/error cases and request/link/meta oracle; populated history later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual bounded read/setup/known-zero/error/recorded-vs-current labels and correct scoped links, no fake IDs/page totals | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T010-VERIFY-005 - Known acceptance and scope retire | P03-S01-T010-AC-005; AS-017-C07/C08; AS-010-C05 | Real save/read-failure plus captured-epoch/browser component cases; T011/T012 full outcome integration. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Current correct DTO reset/invalidation; refresh warning separate, old callback/401/toast/nav cannot change newer context | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T010; P03-S01-T010-AC-001, P03-S01-T010-AC-002, P03-S01-T010-AC-003, P03-S01-T010-AC-004, P03-S01-T010-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T011 completes real archive/blocker/non-keyed recovery interaction. T012 qualifies complete product flows/browser/AT; later feature pages remain separate. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T010-AC-001, P03-S01-T010-AC-002, P03-S01-T010-AC-003, P03-S01-T010-AC-004, P03-S01-T010-AC-005 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T010 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T011 completes real archive/blocker/non-keyed recovery interaction. T012 qualifies complete product flows/browser/AT; later feature pages remain separate. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T011

**Implement archive confirmation, blocker resolution and honest CRUD outcomes**

- [ ] P03-S01-T011 complete: required implementation, verification, evidence and owning record updates passed.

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

Complete actual product archive dialog and product create/edit/archive response-loss/review behavior using shared route-lived nonphysical outcome infrastructure. No blind duplicate create, force archive, mandatory reason or stock-key recovery promise.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Complete actual product archive dialog and product create/edit/archive response-loss/review behavior using shared route-lived nonphysical outcome infrastructure. No blind duplicate create, force archive, mandatory reason or stock-key recovery promise. | FR-CAT-003; NFR-006/007/008/014; AS-009-C04; AS-017-C02/C07/C08/C09 |
| Consumed/produced exact contracts | D14 sections 8/10-11; D07/D13 access/outcome; D27 dialogs/blockers; D28 products/archive routes; D30 section 8 | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T012 verifies complete real product service/UI scope. P03-S02/S03 reuse shared UI/guard patterns only where contracts match; future source/stock histories remain separate. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-003; NFR-006/007/008/014; AS-009-C04; AS-017-C02/C07/C08/C09 | D14 sections 8/10-11; D07/D13 access/outcome; D27 dialogs/blockers; D28 products/archive routes; D30 section 8 | Complete actual product archive dialog and product create/edit/archive response-loss/review behavior using shared route-lived nonphysical outcome infrastructure. No blind duplicate create, force archive, mandatory reason or stock-key recovery promise. | P03-S01-T011-AC-001, P03-S01-T011-AC-002, P03-S01-T011-AC-003, P03-S01-T011-AC-004, P03-S01-T011-AC-005 | T012 verifies complete real product service/UI scope. P03-S02/S03 reuse shared UI/guard patterns only where contracts match; future source/stock histories remain separate. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T007](#p03-s01-t007) | Before consuming that earned output | Implement full canonical archive predicates and read-only preview; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T008](#p03-s01-t008) | Before consuming that earned output | Implement transactional archive, repeated archive and retained identity; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T010](#p03-s01-t010) | Before consuming that earned output | Implement real product list, detail and create/edit screens; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/products/ archive dialog/hooks/outcome consumers and actual detail/list actions | PLANNED | Read-only preview/current-blocker display plus deliberate final revision-based submit and retained identity UI | No stale preview grant, cleanup/reset/restore/SKU rename or invented browser archive route |
| frontend/tests/ and tests/e2e/ actual archive/dirty/unknown/current-scope scenarios | PLANNED | Real backend preview/final/blocked/no-op/stale/commit-response-loss/refresh failure | Pure future-history blocker display fixtures labeled; no fake accepted stock result |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Open a controlled product archive dialog naming actual SKU/product, retained-history/code effect and read-only preview with all safe category/count/example/truncation information.
2. Keep pending/failed/stale/blocked/eligible/alreadyArchived distinct; a failed read never becomes eligible. Resolve links via allowed TargetRef/context, not arbitrary href; no force or automatic dependency cleanup.
3. Final submit uses original current reviewed product expectedRevision to actual T008 and independent current security; preview does not reserve eligibility or update frozen revision silently.
4. Render accepted archived detail/list state from authoritative response, preserve read-only history/SKU and remove from new operational selection; current repeated no-op/stale follows source.
5. Use shared route-lived nonphysical owner: known acceptance before refresh, allowed Close view while pending/unknown, old scope callbacks retired. No mandatory reason, Idempotency-Key/journal/queue or navigation-cancels-commit.
6. After uncertain create inspect canonical SKU/current record/provenance without claiming exact request ownership; after uncertain edit/archive inspect current authorized revision/state/blockers before deliberate resubmit. Never invent replacement SKU, automatic clone or new posting intent.
7. Run actual preview then state-change-final rejection, accepted/no-op/stale/unknown/refresh-failed/dialog/keyboard/access-retirement journeys. Full required engine/AT/style/control qualification T012.
8. Record exact current master outcome versus later physical/order/history integration boundaries and source context.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T011-AC-001 | Archive dialog opened/read fails/blocked | Correct identity/effect and all current safe blockers/counts/links, no eligible-from-error or hidden force/reset/reason requirement | FR-CAT-003; AS-009-C04 | P03-S01-T011-VERIFY-001 |
| P03-S01-T011-AC-002 | Final action changed after preview | Actual service recheck surfaced, original revision retained and atomic safe denial; no preview lease/automatic rebase | BR-020; AS-017-C08 | P03-S01-T011-VERIFY-002 |
| P03-S01-T011-AC-003 | Archive accepted/repeated/stale | Authoritative retained archived detail/selector/list behavior and exact no-op/conflict; no code reuse/delete/restore | AS-017-C02/C07; D30 | P03-S01-T011-VERIFY-003 |
| P03-S01-T011-AC-004 | Create/edit/archive response uncertain | Current identity/state/revision inspection before deliberate next intent, no automatic duplicate/clone/key or false prior-no-effect claim | NFR-008; D14 section 10 | P03-S01-T011-VERIFY-004 |
| P03-S01-T011-AC-005 | Close/refresh/scope changes | Route-lived known/unknown outcome and accessible focus/reachable close remain, accepted-refresh warning separate and no retired private callback | AS-017-C07/C08/C09; AS-010-C05 | P03-S01-T011-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T011-VERIFY-001 - Archive dialog opened/read fails/blocked | P03-S01-T011-AC-001; FR-CAT-003; AS-009-C04 | Real preview API/browser; independent category/bounded example oracle and read failure. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Correct identity/effect and all current safe blockers/counts/links, no eligible-from-error or hidden force/reset/reason requirement | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T011-VERIFY-002 - Final action changed after preview | P03-S01-T011-AC-002; BR-020; AS-017-C08 | Actual preview/interleaved canonical edit/witness/blocker with persisted state. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual service recheck surfaced, original revision retained and atomic safe denial; no preview lease/automatic rebase | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T011-VERIFY-003 - Archive accepted/repeated/stale | P03-S01-T011-AC-003; AS-017-C02/C07; D30 | Real service/dialog/list/selector/query/DB observations. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Authoritative retained archived detail/selector/list behavior and exact no-op/conflict; no code reuse/delete/restore | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T011-VERIFY-004 - Create/edit/archive response uncertain | P03-S01-T011-AC-004; NFR-008; D14 section 10 | Real commit/response-suppression/read/history inspection and request-count oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Current identity/state/revision inspection before deliberate next intent, no automatic duplicate/clone/key or false prior-no-effect claim | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T011-VERIFY-005 - Close/refresh/scope changes | P03-S01-T011-AC-005; AS-017-C07/C08/C09; AS-010-C05 | Real browser modal/navigation/response/refetch/epoch cases and storage/log privacy review. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Route-lived known/unknown outcome and accessible focus/reachable close remain, accepted-refresh warning separate and no retired private callback | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T011; P03-S01-T011-AC-001, P03-S01-T011-AC-002, P03-S01-T011-AC-003, P03-S01-T011-AC-004, P03-S01-T011-AC-005 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T012 verifies complete real product service/UI scope. P03-S02/S03 reuse shared UI/guard patterns only where contracts match; future source/stock histories remain separate. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T011-AC-001, P03-S01-T011-AC-002, P03-S01-T011-AC-003, P03-S01-T011-AC-004, P03-S01-T011-AC-005 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T011 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T012 verifies complete real product service/UI scope. P03-S02/S03 reuse shared UI/guard patterns only where contracts match; future source/stock histories remain separate. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T012

**Qualify real product currency, unit, archive, read and UI invariants**

- [ ] P03-S01-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify the complete exposed product service/UI/control/read behavior at its real layers, including meaningful current races and exact later source-history limits. Required unavailable product browser/AT lanes stay open rather than waived.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Qualify the complete exposed product service/UI/control/read behavior at its real layers, including meaningful current races and exact later source-history limits. Required unavailable product browser/AT lanes stay open rather than waived. | FR-CAT-001..003; NFR-003..008/011/012/014; AS-009/AS-015 product branches; AS-017-C02/C07..C10; V34-05/V31-11/12/13/15 |
| Consumed/produced exact contracts | P03 phase sections 3/8-9; D14 section 13; D34 sections 3-5/7/9/11/13/16-17; D35/Evidence | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | T013 reconciles actual S01/phase contribution and precise next/current future consumer; no full P03, order/stock, published demo or host/release proof from product tests. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001..003; NFR-003..008/011/012/014; AS-009/AS-015 product branches; AS-017-C02/C07..C10; V34-05/V31-11/12/13/15 | P03 phase sections 3/8-9; D14 section 13; D34 sections 3-5/7/9/11/13/16-17; D35/Evidence | Qualify the complete exposed product service/UI/control/read behavior at its real layers, including meaningful current races and exact later source-history limits. Required unavailable product browser/AT lanes stay open rather than waived. | P03-S01-T012-AC-001, P03-S01-T012-AC-002, P03-S01-T012-AC-003, P03-S01-T012-AC-004, P03-S01-T012-AC-005, P03-S01-T012-AC-006 | T013 reconciles actual S01/phase contribution and precise next/current future consumer; no full P03, order/stock, published demo or host/release proof from product tests. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T001](#p03-s01-t001) | Before consuming that earned output | Verify the actual P02/P01 product execution handoff; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T004](#p03-s01-t004) | Before consuming that earned output | Implement transactional product creation and current-currency admission; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T005](#p03-s01-t005) | Before consuming that earned output | Implement canonical product selection, unit-use and snapshot collaborators; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T006](#p03-s01-t006) | Before consuming that earned output | Implement atomic product edits with unit, currency and revision guards; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T007](#p03-s01-t007) | Before consuming that earned output | Implement full canonical archive predicates and read-only preview; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T008](#p03-s01-t008) | Before consuming that earned output | Implement transactional archive, repeated archive and retained identity; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T009](#p03-s01-t009) | Before consuming that earned output | Implement canonical product stock and movement read composition; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T010](#p03-s01-t010) | Before consuming that earned output | Implement real product list, detail and create/edit screens; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T011](#p03-s01-t011) | Before consuming that earned output | Implement archive confirmation, blocker resolution and honest CRUD outcomes; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual product/contracts/workspaces/read-owner/frontend source and changed unit/API/real DB/browser suites | PLANNED prior task outputs | Fix introduced boundary/control/precision/identity/read/privacy/UI defects and run required meaningful assertions | Reuse valid unchanged P02 proof, not unrelated whole business suites after every task |
| backend/tests/support/ existing owned fixture/clock/fault/barrier and tests/e2e/ product procedures | PLANNED P01/P02 continuation | Coherent exact target/setup, real safe mutable overlap and after-write/response-loss/resource observations | No public fixture/fault route, orphan stock/free-floating use fact or fake accepted history |
| Actual keyboard/browser/AT/style/query measurements and task-owned safe evidence | PLANNED | Exact OS/versions/topology/browser/binary/viewport/input/NVDA/layer/oracle/result/limitations | No raw credentials/hash/session/token/private payload/capture or visual proof from static review |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual scripts/graph/code/evidence and run affected format:check/lint/typecheck/build/test:unit/test:integration/browser selectors with nonempty assertions; missing real target/binary/suite stays failed/unrun, not allow-no-tests.
2. Use actual provision/current-session/product/settings/plan services in independent owned real replica target. Keep metadata/source-witness/policy/query-expression fixtures coherent and explicitly labeled; no implicit P03-S02/S03 or future posting dependency.
3. Prove real canonical SKU uniqueness/retention, exact scalar/null/currency/unit/active/revision/no-op/foreign/demo-write/read-only and full material/control rollback with independent source/state snapshots.
4. Exercise actual product-versus-currency settings, duplicate creates, edit/archive and current canonical collaborator/reference-witness races with separate ClientSessions/requests, barriers before serialized fences, both legal orders and D34 bounded 10-iteration fresh-fixture overlap variation.
5. Verify all archive predicates/query code and honest available metadata/policy/source-state corpus, actual final recheck and no stale preview; full normal PO/SO/stock/count/transfer accepted-history/admission cases stay P04-P09/P12.
6. Exercise actual stock/movement read setup/zero/failure/scope/full-count/metadata cases, low-stock/query-expression boundaries and current-versus-recorded DTO mapping. No physical nonzero/history proof from a synthetic orphan row.
7. Qualify actual product list/detail/new/edit/archive/search/error/stale/blocked/pending/unknown/accepted-refresh/late access flows in D34 required stable Windows Chrome/Edge/Firefox and matching Playwright Chromium/Firefox/WebKit. Cover applicable 320x800, 390x844, 768x1024, 1024x768 and 1440x900 CSS-pixel states; every product screen at least 390 and 1440 widths. Exercise Chromium/WebKit 390x844 portrait/landscape touch emulation and label it as emulation.
8. Run real keyboard/NVDA+Edge/label/ref/focus/IME/dialog/summary/status and actual token contrast/reflow, 200% text, 320 CSS px/user-spacing/forced-colors/reduced-motion checks. Required unavailable current lane stays NOT RUN; native/device/host claims need their own proof.
9. Review API method/security/error/no-store/graph/test-hook/public-asset/log/storage boundaries; actual local/profile/isolated secure delivery and deployed proxy/native-host are separately named.
10. Record actual source/revision-or-worktree/environment/constraint/target/layer/fault/expected/observed/results/privacy/limits, preserving FAIL history and settled/quiesced revalidated cleanup; pass only required exposed scope, not global AS/V/phase.
11. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T012-AC-001 | Required source/contracts/API/persistence corpus runs | Actual strict exports/nonempty real product/constraint/security/scalar/current-state/read assertions pass exact scope | AS-018-C01; V34-05/V31-13/15 | P03-S01-T012-VERIFY-001 |
| P03-S01-T012-AC-002 | Mutable race/fault exercised | Genuine current controls/original reviewed context yield legal outcome/full definite rollback, no stale preview/no-op fence/partial catalog effect | NFR-005; V31-11/12; D34 section 9 | P03-S01-T012-VERIFY-002 |
| P03-S01-T012-AC-003 | Read/history/fixture proof bounded | Actual queries/known-zero/error/DTO/guard matrix qualified at named layer; normal future source/physical/posted/incoming/transit cases not fabricated or globally passed | P03-EXIT-012/014/015 | P03-S01-T012-VERIFY-003 |
| P03-S01-T012-AC-004 | Actual product UI/lifetimes checked | Real search/forms/unit/currency/archive/blocker/dirty/unknown/accepted-refresh/retirement outcomes and correct scoped links | AS-017-C02/C07/C08; V34-18/19 | P03-S01-T012-VERIFY-004 |
| P03-S01-T012-AC-005 | Required responsive/keyboard/AT lane evaluated | Correct actual labels/focus/IME/targets/contrast/complete review/reflow/user settings and named engines/NVDA; missing required remains open | AS-017-C09/C10; D34 section 13 | P03-S01-T012-VERIFY-005 |
| P03-S01-T012-AC-006 | Evidence/privacy/context and later limits reviewed | No secret/test/server/public payload leak or fake native/host/history result; real safe records and unqualified branches explicit | NFR-014/018; Evidence/D37 | P03-S01-T012-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T012-VERIFY-001 - Required source/contracts/API/persistence corpus runs | P03-S01-T012-AC-001; AS-018-C01; V34-05/V31-13/15 | Inspected real commands/assertions/independent oracle with exact safe target/context. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual strict exports/nonempty real product/constraint/security/scalar/current-state/read assertions pass exact scope | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |
| P03-S01-T012-VERIFY-002 - Mutable race/fault exercised | P03-S01-T012-AC-002; NFR-005; V31-11/12; D34 section 9 | Separate actual sessions/pre-gate barriers/both orders/bounded 10-iteration fresh-fixture overlap cases and after-write faults. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Genuine current controls/original reviewed context yield legal outcome/full definite rollback, no stale preview/no-op fence/partial catalog effect | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |
| P03-S01-T012-VERIFY-003 - Read/history/fixture proof bounded | P03-S01-T012-AC-003; P03-EXIT-012/014/015 | Actual read + independent policy/query/source-witness evidence and exact remaining consumer assertions. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual queries/known-zero/error/DTO/guard matrix qualified at named layer; normal future source/physical/posted/incoming/transit cases not fabricated or globally passed | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |
| P03-S01-T012-VERIFY-004 - Actual product UI/lifetimes checked | P03-S01-T012-AC-004; AS-017-C02/C07/C08; V34-18/19 | Actual isolated app/browser/API/DB plus labeled controlled seams; no mocked-auth completed flow. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Real search/forms/unit/currency/archive/blocker/dirty/unknown/accepted-refresh/retirement outcomes and correct scoped links | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |
| P03-S01-T012-VERIFY-005 - Required responsive/keyboard/AT lane evaluated | P03-S01-T012-AC-005; AS-017-C09/C10; D34 section 13 | Actual recorded stable channels/matching engines/viewports/input/AT and manual/computed observations. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Correct actual labels/focus/IME/targets/contrast/complete review/reflow/user settings and named engines/NVDA; missing required remains open | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |
| P03-S01-T012-VERIFY-006 - Evidence/privacy/context and later limits reviewed | P03-S01-T012-AC-006; NFR-014/018; Evidence/D37 | Source/artifact/log/storage/resource/evidence review with retained prior FAIL/NOT RUN. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No secret/test/server/public payload leak or fake native/host/history result; real safe records and unqualified branches explicit | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T012; P03-S01-T012-AC-001, P03-S01-T012-AC-002, P03-S01-T012-AC-003, P03-S01-T012-AC-004, P03-S01-T012-AC-005, P03-S01-T012-AC-006 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; T013 reconciles actual S01/phase contribution and precise next/current future consumer; no full P03, order/stock, published demo or host/release proof from product tests. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T012-AC-001, P03-S01-T012-AC-002, P03-S01-T012-AC-003, P03-S01-T012-AC-004, P03-S01-T012-AC-005, P03-S01-T012-AC-006 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T012 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | T013 reconciles actual S01/phase contribution and precise next/current future consumer; no full P03, order/stock, published demo or host/release proof from product tests. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S01-T013

**Reconcile product sprint evidence and exact master/stock consumer handoff**

- [ ] P03-S01-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile actual required product scope/code/assertions/records and give the exact next task or missing context. A completed product sprint is not a completed P03 phase or all snapshot/archive/currency/stock requirements.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Reconcile actual required product scope/code/assertions/records and give the exact next task or missing context. A completed product sprint is not a completed P03 phase or all snapshot/archive/currency/stock requirements. | NFR-018; AS-018-C07; P03-EXIT-007/008/012..018 contribution; SG-03/04 |
| Consumed/produced exact contracts | P03 phase sections 8-12; master/schedule/protocol; D37 section 14; Evidence/PROGRESS/HANDOFF/DEC/BLK | D14/D29/D30/D31; no sprint-defined replacement contract |
| Later/excluded boundary | Actual dependency-ready task under central order or precise UNBOUND locator/context; product capability alone does not complete contacts/locations/stock/source/history/public/host work. | Parent phase sections 3.3/6/12; central scope/schedule |
| Current authoring boundary | Define this task only; implementation/evidence/control records remain unchanged | One-file documentation authorization; no application task executed |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; P03-EXIT-007/008/012..018 contribution; SG-03/04 | P03 phase sections 8-12; master/schedule/protocol; D37 section 14; Evidence/PROGRESS/HANDOFF/DEC/BLK | Reconcile actual required product scope/code/assertions/records and give the exact next task or missing context. A completed product sprint is not a completed P03 phase or all snapshot/archive/currency/stock requirements. | P03-S01-T013-AC-001, P03-S01-T013-AC-002, P03-S01-T013-AC-003, P03-S01-T013-AC-004 | Actual dependency-ready task under central order or precise UNBOUND locator/context; product capability alone does not complete contacts/locations/stock/source/history/public/host work. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T001](#p03-s01-t001) | Before consuming that earned output | Verify the actual P02/P01 product execution handoff; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T004](#p03-s01-t004) | Before consuming that earned output | Implement transactional product creation and current-currency admission; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T005](#p03-s01-t005) | Before consuming that earned output | Implement canonical product selection, unit-use and snapshot collaborators; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T006](#p03-s01-t006) | Before consuming that earned output | Implement atomic product edits with unit, currency and revision guards; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T007](#p03-s01-t007) | Before consuming that earned output | Implement full canonical archive predicates and read-only preview; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T008](#p03-s01-t008) | Before consuming that earned output | Implement transactional archive, repeated archive and retained identity; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T009](#p03-s01-t009) | Before consuming that earned output | Implement canonical product stock and movement read composition; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T010](#p03-s01-t010) | Before consuming that earned output | Implement real product list, detail and create/edit screens; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T011](#p03-s01-t011) | Before consuming that earned output | Implement archive confirmation, blocker resolution and honest CRUD outcomes; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T012](#p03-s01-t012) | Before consuming that earned output | Qualify real product currency, unit, archive, read and UI invariants; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint; parent phase; existing D37/PROGRESS/HANDOFF and relevant DEC/BLK | Existing documentation | Actual task/localAC/procedure/source/AS/V/evidence/status/phase contribution and precise next action | No sibling record update by this one-file authoring request |
| Safe actual task-run evidence and receiving master/stock/source task contexts | Runtime evidence absent; future receiving atomic IDs UNBOUND | Real revision/OS/target/layer/result/limits/consumer identity and reuse context | No fabricated commit/run/test/target or automatic next file/feature/private action |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual T001-T012 earned output/evidence and sprint exits; this review earns its own evidence and does not require its own prior DONE or phase acceptance as entry.
2. Reconcile exact product/storage/wire/API/UI/currency/unit/archive/read/session/predicate/selection consumers and every required independent assertion; resolve true conflicts in owning spec/DEC/BLK during actual implementation.
3. Bind actual source/localAC/procedure/AS/V/constraint/environment/evidence through D37 section 14, preserve real failure history and explicit later normal source/race/history/host obligations.
4. Derive sprint index/phase/PROGRESS counts/state from actual required outcomes; no product helper/table/source-witness passed as full BR-006/BR-020/AS/V or final release.
5. Update existing HANDOFF with branch/worktree/task, completed/pending checks, exact block/resource/outcome uncertainty and concrete next action. Authoring this file performs none of those sibling updates.
6. Hand P03-S02/S03 actual independent P02/shared product/read interfaces as needed without inventing hard product dependency; P04 hard entry still requires actual products+locations and complete keyed protocol before opening.
7. Give P04-P09 exact canonical product guard/monotonic use/snapshot/retain/currency/archive/read ports plus precise normal source admission/freeze/posted-history/race tests still required; P10/P11/P12/P13 own actual remaining report/public/integrated/host/recovery work.
8. Check task/sprint only when full assigned implementation/verification/evidence/records agree. State actual next ready task or exact UNBOUND locator/input/authority, no automatic advancement.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T013-AC-001 | S01 scope/record review complete | Actual required product code/assertions/results/checkbox/index/phase contribution/PROGRESS agree, unresolved required remains open | AS-018-C07; completion rule | P03-S01-T013-VERIFY-001 |
| P03-S01-T013-AC-002 | Traceability/evidence associations valid | Exact source/localAC/procedure/AS/V/context/safe existing artifact and retained failure history bound honestly | D37 section 14; Evidence | P03-S01-T013-VERIFY-002 |
| P03-S01-T013-AC-003 | Receiving task/capability assessed | Actual next ready task or precise missing file/context/authority; no invented external atomic ID or reversed future posting dependency | Master/schedule/P03-GATE-015; SG-04 | P03-S01-T013-VERIFY-003 |
| P03-S01-T013-AC-004 | Later consumer/global obligations retained | Same product guard/read code reused and full source/snapshot/unit/archive/stock/public/host qualification remains assigned/open | NFR-018; P03 phase | P03-S01-T013-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T013-VERIFY-001 - S01 scope/record review complete | P03-S01-T013-AC-001; AS-018-C07; completion rule | Real source/task/exit/record comparison, not authored/checkmark percentage. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual required product code/assertions/results/checkbox/index/phase contribution/PROGRESS agree, unresolved required remains open | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T013-VERIFY-002 - Traceability/evidence associations valid | P03-S01-T013-AC-002; D37 section 14; Evidence | Actual artifact/revision-or-worktree/target/layer/privacy/source-hash review. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact source/localAC/procedure/AS/V/context/safe existing artifact and retained failure history bound honestly | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T013-VERIFY-003 - Receiving task/capability assessed | P03-S01-T013-AC-003; Master/schedule/P03-GATE-015; SG-04 | Inspect actual receiving record or exact planned UNBOUND locator and required source evidence. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual next ready task or precise missing file/context/authority; no invented external atomic ID or reversed future posting dependency | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T013-VERIFY-004 - Later consumer/global obligations retained | P03-S01-T013-AC-004; NFR-018; P03 phase | Review complete consumer matrix/status/remaining assertions; no automatic next work or full phase/global PASS. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Same product guard/read code reused and full source/snapshot/unit/archive/stock/public/host qualification remains assigned/open | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived sprint index | Record actual owner/state/revision-or-worktree, independently observed AC/checks, safe evidence and current next action | P03-S01-T013; P03-S01-T013-AC-001, P03-S01-T013-AC-002, P03-S01-T013-AC-003, P03-S01-T013-AC-004 | NOT STARTED; NOT RUN; NONE RECORDED; no task checked by authoring |
| Parent phase / existing PROGRESS | Reconcile only actual earned scope and required exits; derive counts from canonical task records | P03 product contribution; do not mark other sprints/whole phase complete | Future authorized execution only; current historical snapshots not edited |
| D37 / owning specification / existing DECISIONS_LOG and BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/child/task/AC/procedure/evidence and precise contract discrepancy/blocker | Task references above; D37 section 14; retain actual failure/NOT RUN and UNBOUND branches | No invented binding, changed source contract or duplicate tracker |
| Existing Evidence location and HANDOFF | Record actual source/context/target/date/procedure/expected/actual/limitation, scope/privacy and receiving task | Evidence/README naming/contents; Actual dependency-ready task under central order or precise UNBOUND locator/context; product capability alone does not complete contacts/locations/stock/source/history/public/host work. | Only real accepted evidence during authorized implementation; no placeholder evidence/control file now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No run/change context | Documentation definition only | P03-S01-T013-AC-001, P03-S01-T013-AC-002, P03-S01-T013-AC-003, P03-S01-T013-AC-004 | No application action or verification performed | NOT RUN | NONE RECORDED; inspect dependencies and actual source before claiming/starting task |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task owner | No earned implementation/verification capability | P03-S01-T013 and dependency register | All required checks remain NOT RUN; later scope not waived | Inspect actual prerequisite capability, claim one active task and execute only authorized work |
| Receiving owner / next action | Actual dependency-ready task under central order or precise UNBOUND locator/context; product capability alone does not complete contacts/locations/stock/source/history/public/host work. | Actual implementation and independent evidence not yet present | Missing downstream atomic association remains UNBOUND until authored/bound | Transfer exact current contracts/results/limits and concrete next dependency-ready action during authorized execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P03-S01-INT-001 - exact product API/storage identity | T002/T003/T004/T006; FR-CAT-001/002; AS-017-C02; AS-015-C04 scoped; V34-05/V31-15 | Independent exact canonical/space/case/Unicode/nullable/empty/zero/fraction/exponent/bounds/JPY and other Currency vectors; actual API/installed index/BSON/public graph, both plans | Only exact scoped valid product or safe whole rejection; immutable retained SKU, correct DTO/meta/no-op/stale and no stock/source/permanent-lock side effect | NOT RUN | NONE RECORDED; real revision/target/scripts/constraints not established |
| P03-S01-INT-002 - actual currency admission conflict | T004/T006/T012; BR-005/022; AS-015-C03/C06 product branch; V31-12 | Separate actual product-create or price-context-edit versus P02 effective currency-save requests on independent owned replica; pre-gate barrier, both legal orders and D34's additional bounded 10-iteration fresh-fixture overlap run; independent product/workspace/control oracle | One legal admitted outcome; no old monetary value relabel/partial product/settings, zero and archived monetary blockers remain, product alone creates no permanent posting lock | NOT RUN | NONE RECORDED; later first-posting/PO/SO/zero-count currency branches remain owning producers |
| P03-S01-INT-003 - unit-use/select/retain and snapshot boundary | T005/T006/T008/T012; BR-006/024; AS-009-C01/C06 and AS-015-C05 supporting; V31-11 | Actual same-session collaborator under genuine controls with coherent trusted nonstock source witness or abort-only observations; independent old/new descriptive/default/version vectors | New select uses current reviewed active identity; retain preserves saved facts, first use locks once without rejecting own advancement, unit edit cannot independently win; no committed free-floating use claim | NOT RUN | NONE RECORDED; full normal source reference/freeze/materialized-stock/history races P04-P09/P12 remain NOT RUN |
| P03-S01-INT-004 - complete archive query/policy/current action | T007/T008/T011/T012; AS-009-C04/C06; BR-020/022/024; V31-11 | Independent every applicable quantity/reservation/open-state/terminal branch, actual canonical query expressions/coherent available metadata, read failure and bounded example corpus; real preview/final/current writer/abort/no-op/stale | Whole authorized scope and all applicable true counts checked; preview changes nothing; final rechecks after controls; clear terminal/zero history allowed, conflicts and read/integrity failure deny, identity/provenance/use/history retained | NOT RUN | NONE RECORDED; normal nonzero/accepted/in-transit/posted history and dependent source races assigned P04-P09/P12 |
| P03-S01-INT-005 - actual read composition and metadata | T003/T009/T010/T012; FR-CAT-002; AS-017-C02/C06 supporting; V31-13 | Real inventory/movement query path on no-warehouse/known-zero/coherent metadata, independent exact row/null-ID/filter/sort/group/count/query oracle and injected required read failure | No read-side materialization or zero from failure; same authorized bounded observation and all matching totals/counts; correct active/archived/integrity, per-warehouse threshold and separate incoming/transit definitions | NOT RUN | NONE RECORDED; populated normal stock/movement/incoming/transit/low-stock/report integration P04-P10/P12 stays explicit |
| P03-S01-INT-006 - current access/security/non-keyed outcomes | T003-T011/T012; AS-010-C01; NFR-003/008/014; D13/D30 | Actual private/foreign/inactive/expired/revoked/malformed/method/CSRF/origin and recognized demo-write requests including demo plus owner cookie; real response loss/accepted-refresh/current scope retirement | Safe exact direct API denial and finite method/meta/error/no-store behavior; non-keyed key rejection, no replay ledger/new-key/new-SKU guess, accepted result stays accepted despite refresh failure, unknown stays inspectable | NOT RUN | NONE RECORDED; disabled demo/public-read projection not claimed as complete; later P11 public access remains |
| P03-S01-INT-007 - real product web and accessibility | T010/T011/T012; AS-017-C02/C07..C10; D34 sections 7/11/13/17 | Actual API-backed list/detail/new/edit/archive/search/dirty/stale/blocked/error/pending/unknown flows; required Windows stable Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit, viewport/input/keyboard/NVDA+Edge/style lanes | Observable exact product workflow, accessible labels/status/focus/dialogs and truthful zero/error/outcome; required unavailable lane remains open, emulation/native and static/visual claims separated | NOT RUN | NONE RECORDED; required current UI lanes cannot be silently deferred to P12; host/device/provider proof separate |
| P03-S01-INT-008 - real records and downstream handoff | T013; NFR-018; AS-018-C07; D37 section 14; P03-EXIT-018 contribution | Independent code/contracts/task/AC/procedure/evidence/exits/phase/PROGRESS/HANDOFF/DEC/BLK reconciliation with exact source and receiving interface | All required current scope evidence/records agree or exact gap remains open; contact/location/normal source/history/public/host/full-phase/release claims remain separately owned | NOT RUN | NONE RECORDED; documentation definition only, no current sibling association/status update |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S01-EXIT-001 | Actual private product create/edit/search/list/detail/archive workflow and exact category/unit/threshold/default-price fields work with retained canonical SKU, real stock context and authoritative server behavior on both plans | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P03-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P03-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P03-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P03-S01-EXIT-005 | Actual product versus currency-save and canonical use/unit/select/retain controls preserve exact original review, same-session boundaries and one legal outcome | INT-002/003; P03-EXIT-008/015 contribution | NONE RECORDED | NOT RUN | Real required currency/use/control assertions pass; normal source/freeze/history obligations remain explicitly later |
| P03-S01-EXIT-006 | Complete canonical archive predicates/read-only preview, genuine final recheck, current writer/rollback/no-op/stale and retained identity all pass | INT-004; P03-EXIT-012/013 product contribution | NONE RECORDED | NOT RUN | No unimplemented predicate or failed-read clearance; no fake accepted physical history as proof |
| P03-S01-EXIT-007 | Actual canonical stock/movement read support, scope/identity/known-zero/error/count/filter behavior and current UI consumers pass | INT-005; P03-EXIT-014/016 product contribution | NONE RECORDED | NOT RUN | Implement exact current reads; assign remaining populated/history/low-stock/report integration precisely |
| P03-S01-EXIT-008 | Required actual API/security/real replica/concurrency/fault/browser/keyboard/AT/style checks for exposed product scope pass and later normal-source/host boundaries are honest | INT-001..007; P03-EXIT-017 contribution; D34 | NONE RECORDED | NOT RUN | Any required current FAIL/NOT RUN prevents sprint completion; no mock-to-real credit |
| P03-S01-EXIT-009 | Task/procedure/requirement/evidence bindings and actual next master/stock consumer agree without completing unrelated phase/release scope | T013/INT-008; P03-EXIT-018 contribution; SG-03/04 | NONE RECORDED | NOT RUN | S02/S03 and downstream atomic associations remain UNBOUND until authored; earn and record real capability before handoff |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Exact shared product contracts and canonical product model/repository/public owners | PLANNED implementation; no source exists at authoring | T002-T008 and exact owning D29/D30/D31 constraints | NONE RECORDED |
| GET/POST /api/v1/products; GET/PATCH /api/v1/products/:id; GET /:id/archive-preview; POST /:id/archive | PLANNED real non-keyed product API | T003/T004/T006/T007/T008; strict methods/scopes/headers/errors/meta | NONE RECORDED |
| Actual required canonical inventory/movement public read support | PLANNED early read implementation in inventory owner; no report/stock writer | T009; INT-005; exact exposed D30 DTO/query/method contract | NONE RECORDED |
| Real product routes/forms/table/detail/archive/outcome integration | PLANNED web implementation on P02 shared components and query/transport | T010/T011; INT-006/007; D28 product routes | NONE RECORDED |
| Meaningful unit/API/real replica/query/control/browser/accessibility procedures and safe evidence | PLANNED implementation/evidence; no command executed now | Each local AC/VERIFY; T012; INT-001..007 | NONE RECORDED; no placeholder test/evidence created |
| This sprint plan and future actual control/traceability/handoff updates | Only this Markdown authored now; runtime/control updates future | T013; INT-008; all current statuses remain NOT STARTED/NOT RUN | No runtime evidence; sibling documents unchanged |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Planned P03-S02 contacts and P03-S03 locations | Actual P02/shared security/UI/control interfaces and needed canonical product/read contracts when earned; no hard product-first dependency invented | Current T001-T012 evidence NONE RECORDED | Sibling sprint files uncreated; atomic associations UNBOUND; own contacts/locations archive/read/cap/UI/race scope | Follow central order and actual authorized dependency-ready task; do not generate or execute a sibling automatically |
| Planned [P04-S01 opening/core](../Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md) and [P04-S02 consistency](../Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) | Actual active product identity/selection/unit/currency/eligibility/read interfaces plus actual S03 bin/warehouse capability | T004-T009/T012 evidence when earned; D14/D16/D29-D31; SG-04 | UNBOUND P04 atomic tasks; complete normal source/effect/marker/lookup/recovery path before first stock/keyed action | Verify both product and location prerequisites, reuse same controls and qualify actual first materialized use/stock and source races without temporary writer |
| Planned P05-P09 normal purchase/sales/fulfillment/transfer/count services | Original reviewed ProductSelect/ProductRetain/snapshot/unit-use/currency/dependency/archival contracts; no cascade | T005/T007/T008/T009 interfaces and exact future real evidence | UNBOUND consumer atomic tasks; saved 1250-to-1500/frozen order/history/reference/admission/removal/unit/currency/archive/physical predicates still NOT RUN | Bind real caller tasks and run actual normal service/source/stock integration on same canonical implementation |
| Planned P10 reports, P11 billing/demo/landing, P12 integrated acceptance | Exact read/threshold/current-versus-recorded/scope/privacy interfaces; current private product UI proof only | T009-T012 earned evidence and source context | Full populated reports/export/demo projection/seed/captures/integrated requirements unimplemented; UNBOUND atomic tasks | Reuse actual read owners, preserve all exact remaining child assertions and qualify each real consumer |
| Planned P13 deployment/recovery/release | Typed data/contracts and safe local evidence context, when earned | D35/D36 and actual source/evidence; no host proof now | Proxy/provider/native-host/recovery/release gates NOT RUN and separately owned | Qualify actual target at required layer; no local/helper/UI success as release/restore proof |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Reference window narrower than actual full safeguards | All tasks/exits; central estimate | Schedule owns forecast; retain required acceptance and reforecast actual effort | Planning assumption only; no acceptance omitted to meet D020-D022 |
| Exact SKU/index/normalization drift or archive reuse | T002/T004/T006/T008 | D14/D29/D30; actual uq_products_workspace_sku, canonical retained identity | NOT RUN; use actual installed constraint and independent concurrent API/BSON oracle |
| Zero default or archived monetary product overlooked; client stale currency relabeled | T004/T006/INT-002; AS-015-C03/C06 | Actual P02 current-currency service, genuine workspace/currency controls and owning DEC/spec | NOT RUN; actual create/edit/settings race, reviewed pair and blockers; permanent posting lock not invented |
| No-op fence, unit-use free-floating fixture, lost reviewed snapshot or master cascade | T005/T006/T008/INT-003; DEC-005/010 | D31 genuine controls/same-session/monotonic lock/original review; normal caller integration later | NOT RUN; coherent trusted nonstock witness labeled or abort-only observation; no fake source/stock acceptance |
| Archive preview treated as permission or incomplete scope/state set | T007/T008/T011/INT-004 | D14/D30/D31; actual canonical queries/all applicable blockers/final recheck and safe bounds | NOT RUN; required read/integrity failure denies, no selected-page/warehouse-only clearance/history-only blocker |
| Future source availability used as entry cycle or missing read returns static zero | T001/T005/T007/T009 | Parent phase sections 3.3/6; SG-04; canonical read and dependency ports | NOT RUN; needed real reads now, full populated/accepted service proof later; no duplicate model/temporary writer |
| Required UI lane missing or accepted/unknown conflated | T010-T012/INT-006/007 | D07/D27/D28/D34; current required browser/keyboard/AT/style evidence | NOT RUN; preserve accepted save if refresh fails, inspect non-keyed uncertainty; missing required lane blocks sprint |
| Unsafe target/fixture/cleanup or private evidence leak | T001/T012; D34/D35/Evidence | Independent exact target/capability before action, quiesce/reconcile before cleanup, synthetic redacted evidence | NOT RUN; no private/deployed/ordinary dev fallback, no destructive seed/reset/fixture route |
| Unbound downstream or source-code check passed as entire requirement/phase | T013; AS-018-C07; D37 | Existing source/traceability/phase/progress/handoff/DEC/BLK ownership | NOT RUN; retain exact later consumer/host/full-source assertions and no current sibling updates |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

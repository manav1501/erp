# 11 - POC Scope and Future Roadmap

**Qualification routing (DEC-023, 2026-12-09):** P00–P13 own implementation; all test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation now belong to [P14](Implementation/Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Earlier phase labels in procedure/traceability tables identify source context and route through the [migration index](Implementation/Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). They do not gate implementation completion. Product requirements and independent proof obligations are unchanged.


> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/11_POC_Scope_and_Future_Roadmap.md`  
> Status: first-release scope and roadmap baseline; no implementation, gate acceptance or delivery dates established by this file.

## 1. Purpose and authority

This document defines what Stockroom must include in its first portfolio POC, what remains deferred, how the five delivery milestones relate to the agreed phases, and what evidence is required before the release can be called complete. It also describes possible later work without treating that work as an approved implementation backlog.

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [overview](01_Project_Overview.md), [requirements](02_Features_and_Requirements.md), [journeys and acceptance criteria](10_User_Journeys_and_Acceptance_Criteria.md) and [AGENTS.md](../AGENTS.md). Preserve the decisions already selected in documents [03](03_Tech_Stack.md), [04](04_Project_Structure.md), [05](05_Database_Design.md), [06](06_API_Design.md), [07](07_State_Management_Architecture.md), [08](08_UI_UX_Guidelines.md) and [09](09_System_Architecture_and_Data_Flow.md).

Document 02 owns FR/BR/NFR/AS/Q/DEF identities. This file owns release inclusion, exclusions, milestone boundaries and aggregate release gates. Domain specifications elaborate behavior; documents 29-31 own exact data/API/consistency contracts. A phase plan or a missing specification cannot silently remove an included requirement.

The [documentation index](README.md) owns the agreed filenames. Implementation plans, progress and evidence records are separate requested artifacts and may still be absent. This request authors only `Documents/11_POC_Scope_and_Future_Roadmap.md`; it does not create those artifacts or authorize application work, publishing, deployment or spending.

## 2. First-release product boundary

Stockroom is a TypeScript MERN web POC for small distributors and wholesalers. It must connect purchasing, warehouse receiving, sales commitments, picking, full shipment, transfers, counts and physical movement history, with useful operational views and enforced access/plan rules.

The release comprises three connected deliverables:

1. A private owner web workspace and authoritative Express/MongoDB backend supporting the included operations.
2. A separate read-only public Pro sample workspace for an office-accessories distributor with Surat and Ahmedabad warehouses and coherent operational history.
3. A public landing page that describes the implemented POC accurately, links to demo/private sign-in and uses actual synthetic-workspace screenshots when ready.

The POC qualifier limits product breadth and operational scale; it does not waive stock integrity, isolation, retry correctness, accessibility targets or required verification. A working form without its authoritative server rules, a mock-only stock workflow or a static demo that fabricates acceptance does not satisfy the release.

### Actors and commercial model

| Dimension | First-release boundary |
| --- | --- |
| Private application actor | One real configured Workspace Owner/Admin account, provisioned from deployment configuration. |
| Public actor | Read-only demo visitor; no shared owner credentials required or published. |
| Suppliers/customers | Business/contact records, not application users. |
| Private access | Server-persisted owner session and server-derived workspace access; no public registration/onboarding. |
| Starter | One owner seat, one active warehouse; included base operations/reports, no transfer operations or report CSV export. |
| Pro | One owner seat, up to three active warehouses; adds transfer operations and report CSV export. |
| Prices | Illustrative $0 and $29 USD/month; subscription changes are simulated and charge no money. |
| Currency | One configured base currency per workspace, set before the defined first posting and locked afterward; plan USD prices do not select it. |

Downgrade requires one active warehouse and no unfinished transfers. Existing records and transfer history stay readable. Public demo CSV exposure remains Q-007; a Pro sample badge alone does not settle that public-download policy.

## 3. Included capability register

**Core**, **Showcase** and **Support** describe responsibility/grouping, not required versus optional work. Every included FR and its applicable BR/NFR/acceptance obligations is part of the first release. Pro capabilities require both eligible positive behavior and Starter denial checks.

| Group | Required release capability | Requirement coverage |
| --- | --- | --- |
| Core - account/workspace | Owner provisioning, sign-in/out, workspace membership/status, permitted profile/name/timezone edits and currency-lock behavior. | FR-ACC-001 through FR-ACC-004 |
| Core - catalog | Product list/detail/create/edit/archive; SKU/name search; category/unit/threshold/default cost/price; balance/movement context and preserved history. | FR-CAT-001 through FR-CAT-003 |
| Core - contacts | Supplier/customer business/contact/address/status records, eligible archive behavior and linked purchase/sales/shipment histories. | FR-CON-001, FR-CON-002 |
| Core - storage | Warehouse/bin create/edit/detail/stock views, plan-aware active usage and archive constraints. | FR-WHS-001, FR-WHS-002 |
| Core - inventory/audit | Search/filter balances, separate on hand/reserved/available/incoming/transit, physical movement history and auditable opening stock. | FR-INV-001 through FR-INV-004 |
| Core - purchasing | PO drafts, issue, partial receipts/bin placement, progress/history, eligible unreceived cancellation and reasoned remainder closure. | FR-PUR-001 through FR-PUR-006 |
| Core - sales | One-warehouse drafts, whole-order confirmation/reservation, shortages, safe pre-shipment cancellation and order timeline/detail. | FR-SAL-001 through FR-SAL-004 |
| Core - fulfillment | Pick queue/list, preparation state, full shipment confirmation, optional tracking reference and history. | FR-FUL-001 through FR-FUL-004 |
| Core - dashboard | Warehouse-filtered low-stock/open-receipt/dispatch/recent-movement summaries and faithful drilldowns. | FR-DSH-001, FR-DSH-002 |
| Showcase - transfers | Pro drafts, source allocation/full dispatch, in-transit visibility, destination receipt and state-appropriate cancellation/history. | FR-TRF-001 through FR-TRF-004 |
| Showcase - counts | Bin counts, expected snapshot, variance review, stale/floor guards, reasoned adjustment and zero-variance completion. | FR-CNT-001 through FR-CNT-004 |
| Showcase - reports | Current inventory, low stock, outstanding purchase quantities and movements; filters/observation semantics and Pro matching-row CSV. | FR-REP-001 through FR-REP-003 |
| Showcase - simulated plans | Benefits/usage/prices, simulated upgrade/downgrade, specific blockers and retained historical access. | FR-PLN-001 through FR-PLN-004 |
| Showcase - public presentation | Product landing/FAQ/plans, demo/sign-in entry points and actual seeded-workspace screenshot slots. | FR-PUB-001 through FR-PUB-003 |
| Showcase - demo | Coherent sample Pro records, visible read-only browsing/search/filters, safe redaction and API-enforced sample/private isolation. | FR-DEM-001 through FR-DEM-003 |
| Shared experience | Agreed navigation, searchable paginated lists, form validation/review and honest posting/recovery feedback. | FR-APP-001 through FR-APP-003 |
| Support - sample data | Deterministic connected scenarios, auditable opening stock, idempotent seed reruns and owner/private-data preservation. | FR-SED-001, FR-SED-002 |

Applicable **BR-001 through BR-027** and **NFR-001 through NFR-018** remain mandatory across these rows. The coverage register is not the live requirements matrix, does not assign tasks and does not imply implementation. Document 37 must eventually map every included requirement to actual tasks/checks/evidence.

## 4. Included architecture and quality boundaries

| Area | Required boundary already selected in documents 03-10 |
| --- | --- |
| Application shape | React/Vite web client, Express modular monolith, MongoDB Atlas deployment persistence and real replica-set integration environment. |
| Workspace structure | Private pnpm workspace with web, API and built shared-contract packages; exact version pins remain in document 03. |
| Server authority | Business rules, workspace access, linked-resource validation, plan eligibility and lifecycle/posting decisions enforced by the backend. |
| Stock representation | Whole-unit quantities, integer minor-unit money, durable current balances/reservations, separate immutable physical movements and preserved order snapshots. |
| Atomicity/contention | One coordinated transaction per posting, conditional writes and shared conflict boundaries for stock, plan/usage, currency and archive races. |
| Duplicate/uncertain outcomes | Stable accepted-operation identity, safe lookup/replay, revision checks and no automatic new-key posting after response loss. |
| Browser state | Scoped query caches/access epochs, separate URL/form/UI ownership, no optimistic stock/plan mutation and narrow tab-reload recovery metadata. |
| API | One-origin `/api/v1` conventions, private/demo separation, session/CSRF protection, validated DTOs, Problem Details and bounded pagination/export. |
| UX | Readable light primary theme, semantic reusable components, responsive/keyboard forms/tables and truthful loading/stale/accepted/uncertain states. |
| Accessibility | Applicable WCAG 2.2 AA design/verification target from document 08, with actual matrix/evidence and limitations recorded. |
| Operations | Validated environment/secrets, safe logs/health behavior, guarded setup/migration, available backup/restore route and reconciliation before reopening writes. |

Do not replace these with permissive mock services, direct balance cells, unauthenticated reset endpoints, public owner sessions, a second client stock engine or an unreviewed state library to shorten the POC. Do not add queues, Redis, live stock streaming, paid services or extra deployments merely because they exist in a reference project.

A limited, measured dataset and a single API process are compatible with this POC. Unsupported unlimited-capacity, uptime or production-certification claims are not. Exact browser/workload/recovery budgets and host constraints must be specified and verified in documents 34-36; this file does not invent them.

## 5. Scope clarifications and intentional limits

| Subject | Included interpretation | Boundary |
| --- | --- | --- |
| Stock adjustment | Auditable opening balances and reviewed count variances. | No generic editable-balance shortcut or unspecified reversal operation. |
| Fulfillment | Entire order reserved from bins in one warehouse, picked and shipped in full. | No partial sales shipment or split warehouse fulfillment. |
| Transfers | Two-step physical transfer with unavailable transit and one-time destination effect. | No cancel/delete shortcut after dispatch; exact receipt representation belongs in its domain contract. |
| Picking | Preparation state tied to order allocations. | No extra physical deduction just for picking or returning picked items before cancellation. |
| Reports | The four specified operational report families. | No financial ledger, valuation, tax or forecast reporting implied by the ERP name. |
| Billing | Simulation and server-enforced feature/warehouse limits. | No payment collection/provider integration or commercial subscription operations. |
| Public demo | Real application read paths over coherent synthetic/redacted records. | No accepted visitor mutations or privately sourced public content. |
| Setup/provisioning | Controlled operator commands and safe environment inputs. | No extra public signup, seed/reset, backup or administration UI implied. |
| Browser/device behavior | Responsive web and defined keyboard/accessibility checks. | No native app or offline business-posting/synchronization deliverable. |
| Visual presentation | Shared semantic design and actual sample screenshots. | Full dark mode, translated UI and commercial templates are not required by the current baseline. |

Do not infer a new feature from a folder, model name or future extension point. Conversely, record snapshots, session state, operation identities and sales events are support mechanisms for existing requirements, not reasons to omit their user-visible behavior.

## 6. Five delivery milestones

These milestones preserve the proposal. Their phase groupings come from the agreed index; they do not create dates, duration estimates, staffing commitments or automatic phase execution.

| Milestone | Phase grouping | Observable outcome and boundary |
| --- | --- | --- |
| 1. Foundation | P00-P04 | Scope/contracts clarified; tooling/contracts and isolated persistence established; owner access, shell/settings, catalog/contacts, warehouses/bins, current inventory and auditable initial/sample stock work. |
| 2. Purchase to receipt | P05 | PO issue, partial receiving, progress/history, eligible cancel/remainder closure and linked physical effects work. |
| 3. Order to shipment | P06-P07 | Whole-order reservation, shortage/cancellation, pick preparation and full shipment/history work against authoritative stock. |
| 4. Warehouse operations | P08-P10 | Transfer/count workflows, inventory/dashboard drilldowns and the included filtered reports/eligible export work together. |
| 5. Portfolio release | P11-P13 | Final plan/demo/landing integration, real screenshots, integrated qualification, authorized deployment/smoke/recovery evidence and handoff are complete. |

Early milestones are reviewable slices, not substitutes for full release acceptance. P11's integration does not postpone plan/demo isolation checks from the first affected API, and P12's integrated verification does not postpone required task-level correctness checks. Seed data is introduced coherently as foundations/workflows become available; final demo qualification remains required.

## 7. Agreed phase inventory and planning ownership

The baseline remains **14 phase directories and 30 sprint files**. Each phase plan link below is a planned path from the index, not a claim that the plan has been authored. Sprint/task names and full file inventory remain in [README.md](README.md).

| Phase | Planned phase scope | Sprint files |
| --- | --- | ---: |
| [P00](Implementation/Phase_00_Scope_and_Contract_Baseline/00_Phase_Plan.md) | Scope and contract baseline. | 2 |
| [P01](Implementation/Phase_01_Foundation_and_Tooling/00_Phase_Plan.md) | Foundation and tooling. | 2 |
| [P02](Implementation/Phase_02_Authentication_and_Application_Shell/00_Phase_Plan.md) | Authentication and application shell. | 2 |
| [P03](Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/00_Phase_Plan.md) | Catalog, contacts and warehouse setup. | 3 |
| [P04](Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/00_Phase_Plan.md) | Inventory core and stock integrity. | 2 |
| [P05](Implementation/Phase_05_Purchasing_and_Receiving/00_Phase_Plan.md) | Purchasing and receiving. | 2 |
| [P06](Implementation/Phase_06_Sales_Orders_and_Reservations/00_Phase_Plan.md) | Sales orders and reservations. | 2 |
| [P07](Implementation/Phase_07_Picking_and_Shipments/00_Phase_Plan.md) | Picking and shipments. | 2 |
| [P08](Implementation/Phase_08_Inter_Warehouse_Transfers/00_Phase_Plan.md) | Inter-warehouse transfers. | 2 |
| [P09](Implementation/Phase_09_Stock_Counts_and_Adjustments/00_Phase_Plan.md) | Stock counts and adjustments. | 2 |
| [P10](Implementation/Phase_10_Dashboard_Inventory_and_Reports/00_Phase_Plan.md) | Dashboard, inventory and reports. | 2 |
| [P11](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/00_Phase_Plan.md) | Plans, public demo and landing page. | 3 |
| [P12](Implementation/Phase_12_End_to_End_Verification_and_Hardening/00_Phase_Plan.md) | End-to-end verification and hardening. | 2 |
| [P13](Implementation/Phase_13_Deployment_and_Portfolio_Release/00_Phase_Plan.md) | Deployment and portfolio release. | 2 |

The [master implementation plan](Implementation/00_Master_Implementation_Plan.md) will own execution order/capability dependencies; the [milestone/sprint schedule](Implementation/01_Milestones_Sprint_Schedule_and_Dependencies.md) will own detailed sequencing and qualified estimates. Phase plans own exits; sprint files own atomic tasks; progress/handoff records own current execution state.

No task count is inferred from these sprint counts or from authored requirement/criterion counts. Independent dependency-ready work can proceed within an implementation assignment; a missing mandatory contract or environment cannot be silently guessed. Authoring this scope file neither starts P00 nor marks its requirements tasks complete.

## 8. Aggregate first-release gates

The following **G11** identifiers belong to this scope document. They aggregate existing requirements/scenarios; they are not new feature requirements, tasks or extra copies of criterion results. All applicable obligations in a gate must have passing evidence before that gate can pass. Shared evidence may support several gates when its scope/revision remains valid.

No gate is evaluated as PASS by authoring this file. The future release checklist/progress/traceability records must hold actual results and remaining dependencies.

| Gate | Required release outcome | Principal acceptance references |
| --- | --- | --- |
| G11-01 | Private foundation and master data work: owner access/settings, catalog/contacts, warehouses/bins, archive/history and currency boundary. | AS-009, AS-014, AS-015, AS-017-C02 through AS-017-C05, AS-017-C13. |
| G11-02 | Purchase-to-receipt is complete, including partial bounds, reasoned remainder closure, rollback and receiving history. | AS-001, AS-002, AS-017-C05. |
| G11-03 | Sales commitment/picking/full shipment/cancellation preserve matching reservations and correct stock/history. | AS-001, AS-003, AS-006. |
| G11-04 | Pro transfer and both-plan count workflows preserve transit, state boundaries, freshness, reservation floors and zero-variance semantics. | AS-007, AS-008. |
| G11-05 | Atomicity, uniqueness, races, revisions and durable response-loss/retry recovery work on a real replica set and in the client. | AS-002, AS-004, AS-005, AS-006, AS-007, AS-008, AS-009-C06, AS-011, AS-012-C05, AS-015-C03. |
| G11-06 | Session/CSRF and workspace/demo isolation hold for direct requests, references, aggregates, exports, result lookups and browser access transitions. | AS-010, AS-014, AS-016-C04, AS-017-C12. |
| G11-07 | Plans, warehouse limits, downgrade blockers/history and all four reports/eligible filtered CSV work with the resolved public export policy. | AS-011, AS-012, AS-013. |
| G11-08 | Included UI/journeys, responsive/keyboard/accessibility target, state/review feedback, landing/demo and actual screenshots are qualified. | AS-017 and applicable UJ/criterion branches; AS-005 for uncertain outcomes. |
| G11-09 | Actual builds/runtime, safe idempotent seeds, authorized same-origin deployment, measured workload and coherent restore/operational checks are verified. | AS-016, AS-018-C01 through AS-018-C06. |
| G11-10 | All included FR/BR/NFR and applicable child assertions map to real implementation/check/evidence; no missing required result is concealed by totals or deferral labels. | AS-018-C07 and full document 02/10 coverage. |

A passing browser happy path cannot replace transaction races or direct API denial checks. A successful local fixture cannot certify the deployed configuration, actual screenshots, browser/accessibility matrix or restore path. A backup file, mock result, metadata version check or planned test command cannot pass a positive release gate.

### Completion boundary

The first release is complete only when the included deliverables work together, these gates have applicable passing evidence, requirements/criteria/tasks/progress agree, and no included acceptance obligation remains failed or unverified. This includes the public read-only demo and landing experience, not only private CRUD.

An independently scoped task/phase can finish its own acceptance while a distinct later release obligation remains open. Keep that boundary explicit. If deployment resources, actual browser checks or recovery qualification are unavailable, report the implementation outcome and open release condition accurately rather than declare the entire portfolio release complete or waive the obligation.

## 9. Explicit deferred register

These preserve **DEF-001 through DEF-010** from document 02. They are excluded from first-release implementation and acceptance denominators, not included tasks waiting to be silently added after P13.

| Deferred ID | Excluded capability | Current boundary preserved |
| --- | --- | --- |
| DEF-001 | Live subscriptions, payment-provider integration and charging. | Plan simulation/entitlements remain included. |
| DEF-002 | Full accounting, tax invoicing and payroll. | Operational quantities, order prices and the included reports remain included. |
| DEF-003 | Manufacturing and AI forecasting. | Deterministic warehouse/order rules and low-stock reporting remain included. |
| DEF-004 | Storefront and carrier integrations. | Manual customer orders and optional shipment tracking reference remain included. |
| DEF-005 | Barcode scanning and expiry/serial tracking. | SKU/bin identification and whole-unit stock workflows remain included. |
| DEF-006 | Returns for shipped orders. | Pre-shipment cancellation and count corrections are not substitutes for returns; they retain their own included rules. |
| DEF-007 | Partial sales shipments and split fulfillment. | Partial purchase receiving is included; sales still reserve/ship the complete order from one warehouse. |
| DEF-008 | Warehouse Manager, Warehouse Operator, Purchasing Coordinator, Sales Coordinator and Read-only Auditor roles. | One configured Owner/Admin and a separate public demo visitor remain the actors. |
| DEF-009 | Public signup, invitations, self-service workspace onboarding and supplier/customer portals. | Operator-provisioned owner and business contact records remain included. |
| DEF-010 | Native mobile application. | Responsive web and its defined accessibility/browser checks remain included. |

Do not create future-role screens, fake payment success, placeholder integration support or disabled bulk/partial-shipment workflows to make the product appear broader. Existing extension-friendly module/contract boundaries are sufficient until the user requests new work.

## 10. Future roadmap candidates

This is a dependency-oriented discussion of the deferred capabilities, not a committed release sequence. The user can choose a different order based on actual needs. No date, budget, sprint, provider, technology purchase or new phase file is assigned here.

| Candidate expansion | Existing deferred scope | Preconditions and required design work |
| --- | --- | --- |
| Fulfillment exceptions | DEF-006, DEF-007 | Define partial reservation/consumption, remaining quantities, split source ownership and return dispositions; preserve one-time posting and immutable history. Specify any financial consequences separately from stock behavior. |
| Team access and onboarding | DEF-008, DEF-009 | Define role/warehouse assignments, invitations/account lifecycle, seat/plan changes and permission matrices; verify isolation across new actors/workspaces before enabling access. |
| Operational capture and traceability | DEF-005 | Define identifier/scanning inputs and the product/lot/serial/expiry model actually needed; extend counts/reservations/transfers and migration/reconciliation rules. Hardware/platform needs remain unselected. |
| External order/shipping channels | DEF-004 | Select the requested channel, document actual access/credentials and map external order/status identity, retries, failures and duplicate effects to Stockroom's contracts. No provider is promised by the current manual workflow. |
| Real commercial subscriptions | DEF-001 | Define actual commercial account/plan lifecycle, payment events, entitlement transitions, recovery and provider costs before replacing simulation. Preserve accepted history and safe plan coordination. |
| Broader business ERP | DEF-002, manufacturing in DEF-003 | Establish separate accounting/tax/payroll/manufacturing requirements and domain boundaries; do not infer financial ledgers or production planning from operational order totals. |
| Forecasting assistance | AI forecasting in DEF-003 | Establish sufficient trustworthy history, explicit inputs/evaluation and user-visible uncertainty before selecting a method/service. No predictive behavior is implied by current low-stock thresholds. |
| Native application | DEF-010 | Define actual platforms, installation/distribution, interaction/accessibility, authentication and any offline/conflict requirements; decide reusable contracts and client compatibility before implementation. |

Every chosen expansion needs an explicit scope request, owning requirements/contracts, migration/test/data implications and a new reviewable implementation plan. The existence of this table is not authorization to build any row. Reversible design choices within already assigned work do not require a new approval ritual; product-scope expansion is a separate request.

Do not automatically add future features to the current 14-phase plan, run P14 after P13, create extra documentation folders or import another repository's mobile/AI/billing program. A later authorized change can extend the documentation tree deliberately while preserving existing IDs and evidence history.

## 11. Open decisions and release dependencies

The following remain owning-specification work, not optional features or proof that current architecture can be ignored. Resolve each before its dependent implementation/qualification; continue independent assigned work when possible.

| Existing decision | Remaining scope-relevant detail | Owning specifications |
| --- | --- | --- |
| Q-001 | Bin allocation selection/order and review behavior. | 19/20/29-31. |
| Q-002 | Low-stock basis, incoming/transit metrics and report aggregation. | 14/17/23/30. |
| Q-003 | Exact filters/date interpretation, observation/export bounds and error behavior; retain already selected pagination defaults. | 06/23/28/30/34. |
| Q-004 | Configured currency/timezone, exact first-posting lock and existing monetary-draft handling. | 12/18/19/29/31/32. |
| Q-005 | Count line/scope, snapshot/revision and review/recount semantics. | 22/29-31. |
| Q-006 | Exact lifecycle/line/effect identity, operation/revision binding, retry/replay/result lookup and definitive no-effect semantics. | Domain owners and 29-31. |
| Q-007 | Whether public demo CSV is exposed and its safe sample-only limits. | 23-25/30. |
| Q-008 | Master archive/key-reuse and in-use record rules. | 14-16/29/30/31. |
| Q-009 | Unfinished-transfer classification and exact plan/warehouse concurrency protocol. | 21/24/29-31. |
| Q-010 | Actual browser/layout/assistive-technology matrix, workload and measurable budgets; retain the selected WCAG target. | 08/23/28/30/34/35. |
| Q-011 | Actual replica-set patch/setup, host/Atlas target, runtime qualification, available backup route and recovery objectives; retain selected stack pins. | 03-05/34-36. |
| Q-012 | Session/CSRF/throttling/provisioning inputs and exact seed data; finalize minimal-marker/cross-tab privacy behavior. | 12/13/29/30/32/35. |

In particular, Q-007 can resolve to a permitted sample-only export or a documented no-public-export policy; owner Pro CSV remains required either way. Other Q items cannot be used to defer their parent included workflow. Record actual resolutions in owning specifications and the decisions log when that file exists, with traceability updated within the authorized change scope.

No host/domain purchase, paid Atlas tier, delivery service or additional subscription is selected here. The price-tracker reference's infrastructure constraints are not automatically Stockroom requirements. Document 35 must describe the actual target and costs; current authorization still governs deployment and spending. Unavailable resources leave the corresponding positive release gate open.

## 12. Scope changes, evidence and handoff

For an authorized scope change, identify affected FR/BR/NFR/AS/DEF records, journeys/child criteria, domain/data/API/state/UX contracts, phase/sprint dependencies, migration/seed impact and required checks. Preserve stable IDs; do not relabel an unfinished included item as deferred simply to close a phase or improve a percentage.

Maintain one live consolidated status in the future [PROGRESS.md](Implementation/PROGRESS.md), detailed tasks in their sprint files, current implementation context in [HANDOFF.md](Implementation/HANDOFF.md), and requirement-to-task-to-check/evidence mapping in [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md). Gates here state obligations; the [release checklist](Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md) records their actual outcomes. Avoid competing totals and distinguish planned paths from existing evidence.

Use NOT STARTED, IN PROGRESS, BLOCKED and DONE for implementation, and PASS, FAIL and NOT RUN for checks. A check result needs actual environment/revision, procedure, expected/observed assertions and limitations. No authored-document count, sample screenshot, fixture-only pass or reference-project completion record establishes release progress by itself.

The current stage remains individual document authoring. Do not create/update those related control files, start an implementation phase, merge/push, deploy or send external communications as a side effect of this request. Deliver this scope document at its agreed path, with the existing documentation unchanged.

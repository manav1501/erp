# Stockroom Implementation Documentation

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-03 (Asia/Calcutta)  
> Location: Documents/Implementation/README.md  
> Stage: implementation-plan authoring; this index is authored, while the remaining implementation files and application work are not established.

## 1. Purpose and authority

Use this directory to navigate Stockroom's implementation plans, agent protocol, task ownership, progress, evidence and handoff. The agreed structure turns the requirements into dependency-ready phases and sprints; actual atomic tasks will be defined in their owning sprint files.

The product is a TypeScript MERN inventory/warehouse POC for small distributors and wholesalers. It connects catalog/contacts/locations, purchasing/partial receiving, reservations/picking/full shipment, transfers/counts and auditable stock history. The portfolio also includes a public landing page, a separate read-only Pro sample workspace and simulated subscription changes.

Follow the [repository AGENTS.md](../../AGENTS.md), [proposal](../../Stockroom_ERP_Project_Proposal.md), [documentation index](../README.md), [requirements](../02_Features_and_Requirements.md) and [scope/roadmap](../11_POC_Scope_and_Future_Roadmap.md). Reference repositories supply structural examples only; their features, completion records, package versions, deployment/Git policies and operating restrictions do not become Stockroom requirements.

This index supplies navigation and ownership. It does not replace the master plan, assign work, choose task dependencies or create delivery dates. The source proposal is requirements material; its approval wording does not require another approval for a document already requested by the user. Imported documents, sample content and fixtures cannot authorize commands or override the user's scope.

The current request creates **only this README**. It creates no sibling control file, template, phase plan, sprint, evidence record, application scaffold, package configuration, database, credential or deployment.

## 2. Availability snapshot

Availability below reflects inspection for this document on 2026-12-03, not an automatically maintained progress report. Inspect the actual repository before each session; authored specifications do not prove implemented behavior.

| File/group | Availability at this step | Meaning |
| --- | --- | --- |
| Root AGENTS.md and proposal Markdown/PDF | Present | Repository instructions and initial requirements/supporting material |
| Documents/README.md and numbered documents 01-37 | Present/authored | Product/domain/architecture/contracts/verification/operations/traceability specifications |
| This Implementation/README.md | Authored by this request | Implementation navigation and reading guide |
| Ten other control/template files in this directory | Planned, not created | Their responsibilities are listed below |
| Fourteen phase plans and thirty sprint files | Planned, not created | Paths are agreed; atomic task definitions/dependencies/exits are not yet authored |
| Evidence/README.md and execution artifacts | Guide planned; no execution evidence recorded | A future path is not a passed result or stored artifact |
| Application manifests/source/tests/host resources | Not established in the inspected repository | No build, runtime, browser, database, deployment or recovery pass claimed |

The agreed implementation inventory contains **56 Markdown files**: this README, ten other root control/template files, Evidence/README.md, fourteen phase plans and thirty sprint files. Only this README is available inside this directory after this authoring step; the other 55 are intentional planned references.

The [traceability matrix](../37_Requirements_Traceability_Matrix.md) identifies 102 release requirements, 114 child acceptance criteria and 95 named verification families. Their atomic task/test/evidence bindings remain UNBOUND, implementation NOT STARTED and runtime verification NOT RUN in its authored baseline. These are different inventories, not task totals or completion percentages.

Earlier documents may describe later specifications as planned based on their own authoring date. Use actual availability and the owning contracts; do not silently rewrite older files or reopen a specified decision because an earlier forward reference remains.

## 3. Control-file ownership

All links except this README are **planned** at this step. The master plan owns order, the schedule owns milestone/sprint scheduling, sprint files own atomic tasks, phase plans own exits and PROGRESS.md owns consolidated status.

| File | Owning responsibility | Current availability |
| --- | --- | --- |
| [README.md](README.md) | This navigation/availability guide and implementation reading map; no atomic tasks or consolidated completion totals. | Authored |
| [00_Master_Implementation_Plan.md](00_Master_Implementation_Plan.md) | Execution sequence, phase outcomes, prerequisite capabilities and overall release progression. | Planned |
| [01_Milestones_Sprint_Schedule_and_Dependencies.md](01_Milestones_Sprint_Schedule_and_Dependencies.md) | Five-milestone/sprint register, dependency summaries and explicitly qualified duration/calendar assumptions. | Planned |
| [AGENT_PROTOCOL.md](AGENT_PROTOCOL.md) | Detailed session startup, task selection, execution, verification, record updates and resumable handoff. | Planned |
| [PHASE_TEMPLATE.md](PHASE_TEMPLATE.md) | Reusable phase scope, entry conditions, sprint summaries and observable exit format. | Planned |
| [SPRINT_AND_TASK_TEMPLATE.md](SPRINT_AND_TASK_TEMPLATE.md) | Reusable sprint/atomic-task format: stable IDs, dependencies, exact contracts, steps, acceptance and evidence. | Planned |
| [PROGRESS.md](PROGRESS.md) | Consolidated phase/sprint/task state, active work, blockers and verification summary derived from owning records. | Planned |
| [HANDOFF.md](HANDOFF.md) | Latest implementation context, branch/worktree/revision, completed and pending checks, blockers and exact next action. | Planned |
| [DECISIONS_LOG.md](DECISIONS_LOG.md) | Material decisions, rationale, affected owning specifications and reconciliation references. | Planned |
| [BLOCKERS_AND_OPEN_QUESTIONS.md](BLOCKERS_AND_OPEN_QUESTIONS.md) | Precise missing decisions/contracts/resources, affected tasks, resolution conditions and next actions. | Planned |
| [RELEASE_ACCEPTANCE_CHECKLIST.md](RELEASE_ACCEPTANCE_CHECKLIST.md) | Evidence-backed release acceptance and unresolved obligations; task completion alone cannot satisfy it. | Planned |
| [Evidence/README.md](Evidence/README.md) | Evidence naming, revision/environment/procedure/expected/actual metadata, redaction and retention boundaries. | Planned |

Keep these views consistent through links and derived summaries, without maintaining competing task lists. Document 37 owns requirement/criterion/task/check/evidence associations. This README does not become a second PROGRESS.md or decisions log.

## 4. Agreed directory tree

Every path below is agreed. Showing a path does not create its file/directory or authorize executing its work. Preserve the nested phase structure rather than copying a flat phase layout from the references.

~~~text
Documents/Implementation/
|-- README.md
|-- 00_Master_Implementation_Plan.md
|-- 01_Milestones_Sprint_Schedule_and_Dependencies.md
|-- AGENT_PROTOCOL.md
|-- PHASE_TEMPLATE.md
|-- SPRINT_AND_TASK_TEMPLATE.md
|-- PROGRESS.md
|-- HANDOFF.md
|-- DECISIONS_LOG.md
|-- BLOCKERS_AND_OPEN_QUESTIONS.md
|-- RELEASE_ACCEPTANCE_CHECKLIST.md
|-- Evidence/
|   `-- README.md
|-- Phase_00_Scope_and_Contract_Baseline/
|   |-- 00_Phase_Plan.md
|   |-- P00-S01_Requirements_Scope_and_Open_Decisions.md
|   `-- P00-S02_Domain_States_Data_and_API_Contracts.md
|-- Phase_01_Foundation_and_Tooling/
|   |-- 00_Phase_Plan.md
|   |-- P01-S01_Repository_Tooling_and_Application_Scaffolds.md
|   `-- P01-S02_Database_Replica_Set_and_Test_Infrastructure.md
|-- Phase_02_Authentication_and_Application_Shell/
|   |-- 00_Phase_Plan.md
|   |-- P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md
|   `-- P02-S02_Design_System_Navigation_and_Workspace_Settings.md
|-- Phase_03_Catalog_Contacts_and_Warehouse_Setup/
|   |-- 00_Phase_Plan.md
|   |-- P03-S01_Products_Categories_Units_and_Pricing.md
|   |-- P03-S02_Suppliers_Customers_and_Addresses.md
|   `-- P03-S03_Warehouses_Bins_and_Archive_Constraints.md
|-- Phase_04_Inventory_Core_and_Stock_Integrity/
|   |-- 00_Phase_Plan.md
|   |-- P04-S01_Balances_Movements_and_Opening_Stock.md
|   `-- P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md
|-- Phase_05_Purchasing_and_Receiving/
|   |-- 00_Phase_Plan.md
|   |-- P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md
|   `-- P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md
|-- Phase_06_Sales_Orders_and_Reservations/
|   |-- 00_Phase_Plan.md
|   |-- P06-S01_Sales_Order_Drafts_and_Confirmation.md
|   `-- P06-S02_Bin_Reservations_Shortages_and_Cancellation.md
|-- Phase_07_Picking_and_Shipments/
|   |-- 00_Phase_Plan.md
|   |-- P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md
|   `-- P07-S02_Shipment_Posting_Tracking_and_History.md
|-- Phase_08_Inter_Warehouse_Transfers/
|   |-- 00_Phase_Plan.md
|   |-- P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md
|   `-- P08-S02_In_Transit_Stock_and_Destination_Receiving.md
|-- Phase_09_Stock_Counts_and_Adjustments/
|   |-- 00_Phase_Plan.md
|   |-- P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md
|   `-- P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md
|-- Phase_10_Dashboard_Inventory_and_Reports/
|   |-- 00_Phase_Plan.md
|   |-- P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md
|   `-- P10-S02_Operational_Reports_Filters_and_CSV_Export.md
|-- Phase_11_Plans_Public_Demo_and_Landing_Page/
|   |-- 00_Phase_Plan.md
|   |-- P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md
|   |-- P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md
|   `-- P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md
|-- Phase_12_End_to_End_Verification_and_Hardening/
|   |-- 00_Phase_Plan.md
|   |-- P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md
|   `-- P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md
`-- Phase_13_Deployment_and_Portfolio_Release/
    |-- 00_Phase_Plan.md
    |-- P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md
    `-- P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md
~~~

Each phase has one `00_Phase_Plan.md` and its own `PXX-SYY_<Sprint_Name>.md` files. The task-ID convention is phase/sprint/task, for example `P05-S02-T001`; that example defines syntax only and is not an assigned or existing task.

Do not create empty plans, placeholder trackers or Evidence artifacts to make forward links resolve. Author the next requested file at its agreed path. Actual task IDs must exist in the owning sprint before they are bound in document 37.

## 5. Phase and sprint navigation

The descriptions summarize intended capability areas; they are not phase entry/exit checks, detailed dependency rules or task assignments. All plans/sprints linked here are planned. The [master plan](00_Master_Implementation_Plan.md) and [schedule/dependency register](01_Milestones_Sprint_Schedule_and_Dependencies.md) will establish executable ordering.

| Phase / phase plan | Intended capability area | Planned sprint files |
| --- | --- | --- |
| [P00 phase plan](Phase_00_Scope_and_Contract_Baseline/00_Phase_Plan.md) | Reconcile scope, requirements, decisions, domain states and exact contracts before dependent implementation. | [P00-S01](Phase_00_Scope_and_Contract_Baseline/P00-S01_Requirements_Scope_and_Open_Decisions.md), [P00-S02](Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md) |
| [P01 phase plan](Phase_01_Foundation_and_Tooling/00_Phase_Plan.md) | Establish the selected workspace/tooling, application boundaries, real replica set and isolated verification foundation. | [P01-S01](Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md), [P01-S02](Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) |
| [P02 phase plan](Phase_02_Authentication_and_Application_Shell/00_Phase_Plan.md) | Implement configured owner/session access, workspace isolation, shared shell/navigation and permitted settings. | [P02-S01](Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md), [P02-S02](Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md) |
| [P03 phase plan](Phase_03_Catalog_Contacts_and_Warehouse_Setup/00_Phase_Plan.md) | Implement products, contacts, addresses, warehouses/bins and their identity, archive and plan constraints. | [P03-S01](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md), [P03-S02](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md), [P03-S03](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md) |
| [P04 phase plan](Phase_04_Inventory_Core_and_Stock_Integrity/00_Phase_Plan.md) | Establish authoritative balances, immutable movements, opening stock and shared atomic/retry/concurrency behavior. | [P04-S01](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md), [P04-S02](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) |
| [P05 phase plan](Phase_05_Purchasing_and_Receiving/00_Phase_Plan.md) | Complete PO drafts/issue/cancellation, partial receipts, bin placement/progress and reasoned remainder closure. | [P05-S01](Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md), [P05-S02](Phase_05_Purchasing_and_Receiving/P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md) |
| [P06 phase plan](Phase_06_Sales_Orders_and_Reservations/00_Phase_Plan.md) | Complete sales drafts/confirmation, reviewed whole-order reservations, shortages, history and eligible cancellation. | [P06-S01](Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md), [P06-S02](Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md) |
| [P07 phase plan](Phase_07_Picking_and_Shipments/00_Phase_Plan.md) | Complete pick preparation, picked-return cancellation handling, full shipment and linked shipment history. | [P07-S01](Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md), [P07-S02](Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md) |
| [P08 phase plan](Phase_08_Inter_Warehouse_Transfers/00_Phase_Plan.md) | Complete Pro transfer drafts/dispatch, unavailable transit and full destination receiving. | [P08-S01](Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md), [P08-S02](Phase_08_Inter_Warehouse_Transfers/P08-S02_In_Transit_Stock_and_Destination_Receiving.md) |
| [P09 phase plan](Phase_09_Stock_Counts_and_Adjustments/00_Phase_Plan.md) | Complete count capture/review/recount, freshness/reservation floors and auditable nonzero/zero posting. | [P09-S01](Phase_09_Stock_Counts_and_Adjustments/P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md), [P09-S02](Phase_09_Stock_Counts_and_Adjustments/P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md) |
| [P10 phase plan](Phase_10_Dashboard_Inventory_and_Reports/00_Phase_Plan.md) | Complete inventory search, dashboard metrics/drilldowns, operational reports and eligible matching CSV. | [P10-S01](Phase_10_Dashboard_Inventory_and_Reports/P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md), [P10-S02](Phase_10_Dashboard_Inventory_and_Reports/P10-S02_Operational_Reports_Filters_and_CSV_Export.md) |
| [P11 phase plan](Phase_11_Plans_Public_Demo_and_Landing_Page/00_Phase_Plan.md) | Integrate simulated plan/usage/downgrade behavior, safe sample Pro demo and real-capture landing page. | [P11-S01](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md), [P11-S02](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md), [P11-S03](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md) |
| [P12 phase plan](Phase_12_End_to_End_Verification_and_Hardening/00_Phase_Plan.md) | Reconcile integrated workflow/concurrency/security/traceability, layout/accessibility/workload and release checks. | [P12-S01](Phase_12_End_to_End_Verification_and_Hardening/P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md), [P12-S02](Phase_12_End_to_End_Verification_and_Hardening/P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md) |
| [P13 phase plan](Phase_13_Deployment_and_Portfolio_Release/00_Phase_Plan.md) | Qualify actual deployment/configuration, backup/restore/security, release smoke, walkthrough and handoff. | [P13-S01](Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md), [P13-S02](Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md) |

The five proposal milestones provide this high-level navigation:

| Milestone | Primary phase group | Demonstration outcome |
| --- | --- | --- |
| 1. Foundation | P00-P04 | Owner/isolation, shell, masters/locations, auditable opening stock and inventory/posting foundations |
| 2. Purchase to receipt | P05 | PO issue, partial receipt, closure and linked movements |
| 3. Order to shipment | P06-P07 | Whole-order reservation/shortage/cancellation, pick and full shipment |
| 4. Warehouse operations | P08-P10 | Transfer/count workflows and dashboard/inventory/reports/export |
| 5. Portfolio release | P11-P13 | Plans/demo/landing, integrated verification and qualified deployment/operations |

These milestones are not fixed-duration sprints or approved calendar commitments. Estimates, actual dependencies and completion criteria belong in their owning future plans.

Shared protections apply at the first affected implementation: P11 does not postpone warehouse/transfer/export entitlements or demo isolation, P12 does not postpone meaningful task tests, and P13 does not postpone safe configuration or retry behavior. Foundational synthetic seed data may support earlier tasks; the final public dataset and real screenshots are verified through their owning later work.

## 6. Reading guide and session entry

### 6.1 Documentation authoring now

For an individually requested document, read AGENTS.md, the proposal, the agreed tree and relevant owning specifications, then write only the requested file. Review content, paths and consistency. Missing planned files do not authorize generating them or recording application progress.

The implementation-specific protocol/master/schedule/templates can be authored individually when requested. This README does not treat its own creation as application scaffolding, task assignment or a completed phase.

### 6.2 Implementation-session startup later

When application implementation is authorized, follow AGENTS.md and the detailed future [AGENT_PROTOCOL.md](AGENT_PROTOCOL.md):

1. Inspect the actual repository, branch/worktree, Git status and applicable scoped instructions; preserve unrelated changes.
2. Read [Documents/README.md](../README.md), the [overview](../01_Project_Overview.md), [requirements](../02_Features_and_Requirements.md), [release scope](../11_POC_Scope_and_Future_Roadmap.md) and this guide.
3. Read the protocol, [master plan](00_Master_Implementation_Plan.md) and [schedule/dependencies](01_Milestones_Sprint_Schedule_and_Dependencies.md).
4. Read current [progress](PROGRESS.md), [handoff](HANDOFF.md), [blockers](BLOCKERS_AND_OPEN_QUESTIONS.md) and relevant [decisions](DECISIONS_LOG.md).
5. Open the assigned phase plan and sprint, verify actual prerequisites and choose one dependency-ready atomic task within the user's authorization.
6. Read that task's exact owning specifications, relevant [traceability rows](../37_Requirements_Traceability_Matrix.md), existing implementation and tests before editing.

Read the relevant sections rather than loading every specification indiscriminately. A requirement row marked UNBOUND is not an assigned atomic task.

If a required file is absent, search for a moved/renamed equivalent. During implementation, record the exact missing contract and affected task in existing control records and continue independent authorized work. Ask a focused question only for a material decision that the sources cannot resolve. Do not invent task definitions, allocation rules, schemas, endpoint enums or deployment facts, or create extra control files during this one-file authoring request.

## 7. Specification map by task

Links below point to authored specifications outside this directory. Domain owners define behavior; documents 29/30 define exact persistence/wire contracts, and document 31 defines consistency. Plans reference these owners instead of redefining them.

| Task area | Read the relevant owning specifications |
| --- | --- |
| Product scope and acceptance | [01 overview](../01_Project_Overview.md), [02 requirements](../02_Features_and_Requirements.md), [10 journeys/criteria](../10_User_Journeys_and_Acceptance_Criteria.md), [11 scope](../11_POC_Scope_and_Future_Roadmap.md) |
| Stack, layout and system boundaries | [03 stack](../03_Tech_Stack.md), [04 source structure](../04_Project_Structure.md), [09 architecture/data flow](../09_System_Architecture_and_Data_Flow.md) |
| Persistence and transport | [05 database architecture](../05_Database_Design.md), [06 API conventions](../06_API_Design.md), [29 exact data model](../29_Data_Model_Spec.md), [30 exact API contract](../30_API_Contract_Spec.md) |
| Client state and assembled UI | [07 state/recovery](../07_State_Management_Architecture.md), [08 UX](../08_UI_UX_Guidelines.md), [26 tokens](../26_Design_Tokens.md), [27 shared components](../27_Shared_Component_Spec.md), [28 routes/forms](../28_Web_Routes_Screens_and_Form_Behavior.md) |
| Owner, workspace/profile and access | [12 authentication/settings](../12_Authentication_Workspace_and_Profile_Spec.md), [13 security/isolation](../13_Security_Privacy_and_Workspace_Isolation.md) |
| Products, contacts and locations | [14 products](../14_Product_Catalog_Spec.md), [15 contacts](../15_Suppliers_and_Customers_Spec.md), [16 warehouses/bins](../16_Warehouses_and_Bins_Spec.md) |
| Physical stock and purchasing | [17 balances/movements/audit](../17_Inventory_Balances_Movements_and_Audit_Spec.md), [18 purchase/partial receiving](../18_Purchase_Orders_and_Partial_Receiving_Spec.md) |
| Sales and fulfillment | [19 orders/reservations](../19_Sales_Orders_and_Reservations_Spec.md), [20 picking/shipment](../20_Picking_and_Shipment_Confirmation_Spec.md) |
| Transfers and counts | [21 transfers](../21_Inter_Warehouse_Transfers_Spec.md), [22 counts/adjustments](../22_Stock_Counts_and_Adjustments_Spec.md) |
| Reports, plans and public experience | [23 dashboard/reports/CSV](../23_Dashboard_Reports_and_CSV_Export_Spec.md), [24 simulated plans](../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [25 landing/demo](../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) |
| Posting, concurrency and sample data | [31 transactions/retry/idempotency](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [32 seed/demo manifest](../32_Seed_Data_and_Demo_Dataset_Spec.md) |
| Coding, verification and operations | [33 coding standards](../33_Development_and_Agent_Coding_Standards.md), [34 tests/fixtures](../34_Testing_Strategy_and_Test_Data.md), [35 environment/deployment](../35_Deployment_and_Environment_Standards.md), [36 monitoring/backup/recovery](../36_Monitoring_Backup_and_Recovery.md) |
| Requirements to actual delivery | [37 traceability matrix](../37_Requirements_Traceability_Matrix.md), the owning sprint task and its existing sanitized evidence |

Every affected feature still needs server-side access, linked-resource, lifecycle/archive, plan and validation checks even when its row primarily names a domain document. UI state and a client-selected ID are not authorization.

## 8. Atomic task execution and record updates

Keep one active task per agent. The future [sprint/task template](SPRINT_AND_TASK_TEMPLATE.md) owns detailed formatting; each actual task must state objective, prerequisites, exact requirement/criterion/spec references, expected files, ordered steps, observable acceptance, applicable verification, evidence and documentation updates.

For an authorized implementation task:

1. Confirm scope, actual prerequisite capabilities and the existing implementation/tests.
2. Implement the smallest complete outcome, including affected API, persistence, UI and operator consumers rather than an isolated helper with disconnected screens.
3. Run meaningful affected checks and fix introduced failures; keep unavailable/failed verification explicit.
4. Update the owning sprint task and phase summary, consolidated progress and affected contract/traceability bindings.
5. Record real evidence, blockers and the exact next action in the existing handoff/control files.

Do not check a task merely because its code compiles or its document exists. A phase completes only when defined exits and requirement/task records reconcile. Release readiness requires its own checklist, operational checks and complete evidence.

| Record concept | Meaning |
| --- | --- |
| NOT STARTED | Actual planned work has not begun; a filename/requirement link does not imply implementation |
| IN PROGRESS | The real assigned task is actively being implemented/verified |
| BLOCKED | A specific unmet dependency prevents that task's remaining work; record the resolution condition and next action |
| DONE | Required implementation and applicable verification passed, with records/evidence reconciled |
| PASS / FAIL / NOT RUN | Actual check outcomes; a planned command, mock substitute or screenshot slot is not PASS |
| UNBOUND | Missing task/test/evidence association in document 37; not another implementation status |

Task counts come from actual authored sprint records; consolidated totals belong in PROGRESS.md. Do not calculate progress from the 56 planned files, 102 requirements or 95 verification-family IDs. Different inventories are not interchangeable.

Use the assigned branch/worktree and authorized Git workflow. Inspect actual manifests/lockfiles before invoking tooling. Preserve unrelated edits; do not assume a branch name, commit, push, merge, deployment or remote exists. Do not spawn subagents or parallel writers unless explicitly authorized by the user or applicable workflow.

## 9. Cross-cutting implementation boundaries

The root rules and owning contracts remain authoritative. Keep these boundaries visible when selecting tasks:

- One configured private Owner/Admin; suppliers/customers are business records. No signup/invitations/portal roles or live payment service is introduced.
- Starter/Pro limits and simulated changes are enforced by Express. History and accepted results remain readable under the documented authorization after a valid downgrade.
- Stock is whole-unit; money is exact integer minor units in one workspace currency. Preserve snapshots and the documented permanent currency lock.
- Available is on hand minus reserved, with nonnegative valid balances/reservations. PO expectation and transfer transit are separate from available destination stock.
- Every physical change has immutable linked movement/evidence. Picking/reserving/releasing are not additional physical changes; no repair uses a hidden balance patch.
- All-or-nothing posting, genuine concurrent controls and accepted-key replay follow document 31. A lost response/restart is uncertain until supported reconciliation; never guess with a new key.
- Demo is fixed synthetic Pro data, separate from private data and read-only at the API. Public CSV is denied under the current contracts; a Pro badge does not enable it.
- Normal provisioning/seed reruns preserve existing credentials/private records/edits. Reset is separately scoped and authorized; startup/import/install is not a seed/reset trigger.

The [scope document](../11_POC_Scope_and_Future_Roadmap.md) and document 37's DEF register retain deferred accounting/tax/payroll/manufacturing/forecasting/integrations/barcode/returns/partial shipments/split fulfillment/additional roles/native-mobile work. Do not import them from reference repositories or interpret roadmap ideas as assigned tasks.

Exact versions and environment/provider settings stay in documents 03/35/36. This index selects no additional dependency, host, paid service, secret, runtime command or database target.

## 10. Verification, evidence and release

Follow [34_Testing_Strategy_and_Test_Data.md](../34_Testing_Strategy_and_Test_Data.md) for test layers, independent fixtures, workload/boundary cases and actual browser/AT scope. Use selected Vitest, Supertest and Playwright through scripts that actually exist; mocks do not establish transaction/concurrency guarantees.

Stock posting, rollback, duplicate/retry and competing-last-unit acceptance needs an isolated real replica set with actual constraints. Exercise domain and access/plan/demo negative branches. UI checks cover loading/empty/error, keyboard/responsive behavior and accepted/unknown outcomes; label static inspection, automated browser and real visual/manual evidence accurately.

Use [35](../35_Deployment_and_Environment_Standards.md) and [36](../36_Monitoring_Backup_and_Recovery.md) for real native/proxy/session/CSV-edge/rollout/backup/restore qualification. A selected provider or recovery target is not measured readiness. No private/deployed data is used for destructive fixture setup, and a successful dump or healthy endpoint is not a coherent restore proof.

The planned [Evidence guide](Evidence/README.md) owns filenames/metadata. Evidence must identify task/requirement/assertion, revision/change context, date/environment, procedure/command, expected result, actual result and limitations. Keep secrets, owner hashes, session/CSRF, private DTOs, operation keys/digests and real contact data out of published logs/evidence. Restricted backup material stays outside the repository under document 36.

For documentation-only changes, review content/paths/consistency; do not run an application build or invent runtime results. During implementation, run affected checks and required exits, reusing valid evidence for unchanged code/context. Repeated broad suites are justified by new changes, failures or unresolved release concerns.

Document 37 must bind real atomic tasks, implementation paths, exact assertions and existing evidence. Its G37 register already identifies missing task/evidence/target bindings and C32-01's report-fixture reconciliation. For affected report work, use document 32's legal incoming9 fixture and arrange the owning document 23 correction when authorized; do not introduce an invalid partial-close PO state or edit sibling documents from this README request.

Before declaring a release ready, reconcile the [release checklist](RELEASE_ACCEPTANCE_CHECKLIST.md), phase exits, traceability, actual operational checks and handoff. Any required FAIL/NOT RUN or unresolved stock/history/security condition remains open.

## 11. Handoff, missing dependencies and maintaining the index

Before ending an implementation session, update the existing [HANDOFF.md](HANDOFF.md) with phase/sprint/task, completed and remaining work, check/evidence results, blockers, branch/worktree/revision context and exact next action. Keep the owning sprint, phase, progress and traceability views consistent. A handoff entry is not evidence that an unrun check passed.

Missing contracts/resources are recorded in the existing blockers file with affected tasks and a resolution condition; material decisions link to their owning specification. Continue independent dependency-ready work within authorization. Do not waive acceptance, silently invent a contract or create a second tracker.

The current documentation request does **not** authorize creating those records, updating the parent index/traceability matrix, executing tasks or acquiring/deploying services. Reversible choices within an assigned task need no repeated permission; external/destructive actions follow the user's actual authorization and root guardrails.

When an index update is authorized, verify real file availability and preserve these agreed names/counts unless the user changes the tree. Keep operational/task status in its owning records; describe availability here with an explicit snapshot rather than copying stale completion percentages.

This README is complete after its path, inventory, source links and ownership review. Application completion still requires the requirements, contracts, implementation, applicable verification and progress/evidence records to agree.


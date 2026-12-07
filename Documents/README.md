# Stockroom Documentation

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/README.md`  
> Stage: documentation authoring; application implementation and verification have not been established.

## 1. Purpose and product context

Stockroom is a TypeScript MERN proof of concept for small distributors and wholesalers. It explains what stock exists, where it is stored, which units are reserved, and why quantities changed. Its operational workflow connects supplier purchase orders, partial receipts, customer orders, bin reservations, picking, shipment confirmation, warehouse transfers, and stock counts.

The portfolio release includes one private Owner/Admin workspace, a public marketing page, and a separate read-only Pro demonstration workspace. The sample business distributes office accessories and has warehouses in Surat and Ahmedabad. Suppliers and customers are contact records, not application users. Subscriptions are simulated: Starter supports one active warehouse; Pro supports up to three and adds inter-warehouse transfers and report CSV export. Both have one owner seat.

The stack baseline is React/Vite/TypeScript, Express on Node.js, and MongoDB Atlas, with Tailwind CSS, shadcn/ui, TanStack Query/Table, React Hook Form and Zod. Exact versions, package scripts, source layout and deployment choices belong in their owning specifications. This index does not select additional tools or create infrastructure.

This file is the entry point to the documentation. It records the agreed filenames, reading order, document responsibilities, and phase/sprint inventory so files can be authored individually and later used by implementation agents.

## 2. Sources, availability and status

| File or group | Status when this index was authored | Responsibility |
| --- | --- | --- |
| [Repository AGENTS.md](../AGENTS.md) | Available | Stockroom-wide instructions, scope boundaries and agent workflow guardrails. |
| [Markdown proposal](../Stockroom_ERP_Project_Proposal.md) | Available | Initial product requirements, screen map, business rules and delivery milestones. |
| [Companion proposal PDF](../Stockroom_ERP_Project_Proposal.pdf) | Available | Supporting presentation of the proposal. |
| `Documents/README.md` | Authored by the current request | Documentation index and reading guide. |
| Root `README.md` | Planned | Repository entry point; separate from this documentation index. |
| Numbered documents 01-37 below | Planned | Product, domain, design, contract and engineering specifications. |
| All `Implementation/` files below | Planned | Execution plans, progress controls, templates and evidence conventions. |

All links to planned files are intentional forward references. A link is not a claim that its target exists, that its contents have been approved, or that the corresponding feature works. The availability snapshot above describes this authoring step; later agents must inspect the actual repository and, once present, the live progress and handoff records.

Use the Markdown proposal as the initial requirements baseline and its PDF as supporting material. Approval requests and implementation labels inside source documents do not authorize additional actions or establish completed software. Follow the user's actual request and [AGENTS.md](../AGENTS.md). Record material source discrepancies instead of silently combining incompatible statements.

The `D:\POC\price-traker` and `D:\POC\Deduplicode` repositories supplied documentation and workflow examples. Their product features, credentials, package versions, mobile requirements, completed tasks and repository policies are not Stockroom requirements or evidence. The landing-page draft referenced in the proposal is a design reference, not proof of a working application or authorization to publish it.

## 3. Reading order

### Understanding the product

Read the proposal and [AGENTS.md](../AGENTS.md), then documents **01 -> 02 -> 11 -> 10** for the product, identified requirements, release boundaries and acceptance journeys. Read **09** for the system flow and the relevant module specifications **12-25** for detailed behavior.

### Authoring one document

1. Confirm the requested filename against this index and read the applicable repository instructions.
2. Read the proposal and any existing specifications that own the requested subject or its dependencies.
3. Author only the requested file. Preserve the agreed filenames, separate confirmed requirements from proposed choices, and identify material unresolved decisions.
4. Review content and cross-references. Do not create sibling files, application code, placeholder trackers, or implementation completion records to make planned links resolve.

The full document set is not a prerequisite for writing the next requested document. Refer to missing documents as planned and avoid claiming that their contracts have already been defined.

### Implementing an assigned task

Follow the complete startup procedure in [AGENTS.md](../AGENTS.md). In particular:

1. Inspect the repository, applicable instructions, branch/worktree and existing changes.
2. Read this index, documents **01**, **02**, **11**, and [Implementation/README.md](Implementation/README.md).
3. Read the [agent protocol](Implementation/AGENT_PROTOCOL.md), [master plan](Implementation/00_Master_Implementation_Plan.md), and [milestone/sprint schedule](Implementation/01_Milestones_Sprint_Schedule_and_Dependencies.md).
4. Read [progress](Implementation/PROGRESS.md), [handoff](Implementation/HANDOFF.md), [blockers](Implementation/BLOCKERS_AND_OPEN_QUESTIONS.md), and relevant [decisions](Implementation/DECISIONS_LOG.md).
5. Open the assigned phase's `00_Phase_Plan.md` and its sprint file. Verify the chosen task's actual dependencies.
6. Read its domain specifications, exact data/API contracts **29-30**, consistency rules **31**, applicable testing sections **34**, and traceability rows **37**. Inspect existing code and tests before editing.

Read the sections relevant to the task rather than loading every file for every change. If a required contract is absent, search for a moved or renamed equivalent, identify the affected dependency, and continue only independent authorized work. A planned filename is not an executable contract.

## 4. Document responsibilities and repository layout

| Location | Responsibility |
| --- | --- |
| `../AGENTS.md` | Repository-wide agent rules. |
| `../Stockroom_ERP_Project_Proposal.md` and companion PDF | Original requirements baseline and supporting proposal. |
| `README.md` | This index, reading guide and planned file inventory. |
| `01_*.md` through `37_*.md` | Product requirements, domain rules, architecture, exact contracts and engineering standards. |
| `Implementation/` | Execution order, scheduling, agent protocol, progress, decisions, blockers and handoff. |
| `Implementation/Phase_XX_<Name>/00_Phase_Plan.md` | Phase objective, boundaries, entry conditions, sprint summary and exit acceptance. |
| Sprint files inside each phase directory | Atomic task definitions, dependencies, steps, acceptance, verification and task checkboxes. |
| `Implementation/Evidence/` | Task-linked verification evidence under the conventions in its planned README. |

Source-code directories will be defined in document 04; this documentation tree does not create them. Keep the agreed nested phase layout. Do not introduce a second `docs/` tree, flat duplicate phase plans, or competing task trackers.

Product and domain documents define required behavior. Database/API design documents **05-06** explain conventions and architecture; **29-30** own exact storage and wire contracts. Document **31** owns atomicity, concurrency and idempotency guarantees. UI documents **08**, **26-28** own visual and interaction rules. Plans reference these specifications instead of maintaining incompatible copies.

The master plan owns execution order; the schedule owns milestone/sprint sequencing and estimates; phase plans own phase exits; sprint files own tasks; `PROGRESS.md` owns consolidated implementation status. Document **37** maps requirements to actual tasks, checks and evidence. A decisions-log entry must be reconciled with affected owning specifications rather than becoming an alternative contract.

## 5. Product and architecture specifications

All numbered specifications in sections 5-8 are planned at this authoring step. The descriptions define what each file will own.

| Document | Responsibility |
| --- | --- |
| [01_Project_Overview.md](01_Project_Overview.md) | Problem, target audience, portfolio objectives, POC constraints and success measures. |
| [02_Features_and_Requirements.md](02_Features_and_Requirements.md) | Identified functional/non-functional requirements, business rules, priorities and release expectations. |
| [03_Tech_Stack.md](03_Tech_Stack.md) | Baseline technologies, exact versions, package manager, dependency rationale and tooling choices. |
| [04_Project_Structure.md](04_Project_Structure.md) | Application/source folders, package responsibilities, module boundaries and import conventions. |
| [05_Database_Design.md](05_Database_Design.md) | Collection relationships, persistence strategy, indexing approach and migration considerations. |
| [06_API_Design.md](06_API_Design.md) | REST conventions, action patterns, pagination, filtering, validation and error-handling principles. |
| [07_State_Management_Architecture.md](07_State_Management_Architecture.md) | Server-state ownership, query keys, cache invalidation, temporary UI state and demo/private cache separation. |
| [08_UI_UX_Guidelines.md](08_UI_UX_Guidelines.md) | Navigation, responsive layout, accessibility, table/form patterns and loading/empty/error states. |
| [09_System_Architecture_and_Data_Flow.md](09_System_Architecture_and_Data_Flow.md) | Web/API/database boundaries, request flow, stock posting, session access and public/private data flow. |
| [10_User_Journeys_and_Acceptance_Criteria.md](10_User_Journeys_and_Acceptance_Criteria.md) | End-to-end user journeys, expected outcomes, negative paths and observable acceptance scenarios. |
| [11_POC_Scope_and_Future_Roadmap.md](11_POC_Scope_and_Future_Roadmap.md) | First-release inclusion, explicit deferrals, milestone boundaries and future options. |

## 6. Access, operations and portfolio modules

| Document | Responsibility |
| --- | --- |
| [12_Authentication_Workspace_and_Profile_Spec.md](12_Authentication_Workspace_and_Profile_Spec.md) | Owner provisioning, sign-in/out, sessions, membership, profile/workspace settings and base-currency locking. |
| [13_Security_Privacy_and_Workspace_Isolation.md](13_Security_Privacy_and_Workspace_Isolation.md) | Workspace-scoped authorization, linked-resource checks, CSRF/cookies, secrets, redaction and demo boundaries. |
| [14_Product_Catalog_Spec.md](14_Product_Catalog_Spec.md) | Products, workspace SKU uniqueness, category/unit fields, thresholds, default costs/prices, search and archival. |
| [15_Suppliers_and_Customers_Spec.md](15_Suppliers_and_Customers_Spec.md) | Business/contact records, addresses, linked order views, status and archive behavior. |
| [16_Warehouses_and_Bins_Spec.md](16_Warehouses_and_Bins_Spec.md) | Warehouse/bin setup, relationships, active status, stock views and archival constraints. |
| [17_Inventory_Balances_Movements_and_Audit_Spec.md](17_Inventory_Balances_Movements_and_Audit_Spec.md) | On-hand/reserved/available quantities, incoming/in-transit presentation, physical movements and document timelines. |
| [18_Purchase_Orders_and_Partial_Receiving_Spec.md](18_Purchase_Orders_and_Partial_Receiving_Spec.md) | Purchase drafts, issue/cancel actions, partial receipt bounds, bin placement and remainder closure. |
| [19_Sales_Orders_and_Reservations_Spec.md](19_Sales_Orders_and_Reservations_Spec.md) | Sales drafts, full-order confirmation, bin allocation, shortages, reservations and pre-shipment cancellation. |
| [20_Picking_and_Shipment_Confirmation_Spec.md](20_Picking_and_Shipment_Confirmation_Spec.md) | Pick queues/lists, preparation state, shipment posting, reservation consumption and tracking/history. |
| [21_Inter_Warehouse_Transfers_Spec.md](21_Inter_Warehouse_Transfers_Spec.md) | Transfer drafts, full dispatch, in-transit stock, destination receipt and allowed state changes. |
| [22_Stock_Counts_and_Adjustments_Spec.md](22_Stock_Counts_and_Adjustments_Spec.md) | Expected/counted quantities, variance review, stale-balance checks, reservation floors and adjustment reasons. |
| [23_Dashboard_Reports_and_CSV_Export_Spec.md](23_Dashboard_Reports_and_CSV_Export_Spec.md) | Dashboard metrics/drilldowns, inventory/low-stock/outstanding-purchase/movement reports, filters and matching-row CSV export. |
| [24_Subscription_Plans_and_Simulated_Billing_Spec.md](24_Subscription_Plans_and_Simulated_Billing_Spec.md) | Starter/Pro limits, API entitlement enforcement, simulated changes, downgrade blockers and historical access. |
| [25_Public_Landing_Page_and_Read_Only_Demo_Spec.md](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) | Landing content, pricing/FAQ, demo entry, visible read-only behavior, redacted sample views and real screenshot requirements. |

## 7. Design, contracts and data integrity

| Document | Responsibility |
| --- | --- |
| [26_Design_Tokens.md](26_Design_Tokens.md) | Semantic visual values for color, typography, spacing, sizing, surfaces and interaction states. |
| [27_Shared_Component_Spec.md](27_Shared_Component_Spec.md) | Reusable component interfaces, variants, accessibility, state coverage and usage rules. |
| [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) | Public/private/demo route map, navigation, screen actions, validation and review-before-posting interactions. |
| [29_Data_Model_Spec.md](29_Data_Model_Spec.md) | Exact fields/types, enums, references, snapshots, revisions, constraints and indexes for persisted records. |
| [30_API_Contract_Spec.md](30_API_Contract_Spec.md) | Exact endpoints, request/response DTOs, authorization, action semantics, pagination and error contracts. |
| [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Transaction boundaries, conditional updates, retry/operation-key rules, lost-response recovery and stock integrity. |
| [32_Seed_Data_and_Demo_Dataset_Spec.md](32_Seed_Data_and_Demo_Dataset_Spec.md) | Synthetic sample records, scenario quantities, owner/demo separation, idempotent seed behavior and reset boundaries. |

## 8. Engineering, verification and operations

| Document | Responsibility |
| --- | --- |
| [33_Development_and_Agent_Coding_Standards.md](33_Development_and_Agent_Coding_Standards.md) | TypeScript/layering conventions, reuse, dependency changes, Git practices and implementation discipline. |
| [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md) | Test levels, isolated fixtures, replica-set integration, API/browser checks, failure cases and evidence expectations. |
| [35_Deployment_and_Environment_Standards.md](35_Deployment_and_Environment_Standards.md) | Environment configuration, secrets, owner provisioning, builds, same-origin HTTPS deployment and rollback. |
| [36_Monitoring_Backup_and_Recovery.md](36_Monitoring_Backup_and_Recovery.md) | Operational logs/health checks, backup/restore procedures, reconciliation and recovery verification. |
| [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) | Requirement-to-domain-to-task-to-check mappings, actual evidence references and uncovered acceptance obligations. |

## 9. Implementation control files

All files in this section are planned. Paths are relative to `Documents/`.

| File | Responsibility |
| --- | --- |
| [Implementation/README.md](Implementation/README.md) | Execution-folder navigation, plan inventory and implementation-specific reading guide. |
| [Implementation/00_Master_Implementation_Plan.md](Implementation/00_Master_Implementation_Plan.md) | Overall execution sequence, phase outcomes, capability dependencies and release progression. |
| [Implementation/01_Milestones_Sprint_Schedule_and_Dependencies.md](Implementation/01_Milestones_Sprint_Schedule_and_Dependencies.md) | Five-milestone mapping, sprint register, dependency summaries and explicitly qualified scheduling assumptions. |
| [Implementation/AGENT_PROTOCOL.md](Implementation/AGENT_PROTOCOL.md) | Session startup, task selection, execution, verification, progress updates and resumable handoff. |
| [Implementation/PHASE_TEMPLATE.md](Implementation/PHASE_TEMPLATE.md) | Standard format for phase scope, entry conditions, sprint summaries and exit acceptance. |
| [Implementation/SPRINT_AND_TASK_TEMPLATE.md](Implementation/SPRINT_AND_TASK_TEMPLATE.md) | Standard sprint/task format with IDs, dependencies, exact spec references, steps, acceptance and evidence. |
| [Implementation/PROGRESS.md](Implementation/PROGRESS.md) | Consolidated phase/sprint/task counts, active work, blockers and verification summary. |
| [Implementation/HANDOFF.md](Implementation/HANDOFF.md) | Latest implementation state, revision/worktree context, completed/pending checks and exact next action. |
| [Implementation/DECISIONS_LOG.md](Implementation/DECISIONS_LOG.md) | Decisions, rationale, affected specifications and reconciliation records. |
| [Implementation/BLOCKERS_AND_OPEN_QUESTIONS.md](Implementation/BLOCKERS_AND_OPEN_QUESTIONS.md) | Unresolved requirements/contracts/resources, affected tasks, resolution conditions and next actions. |
| [Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md](Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md) | Release-level acceptance obligations and evidence-backed readiness outcomes. |
| [Implementation/Evidence/README.md](Implementation/Evidence/README.md) | Evidence naming, metadata, environment/revision context, redaction and retention conventions. |

## 10. Agreed phase and sprint inventory

The agreed organization contains **14 phase directories (P00-P13)** and **30 sprint files**. These are planned work groupings, not authored atomic tasks, fixed-duration sprints, staffing commitments or completion claims. Each directory has its own `00_Phase_Plan.md`. Future phase/sprint authoring must establish actual dependencies and verification boundaries before execution.

### P00 - Scope and contract baseline

- [00_Phase_Plan.md](Implementation/Phase_00_Scope_and_Contract_Baseline/00_Phase_Plan.md)
- [P00-S01_Requirements_Scope_and_Open_Decisions.md](Implementation/Phase_00_Scope_and_Contract_Baseline/P00-S01_Requirements_Scope_and_Open_Decisions.md)
- [P00-S02_Domain_States_Data_and_API_Contracts.md](Implementation/Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md)

### P01 - Foundation and tooling

- [00_Phase_Plan.md](Implementation/Phase_01_Foundation_and_Tooling/00_Phase_Plan.md)
- [P01-S01_Repository_Tooling_and_Application_Scaffolds.md](Implementation/Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md)
- [P01-S02_Database_Replica_Set_and_Test_Infrastructure.md](Implementation/Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md)

### P02 - Authentication and application shell

- [00_Phase_Plan.md](Implementation/Phase_02_Authentication_and_Application_Shell/00_Phase_Plan.md)
- [P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md](Implementation/Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md)
- [P02-S02_Design_System_Navigation_and_Workspace_Settings.md](Implementation/Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md)

### P03 - Catalog, contacts and warehouse setup

- [00_Phase_Plan.md](Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/00_Phase_Plan.md)
- [P03-S01_Products_Categories_Units_and_Pricing.md](Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md)
- [P03-S02_Suppliers_Customers_and_Addresses.md](Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md)
- [P03-S03_Warehouses_Bins_and_Archive_Constraints.md](Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md)

### P04 - Inventory core and stock integrity

- [00_Phase_Plan.md](Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/00_Phase_Plan.md)
- [P04-S01_Balances_Movements_and_Opening_Stock.md](Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md)
- [P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md](Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md)

### P05 - Purchasing and receiving

- [00_Phase_Plan.md](Implementation/Phase_05_Purchasing_and_Receiving/00_Phase_Plan.md)
- [P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md](Implementation/Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md)
- [P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md](Implementation/Phase_05_Purchasing_and_Receiving/P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md)

### P06 - Sales orders and reservations

- [00_Phase_Plan.md](Implementation/Phase_06_Sales_Orders_and_Reservations/00_Phase_Plan.md)
- [P06-S01_Sales_Order_Drafts_and_Confirmation.md](Implementation/Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md)
- [P06-S02_Bin_Reservations_Shortages_and_Cancellation.md](Implementation/Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md)

### P07 - Picking and shipments

- [00_Phase_Plan.md](Implementation/Phase_07_Picking_and_Shipments/00_Phase_Plan.md)
- [P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md](Implementation/Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md)
- [P07-S02_Shipment_Posting_Tracking_and_History.md](Implementation/Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md)

### P08 - Inter-warehouse transfers

- [00_Phase_Plan.md](Implementation/Phase_08_Inter_Warehouse_Transfers/00_Phase_Plan.md)
- [P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md](Implementation/Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md)
- [P08-S02_In_Transit_Stock_and_Destination_Receiving.md](Implementation/Phase_08_Inter_Warehouse_Transfers/P08-S02_In_Transit_Stock_and_Destination_Receiving.md)

### P09 - Stock counts and adjustments

- [00_Phase_Plan.md](Implementation/Phase_09_Stock_Counts_and_Adjustments/00_Phase_Plan.md)
- [P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md](Implementation/Phase_09_Stock_Counts_and_Adjustments/P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md)
- [P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md](Implementation/Phase_09_Stock_Counts_and_Adjustments/P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md)

### P10 - Dashboard, inventory and reports

- [00_Phase_Plan.md](Implementation/Phase_10_Dashboard_Inventory_and_Reports/00_Phase_Plan.md)
- [P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md](Implementation/Phase_10_Dashboard_Inventory_and_Reports/P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md)
- [P10-S02_Operational_Reports_Filters_and_CSV_Export.md](Implementation/Phase_10_Dashboard_Inventory_and_Reports/P10-S02_Operational_Reports_Filters_and_CSV_Export.md)

### P11 - Plans, public demo and landing page

- [00_Phase_Plan.md](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/00_Phase_Plan.md)
- [P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md)
- [P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md)
- [P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md)

### P12 - End-to-end verification and hardening

- [00_Phase_Plan.md](Implementation/Phase_12_End_to_End_Verification_and_Hardening/00_Phase_Plan.md)
- [P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md](Implementation/Phase_12_End_to_End_Verification_and_Hardening/P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md)
- [P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md](Implementation/Phase_12_End_to_End_Verification_and_Hardening/P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md)

### P13 - Deployment and portfolio release

- [00_Phase_Plan.md](Implementation/Phase_13_Deployment_and_Portfolio_Release/00_Phase_Plan.md)
- [P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md](Implementation/Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md)
- [P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md](Implementation/Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md)

## 11. Proposal milestones and planning boundaries

The following groups the agreed phases against the proposal's five delivery milestones. Exact task dependencies, estimates and review timing will be established in the master plan, schedule and sprint files.

| Proposal milestone | Primary phases | Observable demonstration outcome |
| --- | --- | --- |
| 1. Foundation | P00-P04 | Owner access and isolation, application shell, catalog/contacts, warehouses/bins, auditable opening stock and foundational sample data. |
| 2. Purchase to receipt | P05 | Issue a purchase order, receive in parts, close a remainder and verify linked stock movements. |
| 3. Order to shipment | P06-P07 | Reserve from bins, show shortages, cancel safely, pick and confirm a full shipment. |
| 4. Warehouse operations | P08-P10 | Complete a transfer and stock count; inspect current/low-stock/outstanding-purchase/movement reports. |
| 5. Portfolio release | P11-P13 | Verify plan rules and read-only demo access, add real landing screenshots, complete release checks and deploy within authorization. |

Cross-cutting rules apply from the first affected implementation. P11's final entitlement/demo integration does not permit earlier warehouse, transfer or export APIs to bypass plan checks. Likewise, P12's integrated verification does not postpone task-level tests or security checks. Foundational seed records may be introduced earlier; the final coherent demo dataset is completed and verified with its owning tasks.

The current request creates no delivery dates, task estimates, application code, deployment resources or implementation assignments. A phase title does not authorize deployment, publishing, external messages or paid services.

## 12. Acceptance, traceability and maintaining the set

Preserve the proposal's central invariants in the owning specifications and their eventual acceptance checks: available equals on hand minus reserved; receipts cannot exceed remaining purchase quantities; shortages leave no partial reservation; retries cannot duplicate posting; transfer units remain unavailable while in transit; count adjustments cannot reduce on hand below reservations; posted movements remain immutable; and demo/private isolation and plan checks are enforced by the API.

Keep whole-unit quantities, integer minor-unit money, historical order snapshots and one currency per workspace explicit in the contracts. Base-currency locking, archive constraints, concurrency and rollback require verification at the affected boundary. Detailed values and algorithms belong in specifications rather than this index.

Live payments, accounting/tax invoicing, payroll, manufacturing, AI forecasting, storefront/carrier integrations, barcode scanning, returns, expiry/serial tracking, partial sales shipments, split fulfillment and additional staff roles remain deferred. Public signup, invitations and supplier/customer portal access are also outside the first release. Any scope change must be reflected in document 11 and affected requirements/contracts before dependent implementation.

Task IDs will use `P05-S02-T001` format: phase, sprint and atomic task. This example defines the naming convention only; it does not create a task. Each real task must identify its dependencies, exact specification/requirement references, expected files, ordered steps, acceptance, applicable checks, evidence and documentation updates.

Sprint files own task checkboxes; phase plans aggregate their exits; `PROGRESS.md` consolidates status. Use `NOT STARTED`, `IN PROGRESS`, `BLOCKED` and `DONE` for implementation, and `PASS`, `FAIL` and `NOT RUN` for checks. Only completed, verified tasks are checked. Missing required verification stays visible. Do not copy reference-project completion percentages or infer progress from authored documentation.

Document 37 must eventually connect actual requirements to actual task IDs, verification assertions and evidence. Planned filenames, hypothetical commands and empty evidence paths are not completed coverage. Update the owning specification and relevant execution/traceability records when authorized behavior changes; preserve stable IDs and record material decisions.

Maintain this index when a later request authorizes an inventory/status update or a documented change to the agreed structure. During one-file-at-a-time authoring, a request for another file does not authorize editing this index or creating related files. This README supplies navigation and ownership; the user's request and repository instructions govern the work.

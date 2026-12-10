# 01 - Project Overview

**Qualification routing (DEC-023, 2026-12-09):** P00–P13 own implementation; all test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation now belong to [P14](Implementation/Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Earlier phase labels in procedure/traceability tables identify source context and route through the [migration index](Implementation/Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). They do not gate implementation completion. Product requirements and independent proof obligations are unchanged.


> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/01_Project_Overview.md`  
> Status: authored product overview; application implementation and release verification are not established by this document.

## 1. Project identity and purpose

Stockroom is a TypeScript MERN inventory and warehouse management proof of concept for small distributors and wholesalers. It connects purchasing, warehouse receiving, customer orders and fulfillment so an owner can answer four operational questions: what stock exists, where it is stored, how much is committed, and why a quantity changed.

The portfolio deliverable is a React web application with an Express REST API and MongoDB persistence, a public marketing page, and a separate read-only demonstration workspace. The sample business distributes office accessories from warehouses in Surat and Ahmedabad.

The first release demonstrates complete operational workflows with explicit stock rules, server-side access controls and traceable results. Its limited scope is intended to make the application practical to implement and review as a POC. This document establishes product context, objectives, boundaries and success measures; it does not claim production readiness or deployed functionality.

## 2. Requirements basis and document responsibility

The [Stockroom project proposal](../Stockroom_ERP_Project_Proposal.md) is the initial requirements baseline. The repository [AGENTS.md](../AGENTS.md) supplies project guardrails, and the [documentation index](README.md) records the agreed specification and implementation-plan filenames.

The proposal's approval wording is source context, not a new instruction to request permission for work already assigned by the user. The reference repositories supplied examples of documentation organization and agent workflows. Their features, package versions, mobile requirements, completion records and repository policies do not become Stockroom requirements.

This overview summarizes the intended product. [02_Features_and_Requirements.md](02_Features_and_Requirements.md) will own identified requirements and business rules; [11_POC_Scope_and_Future_Roadmap.md](11_POC_Scope_and_Future_Roadmap.md) will own detailed release boundaries. Module specifications will define behavior, while documents 29-31 will define exact data/API contracts and consistency guarantees.

At this authoring step, the proposal, root agent rules and documentation index are available. Other linked specifications and implementation plans are planned forward references unless independently found in the repository. Authoring this overview creates no application tasks, completion checkboxes, delivery dates or deployment authorization.

## 3. Problem and intended value

The operational problem is maintaining a consistent picture of stock across related documents and locations. A purchase order expresses expected supply; a receipt establishes physical stock; a confirmed sales order commits stock; a shipment removes it. Transfers and physical counts introduce further changes that must remain explainable.

The target workflows need to distinguish physical units from reserved, incoming and in-transit units. They also need to handle partial supplier deliveries, insufficient available stock, repeated requests, concurrent orders and discrepancies between recorded and counted quantities without silently corrupting balances.

Stockroom's intended value is to give the owner one connected workflow for these activities. Each quantity-changing action has a source document and a movement record. Operational lists and reports provide a way to find outstanding work and trace a balance back to the actions that produced it. These are design objectives, not claims about an existing customer deployment or measured business improvement.

## 4. Audience, actors and workspace model

| Actor or audience | First-release relationship to Stockroom |
| --- | --- |
| Small distributor or wholesaler | Intended business audience for the purchasing, storage and fulfillment workflows. |
| Workspace Owner / Admin | One real account for the private workspace. Manages catalog, contacts, warehouses, operations, reports, profile/workspace settings and simulated plan changes. |
| Public demo visitor | Browses redacted sample operational views, searches and filters in a separate read-only Pro workspace. Cannot mutate records or access private workspace data. |
| Supplier | Business/contact record associated with purchase orders; no supplier login or portal. |
| Customer | Business/contact record associated with sales orders, shipping addresses and shipment history; no customer login or portal. |
| Portfolio reviewer | Uses the landing page and demo to inspect the product and, when authorized, reviews the private operational workflow. |

The real owner is provisioned from deployment configuration and signs in and out through the application. The workspace stores its name, timezone, base currency, plan, subscription mode and status. Private access is derived from the authenticated server session. Public demo access is restricted to the designated seeded sample workspace.

Workspace-aware storage and queries are required even with a single real owner. The sample workspace must remain isolated from private records. Public signup, invitations, self-service workspace onboarding and supplier/customer portals are outside the first release. Warehouse Manager, Warehouse Operator, Purchasing Coordinator, Sales Coordinator and Read-only Auditor roles are future scope.

## 5. Product objectives

| Objective | Intended observable outcome |
| --- | --- |
| Establish reliable stock visibility | Show on hand, reserved and available by bin, plus incoming and in-transit information at the relevant warehouse/workflow level. |
| Connect purchasing to physical receipt | Issue a purchase order, receive it in parts, place received units into bins and retain outstanding or closed quantities. |
| Connect demand to fulfillment | Confirm an entire sales order against available stock, produce a pick list and ship against its matching reservations. |
| Support warehouse operations | Dispatch and receive a transfer, count a bin and post a justified variance without violating reservations. |
| Make changes traceable | Link physical movements and order events to source records, actor, time and reason; preserve posted history. |
| Demonstrate safe access and plan rules | Reject unauthorized workspace access, demo writes and actions excluded by the active plan at the API boundary. |
| Present a coherent portfolio experience | Provide a responsive public page, useful seeded demo, real application screenshots and evidence-backed release checks. |
| Enable resumable agent implementation | Define requirements and contracts before dependent tasks, then track phase/sprint work and verification without confusing plans with completed software. |

## 6. First-release capability map

| Area | Included capability | Owning specification |
| --- | --- | --- |
| Account and workspace | Provisioned owner login/logout, profile/workspace settings, timezone and base-currency restrictions. | [12 - Authentication, workspace and profile](12_Authentication_Workspace_and_Profile_Spec.md) |
| Security and isolation | Session-derived private access, workspace-scoped operations, secure cookies, CSRF protection and demo separation. | [13 - Security and isolation](13_Security_Privacy_and_Workspace_Isolation.md) |
| Product catalog | SKU/name search, category, unit, low-stock threshold, default cost/price, details and archive behavior. | [14 - Product catalog](14_Product_Catalog_Spec.md) |
| Business contacts | Supplier/customer records, contact details, addresses and linked order/history views. | [15 - Suppliers and customers](15_Suppliers_and_Customers_Spec.md) |
| Warehouse setup | Warehouses, bins, bin-level stock views and archival subject to stock/open-operation constraints. | [16 - Warehouses and bins](16_Warehouses_and_Bins_Spec.md) |
| Inventory and audit | Balances, movement search/filtering, auditable opening balances and linked document timelines. | [17 - Inventory balances and audit](17_Inventory_Balances_Movements_and_Audit_Spec.md) |
| Purchasing and receiving | Purchase drafts, issue/cancel actions, partial receipts, receiving bins and remainder closure with a reason. | [18 - Purchasing and receiving](18_Purchase_Orders_and_Partial_Receiving_Spec.md) |
| Sales and reservations | Sales drafts, single-warehouse full-order confirmation, shortages, bin reservations and cancellation before shipment. | [19 - Sales and reservations](19_Sales_Orders_and_Reservations_Spec.md) |
| Fulfillment | Pick queue/list, picked state, full shipment confirmation, optional tracking reference and history. | [20 - Picking and shipments](20_Picking_and_Shipment_Confirmation_Spec.md) |
| Transfers | Pro-only transfer drafts, full dispatch, in-transit visibility and receipt into destination bins. | [21 - Inter-warehouse transfers](21_Inter_Warehouse_Transfers_Spec.md) |
| Counts and adjustments | Bin counts, variance review, stale-balance checks, reservation guards and reasoned adjustment posting. | [22 - Counts and adjustments](22_Stock_Counts_and_Adjustments_Spec.md) |
| Dashboard and reports | Warehouse-filtered summaries and drilldowns; current inventory, low stock, outstanding purchase quantities and movement reports; Pro CSV export. | [23 - Dashboard and reports](23_Dashboard_Reports_and_CSV_Export_Spec.md) |
| Simulated subscriptions | Starter/Pro benefits, warehouse usage, eligibility checks, simulated changes and downgrade blockers. | [24 - Plans and billing](24_Subscription_Plans_and_Simulated_Billing_Spec.md) |
| Public portfolio | Product landing page, workflow example, plan comparison, FAQ, screenshots and a read-only Pro demo. | [25 - Landing page and demo](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) |

Public entry points are `/`, `/login` and `/demo`; the private workspace begins at `/app`. Navigation groups operational pages under Dashboard, Products, Contacts, Inventory, Purchasing, Sales, Reports and Settings. Receipts belong under Purchasing, fulfillment under Sales, and transfers, counts and movements under Inventory. Exact routes, forms and screen actions belong in [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md).

Lists must support applicable search, filters and pagination with clear loading, empty and error states. Order and stock forms must support keyboard use, responsive layouts, validation and a review step before posting. Dashboard summaries must lead to the corresponding filtered records.

## 7. Operational model and representative workflow

### Stock concepts

| Term | Product meaning |
| --- | --- |
| On hand | Physical units recorded in a bin. |
| Reserved | Units committed to an unshipped sales order. |
| Available | On hand minus reserved; units eligible for a new reservation or transfer dispatch. |
| Incoming purchase stock | Outstanding expected supplier quantities; does not become available until receipt. |
| In transit | Units dispatched from a source warehouse and awaiting destination transfer receipt; unavailable at both warehouses. |
| Posted movement | Immutable record explaining a physical quantity change and its source document. |

Reservations, releases and picking affect the sales workflow without independently changing physical on hand. Shipping reduces on hand and consumes the matching reservation. Expected supply and in-transit units must not be presented as available destination stock.

### Receive-to-ship example

This example reproduces the proposal's single-SKU acceptance sequence. Values are illustrative expected results, not an existing database snapshot.

| Action | On hand | Reserved | Available | Purchase order open |
| --- | ---: | ---: | ---: | ---: |
| Issue a purchase order for 100 units | 0 | 0 | 0 | 100 |
| Receive 60 into bin A-01 | 60 | 0 | 60 | 40 |
| Confirm a sales order for 30 | 60 | 30 | 30 | 40 |
| Pick and ship those 30 | 30 | 0 | 30 | 40 |
| Close the remaining purchase quantity with a reason | 30 | 0 | 30 | 0 |
| Count 29 and post a -1 adjustment | 29 | 0 | 29 | 0 |

The purchase order retains its ordered, received and closed quantities. Closing its remainder creates no physical movement. The receipt, shipment and count adjustment each explain their physical stock changes through linked movement history.

### Document lifecycles and exception paths

| Workflow | Main progression | Required boundary behavior |
| --- | --- | --- |
| Purchase order | Draft -> Issued -> Partially Received -> Received | Cancel an unreceived order or close an outstanding remainder with a reason; never receive more than remains open. |
| Sales order | Draft -> Confirmed -> Picked -> Shipped | A shortage keeps the order Draft with no partial reservation; cancellation before shipment releases stock and requires picked goods to return to assigned bins. |
| Transfer | Draft -> In Transit -> Received | Allow draft cancellation; preserve dispatched stock in transit until completion and increase destination stock once on receipt. |
| Stock count | Draft -> Reviewed -> Posted | Re-review/recount changed balances, block adjustments below reservations and complete a zero-variance count without a movement. |

These are product-level lifecycle summaries. Exact persisted enums, closure states, transition errors, allocation rules and API actions will be defined in the owning domain/data/API specifications.

## 8. Subscription and portfolio experience

| Dimension | Starter | Pro |
| --- | --- | --- |
| Illustrative monthly price | $0 | $29 USD |
| Owner seats | 1 | 1 |
| Active warehouses | 1 | Up to 3 |
| Inventory, orders, receipts, shipments, counts and reports | Included | Included |
| Inter-warehouse transfer operations | Excluded | Included |
| Report CSV export | Excluded | Included |

Plan changes are simulated and do not charge money. Express must enforce warehouse creation limits, transfer permissions and CSV eligibility. A downgrade requires one active warehouse and no unfinished transfers; the application must explain specific blockers and preserve readable historical records, including transfers. Illustrative subscription prices do not choose or change a workspace's inventory/order base currency.

The public sample workspace uses Pro so visitors can inspect both warehouses and transfer history. Visitors can navigate supported read-only operational views and use search/filters. API access must remain bound to the seeded sample workspace and reject writes, even when a visitor calls the API directly. Sample contacts must be synthetic/redacted; private records must never supply public demo or landing content.

The landing page introduces inventory/order benefits, a receive-to-ship example, plans and FAQ. **Explore Demo** opens the public sample workspace and **Sign in** opens private owner access. After the application is ready, WebP captures from the same seeded workspace fill the dashboard hero, warehouse inventory and sales-order/picking or shipment screenshot slots. A design draft or mockup does not establish that the screens have been implemented.

## 9. Technical direction and integrity constraints

| Area | Requirements baseline |
| --- | --- |
| Web application | React, Vite, TypeScript and React Router. |
| UI and client data | Tailwind CSS, shadcn/ui, TanStack Query and TanStack Table. |
| Forms and validation | React Hook Form and Zod, with authoritative server validation. |
| Server and persistence | Node.js LTS, Express, MongoDB Atlas and Mongoose. |
| Account security | `express-session`, `connect-mongo`, `argon2`, `helmet`, `express-rate-limit`, secure HTTP-only cookies and CSRF protection. |
| Export and verification | `csv-stringify`, Vitest, Supertest and Playwright. |
| Deployment boundary | Frontend and API behind one HTTPS origin; credentials in environment configuration. |

The backend owns business rules, authorization, plan eligibility, state transitions and stock calculations. Client-side validation and hidden buttons cannot replace server enforcement. Keep the architecture proportionate to the POC; package versions, source layout, host/provider choice and runnable commands require their own specifications and actual repository setup.

Use whole-unit stock quantities and integer minor-unit money. Preserve order-line quantities and prices so later catalog changes do not rewrite history. Enforce workspace-scoped SKU uniqueness and stock balance identity by workspace, product and bin. Set one base currency per workspace before its first posted operation and prevent subsequent currency edits under that rule.

Each posting action must commit its document status, related balance/reservation changes and movement/audit records atomically. Conditional stock updates must prevent two requests from reserving the same last unit. Unique operation keys must prevent duplicate posting on retries; a lost response requires reconciliation or safe retry rather than another independent stock change. Transaction integration checks require a replica-set environment.

Posted physical movements remain immutable. Corrections use new documented entries, and initial stock uses opening-balance adjustments. Count adjustments must preserve `0 <= reserved <= on hand`; stale counts must be reviewed again. Seed reruns must not duplicate stock or overwrite private owner data unexpectedly.

Architecture details belong in [03_Tech_Stack.md](03_Tech_Stack.md), [04_Project_Structure.md](04_Project_Structure.md) and [09_System_Architecture_and_Data_Flow.md](09_System_Architecture_and_Data_Flow.md). Exact records, endpoints and atomicity rules belong in [29_Data_Model_Spec.md](29_Data_Model_Spec.md), [30_API_Contract_Spec.md](30_API_Contract_Spec.md) and [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md).

## 10. POC boundaries and deferred work

The first release covers the operational and portfolio capabilities above. It does not include live payments, full accounting, tax invoicing, payroll, manufacturing, AI forecasting, storefront or carrier integrations, barcode scanning, returns, expiry or serial tracking, partial sales shipments or split fulfillment.

Additional staff roles, invitations, public signup and supplier/customer portal logins are deferred. A native mobile application is not part of the agreed web deliverable; responsive web use remains included. Workspace-scoped design does not imply a self-service multi-tenant onboarding product.

The product does not promise verified business savings, unlimited capacity, a particular uptime target or production certification. Numeric performance budgets, test datasets, deployment limits and recovery objectives must be established and verified in the relevant specifications. No additional service, paid dependency or future feature is introduced merely to make the POC appear more comprehensive.

## 11. Delivery milestones and implementation approach

| Proposal milestone | Agreed phase grouping | Demonstrable outcome |
| --- | --- | --- |
| 1. Foundation | P00-P04 | Clarified scope/contracts, repository foundation, owner access, workspace isolation, catalog/contacts, warehouse/bin setup and auditable opening/sample stock. |
| 2. Purchase to receipt | P05 | Issue a purchase order, receive it in parts, close an outstanding remainder and inspect movement history. |
| 3. Order to shipment | P06-P07 | Confirm full reservations, handle shortages/cancellation, pick and ship a complete order. |
| 4. Warehouse operations | P08-P10 | Complete a transfer and count adjustment, then validate inventory, low-stock, outstanding-purchase and movement reports. |
| 5. Portfolio release | P11-P13 | Verify entitlements, read-only demo, landing screenshots, integrated release checks, deployment and handoff within authorization. |

The agreed tree has 14 phase directories and 30 sprint files. Their inventory is in [README.md](README.md). The planned [master implementation plan](Implementation/00_Master_Implementation_Plan.md) will define execution order and phase outcomes; the [milestone/sprint schedule](Implementation/01_Milestones_Sprint_Schedule_and_Dependencies.md) will define detailed dependency and scheduling assumptions. No dates, estimates or atomic task counts are established by this overview.

Each phase has a `00_Phase_Plan.md`; its sprint files will hold dependency-aware atomic tasks with specification references, expected files, ordered steps, acceptance and applicable verification. Task IDs use the convention `P05-S02-T001`; that example is not an assigned task. The planned progress, handoff and traceability documents will connect actual implementation to evidence.

Cross-cutting requirements apply from the first affected task. Later plan/demo integration does not permit earlier APIs to bypass entitlements or isolation. Integrated hardening does not postpone task-level correctness checks. Unresolved dependencies must remain visible while independent authorized work proceeds.

## 12. Success measures and release evidence

| Success measure | Evidence required before claiming the outcome |
| --- | --- |
| Correct purchase-to-ship arithmetic | The representative sequence above produces the expected balances, reservations and open purchase quantity, with linked physical movements. |
| Safe competing operations and retries | Replica-set/API checks show that only one request reserves the last available unit and repeated receipt/shipment requests do not duplicate posting. |
| Complete warehouse workflows | Transfer dispatch removes availability until destination receipt; count review catches stale balances and rejects adjustments below reservations; zero variance creates no movement. |
| Preserved history | Posted movements remain immutable; document timelines identify actor/time/reference/reason, and master-data edits preserve historical order snapshots. |
| Enforced access and entitlements | Direct API checks reject private-workspace access through demo routes, demo writes, Starter-gated actions and invalid downgrades while preserving readable history. |
| Usable operational views | Relevant screens show loading/empty/error states, support keyboard and responsive use, and preserve authorized filters in reports and matching-row CSV exports. |
| Coherent portfolio delivery | A seeded read-only Pro demo, working public navigation and real application screenshots support the release walkthrough. |
| Repeatable delivery and recovery | Documented configuration, owner provisioning, idempotent seed behavior, deployment/smoke checks and backup/restore verification have applicable recorded results. |
| Traceable completion | Included requirements map to implemented tasks and passing checks/evidence; missing required verification stays open rather than being reported as complete. |

Detailed acceptance scenarios belong in [10_User_Journeys_and_Acceptance_Criteria.md](10_User_Journeys_and_Acceptance_Criteria.md), test procedures in [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md), and requirement coverage in [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md). Deployment and recovery details belong in documents [35](35_Deployment_and_Environment_Standards.md) and [36](36_Monitoring_Backup_and_Recovery.md). Release readiness will be consolidated in [Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md](Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md).

These are required outcomes to verify, not completed checks. There is no application completion percentage or release acceptance implied by authoring this file.

## 13. Decisions to resolve in later specifications

The proposal fixes the product direction but does not define every implementation detail. The following decisions must be resolved in their owning documents before dependent tasks; they do not block authoring this overview.

| Decision area | Owning specification(s) | Detail still to establish |
| --- | --- | --- |
| Tooling and environment | 03, 04, 35 | Exact supported versions, package manager/scripts, source layout, deployment target and local replica-set setup. |
| Workspace configuration | 12, 29, 32 | Configured base currency/timezone, owner provisioning inputs and sample/private dataset configuration. City names and illustrative USD plan prices do not choose these values. |
| Reservation allocation | 19, 29-31 | Bin-selection policy, allocation ordering, revision checks and shortage/error representation. No FIFO or other selection algorithm is assumed here. |
| Reporting semantics | 17, 23, 30 | Low-stock comparison basis, report aggregation scope, date/time boundaries, sorting and export behavior. |
| Action contracts | Domain documents, 29-31 | Exact lifecycle enums, document numbering, closure outcomes, operation-key scope, conflicting retry handling and lost-response lookup behavior. |
| Demo and test fixtures | 25, 32, 34 | Exact synthetic records, scenario quantities, redaction, fixture isolation and evidence-backed walkthrough coverage. |
| Verification and recovery targets | 34-36 | Supported browser/layout checks, performance workload/budgets, hosting constraints and backup/restore objectives. |

Keep material unresolved choices explicit and reconcile them with the requirement baseline. The future decisions log and blocker register will track implementation dependencies once authored. Do not create those files as a side effect of this one-file request or silently promote an assumption into a confirmed requirement.

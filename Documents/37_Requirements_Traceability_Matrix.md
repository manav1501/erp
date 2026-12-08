# 37 - Requirements Traceability Matrix

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-03 (Asia/Calcutta)  
> Location: Documents/37_Requirements_Traceability_Matrix.md  
> Status: authored specification/acceptance/verification mapping; atomic tasks, application implementation and executed evidence are not established.

## 1. Purpose, authority and inspected baseline

Connect every release requirement to its owning specifications, independent acceptance criteria, agreed implementation location and applicable verification obligations. Preserve both directions: requirement -> criterion/check -> actual task/code/evidence, and actual task/test/change -> the requirement it serves. A planned link is not implementation or a passing result.

The [proposal](../Stockroom_ERP_Project_Proposal.md) is the initial product source. [AGENTS.md](../AGENTS.md) supplies repository guardrails; [README.md](README.md) owns the agreed documentation/phase/sprint tree. [02_Features_and_Requirements.md](02_Features_and_Requirements.md) owns FR/BR/NFR, baseline AS, Q and DEF identifiers. [10_User_Journeys_and_Acceptance_Criteria.md](10_User_Journeys_and_Acceptance_Criteria.md) owns UJ and AS child criteria. Documents 29/30/31 retain exact data/wire/consistency authority. This matrix references those contracts and does not redefine them.

The inspected repository contains the proposal Markdown/PDF, repository rules, documentation index and documents 01-36. Application source, executable manifests/tests, authored implementation control/phase/sprint files and runtime evidence are absent. Existing documentation is untracked in Git; no release revision or successful run is inferred. This request adds only this file.

| Baseline inventory | Count / current meaning |
| --- | --- |
| Functional requirements | 57 FR rows, all included under their stated actor/plan/state |
| Business rules | 27 BR rows, all included invariants |
| Non-functional requirements | 18 NFR rows, all included quality/operational obligations |
| Required release total | 102 independent FR/BR/NFR rows; not 102 tasks or tests |
| Acceptance | 18 AS families and 114 independent child criteria |
| Journeys | 13 UJ paths; operator procedures also have acceptance without inventing another UJ |
| Baseline decisions and exclusions | 12 Q records and 10 DEF records; neither enters the 102 release denominator |
| Defined verification families | 95 V31-V36 IDs; many contain several assertions/branches |
| Agreed execution routes | 14 phases P00-P13 and 30 sprint files, all planned paths |
| Bound atomic tasks / implementation evidence | None; no application requirement is verified |

Core/Showcase labels identify product groupings, not optional delivery. Pro features need eligible success and Starter denial; demo needs direct API/projection checks. Deferred features remain excluded rather than counted complete. The configured real owner, whole-unit stock, integer minor-unit money, locked base currency, separate synthetic Pro demo and simulated billing boundaries remain intact.

These inspected source hashes identify the documentation snapshot, not a built release or passed check:

| Source | SHA-256 at authoring |
| --- | --- |
| 02_Features_and_Requirements.md | 4d179b4d8fecf179c799c448b7670db80820cb2630ffaf8df00f9f2467b4e380 |
| 10_User_Journeys_and_Acceptance_Criteria.md | 53f13f83760b5f00ec5ff8ac99da7dbffaceffcafdbfef7f77d224f4d582e4bb |
| README.md | e80b695a5e8c48b11839c6ed1ec1218f303a35c580f697aece2f53d43324cfe8 |

## 2. Matrix conventions and current binding state

D01-D37 are local document aliases, not new requirements. Sprint IDs resolve through section 4 to their exact agreed files. A range such as V31-01..V31-04 or AS-005-C01..AS-005-C08 is inclusive within that prefix; every expanded ID retains independent acceptance. The child/check registers enumerate each ID individually.

Requirement rows give a short baseline label, owning documents, planned sprints, child criteria and lead verification. D02/D10 retain the full normative requirement/criterion, including every clause and branch. Child-linked checks in section 8 supplement the lead lists; section 9 provides their reverse requirement index.

For **every FR/BR/NFR row and every child criterion**, this initial actual binding state applies:

| Field | Current value / rule |
| --- | --- |
| Specification link | Authored owners identified; target facts and G37 reconciliations remain explicit |
| Planned execution locator | Agreed sprint file(s) listed; a filename creates no task |
| Actual atomic task IDs | UNBOUND for all 102 requirements and 114 criteria |
| Implementation status | NOT STARTED; no application capability claimed |
| Verification result | NOT RUN for every applicable runtime check/criterion |
| Actual test location/assertion/command | UNBOUND; V IDs are obligations, not test files |
| Evidence/revision/environment | NONE RECORDED; no invented report, screenshot, commit or target |
| Release disposition | OPEN |

Use NOT STARTED, IN PROGRESS, BLOCKED and DONE for real implementation work, and PASS, FAIL and NOT RUN for checks. UNBOUND describes a missing association, not another task status. Planned work is not automatically BLOCKED; an assigned blocked task needs its exact dependency and next action.

Shared applicability is never waived by terse rows: private/demo access uses D13/D30; storage uses D29; business mutation/control uses D31; UI uses D07/D08/D26-D28; coding/testing uses D33/D34. Domain owners decide lifecycle behavior. A transaction helper's passing test cannot complete all its consumers.

This matrix owns associations. Sprint files own atomic tasks/checkboxes; phase plans own exits; PROGRESS.md owns consolidated status. Do not create a competing task list or infer completion from linked-cell percentages.

## 3. Owning-document key

| Alias | Owning specification |
| --- | --- |
| D01 | [01_Project_Overview.md](01_Project_Overview.md) |
| D02 | [02_Features_and_Requirements.md](02_Features_and_Requirements.md) |
| D03 | [03_Tech_Stack.md](03_Tech_Stack.md) |
| D04 | [04_Project_Structure.md](04_Project_Structure.md) |
| D05 | [05_Database_Design.md](05_Database_Design.md) |
| D06 | [06_API_Design.md](06_API_Design.md) |
| D07 | [07_State_Management_Architecture.md](07_State_Management_Architecture.md) |
| D08 | [08_UI_UX_Guidelines.md](08_UI_UX_Guidelines.md) |
| D09 | [09_System_Architecture_and_Data_Flow.md](09_System_Architecture_and_Data_Flow.md) |
| D10 | [10_User_Journeys_and_Acceptance_Criteria.md](10_User_Journeys_and_Acceptance_Criteria.md) |
| D11 | [11_POC_Scope_and_Future_Roadmap.md](11_POC_Scope_and_Future_Roadmap.md) |
| D12 | [12_Authentication_Workspace_and_Profile_Spec.md](12_Authentication_Workspace_and_Profile_Spec.md) |
| D13 | [13_Security_Privacy_and_Workspace_Isolation.md](13_Security_Privacy_and_Workspace_Isolation.md) |
| D14 | [14_Product_Catalog_Spec.md](14_Product_Catalog_Spec.md) |
| D15 | [15_Suppliers_and_Customers_Spec.md](15_Suppliers_and_Customers_Spec.md) |
| D16 | [16_Warehouses_and_Bins_Spec.md](16_Warehouses_and_Bins_Spec.md) |
| D17 | [17_Inventory_Balances_Movements_and_Audit_Spec.md](17_Inventory_Balances_Movements_and_Audit_Spec.md) |
| D18 | [18_Purchase_Orders_and_Partial_Receiving_Spec.md](18_Purchase_Orders_and_Partial_Receiving_Spec.md) |
| D19 | [19_Sales_Orders_and_Reservations_Spec.md](19_Sales_Orders_and_Reservations_Spec.md) |
| D20 | [20_Picking_and_Shipment_Confirmation_Spec.md](20_Picking_and_Shipment_Confirmation_Spec.md) |
| D21 | [21_Inter_Warehouse_Transfers_Spec.md](21_Inter_Warehouse_Transfers_Spec.md) |
| D22 | [22_Stock_Counts_and_Adjustments_Spec.md](22_Stock_Counts_and_Adjustments_Spec.md) |
| D23 | [23_Dashboard_Reports_and_CSV_Export_Spec.md](23_Dashboard_Reports_and_CSV_Export_Spec.md) |
| D24 | [24_Subscription_Plans_and_Simulated_Billing_Spec.md](24_Subscription_Plans_and_Simulated_Billing_Spec.md) |
| D25 | [25_Public_Landing_Page_and_Read_Only_Demo_Spec.md](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) |
| D26 | [26_Design_Tokens.md](26_Design_Tokens.md) |
| D27 | [27_Shared_Component_Spec.md](27_Shared_Component_Spec.md) |
| D28 | [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) |
| D29 | [29_Data_Model_Spec.md](29_Data_Model_Spec.md) |
| D30 | [30_API_Contract_Spec.md](30_API_Contract_Spec.md) |
| D31 | [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md) |
| D32 | [32_Seed_Data_and_Demo_Dataset_Spec.md](32_Seed_Data_and_Demo_Dataset_Spec.md) |
| D33 | [33_Development_and_Agent_Coding_Standards.md](33_Development_and_Agent_Coding_Standards.md) |
| D34 | [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md) |
| D35 | [35_Deployment_and_Environment_Standards.md](35_Deployment_and_Environment_Standards.md) |
| D36 | [36_Monitoring_Backup_and_Recovery.md](36_Monitoring_Backup_and_Recovery.md) |
| D37 | [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) |

## 4. Planned phase and sprint locators

All following files are agreed planned paths, currently uncreated/unbound. Actual task IDs must be authored in their sprint first; this matrix invents no atomic task, sprint duration or delivery date. Parent 00_Phase_Plan.md files and the master/dependency plans will define scope/order/exits.

| Sprint | Agreed planned file | Planning responsibility |
| --- | --- | --- |
| P00-S01 | [P00-S01_Requirements_Scope_and_Open_Decisions.md](Implementation/Phase_00_Scope_and_Contract_Baseline/P00-S01_Requirements_Scope_and_Open_Decisions.md) | All 102 baseline obligations, scope/Q/DEF and traceability; documentation control, not application completion |
| P00-S02 | [P00-S02_Domain_States_Data_and_API_Contracts.md](Implementation/Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md) | Exact dependent domain/data/API/consistency baseline; NFR-004 |
| P01-S01 | [P01-S01_Repository_Tooling_and_Application_Scaffolds.md](Implementation/Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md) | NFR-011 |
| P01-S02 | [P01-S02_Database_Replica_Set_and_Test_Infrastructure.md](Implementation/Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) | BR-003; BR-025; NFR-004, NFR-005; NFR-012 |
| P02-S01 | [P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md](Implementation/Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md) | BR-024; FR-ACC-001, FR-ACC-002; FR-ACC-004; NFR-001..NFR-003; NFR-014 |
| P02-S02 | [P02-S02_Design_System_Navigation_and_Workspace_Settings.md](Implementation/Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md) | BR-005; FR-ACC-003; FR-APP-001..FR-APP-003; NFR-006..NFR-008 |
| P03-S01 | [P03-S01_Products_Categories_Units_and_Pricing.md](Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md) | BR-004; BR-006; BR-020; FR-CAT-001..FR-CAT-003 |
| P03-S02 | [P03-S02_Suppliers_Customers_and_Addresses.md](Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md) | BR-020; FR-CON-001, FR-CON-002 |
| P03-S03 | [P03-S03_Warehouses_Bins_and_Archive_Constraints.md](Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md) | BR-020; BR-026; FR-WHS-001, FR-WHS-002 |
| P04-S01 | [P04-S01_Balances_Movements_and_Opening_Stock.md](Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md) | BR-001..BR-004; BR-018, BR-019; BR-025; FR-CAT-002; FR-INV-001..FR-INV-004; FR-SED-001; NFR-009 |
| P04-S02 | [P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md](Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) | BR-005; BR-018; BR-021..BR-024; FR-APP-003; FR-SED-002; NFR-005; NFR-008 |
| P05-S01 | [P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md](Implementation/Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md) | BR-006; BR-008; FR-PUR-001, FR-PUR-002; FR-PUR-005 |
| P05-S02 | [P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md](Implementation/Phase_05_Purchasing_and_Receiving/P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md) | BR-007, BR-008; FR-PUR-003, FR-PUR-004; FR-PUR-006 |
| P06-S01 | [P06-S01_Sales_Order_Drafts_and_Confirmation.md](Implementation/Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md) | BR-006; FR-SAL-001, FR-SAL-002 |
| P06-S02 | [P06-S02_Bin_Reservations_Shortages_and_Cancellation.md](Implementation/Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md) | BR-009; BR-012; BR-019; FR-SAL-002..FR-SAL-004 |
| P07-S01 | [P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md](Implementation/Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md) | BR-010; BR-012; FR-FUL-001, FR-FUL-002; FR-SAL-003 |
| P07-S02 | [P07-S02_Shipment_Posting_Tracking_and_History.md](Implementation/Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md) | BR-011; FR-FUL-003, FR-FUL-004; FR-SAL-004; NFR-009 |
| P08-S01 | [P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md](Implementation/Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md) | BR-013, BR-014; FR-TRF-001, FR-TRF-002; FR-TRF-004 |
| P08-S02 | [P08-S02_In_Transit_Stock_and_Destination_Receiving.md](Implementation/Phase_08_Inter_Warehouse_Transfers/P08-S02_In_Transit_Stock_and_Destination_Receiving.md) | BR-013, BR-014; FR-TRF-003, FR-TRF-004 |
| P09-S01 | [P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md](Implementation/Phase_09_Stock_Counts_and_Adjustments/P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md) | BR-015; FR-CNT-001, FR-CNT-002 |
| P09-S02 | [P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md](Implementation/Phase_09_Stock_Counts_and_Adjustments/P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md) | BR-015..BR-017; FR-CNT-003, FR-CNT-004 |
| P10-S01 | [P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md](Implementation/Phase_10_Dashboard_Inventory_and_Reports/P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md) | BR-002; FR-DSH-001, FR-DSH-002; FR-INV-001, FR-INV-002 |
| P10-S02 | [P10-S02_Operational_Reports_Filters_and_CSV_Export.md](Implementation/Phase_10_Dashboard_Inventory_and_Reports/P10-S02_Operational_Reports_Filters_and_CSV_Export.md) | FR-APP-002; FR-INV-003; FR-REP-001..FR-REP-003; NFR-010 |
| P11-S01 | [P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md) | BR-026, BR-027; FR-PLN-001..FR-PLN-004; FR-REP-003; FR-WHS-001 |
| P11-S02 | [P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md) | FR-DEM-001..FR-DEM-003; FR-INV-004; FR-SED-001, FR-SED-002; NFR-003; NFR-015 |
| P11-S03 | [P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md) | FR-PUB-001..FR-PUB-003 |
| P12-S01 | [P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md](Implementation/Phase_12_End_to_End_Verification_and_Hardening/P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md) | Integrated workflow/concurrency/security/traceability across applicable requirements; NFR-005; NFR-008; NFR-010..NFR-012; NFR-018 |
| P12-S02 | [P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md](Implementation/Phase_12_End_to_End_Verification_and_Hardening/P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md) | Cross-feature layout/accessibility/workload qualification; NFR-006, NFR-007; NFR-017 |
| P13-S01 | [P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md](Implementation/Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md) | FR-ACC-001; NFR-001, NFR-002; NFR-013..NFR-017 |
| P13-S02 | [P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md](Implementation/Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md) | Final qualified smoke/demo/handoff and all applicable release gates; NFR-018 |

Multiple sprint routes identify complementary responsibilities, not duplicate implementations. Enforce authorization, entitlements, isolation and posting controls at the first affected feature. P11 does not postpone plan/demo security; P12 does not postpone task tests; P13 does not postpone operational safety.

## 5. Functional requirement matrix

Every row inherits UNBOUND / NOT STARTED / NOT RUN / NONE RECORDED from section 2. These are planning links to authored assertions.

| Requirement | Required capability | Owners | Planned sprints | Child criteria | Lead checks |
| --- | --- | --- | --- | --- | --- |
| FR-ACC-001 | Provision the real owner from deployment configuration | [D12](12_Authentication_Workspace_and_Profile_Spec.md), [D35](35_Deployment_and_Environment_Standards.md) | P02-S01, P13-S01 | AS-014-C01; AS-016-C04 | V34-03; V35-05 |
| FR-ACC-002 | Sign in and sign out | [D12](12_Authentication_Workspace_and_Profile_Spec.md), [D13](13_Security_Privacy_and_Workspace_Isolation.md), [D35](35_Deployment_and_Environment_Standards.md) | P02-S01 | AS-014-C02..AS-014-C04; AS-014-C06; AS-018-C02 | V34-03; V35-12 |
| FR-ACC-003 | Manage profile and workspace settings | [D12](12_Authentication_Workspace_and_Profile_Spec.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md) | P02-S02 | AS-015-C01..AS-015-C03; AS-015-C06; AS-017-C13 | V34-04 |
| FR-ACC-004 | Preserve workspace identity and access context | [D12](12_Authentication_Workspace_and_Profile_Spec.md), [D13](13_Security_Privacy_and_Workspace_Isolation.md), [D24](24_Subscription_Plans_and_Simulated_Billing_Spec.md) | P02-S01 | AS-010-C01; AS-010-C03; AS-011-C01; AS-015-C01 | V31-13; V34-03; V34-16 |
| FR-CAT-001 | Create and edit products | [D14](14_Product_Catalog_Spec.md) | P03-S01 | AS-009-C01; AS-015-C04, AS-015-C05; AS-017-C02 | V31-15; V34-05 |
| FR-CAT-002 | Find products and inspect stock context | [D14](14_Product_Catalog_Spec.md), [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md) | P03-S01, P04-S01 | AS-017-C02 | V34-05; V34-13 |
| FR-CAT-003 | Archive inactive products while preserving history | [D14](14_Product_Catalog_Spec.md) | P03-S01 | AS-009-C04; AS-009-C06; AS-017-C02 | V31-11; V34-05 |
| FR-CON-001 | Manage supplier records | [D15](15_Suppliers_and_Customers_Spec.md), [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md) | P03-S02 | AS-009-C05, AS-009-C06; AS-017-C03 | V31-11; V34-05 |
| FR-CON-002 | Manage customer records | [D15](15_Suppliers_and_Customers_Spec.md), [D19](19_Sales_Orders_and_Reservations_Spec.md), [D20](20_Picking_and_Shipment_Confirmation_Spec.md) | P03-S02 | AS-009-C05, AS-009-C06; AS-017-C03 | V31-11; V34-05 |
| FR-WHS-001 | Create, edit and inspect warehouses and bins | [D16](16_Warehouses_and_Bins_Spec.md), [D24](24_Subscription_Plans_and_Simulated_Billing_Spec.md) | P03-S03, P11-S01 | AS-011-C02..AS-011-C05; AS-017-C04 | V31-12; V34-06 |
| FR-WHS-002 | Browse stock and archive eligible locations | [D16](16_Warehouses_and_Bins_Spec.md), [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md) | P03-S03 | AS-009-C03; AS-009-C06; AS-017-C04 | V31-11; V34-06 |
| FR-INV-001 | Search and filter inventory balances | [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md) | P04-S01, P10-S01 | AS-001-C02; AS-013-C01; AS-017-C06 | V34-13, V34-14 |
| FR-INV-002 | Distinguish incoming and in-transit quantities | [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D21](21_Inter_Warehouse_Transfers_Spec.md), [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md) | P04-S01, P10-S01 | AS-001-C01; AS-013-C01; AS-017-C06 | V32-10; V34-13, V34-14 |
| FR-INV-003 | Inspect physical movement history | [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md) | P04-S01, P10-S02 | AS-001-C07; AS-009-C02; AS-013-C07; AS-017-C06 | V34-13, V34-14 |
| FR-INV-004 | Establish auditable opening stock | [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [D32](32_Seed_Data_and_Demo_Dataset_Spec.md) | P04-S01, P11-S02 | AS-016-C01 | V31-09; V32-08; V34-07 |
| FR-PUR-001 | Create and edit purchase drafts | [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md) | P05-S01 | AS-001-C01; AS-009-C01; AS-015-C05; AS-017-C05 | V31-04; V34-08 |
| FR-PUR-002 | Issue a purchase order | [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md) | P05-S01 | AS-001-C01 | V31-04; V34-08 |
| FR-PUR-003 | Receive purchase quantities in parts | [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md) | P05-S02 | AS-001-C02; AS-002-C01..AS-002-C05; AS-005-C01 | V31-04; V34-08 |
| FR-PUR-004 | Inspect purchase and receipt progress | [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md) | P05-S02 | AS-001-C02; AS-002-C02; AS-017-C05 | V31-04; V34-08 |
| FR-PUR-005 | Cancel an unreceived purchase order | [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md) | P05-S01 | AS-002-C06 | V31-04; V34-08 |
| FR-PUR-006 | Close an outstanding purchase remainder | [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md) | P05-S02 | AS-001-C05; AS-002-C06 | V31-04; V34-08 |
| FR-SAL-001 | Create and edit sales drafts | [D19](19_Sales_Orders_and_Reservations_Spec.md) | P06-S01 | AS-009-C01; AS-015-C05; AS-017-C05 | V34-09 |
| FR-SAL-002 | Confirm a full sales order against bins | [D19](19_Sales_Orders_and_Reservations_Spec.md), [D20](20_Picking_and_Shipment_Confirmation_Spec.md) | P06-S01, P06-S02 | AS-001-C03; AS-003-C01..AS-003-C03; AS-004-C01 | V31-02, V31-03; V34-09 |
| FR-SAL-003 | Cancel before shipment | [D19](19_Sales_Orders_and_Reservations_Spec.md), [D20](20_Picking_and_Shipment_Confirmation_Spec.md) | P06-S02, P07-S01 | AS-006-C01; AS-006-C03; AS-006-C05, AS-006-C06 | V31-07; V34-09, V34-10 |
| FR-SAL-004 | Inspect order commitments and history | [D19](19_Sales_Orders_and_Reservations_Spec.md), [D20](20_Picking_and_Shipment_Confirmation_Spec.md) | P06-S02, P07-S02 | AS-001-C03; AS-003-C04; AS-017-C05 | V34-09, V34-10 |
| FR-FUL-001 | Work from a pick queue and pick list | [D20](20_Picking_and_Shipment_Confirmation_Spec.md) | P07-S01 | AS-003-C04; AS-006-C02 | V31-03; V34-10 |
| FR-FUL-002 | Mark an order picked | [D20](20_Picking_and_Shipment_Confirmation_Spec.md) | P07-S01 | AS-001-C04; AS-006-C02 | V31-07; V34-10 |
| FR-FUL-003 | Confirm a full shipment | [D20](20_Picking_and_Shipment_Confirmation_Spec.md) | P07-S02 | AS-001-C04; AS-005-C01; AS-006-C04..AS-006-C06 | V31-07; V34-10 |
| FR-FUL-004 | Inspect shipment history | [D20](20_Picking_and_Shipment_Confirmation_Spec.md), [D15](15_Suppliers_and_Customers_Spec.md) | P07-S02 | AS-006-C04; AS-009-C02; AS-017-C05 | V34-10; V34-13 |
| FR-TRF-001 | Create and edit transfer drafts | [D21](21_Inter_Warehouse_Transfers_Spec.md), [D24](24_Subscription_Plans_and_Simulated_Billing_Spec.md) | P08-S01 | AS-007-C01; AS-007-C05, AS-007-C06; AS-011-C02, AS-011-C03; AS-011-C05 | V31-08; V34-11 |
| FR-TRF-002 | Dispatch the full transfer | [D21](21_Inter_Warehouse_Transfers_Spec.md), [D24](24_Subscription_Plans_and_Simulated_Billing_Spec.md) | P08-S01 | AS-007-C01; AS-007-C03; AS-007-C05, AS-007-C06 | V31-08; V34-11 |
| FR-TRF-003 | Receive at the destination | [D21](21_Inter_Warehouse_Transfers_Spec.md) | P08-S02 | AS-007-C02, AS-007-C03; AS-007-C05, AS-007-C06 | V31-08; V34-11 |
| FR-TRF-004 | Inspect and cancel transfers within allowed states | [D21](21_Inter_Warehouse_Transfers_Spec.md) | P08-S01, P08-S02 | AS-007-C04 | V31-08; V34-11 |
| FR-CNT-001 | Create a bin count | [D22](22_Stock_Counts_and_Adjustments_Spec.md) | P09-S01 | AS-008-C01; AS-008-C06 | V31-10; V34-12 |
| FR-CNT-002 | Review variance before posting | [D22](22_Stock_Counts_and_Adjustments_Spec.md) | P09-S01 | AS-001-C06; AS-008-C01; AS-008-C03, AS-008-C04 | V31-10; V34-12 |
| FR-CNT-003 | Post a justified adjustment | [D22](22_Stock_Counts_and_Adjustments_Spec.md) | P09-S02 | AS-001-C06; AS-008-C01, AS-008-C02; AS-008-C06; AS-015-C04 | V31-10; V34-12 |
| FR-CNT-004 | Complete and inspect counts | [D22](22_Stock_Counts_and_Adjustments_Spec.md) | P09-S02 | AS-008-C05, AS-008-C06 | V31-10; V34-12 |
| FR-DSH-001 | Show warehouse-filtered operational summaries - Core | [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md) | P10-S01 | AS-013-C01; AS-017-C06 | V34-14; V34-18 |
| FR-DSH-002 | Drill into underlying records - Core | [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md) | P10-S01 | AS-017-C06 | V34-14; V34-18 |
| FR-REP-001 | Run the included reports - Showcase | [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md) | P10-S02 | AS-013-C01 | V31-14; V34-14 |
| FR-REP-002 | Preserve report filter semantics - Showcase | [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md) | P10-S02 | AS-013-C02, AS-013-C03; AS-013-C07 | V31-14; V34-14 |
| FR-REP-003 | Export matching report rows - Showcase, Pro only | [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [D24](24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md), [D35](35_Deployment_and_Environment_Standards.md) | P10-S02, P11-S01 | AS-011-C02, AS-011-C03; AS-013-C04..AS-013-C06; AS-017-C14 | V34-15; V35-10 |
| FR-PLN-001 | Display plan and usage | [D24](24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D21](21_Inter_Warehouse_Transfers_Spec.md) | P11-S01 | AS-011-C01; AS-012-C06; AS-017-C13 | V31-12; V34-16 |
| FR-PLN-002 | Simulate an upgrade | [D24](24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D21](21_Inter_Warehouse_Transfers_Spec.md) | P11-S01 | AS-011-C03; AS-012-C06; AS-017-C13 | V31-12; V34-16 |
| FR-PLN-003 | Simulate a valid downgrade | [D24](24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D21](21_Inter_Warehouse_Transfers_Spec.md) | P11-S01 | AS-011-C05; AS-012-C01, AS-012-C02; AS-012-C05, AS-012-C06; AS-017-C13 | V31-12; V34-16 |
| FR-PLN-004 | Preserve historical access after plan change | [D24](24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D21](21_Inter_Warehouse_Transfers_Spec.md) | P11-S01 | AS-012-C03, AS-012-C04 | V31-12; V34-16 |
| FR-PUB-001 | Present the product publicly | [D25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) | P11-S03 | AS-017-C11 | V34-17; V34-24 |
| FR-PUB-002 | Connect public entry points | [D25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) | P11-S03 | AS-017-C11; AS-018-C02 | V34-17; V34-24 |
| FR-PUB-003 | Show actual application screenshots | [D25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) | P11-S03 | AS-017-C11 | V34-17; V34-24 |
| FR-DEM-001 | Provide a coherent sample Pro workspace | [D25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md), [D32](32_Seed_Data_and_Demo_Dataset_Spec.md), [D13](13_Security_Privacy_and_Workspace_Isolation.md) | P11-S02 | AS-010-C04; AS-016-C02; AS-017-C12 | V32-09; V34-17; V35-07 |
| FR-DEM-002 | Browse with a visible read-only indicator | [D25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md), [D32](32_Seed_Data_and_Demo_Dataset_Spec.md), [D13](13_Security_Privacy_and_Workspace_Isolation.md) | P11-S02 | AS-010-C04; AS-017-C12; AS-018-C02 | V32-09; V34-17; V35-07 |
| FR-DEM-003 | Restrict demo access at the API boundary | [D25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md), [D32](32_Seed_Data_and_Demo_Dataset_Spec.md), [D13](13_Security_Privacy_and_Workspace_Isolation.md) | P11-S02 | AS-010-C02, AS-010-C03; AS-016-C04 | V32-09; V34-17; V35-07 |
| FR-APP-001 | Provide the agreed route and navigation groups | [D08](08_UI_UX_Guidelines.md), [D26](26_Design_Tokens.md), [D27](27_Shared_Component_Spec.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md) | P02-S02 | AS-017-C01 | V34-18 |
| FR-APP-002 | Support reusable searchable, paginated lists | [D07](07_State_Management_Architecture.md), [D08](08_UI_UX_Guidelines.md), [D27](27_Shared_Component_Spec.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md), [D30](30_API_Contract_Spec.md) | P02-S02, P10-S02 | AS-013-C02, AS-013-C03; AS-017-C07 | V34-14; V34-18 |
| FR-APP-003 | Review before stock posting | [D07](07_State_Management_Architecture.md), [D08](08_UI_UX_Guidelines.md), [D27](27_Shared_Component_Spec.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P02-S02, P04-S02 | AS-017-C08 | V34-18, V34-19 |
| FR-SED-001 | Seed deterministic, connected sample scenarios | [D32](32_Seed_Data_and_Demo_Dataset_Spec.md), [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [D35](35_Deployment_and_Environment_Standards.md) | P04-S01, P11-S02 | AS-016-C01, AS-016-C02; AS-016-C05 | V32-01, V32-02; V32-06; V32-08; V32-10; V32-12; V34-20 |
| FR-SED-002 | Rerun seeds without duplicate effects | [D32](32_Seed_Data_and_Demo_Dataset_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md), [D35](35_Deployment_and_Environment_Standards.md), [D36](36_Monitoring_Backup_and_Recovery.md) | P04-S02, P11-S02 | AS-016-C03..AS-016-C05 | V32-03..V32-05; V32-07; V32-11; V34-20 |

## 6. Business-rule matrix

Foundation routes own reusable guarantees; each consuming domain must apply and verify them. A schema minimum, UI restriction or sequential happy path alone cannot prove these rules.

| Rule | Required invariant | Owners | Planned sprints | Child criteria | Lead checks |
| --- | --- | --- | --- | --- | --- |
| BR-001 | Stock availability | [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [D29](29_Data_Model_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P04-S01 | AS-001-C02, AS-001-C03; AS-003-C02; AS-004-C02; AS-016-C02 | V34-13; V36-08 |
| BR-002 | Expected and transit separation | [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D21](21_Inter_Warehouse_Transfers_Spec.md), [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md) | P04-S01, P10-S01 | AS-001-C01; AS-007-C01; AS-013-C01; AS-016-C02 | V34-13, V34-14 |
| BR-003 | Whole-unit quantities | [D29](29_Data_Model_Spec.md), [D30](30_API_Contract_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P01-S02, P04-S01 | AS-008-C06; AS-015-C04 | V31-15; V33-06; V34-01 |
| BR-004 | Exact money | [D12](12_Authentication_Workspace_and_Profile_Spec.md), [D29](29_Data_Model_Spec.md), [D30](30_API_Contract_Spec.md) | P03-S01, P04-S01 | AS-015-C04 | V31-15; V33-06; V34-01 |
| BR-005 | One locked base currency | [D12](12_Authentication_Workspace_and_Profile_Spec.md), [D29](29_Data_Model_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P02-S02, P04-S02 | AS-015-C01..AS-015-C03; AS-015-C06 | V31-12; V34-04 |
| BR-006 | Historical order values | [D14](14_Product_Catalog_Spec.md), [D15](15_Suppliers_and_Customers_Spec.md), [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D19](19_Sales_Orders_and_Reservations_Spec.md), [D20](20_Picking_and_Shipment_Confirmation_Spec.md), [D29](29_Data_Model_Spec.md) | P03-S01, P05-S01, P06-S01 | AS-009-C01; AS-009-C05; AS-015-C05 | V34-05; V34-13 |
| BR-007 | Receipt bounds | [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P05-S02 | AS-001-C02; AS-002-C01, AS-002-C02; AS-002-C04 | V31-04; V34-08 |
| BR-008 | Purchase cancellation/closure | [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md) | P05-S01, P05-S02 | AS-001-C05; AS-002-C06 | V31-04; V34-08 |
| BR-009 | All-or-nothing sales confirmation | [D19](19_Sales_Orders_and_Reservations_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P06-S02 | AS-001-C03; AS-003-C01, AS-003-C02; AS-004-C02 | V31-02, V31-03; V34-09 |
| BR-010 | Picking is preparation | [D19](19_Sales_Orders_and_Reservations_Spec.md), [D20](20_Picking_and_Shipment_Confirmation_Spec.md) | P07-S01 | AS-001-C04; AS-006-C02, AS-006-C03 | V31-07; V34-10 |
| BR-011 | Shipment consumes matching commitments | [D20](20_Picking_and_Shipment_Confirmation_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P07-S02 | AS-001-C04; AS-006-C04, AS-006-C05 | V31-07; V34-10 |
| BR-012 | Pre-shipment cancellation | [D19](19_Sales_Orders_and_Reservations_Spec.md), [D20](20_Picking_and_Shipment_Confirmation_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P06-S02, P07-S01 | AS-006-C01; AS-006-C03; AS-006-C05 | V31-07; V34-10 |
| BR-013 | Transfer conservation | [D21](21_Inter_Warehouse_Transfers_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P08-S01, P08-S02 | AS-007-C01, AS-007-C02 | V31-08; V34-11; V36-08 |
| BR-014 | Transfer state boundary | [D21](21_Inter_Warehouse_Transfers_Spec.md) | P08-S01, P08-S02 | AS-007-C04 | V31-08; V34-11 |
| BR-015 | Count freshness | [D22](22_Stock_Counts_and_Adjustments_Spec.md), [D29](29_Data_Model_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P09-S01, P09-S02 | AS-001-C06; AS-008-C01; AS-008-C03, AS-008-C04 | V31-10; V34-12 |
| BR-016 | Count reservation floor | [D22](22_Stock_Counts_and_Adjustments_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P09-S02 | AS-001-C06; AS-008-C02 | V31-10; V34-12 |
| BR-017 | Zero-variance count | [D22](22_Stock_Counts_and_Adjustments_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P09-S02 | AS-008-C05 | V31-10; V34-12 |
| BR-018 | Immutable physical history | [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [D29](29_Data_Model_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md), [D36](36_Monitoring_Backup_and_Recovery.md) | P04-S01, P04-S02 | AS-001-C07; AS-009-C02; AS-018-C03 | V34-13; V36-08 |
| BR-019 | Separate order events | [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [D19](19_Sales_Orders_and_Reservations_Spec.md), [D20](20_Picking_and_Shipment_Confirmation_Spec.md), [D29](29_Data_Model_Spec.md) | P04-S01, P06-S02 | AS-001-C03; AS-001-C07; AS-003-C04 | V34-09; V34-13 |
| BR-020 | Archive constraints | [D14](14_Product_Catalog_Spec.md), [D15](15_Suppliers_and_Customers_Spec.md), [D16](16_Warehouses_and_Bins_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P03-S01, P03-S02, P03-S03 | AS-009-C03..AS-009-C06 | V31-11; V34-05, V34-06 |
| BR-021 | Atomic posting | [D29](29_Data_Model_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P04-S02 | AS-002-C05; AS-006-C06; AS-008-C06; AS-018-C03 | V31-01; V33-03; V34-21; V36-04 |
| BR-022 | Safe competing operations | [D13](13_Security_Privacy_and_Workspace_Isolation.md), [D29](29_Data_Model_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P04-S02 | AS-002-C04; AS-004-C01..AS-004-C03; AS-006-C06; AS-009-C06; AS-011-C04, AS-011-C05; AS-012-C05; AS-015-C03 | V31-02..V31-04; V31-07; V31-10..V31-12; V34-21 |
| BR-023 | Idempotent posting and uncertain outcomes | [D07](07_State_Management_Architecture.md), [D29](29_Data_Model_Spec.md), [D30](30_API_Contract_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md), [D36](36_Monitoring_Backup_and_Recovery.md) | P04-S02 | AS-005-C01..AS-005-C04; AS-005-C07, AS-005-C08; AS-007-C03; AS-008-C06; AS-010-C06; AS-012-C04; AS-018-C03 | V31-05, V31-06; V31-16; V34-19; V36-09, V36-10 |
| BR-024 | Linked-resource integrity | [D13](13_Security_Privacy_and_Workspace_Isolation.md), [D14](14_Product_Catalog_Spec.md), [D15](15_Suppliers_and_Customers_Spec.md), [D16](16_Warehouses_and_Bins_Spec.md), [D18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D19](19_Sales_Orders_and_Reservations_Spec.md), [D20](20_Picking_and_Shipment_Confirmation_Spec.md), [D21](21_Inter_Warehouse_Transfers_Spec.md), [D22](22_Stock_Counts_and_Adjustments_Spec.md), [D29](29_Data_Model_Spec.md), [D30](30_API_Contract_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P02-S01, P04-S02 | AS-002-C03; AS-003-C03; AS-007-C05; AS-009-C06; AS-010-C01 | V31-11; V31-13; V34-01 |
| BR-025 | Uniqueness and identity | [D05](05_Database_Design.md), [D29](29_Data_Model_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P01-S02, P04-S01 | AS-018-C06 | V31-09; V34-02; V35-04 |
| BR-026 | Server-enforced plan limits | [D16](16_Warehouses_and_Bins_Spec.md), [D21](21_Inter_Warehouse_Transfers_Spec.md), [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [D24](24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P03-S03, P11-S01 | AS-007-C06; AS-011-C01..AS-011-C05; AS-012-C03; AS-012-C06; AS-013-C06 | V31-12; V34-16 |
| BR-027 | Safe downgrade and retained history | [D21](21_Inter_Warehouse_Transfers_Spec.md), [D24](24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P11-S01 | AS-012-C01..AS-012-C03; AS-012-C05 | V31-12; V34-16 |

## 7. Quality, security and operational requirement matrix

These apply to affected features and the actual release environment. D34-D36 retain actor/browser/workload/provider/recovery procedures; no mock-only quality pass is inferred.

| Requirement | Required quality | Owners | Planned sprints | Child criteria | Lead checks |
| --- | --- | --- | --- | --- | --- |
| NFR-001 | Session and credential protection | [D12](12_Authentication_Workspace_and_Profile_Spec.md), [D13](13_Security_Privacy_and_Workspace_Isolation.md), [D29](29_Data_Model_Spec.md), [D35](35_Deployment_and_Environment_Standards.md), [D36](36_Monitoring_Backup_and_Recovery.md) | P02-S01, P13-S01 | AS-005-C07; AS-014-C01..AS-014-C04 | V34-03; V35-06; V35-12; V36-11 |
| NFR-002 | Write and HTTP protection | [D12](12_Authentication_Workspace_and_Profile_Spec.md), [D13](13_Security_Privacy_and_Workspace_Isolation.md), [D30](30_API_Contract_Spec.md), [D35](35_Deployment_and_Environment_Standards.md) | P02-S01, P13-S01 | AS-005-C07; AS-014-C04, AS-014-C05 | V34-03; V35-08; V35-11 |
| NFR-003 | Workspace authorization and demo isolation | [D13](13_Security_Privacy_and_Workspace_Isolation.md), [D25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md), [D29](29_Data_Model_Spec.md), [D30](30_API_Contract_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P02-S01, P11-S02 | AS-002-C03; AS-003-C03; AS-005-C03; AS-010-C01..AS-010-C03; AS-010-C06 | V31-13; V33-04; V34-17 |
| NFR-004 | Validated API boundaries | [D06](06_API_Design.md), [D29](29_Data_Model_Spec.md), [D30](30_API_Contract_Spec.md) | P00-S02, P01-S02 | AS-002-C01; AS-005-C03; AS-007-C05; AS-008-C06; AS-013-C03; AS-015-C04 | V31-15; V34-01; V35-02 |
| NFR-005 | Real transaction verification | [D29](29_Data_Model_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md), [D34](34_Testing_Strategy_and_Test_Data.md), [D35](35_Deployment_and_Environment_Standards.md) | P01-S02-T007/T009 (DONE foundation runner), P04-S02, P12-S01 | AS-002-C04, AS-002-C05; AS-004-C02, AS-004-C03; AS-018-C06 | V31-01; V34-02; V34-21; V35-04; V35-09; Evidence/P01/P01-S02-T007..T010 (partial; domain posting remains P04) |
| NFR-006 | Responsive and keyboard-usable interfaces | [D08](08_UI_UX_Guidelines.md), [D26](26_Design_Tokens.md), [D27](27_Shared_Component_Spec.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md), [D34](34_Testing_Strategy_and_Test_Data.md) | P02-S02, P12-S02 | AS-014-C06; AS-017-C02..AS-017-C04; AS-017-C09, AS-017-C10 | V33-05; V34-18; V34-24 |
| NFR-007 | Explicit interface states | [D07](07_State_Management_Architecture.md), [D08](08_UI_UX_Guidelines.md), [D27](27_Shared_Component_Spec.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md) | P02-S02, P12-S02 | AS-005-C05; AS-017-C07, AS-017-C08 | V34-18, V34-19 |
| NFR-008 | Consistent client/server state | [D07](07_State_Management_Architecture.md), [D12](12_Authentication_Workspace_and_Profile_Spec.md), [D13](13_Security_Privacy_and_Workspace_Isolation.md), [D28](28_Web_Routes_Screens_and_Form_Behavior.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P02-S02, P04-S02, P12-S01 | AS-005-C02; AS-005-C05, AS-005-C06; AS-005-C08; AS-010-C05; AS-014-C03; AS-017-C07, AS-017-C08 | V31-16; V33-05; V34-19 |
| NFR-009 | Traceable operational records | [D17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [D19](19_Sales_Orders_and_Reservations_Spec.md), [D20](20_Picking_and_Shipment_Confirmation_Spec.md), [D29](29_Data_Model_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | P04-S01, P07-S02 | AS-001-C07; AS-009-C02 | V34-13; V36-08 |
| NFR-010 | Safe exports and report consistency | [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [D30](30_API_Contract_Spec.md), [D35](35_Deployment_and_Environment_Standards.md) | P10-S02, P12-S01 | AS-013-C04..AS-013-C07; AS-017-C14 | V31-14; V34-15; V35-10 |
| NFR-011 | Maintainable TypeScript architecture | [D03](03_Tech_Stack.md), [D04](04_Project_Structure.md), [D09](09_System_Architecture_and_Data_Flow.md), [D26](26_Design_Tokens.md), [D27](27_Shared_Component_Spec.md), [D33](33_Development_and_Agent_Coding_Standards.md) | P01-S01-T002..T007 (DONE foundation), P12-S01 | AS-018-C01 | V33-02, V33-03; V33-06, V33-07; V35-01; Evidence/P01/P01-S01-T007 (partial; full C01 needs S02/P13) |
| NFR-012 | Isolated, reproducible verification | [D33](33_Development_and_Agent_Coding_Standards.md), [D34](34_Testing_Strategy_and_Test_Data.md), [D35](35_Deployment_and_Environment_Standards.md), [D36](36_Monitoring_Backup_and_Recovery.md) | P01-S02, P12-S01 | AS-004-C03; AS-016-C05; AS-018-C01; AS-018-C06 | V34-02; V34-21; V34-23; V36-03 |
| NFR-013 | Secure same-origin deployment | [D13](13_Security_Privacy_and_Workspace_Isolation.md), [D35](35_Deployment_and_Environment_Standards.md) | P13-S01 | AS-005-C08; AS-018-C01, AS-018-C02 | V35-01..V35-03; V35-08; V35-11, V35-12; V35-15 |
| NFR-014 | Secret and private-data hygiene | [D13](13_Security_Privacy_and_Workspace_Isolation.md), [D32](32_Seed_Data_and_Demo_Dataset_Spec.md), [D33](33_Development_and_Agent_Coding_Standards.md), [D35](35_Deployment_and_Environment_Standards.md), [D36](36_Monitoring_Backup_and_Recovery.md) | P02-S01, P13-S01 | AS-005-C06; AS-010-C04; AS-010-C06; AS-014-C05; AS-016-C04; AS-018-C05 | V32-09; V33-04; V35-11; V36-01; V36-06 |
| NFR-015 | Verified seed behavior | [D12](12_Authentication_Workspace_and_Profile_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md), [D32](32_Seed_Data_and_Demo_Dataset_Spec.md), [D35](35_Deployment_and_Environment_Standards.md), [D36](36_Monitoring_Backup_and_Recovery.md) | P11-S02, P13-S01 | AS-014-C01; AS-016-C03..AS-016-C05 | V32-01..V32-12; V34-20; V35-07; V36-12 |
| NFR-016 | Observable and recoverable operations | [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md), [D35](35_Deployment_and_Environment_Standards.md), [D36](36_Monitoring_Backup_and_Recovery.md) | P13-S01 | AS-005-C02; AS-018-C03; AS-018-C05, AS-018-C06 | V31-17; V35-14; V35-16, V35-17; V36-01..V36-16 |
| NFR-017 | Measured workload boundaries | [D23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [D30](30_API_Contract_Spec.md), [D31](31_Inventory_Transactions_Concurrency_and_Idempotency.md), [D34](34_Testing_Strategy_and_Test_Data.md), [D35](35_Deployment_and_Environment_Standards.md), [D36](36_Monitoring_Backup_and_Recovery.md) | P12-S02, P13-S01 | AS-013-C06; AS-018-C04 | V32-11; V34-22; V35-09; V35-13; V36-14 |
| NFR-018 | Evidence-backed completion | [D33](33_Development_and_Agent_Coding_Standards.md), [D34](34_Testing_Strategy_and_Test_Data.md), [D37](37_Requirements_Traceability_Matrix.md) | P00-S01, P12-S01, P13-S02 | AS-018-C07 | V33-01; V33-08; V34-24; V35-18; V36-16 |

## 8. Acceptance-criterion register

All 114 D10 child criteria appear below. The expected-result text is a navigation aid; D10's trigger/setup and all clauses remain mandatory. Every actual task/test/evidence is UNBOUND and every result NOT RUN.

D34 family procedures/fixtures establish combined family coverage alongside specific child links. They do not imply that one fixture/test proves every child. Expand foreign/archived/stale/terminal/plan/fault branches into actual assertions.

### AS-001 - Receive-to-ship arithmetic and traceability

D34 family checks: V34-08..V34-10; V34-12, V34-13. Fixtures: F34-01.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-001-C01 | On hand 0, reserved 0, available 0, PO open 100; issue creates no physical movement. | BR-002; FR-INV-002; FR-PUR-001, FR-PUR-002 | V34-08; V34-13 |
| AS-001-C02 | On hand 60, reserved 0, available 60, PO open 40; one corresponding positive physical contribution. | BR-001; BR-007; FR-INV-001; FR-PUR-003, FR-PUR-004 | V34-08; V34-13 |
| AS-001-C03 | On hand 60, reserved 30, available 30, PO open 40; complete reservation/timeline, no additional physical movement. | BR-001; BR-009; BR-019; FR-SAL-002; FR-SAL-004 | V34-09; V34-13 |
| AS-001-C04 | Pick changes no quantity; after shipment on hand 30, reserved 0, available 30, PO open 40; matching negative physical contribution. | BR-010, BR-011; FR-FUL-002, FR-FUL-003 | V34-10; V34-13 |
| AS-001-C05 | On hand 30, reserved 0, available 30, PO open 0; ordered 100, received 60, closed 40 retained; no physical movement for closure. | BR-008; FR-PUR-006 | V34-08; V34-13 |
| AS-001-C06 | On hand 29, reserved 0, available 29; one count-linked -1 physical contribution. | BR-015, BR-016; FR-CNT-002, FR-CNT-003 | V34-12, V34-13 |
| AS-001-C07 | Exactly the three physical contributions above explain stock; issue/reserve/pick/closure are not extra physical movements. Required actor/time/source/reason context and stable historical values are present. | BR-018, BR-019; FR-INV-003; NFR-009 | V34-13; V36-08 |

### AS-002 - Receipt bounds, validation and rollback

D34 family checks: V34-08; V34-21. Fixtures: F34-04.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-002-C01 | Documented bound rejection; PO progress, stock, receipts and movements have no additional accepted effect. | BR-007; FR-PUR-003; NFR-004 | V31-04; V34-08 |
| AS-002-C02 | Total received 100, open 0 and correct receiving-bin stock; exactly one accepted receipt effect. | BR-007; FR-PUR-003, FR-PUR-004 | V31-04; V34-08 |
| AS-002-C03 | Each invalid reference is rejected under its contract; no partial receipt or leaked foreign record. | BR-024; FR-PUR-003; NFR-003 | V31-13; V34-08 |
| AS-002-C04 | Exactly one 40-unit receipt succeeds; total never exceeds 100, the losing request has no receipt/stock/movement effect. | BR-007; BR-022; FR-PUR-003; NFR-005 | V31-04; V34-21 |
| AS-002-C05 | No partial PO status/progress, receipt, balance, movement or accepted-operation record commits. | BR-021; FR-PUR-003; NFR-005 | V31-01; V34-21 |
| AS-002-C06 | Cancellation clears eligible expectation without physical change; closure requires its reason and retains ordered/received/closed history. Ineligible receiving/cancel/close transitions are rejected. | BR-008; FR-PUR-005, FR-PUR-006 | V31-04; V34-08 |

### AS-003 - Full-order reservation or no change

D34 family checks: V34-09; V34-13; V34-21. Fixtures: F34-02, F34-03.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-003-C01 | Order stays Draft; B shortage is identified and A is not left partly reserved. Both balances/commitments remain at baseline. | BR-009; FR-SAL-002 | V31-01; V34-09 |
| AS-003-C02 | Complete A=3/B=2 reservations are recorded from the selected warehouse; on hand is unchanged. | BR-001; BR-009; FR-SAL-002 | V31-03; V34-09 |
| AS-003-C03 | The correct reference/eligibility rejection occurs with no order/stock/commitment partial effect. | BR-024; FR-SAL-002; NFR-003 | V31-13; V34-09 |
| AS-003-C04 | Stable order-line/bin allocations explain each commitment; no physical movement is created by confirmation. Allocation ordering must follow resolved Q-001. | BR-019; FR-FUL-001; FR-SAL-004 | V31-03; V34-09, V34-10 |

### AS-004 - Competing requests for the last unit

D34 family checks: V34-09; V34-21. Fixtures: F34-03.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-004-C01 | Exactly one order confirms/reserves it; the other remains Draft with the documented unavailable-stock result. | BR-022; FR-SAL-002 | V31-02; V34-21 |
| AS-004-C02 | On hand 1, total reserved 1, available 0; no losing-order allocation or additional physical movement. | BR-001; BR-009; BR-022; NFR-005 | V31-02; V34-21 |
| AS-004-C03 | No observed execution oversells or leaves inconsistent partial state; record actual repetitions/environment without claiming proof from sequential requests or mocks. | BR-022; NFR-005; NFR-012 | V31-02; V34-21 |

### AS-005 - Duplicate posting and lost response

D34 family checks: V34-01; V34-19; V34-21. Fixtures: F34-12; F34-14.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-005-C01 | Return the corresponding accepted result; quantities and physical contributions occur once, not once per request. | BR-023; FR-FUL-003; FR-PUR-003 | V31-05; V34-21 |
| AS-005-C02 | UI enters uncertain recovery; authorized same-key/result reconciliation finds the accepted effect without a replacement key or duplicate posting. | BR-023; NFR-008; NFR-016 | V31-06; V34-19; V36-09 |
| AS-005-C03 | Correct conflict/denial; no new effect or foreign result disclosure. | BR-023; NFR-003, NFR-004 | V31-05; V31-13 |
| AS-005-C04 | Accepted matching reconciliation is not falsely treated as a new stale command; current read authorization still applies. | BR-023 | V31-05; V31-16 |
| AS-005-C05 | Business outcome stays accepted with result link and separate refresh warning; no new posting is offered as the remedy. | NFR-007, NFR-008 | V31-16; V34-19 |
| AS-005-C06 | Validate current principal/workspace before using the minimal marker; no full payload/credentials persist and no old-scope DTO enters the new cache. Missing/corrupt/unavailable storage fails safely. | NFR-008; NFR-014 | V31-16; V34-19 |
| AS-005-C07 | Neither observation alone declares the original attempt rejected; follow bounded authoritative lookup semantics and retain unresolved status if inconclusive. | BR-023; NFR-001, NFR-002 | V31-06; V31-16; V36-09 |
| AS-005-C08 | No paused client queue automatically posts a new intent; accepted identity survives server restart. Exact original replay or result lookup follows the contract. | BR-023; NFR-008; NFR-013 | V31-17; V34-19; V35-15 |

### AS-006 - Picking and cancellation boundaries

D34 family checks: V34-10; V34-21. Fixtures: F34-02.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-006-C01 | On hand 10, reserved 2, available 8; only O1's 4 release, O2's 2 remain committed; no physical movement. | BR-012; FR-SAL-003 | V31-07; V34-09 |
| AS-006-C02 | On hand 10, reserved 6, available 4; pick list/preparation state is recorded without deduction. | BR-010; FR-FUL-001, FR-FUL-002 | V31-07; V34-10 |
| AS-006-C03 | Required physical-return acknowledgement/procedure is enforced; final quantities match C01 and no double deduction occurs. Exact procedure awaits documents 19/20. | BR-010; BR-012; FR-SAL-003 | V31-07; V34-10 |
| AS-006-C04 | On hand 6, reserved 2, available 4; one full shipment/negative effect consumes O1's matching commitment and preserves O2's. Optional tracking works both omitted and supplied. | BR-011; FR-FUL-003, FR-FUL-004 | V31-07; V34-10 |
| AS-006-C05 | Rejected with no further stock effect; original shipment/history remains. No returns or partial shipment is silently introduced. | BR-011, BR-012; FR-FUL-003; FR-SAL-003 | V31-07; V34-10 |
| AS-006-C06 | At most one terminal action wins; quantities, reservations, source state and history agree with that winner, with no mixed consume/release. | BR-021, BR-022; FR-FUL-003; FR-SAL-003 | V31-07; V34-21 |

### AS-007 - Transfer conservation and state protection

D34 family checks: V34-11; V34-16; V34-21. Fixtures: F34-05.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-007-C01 | Source on hand 7/reserved 2/available 5; destination remains 3; transit 5 unavailable at either location. Bin on hand plus transit totals 15. | BR-002; BR-013; FR-TRF-001, FR-TRF-002 | V31-08; V34-11 |
| AS-007-C02 | Source remains 7/reserved 2; destination on hand/available 8; transit 0; total remains 15 and accepted destination effects occur once. | BR-013; FR-TRF-003 | V31-08; V34-11 |
| AS-007-C03 | Existing results reconcile without another source deduction/destination addition or duplicate movement contribution. | BR-023; FR-TRF-002, FR-TRF-003 | V31-05; V31-08 |
| AS-007-C04 | Draft cancellation creates no physical effect; dispatched stock/history cannot disappear. | BR-014; FR-TRF-004 | V31-08; V34-11 |
| AS-007-C05 | Each intended invalid case is rejected with unchanged relevant accepted stock/transit state and no cross-workspace disclosure. | BR-024; FR-TRF-001..FR-TRF-003; NFR-004 | V31-08; V31-13; V34-11 |
| AS-007-C06 | Direct API action is denied even if controls are bypassed; test Pro positive behavior separately. | BR-026; FR-TRF-001..FR-TRF-003 | V34-11; V34-16 |

### AS-008 - Count freshness, reservation floor and zero variance

D34 family checks: V34-12, V34-13; V34-21. Fixtures: F34-06.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-008-C01 | On hand 9, reserved 4, available 5; count and one -1 physical contribution commit together. | BR-015; FR-CNT-001..FR-CNT-003 | V31-10; V34-12 |
| AS-008-C02 | Reservation-floor rejection identifies authorized blocking orders; on hand 10/reserved 4 remain and no adjustment movement appears. | BR-016; FR-CNT-003 | V31-10; V34-12 |
| AS-008-C03 | Stale-count rejection requires review/recount; the client cannot silently replace expected stock/revision and proceed. | BR-015; FR-CNT-002 | V31-10; V34-12 |
| AS-008-C04 | Durable revision detects the intervening change even though the number matches again. | BR-015; FR-CNT-002 | V31-10; V34-12 |
| AS-008-C05 | Completed count, on hand 10/reserved 4/available 6, no additional physical movement. | BR-017; FR-CNT-004 | V31-10; V34-12 |
| AS-008-C06 | Invalid cases reject; valid zero is not confused with blank; replay creates no second effect and injected abort leaves no partial count/balance/movement result. | BR-003; BR-021; BR-023; FR-CNT-001; FR-CNT-003, FR-CNT-004; NFR-004 | V31-01; V31-05; V31-10; V31-15 |

### AS-009 - Preserved history and valid archival

D34 family checks: V34-05, V34-06; V34-13; V34-21. Fixtures: F34-07.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-009-C01 | The required original line value remains 1250, with stored quantities/currency/snapshots preserved under its freeze contract. | BR-006; FR-CAT-001; FR-PUR-001; FR-SAL-001 | V34-05; V34-13 |
| AS-009-C02 | Unsupported/history-changing actions are rejected; corrections cannot be hidden balance patches. | BR-018; FR-FUL-004; FR-INV-003; NFR-009 | V34-13; V36-08 |
| AS-009-C03 | Blocked cases identify the relevant constraints; eligible archival preserves readable source/history references. | BR-020; FR-WHS-002 | V31-11; V34-06 |
| AS-009-C04 | Eligibility/key-reuse policy is enforced and required history remains inspectable; no arbitrary cascade deletion. | BR-020; FR-CAT-003 | V31-11; V34-05 |
| AS-009-C05 | Current contact updates and archive behavior work; required historical addresses/links and order/shipment snapshots remain faithful. | BR-006; BR-020; FR-CON-001, FR-CON-002 | V31-11; V34-05 |
| AS-009-C06 | The chosen shared eligibility protocol prevents an inconsistent accepted pair; a precheck alone cannot pass this case. | BR-020; BR-022; BR-024; FR-CAT-003; FR-CON-001, FR-CON-002; FR-WHS-002 | V31-11; V34-21 |

### AS-010 - Workspace and public-demo isolation

D34 family checks: V34-01; V34-03; V34-17; V34-19. Fixtures: F34-08; F34-11.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-010-C01 | No foreign data/effects; responses follow the missing/out-of-scope non-disclosure policy. | BR-024; FR-ACC-004; NFR-003 | V31-13; V34-01 |
| AS-010-C02 | All recognized mutation attempts are denied with no accepted sample/private change, regardless of UI visibility or CSRF/owner cookies. | FR-DEM-003; NFR-003 | V31-13; V34-17 |
| AS-010-C03 | Server-derived context wins; demo stays sample-only and cannot become an owner proxy. | FR-ACC-004; FR-DEM-003; NFR-003 | V31-13; V34-17 |
| AS-010-C04 | Only permitted synthetic/redacted fields appear; owner credentials, private contacts, internal sessions and other workspace records are absent. | FR-DEM-001, FR-DEM-002; NFR-014 | V32-09; V34-17 |
| AS-010-C05 | Private caches/forms retire; old completions cannot repopulate the new scope, redirect its new session or show old-context records/toasts. | NFR-008 | V31-16; V34-19 |
| AS-010-C06 | Marker input grants no access; no result disclosure or automatic mutation; private DTO/payload data is not persisted in the marker. | BR-023; NFR-003; NFR-014 | V31-13; V31-16; V34-19 |

### AS-011 - Plan eligibility and concurrent usage limits

D34 family checks: V34-06; V34-16; V34-21. Fixtures: F34-08.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-011-C01 | Inventory/orders/receipts/shipments/counts/reports operate; these are not incorrectly Pro-gated. | BR-026; FR-ACC-004; FR-PLN-001 | V34-16 |
| AS-011-C02 | Intended plan denials occur through direct API calls without new accepted effects. | BR-026; FR-REP-003; FR-TRF-001; FR-WHS-001 | V31-12; V34-16 |
| AS-011-C03 | Accepted simulated plan state enables the included Pro capabilities; excess warehouse creation is denied. | BR-026; FR-PLN-002; FR-REP-003; FR-TRF-001; FR-WHS-001 | V31-12; V34-16 |
| AS-011-C04 | Limit cannot be exceeded; accepted usage/current workspace state reconcile under the shared write boundary. | BR-022; BR-026; FR-WHS-001 | V31-12; V34-21 |
| AS-011-C05 | Outcomes are consistent with one allowed ordering; stale client eligibility cannot admit an invalid operation. | BR-022; BR-026; FR-PLN-003; FR-TRF-001; FR-WHS-001 | V31-12; V34-21 |

### AS-012 - Downgrade blockers and retained access

D34 family checks: V34-16; V34-21. Fixtures: scenario-specific legal branch / actual D35-D36 procedure.

Use legal transfer-completion/archive sequencing. An intentionally inconsistent policy-anomaly fixture is labeled and never made canonical seed data.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-012-C01 | Each specific authorized blocker is reported; plan remains Pro and records/history remain intact. | BR-027; FR-PLN-003 | V31-12; V34-16 |
| AS-012-C02 | Simulated Starter change succeeds with no payment/charge. Any historical second warehouse has been legitimately cleared/archived under its rules. | BR-027; FR-PLN-003 | V31-12; V34-16 |
| AS-012-C03 | Required history remains readable while new transfer/CSV/excess warehouse actions are denied. | BR-026, BR-027; FR-PLN-004 | V34-11; V34-16 |
| AS-012-C04 | Current authorized history/result is available without a new effect or false new-command plan denial; conflicting payload reuse still fails. | BR-023; FR-PLN-004 | V31-05; V31-12; V34-16 |
| AS-012-C05 | Shared controls prevent an invalid final plan/usage/state combination. Exact unfinished-state classification must resolve Q-009. | BR-022; BR-027; FR-PLN-003 | V31-12; V34-21 |
| AS-012-C06 | Plan, benefits, usage and illustrative prices agree with accepted server state; no card/payment-provider flow appears. | BR-026; FR-PLN-001..FR-PLN-003 | V34-16; V34-18 |

### AS-013 - Filtered reports and complete CSV rows

D34 family checks: V34-14, V34-15; V34-22. Fixtures: F34-09, F34-10; F34-13.

Carry G37-03 / C32-01's legal incoming9 fixture into report bindings. Matching26/export assertions use the independent D34 fixture.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-013-C01 | Each report uses the finalized metric/observation semantics and only authorized rows/totals; Q-002 must be resolved for low-stock/incoming/transit assertions. | BR-002; FR-DSH-001; FR-INV-001, FR-INV-002; FR-REP-001 | V32-10; V34-14 |
| AS-013-C02 | Page 1 has 25 and page 2 has 1 in the documented stable order; excluded/foreign rows are absent and authorized matching total is 26. | FR-APP-002; FR-REP-002 | V34-14; V34-18 |
| AS-013-C03 | Correct URL/query meaning and page reset; invalid input does not silently become an unfiltered query. Max page size 100 is enforced; a valid beyond-range page is empty. | FR-APP-002; FR-REP-002; NFR-004 | V34-01; V34-14; V34-18 |
| AS-013-C04 | A complete accepted CSV contains exactly the 26 matching rows under the same agreed observation, not just the visible page or excluded rows. | FR-REP-003; NFR-010 | V31-14; V34-15 |
| AS-013-C05 | Output preserves intended values and applies the documented safe encoding/formula policy; numeric/text handling is checked independently. | FR-REP-003; NFR-010 | V34-15 |
| AS-013-C06 | Plan/bound errors are actionable; no silent truncation or JSON-as-CSV success. Partial/failed output is not reported as a complete file. | BR-026; FR-REP-003; NFR-010; NFR-017 | V34-15; V34-22; V35-10 |
| AS-013-C07 | Expected included/excluded rows and totals agree at the specified boundary; do not substitute a fixed UTC day or assume cross-page snapshot stability. | FR-INV-003; FR-REP-002; NFR-010 | V31-14; V34-14, V34-15 |

### AS-014 - Owner access and protected writes

D34 family checks: V34-03; V34-17; V34-19; V34-23. Fixtures: F34-08; F34-14.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-014-C01 | Required identity/membership/status exists without public signup; existing credentials/private records are not silently reset. | FR-ACC-001; NFR-001; NFR-015 | V34-03; V35-05 |
| AS-014-C02 | Eligible owner access succeeds; invalid cases give safe documented feedback without account-existence disclosure or wrong workspace access. | FR-ACC-002; NFR-001 | V34-03; V35-12 |
| AS-014-C03 | Confirmed sign-out removes that session's access; local private data is hidden on uncertainty without claiming a successful server logout. | FR-ACC-002; NFR-001; NFR-008 | V34-03; V34-19 |
| AS-014-C04 | Session/CSRF contract is enforced; browser-only hidden controls or SameSite alone cannot pass. Exact Q-012 values must be defined first. | FR-ACC-002; NFR-001, NFR-002 | V34-03; V35-12 |
| AS-014-C05 | Limits/retry guidance work without an unintended proxy bypass; no credentials/tokens enter logs or problems. | NFR-002; NFR-014 | V34-03; V35-08 |
| AS-014-C06 | Labels, focus and generic errors are usable; no new memory/puzzle barrier or unsupported auth feature is introduced. | FR-ACC-002; NFR-006 | V34-03; V34-18 |

### AS-015 - Currency boundary and exact historical values

D34 family checks: V34-01; V34-04, V34-05; V34-12; V34-21. Fixtures: F34-07, F34-08; F34-12.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-015-C01 | Accepted values persist and format relevant views correctly; event instants/history are not rewritten. | BR-005; FR-ACC-003, FR-ACC-004 | V34-04 |
| AS-015-C02 | Server rejection and visible lock reason; workspace and historical money retain their currency. | BR-005; FR-ACC-003 | V31-12; V34-04 |
| AS-015-C03 | One valid ordering results; no accepted operation combines incompatible workspace/line currency assumptions. | BR-005; BR-022; FR-ACC-003 | V31-12; V34-21 |
| AS-015-C04 | Correct validation failures without silent rounding or partial posting; allowed whole-unit/zero-count and boundary values succeed in eligible branches. | BR-003, BR-004; FR-CAT-001; FR-CNT-003; NFR-004 | V31-15; V34-01; V34-12 |
| AS-015-C05 | Recorded line quantity/value/currency remains unchanged; current defaults update independently. | BR-006; FR-CAT-001; FR-PUR-001; FR-SAL-001 | V34-05; V34-13 |
| AS-015-C06 | Follow the explicit owning contract without silent draft-money reinterpretation or invented conversion. Documents 12/18/19/29 must resolve this Q-004 detail before qualification. | BR-005; FR-ACC-003 | V31-12; V34-04 |

### AS-016 - Seed repeatability and owner/demo separation

D34 family checks: V34-07; V34-20; V34-23. Fixtures: F34-11.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-016-C01 | Surat/Ahmedabad sample master/operation records are coherent; positive opening stock is explained by adjustment movements. | FR-INV-004; FR-SED-001 | V32-02; V32-08; V34-07 |
| AS-016-C02 | Quantities, sources, transit and commitments agree; sample Pro browsing is useful and read-only at public access. | BR-001, BR-002; FR-DEM-001; FR-SED-001 | V32-08; V32-10; V34-20 |
| AS-016-C03 | No duplicate stock/documents/movements; preservation behavior matches document 32 rather than restoring edits/soft archives implicitly. | FR-SED-002; NFR-015 | V32-03..V32-05; V34-20 |
| AS-016-C04 | Credentials/private data are not reset or copied publicly; sample contacts/actors are synthetic/redacted. | FR-ACC-001; FR-DEM-003; FR-SED-002; NFR-014, NFR-015 | V32-01; V32-09; V34-20 |
| AS-016-C05 | Target guard fails safely; ordinary startup/install performs no destructive reset or repeated stock creation. | FR-SED-001, FR-SED-002; NFR-012; NFR-015 | V32-01; V34-20; V36-03 |

### AS-017 - Operational UI and portfolio experience

D34 family checks: V34-14, V34-15; V34-17..V34-19; V34-24. Fixtures: F34-11; F34-14.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-017-C01 | Routes and Dashboard/Products/Contacts/Inventory/Purchasing/Sales/Reports/Settings grouping work; no inaccessible or unrelated deferred module is needed. | FR-APP-001 | V34-18 |
| AS-017-C02 | SKU/name/category/unit/threshold/cost/price fields, duplicate/invalid feedback and authorized balance/movement links work under domain rules. | FR-CAT-001..FR-CAT-003; NFR-006 | V34-05; V34-18 |
| AS-017-C03 | Business/contact/address/status fields and linked supplier PO/customer sales/shipment histories work; no portal account is created. | FR-CON-001, FR-CON-002; NFR-006 | V34-05; V34-18 |
| AS-017-C04 | Relationships, active/archive state, stock views and blockers are visible/usable; plan enforcement still works through the API. | FR-WHS-001, FR-WHS-002; NFR-006 | V34-06; V34-18 |
| AS-017-C05 | Required contacts/warehouse/dates/line quantities/costs/prices, stable line identity and subsequent receipt/pick/shipment links work. Save draft has no hidden posting. | FR-FUL-004; FR-PUR-001; FR-PUR-004; FR-SAL-001; FR-SAL-004 | V34-08..V34-10; V34-18 |
| AS-017-C06 | Included metrics/drilldowns and SKU/warehouse/bin/date/type filters match their server meaning; quantity labels distinguish physical/committed/incoming/transit. | FR-DSH-001, FR-DSH-002; FR-INV-001..FR-INV-003 | V34-13, V34-14; V34-18 |
| AS-017-C07 | Distinct actionable presentation with no fabricated zeros, false success or generic new-key retry after uncertainty. | FR-APP-002; NFR-007, NFR-008 | V34-18, V34-19 |
| AS-017-C08 | No silent overwrite/revision advance; explicit review occurs and application-level outcome survives unmount. No navigation claim cancels a server commit. | FR-APP-003; NFR-007, NFR-008 | V34-18, V34-19 |
| AS-017-C09 | Labels, order, focus, modal close/restore, field summaries and status announcements work under document 08. | NFR-006 | V34-18 |
| AS-017-C10 | Applicable WCAG 2.2 AA target is met for the evaluated scope; table exceptions retain usable labeled access. Record individual failures and actual matrix coverage. | NFR-006 | V34-18; V34-24 |
| AS-017-C11 | Required benefits/workflow/plans/FAQ are accurate; dashboard/inventory/sales WebP captures are actual synthetic-workspace screens with useful alternatives. | FR-PUB-001..FR-PUB-003 | V34-17; V34-24 |
| AS-017-C12 | Persistent read-only/sample context, meaningful linked transfer/history views and safe redaction; no public owner credentials or locally simulated accepted mutations. | FR-DEM-001, FR-DEM-002 | V32-09; V34-17 |
| AS-017-C13 | Permitted editable fields and currency-lock/plan/blocker feedback reflect server state; no unsupported profile/payment feature appears. | FR-ACC-003; FR-PLN-001..FR-PLN-003 | V34-04; V34-16; V34-18 |
| AS-017-C14 | File/error content types are handled correctly; output is not cached/persisted as private query data and a partial file is not labeled complete. | FR-REP-003; NFR-010 | V34-15; V35-10 |

### AS-018 - Release configuration, restore and traceability

D34 family checks: V34-02; V34-22..V34-24. Fixtures: scenario-specific legal branch / actual D35-D36 procedure.

Actual native/host/backup/restore qualification is absent; operational results remain NOT RUN.

| Criterion | Required expected result | Release requirements | Specific checks |
| --- | --- | --- | --- |
| AS-018-C01 | Shared contracts resolve in web/API, intended type/lint/test/build checks pass and browser bundles contain no server/test secrets or code. Metadata review alone is insufficient. | NFR-011..NFR-013 | V33-02; V33-07; V34-23; V35-01 |
| AS-018-C02 | One HTTPS origin, API/SPA route separation, actual session/proxy/cookie configuration and private/demo navigation work on the recorded target. | FR-ACC-002; FR-DEM-002; FR-PUB-002; NFR-013 | V34-23; V35-03; V35-08; V35-11 |
| AS-018-C03 | Source/balance/reservation/movement/operation identities are coherent and restored-session handling follows the procedure; backup-file existence alone does not pass. | BR-018; BR-021; BR-023; NFR-016 | V31-17; V35-17; V36-07, V36-08; V36-10, V36-11 |
| AS-018-C04 | Measured results meet previously defined budgets; unresolved Q-010/Q-011 or unmeasured capacity cannot become PASS. | NFR-017 | V34-22; V35-13; V36-14 |
| AS-018-C05 | Required correlation/diagnosis is available with credentials/session/CSRF/private-body redaction; no public environment dump. | NFR-014; NFR-016 | V36-01, V36-02; V36-16 |
| AS-018-C06 | Constraints and history survive; no implicit startup reset, destructive index workaround or direct stock patch conceals a mismatch. | BR-025; NFR-005; NFR-012; NFR-016 | V34-02; V35-04; V35-16; V36-03; V36-15 |
| AS-018-C07 | Included FR/BR/NFR obligations are addressed; blocked/failed/not-run assertions stay open. Deferred items are excluded explicitly, not silently counted as completed. | NFR-018 | V33-01; V33-08; V34-24; V35-18; V36-16 |

## 9. Verification-to-requirement reverse register

These 95 check IDs exist in D31-D36; their owners retain full procedures. Every row is NOT RUN with no actual test/evidence binding. Links reflect planned relevance from requirement/child registers, not executed coverage.

An assertion family is not a single test. Passing one subcase does not establish every listed requirement. Actual bindings must name the assertion/branch, fixture, environment and result; local/mocked evidence cannot certify replica-set, provider, browser or recovery behavior.

### V31 - [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md)

| Check | Defined assertion family | Release requirement links |
| --- | --- | --- |
| V31-01 | Atomic fault boundary | BR-003; BR-009; BR-021; BR-023; FR-CNT-001; FR-CNT-003, FR-CNT-004; FR-PUR-003; FR-SAL-002; NFR-004, NFR-005 |
| V31-02 | Last available unit | BR-001; BR-009; BR-022; FR-SAL-002; NFR-005; NFR-012 |
| V31-03 | Candidate phantom/policy | BR-001; BR-009; BR-019; BR-022; FR-FUL-001; FR-SAL-002; FR-SAL-004 |
| V31-04 | Receipt and terminal source races | BR-007, BR-008; BR-022; FR-PUR-001..FR-PUR-006; NFR-004, NFR-005 |
| V31-05 | Key and source uniqueness | BR-003; BR-021; BR-023; FR-CNT-001; FR-CNT-003, FR-CNT-004; FR-FUL-003; FR-PLN-004; FR-PUR-003; FR-TRF-002, FR-TRF-003; NFR-003, NFR-004 |
| V31-06 | Commit ambiguity | BR-023; NFR-001, NFR-002; NFR-008; NFR-016 |
| V31-07 | Ship/pick/cancel | BR-010..BR-012; BR-021, BR-022; FR-FUL-001..FR-FUL-004; FR-SAL-003 |
| V31-08 | Transfer conservation | BR-002; BR-013, BR-014; BR-023, BR-024; FR-TRF-001..FR-TRF-004; NFR-004 |
| V31-09 | Durable first row/opening | BR-025; FR-INV-004 |
| V31-10 | Count freshness/floor | BR-003; BR-015..BR-017; BR-021..BR-023; FR-CNT-001..FR-CNT-004; NFR-004 |
| V31-11 | Archive/use predicates | BR-006; BR-020; BR-022; BR-024; FR-CAT-003; FR-CON-001, FR-CON-002; FR-WHS-002 |
| V31-12 | Currency/plan predicates | BR-005; BR-022, BR-023; BR-026, BR-027; FR-ACC-003; FR-PLN-001..FR-PLN-004; FR-REP-003; FR-TRF-001; FR-WHS-001 |
| V31-13 | Authorization/demo | BR-023, BR-024; FR-ACC-004; FR-DEM-003; FR-PUR-003; FR-SAL-002; FR-TRF-001..FR-TRF-003; NFR-003, NFR-004; NFR-014 |
| V31-14 | Snapshot/read/export | FR-INV-003; FR-REP-001..FR-REP-003; NFR-010 |
| V31-15 | Numeric/canonical limits | BR-003, BR-004; BR-021; BR-023; FR-CAT-001; FR-CNT-001; FR-CNT-003, FR-CNT-004; NFR-004 |
| V31-16 | Recovery/browser lifecycle | BR-023; NFR-001..NFR-003; NFR-007, NFR-008; NFR-014 |
| V31-17 | Host/restart/restore | BR-018; BR-021; BR-023; NFR-008; NFR-013; NFR-016 |

### V32 - [32_Seed_Data_and_Demo_Dataset_Spec.md](32_Seed_Data_and_Demo_Dataset_Spec.md)

| Check | Defined assertion family | Release requirement links |
| --- | --- | --- |
| V32-01 | Target/admission | FR-ACC-001; FR-DEM-003; FR-SED-001, FR-SED-002; NFR-012; NFR-014, NFR-015 |
| V32-02 | Fresh baseline | FR-INV-004; FR-SED-001; NFR-015 |
| V32-03 | Exact rerun | FR-SED-002; NFR-015 |
| V32-04 | Prefix resumption | FR-SED-002; NFR-015 |
| V32-05 | Preserved edits | FR-SED-002; NFR-015 |
| V32-06 | Identity/version | FR-SED-001; NFR-015 |
| V32-07 | Frozen intent | FR-SED-002; NFR-015 |
| V32-08 | Independent conservation | BR-001, BR-002; FR-DEM-001; FR-INV-004; FR-SED-001; NFR-015 |
| V32-09 | Public safety | FR-ACC-001; FR-DEM-001..FR-DEM-003; FR-SED-002; NFR-014, NFR-015 |
| V32-10 | Read observations | BR-001, BR-002; FR-DEM-001; FR-DSH-001; FR-INV-001, FR-INV-002; FR-REP-001; FR-SED-001; NFR-015 |
| V32-11 | Failure/limits | FR-SED-002; NFR-015; NFR-017 |
| V32-12 | Capture/restore | FR-SED-001; NFR-015 |

### V33 - [33_Development_and_Agent_Coding_Standards.md](33_Development_and_Agent_Coding_Standards.md)

| Check | Defined assertion family | Release requirement links |
| --- | --- | --- |
| V33-01 | Scope and task discipline | NFR-018 |
| V33-02 | Strict types and imports | NFR-011..NFR-013 |
| V33-03 | Backend policy/transactions | BR-021; NFR-011 |
| V33-04 | Access and data protection | NFR-003; NFR-014 |
| V33-05 | Frontend/state/UI | NFR-006; NFR-008 |
| V33-06 | Precise domain/data tooling | BR-003, BR-004; NFR-011 |
| V33-07 | Checks/build/artifacts | NFR-011..NFR-013 |
| V33-08 | Git and handoff | NFR-018 |

### V34 - [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md)

| Check | Defined assertion family | Release requirement links |
| --- | --- | --- |
| V34-01 | Contracts/transport | BR-003, BR-004; BR-024; FR-ACC-004; FR-APP-002; FR-CAT-001; FR-CNT-003; FR-REP-002; NFR-003, NFR-004 |
| V34-02 | Persistence | BR-025; NFR-005; NFR-012; NFR-016 |
| V34-03 | Owner access | FR-ACC-001, FR-ACC-002; FR-ACC-004; NFR-001, NFR-002; NFR-006; NFR-008; NFR-014, NFR-015 |
| V34-04 | Profile/workspace/currency | BR-005; FR-ACC-003, FR-ACC-004; FR-PLN-001..FR-PLN-003 |
| V34-05 | Catalog/contacts | BR-006; BR-020; FR-CAT-001..FR-CAT-003; FR-CON-001, FR-CON-002; FR-PUR-001; FR-SAL-001; NFR-006 |
| V34-06 | Locations/archive | BR-020; FR-WHS-001, FR-WHS-002; NFR-006 |
| V34-07 | Opening | FR-INV-004; FR-SED-001 |
| V34-08 | Purchasing | BR-001, BR-002; BR-007, BR-008; BR-024; FR-FUL-004; FR-INV-001, FR-INV-002; FR-PUR-001..FR-PUR-006; FR-SAL-001; FR-SAL-004; NFR-003, NFR-004 |
| V34-09 | Sales confirmation | BR-001; BR-009; BR-012; BR-019; BR-024; FR-FUL-001; FR-FUL-004; FR-PUR-001; FR-PUR-004; FR-SAL-001..FR-SAL-004; NFR-003 |
| V34-10 | Fulfillment | BR-010..BR-012; BR-019; FR-FUL-001..FR-FUL-004; FR-PUR-001; FR-PUR-004; FR-SAL-001; FR-SAL-003, FR-SAL-004 |
| V34-11 | Transfers | BR-002; BR-013, BR-014; BR-024; BR-026, BR-027; FR-PLN-004; FR-TRF-001..FR-TRF-004; NFR-004 |
| V34-12 | Counts | BR-003, BR-004; BR-015..BR-017; FR-CAT-001; FR-CNT-001..FR-CNT-004; NFR-004 |
| V34-13 | History/conservation | BR-001, BR-002; BR-006..BR-011; BR-015, BR-016; BR-018, BR-019; FR-CAT-001, FR-CAT-002; FR-CNT-002, FR-CNT-003; FR-DSH-001, FR-DSH-002; FR-FUL-002..FR-FUL-004; FR-INV-001..FR-INV-003; FR-PUR-001..FR-PUR-004; FR-PUR-006; FR-SAL-001, FR-SAL-002; FR-SAL-004; NFR-009 |
| V34-14 | Dashboard/report JSON | BR-002; FR-APP-002; FR-DSH-001, FR-DSH-002; FR-INV-001..FR-INV-003; FR-REP-001, FR-REP-002; NFR-004; NFR-010 |
| V34-15 | CSV | BR-026; FR-INV-003; FR-REP-002, FR-REP-003; NFR-010; NFR-017 |
| V34-16 | Plans | BR-023; BR-026, BR-027; FR-ACC-003, FR-ACC-004; FR-PLN-001..FR-PLN-004; FR-REP-003; FR-TRF-001..FR-TRF-003; FR-WHS-001 |
| V34-17 | Demo/landing | FR-ACC-004; FR-DEM-001..FR-DEM-003; FR-PUB-001..FR-PUB-003; NFR-003; NFR-014 |
| V34-18 | Routes/shared UI | BR-026; FR-ACC-002, FR-ACC-003; FR-APP-001..FR-APP-003; FR-CAT-001..FR-CAT-003; FR-CON-001, FR-CON-002; FR-DSH-001, FR-DSH-002; FR-FUL-004; FR-INV-001..FR-INV-003; FR-PLN-001..FR-PLN-003; FR-PUR-001; FR-PUR-004; FR-REP-002; FR-SAL-001; FR-SAL-004; FR-WHS-001, FR-WHS-002; NFR-004; NFR-006..NFR-008 |
| V34-19 | Recovery/access lifetimes | BR-023; FR-ACC-002; FR-APP-002, FR-APP-003; NFR-001; NFR-003; NFR-007, NFR-008; NFR-013, NFR-014; NFR-016 |
| V34-20 | Seed preservation | BR-001, BR-002; FR-ACC-001; FR-DEM-001; FR-DEM-003; FR-SED-001, FR-SED-002; NFR-012; NFR-014, NFR-015 |
| V34-21 | Races/faults/retries | BR-001; BR-005; BR-007; BR-009; BR-020..BR-024; BR-026, BR-027; FR-ACC-003; FR-CAT-003; FR-CON-001, FR-CON-002; FR-FUL-003; FR-PLN-003; FR-PUR-003; FR-SAL-002, FR-SAL-003; FR-TRF-001; FR-WHS-001, FR-WHS-002; NFR-005; NFR-012 |
| V34-22 | Resource/workload | BR-026; FR-REP-003; NFR-010; NFR-017 |
| V34-23 | Build/host/restore | FR-ACC-002; FR-DEM-002; FR-PUB-002; NFR-011..NFR-013 |
| V34-24 | Capture/evidence/release | FR-PUB-001..FR-PUB-003; NFR-006; NFR-018 |

### V35 - [35_Deployment_and_Environment_Standards.md](35_Deployment_and_Environment_Standards.md)

| Check | Defined assertion family | Release requirement links |
| --- | --- | --- |
| V35-01 | Pinned native build/runtime imports | NFR-011..NFR-013 |
| V35-02 | Fail-closed configuration/target validation | NFR-004; NFR-013 |
| V35-03 | Local proxy and deployed same-origin delivery | FR-ACC-002; FR-DEM-002; FR-PUB-002; NFR-013 |
| V35-04 | Explicit idempotent schema/index setup and drift rejection | BR-025; NFR-005; NFR-012; NFR-016 |
| V35-05 | Atomic unchanged-rerun owner provisioning | FR-ACC-001; NFR-001; NFR-015 |
| V35-06 | Explicit credential recovery and session revocation | NFR-001 |
| V35-07 | Seed/publication isolation and demo denial | FR-DEM-001..FR-DEM-003; NFR-015 |
| V35-08 | Qualified proxy spoofing/IP/HTTPS behavior | FR-ACC-002; FR-DEM-002; FR-PUB-002; NFR-002; NFR-013, NFR-014 |
| V35-09 | Real transport/pool/deadline/late-cleanup behavior | NFR-005; NFR-017 |
| V35-10 | Uncompressed complete edge CSV byte integrity | BR-026; FR-REP-003; NFR-010; NFR-017 |
| V35-11 | Enforced headers/cookies/static/cache/route policy | FR-ACC-002; FR-DEM-002; FR-PUB-002; NFR-002; NFR-013, NFR-014 |
| V35-12 | Persistent session expiry/logout/restart behavior | FR-ACC-002; NFR-001, NFR-002; NFR-013 |
| V35-13 | Qualified rate/resource/workload boundaries | NFR-017 |
| V35-14 | Distinct bounded liveness/readiness/maintenance | NFR-016 |
| V35-15 | One-open-instance rollout and uncertain recovery | BR-023; NFR-008; NFR-013 |
| V35-16 | Compatible rollback/incompatible-schema rejection | BR-025; NFR-005; NFR-012; NFR-016 |
| V35-17 | Actual isolated supported backup/restore | BR-018; BR-021; BR-023; NFR-016 |
| V35-18 | Actual revision/target/result/evidence release record | NFR-018 |

### V36 - [36_Monitoring_Backup_and_Recovery.md](36_Monitoring_Backup_and_Recovery.md)

| Check | Defined assertion family | Release requirement links |
| --- | --- | --- |
| V36-01 | Log contract/redaction | NFR-014; NFR-016 |
| V36-02 | Health/monitoring | NFR-014; NFR-016 |
| V36-03 | Target and file guards | BR-025; FR-SED-001, FR-SED-002; NFR-005; NFR-012; NFR-015, NFR-016 |
| V36-04 | Capture consistency | BR-021; NFR-016 |
| V36-05 | Pipe/process failure | NFR-016 |
| V36-06 | Encryption/custody | NFR-014; NFR-016 |
| V36-07 | Clean restore/schema | BR-018; BR-021; BR-023; NFR-016 |
| V36-08 | Independent reconciliation | BR-001; BR-013; BR-018, BR-019; BR-021; BR-023; FR-FUL-004; FR-INV-003; NFR-009; NFR-016 |
| V36-09 | Uncertain posting | BR-023; NFR-001, NFR-002; NFR-008; NFR-016 |
| V36-10 | Older backup/lost tail | BR-018; BR-021; BR-023; NFR-016 |
| V36-11 | Session/owner recovery | BR-018; BR-021; BR-023; NFR-001; NFR-016 |
| V36-12 | Demo isolation/reset | NFR-015, NFR-016 |
| V36-13 | Retention/key availability | NFR-016 |
| V36-14 | Objectives/capacity | NFR-016, NFR-017 |
| V36-15 | Rollout/restore promotion | BR-025; NFR-005; NFR-012; NFR-016 |
| V36-16 | Completion/evidence | NFR-014; NFR-016; NFR-018 |

D36's I36-01..I36-14 scans and R36-01..R36-06 runbooks remain part of applicable V36 obligations; they are not additional top-level release requirements or passed tests. Operational recovery cannot waive accepted-history/access rules.

## 10. Journey and fixture cross-reference

Journeys describe goals and do not replace independent requirement/criterion rows. Planned routes resolve through section 4; actual tasks remain UNBOUND.

| Journey | Goal / acceptance families | Planned routes |
| --- | --- | --- |
| UJ-001 | Public discovery/sample; AS-010, AS-017 | P11-S02, P11-S03 |
| UJ-002 | Private access/retirement; AS-010, AS-014 | P02-S01 |
| UJ-003 | Profile/workspace/currency; AS-015, AS-017 | P02-S02 |
| UJ-004 | Catalog/contacts/history; AS-009, AS-017 | P03-S01, P03-S02 |
| UJ-005 | Locations/archive/limits; AS-009, AS-011, AS-017 | P03-S03 |
| UJ-006 | Purchase/receive/close/retry; AS-001, AS-002, AS-005 | P05-S01, P05-S02 |
| UJ-007 | Sales confirm/shortage/cancel; AS-003..AS-006 | P06-S01, P06-S02 |
| UJ-008 | Pick/full shipment; AS-001, AS-005, AS-006 | P07-S01, P07-S02 |
| UJ-009 | Transfer legs/transit/history; AS-005, AS-007, AS-012 | P08-S01, P08-S02 |
| UJ-010 | Count/review/floor/post; AS-001, AS-005, AS-008 | P09-S01, P09-S02 |
| UJ-011 | Dashboard/inventory/reports/CSV; AS-013, AS-017 | P10-S01, P10-S02 |
| UJ-012 | Simulated plan/usage; AS-011, AS-012 | P11-S01 |
| UJ-013 | Uncertain posting/current access; AS-005, AS-010, AS-018 | P04-S02, P12-S01, P13-S01 |

Operator provisioning/seeding/deployment/restore remains covered by AS-014/AS-016/AS-018, without adding a public screen, role or journey ID.

| Fixture | D34-owned purpose | Acceptance-family use |
| --- | --- | --- |
| F34-01 | Proposal | AS-001 |
| F34-02 | Reservation/fulfillment | AS-003; AS-006 |
| F34-03 | Last unit | AS-003, AS-004 |
| F34-04 | Receipt bounds | AS-002 |
| F34-05 | Transfer | AS-007 |
| F34-06 | Count | AS-008 |
| F34-07 | Master/history | AS-009; AS-015 |
| F34-08 | Access/settings | AS-010, AS-011; AS-014, AS-015 |
| F34-09 | Report metrics | AS-013 |
| F34-10 | Matching26 | AS-013 |
| F34-11 | Public sample | AS-010; AS-016, AS-017 |
| F34-12 | Transport/scalars | AS-005; AS-015 |
| F34-13 | Limits/load | AS-013 |
| F34-14 | Recovery/visual | AS-005; AS-014; AS-017 |

D34 owns complete fixture quantities and W34-S/W34-R/W34-L workloads; D32 owns the public sample. Test databases are synthetic/run-owned. A real private backup clone is restricted recovery material under D36, never a destructive test fixture or public screenshot source.

Verification families, criteria, fixture families and workload profiles are different inventories. None counts executed tests, tasks or product completion.

## 11. Baseline question and decision disposition

Q IDs remain owned by D02. Earlier documents left details open while later owners selected contracts. SPECIFIED here means authored behavior, not user approval, implementation or qualification. This register changes no source document.

| Question | Authored resolution / owner | Remaining obligation and route |
| --- | --- | --- |
| Q-001 | D19/D20/D29-D31 define complete reviewed single-warehouse allocation, deterministic server selection, shortage rollback and controls. | Qualify preview/confirmation, candidate changes, bounds and pick linkage; P06-S01/P06-S02/P07-S01, V31-02/V31-03/V34-09. |
| Q-002 | D14/D17/D23/D30 define inclusive per-warehouse availability-based low stock, SKU/pair distinctions, PO incoming, separate transit and observations; D32 C32-01 gives legal incoming9. | SPECIFIED WITH RECONCILIATION G37-03. Correct the older D23 partial-close example when authorized and qualify real oracles/queries; P10-S01/P10-S02. |
| Q-003 | D23/D28/D30 define filters, workspace-day boundaries, stable pagination and bounded complete matching CSV; D34 supplies matching26/DST cases. | Actual query/browser/edge checks NOT RUN; P10-S02/P12-S02/P13-S01. |
| Q-004 | D12/D29/D31 define one supported currency, monetary-data blockers and permanent qualifying first-posting lock; D35 requires explicit private inputs. | Contract SPECIFIED; actual private currency/timezone still configuration facts. Verify draft/zero-count/race/precision branches; P02-S02/P04-S02. |
| Q-005 | D22/D29-D31 define count capture/generations/review/recount, freshness/floor and zero-variance acceptance. | Qualify away-and-back/reservation-only/absent-row/post races; P09-S01/P09-S02, V31-10/V34-12. |
| Q-006 | D29/D30/D31 define enums/references, workspace/action/key identity, canonical intent, retained accepted evidence and authorized lookup/replay; no pending/failed claim or TTL. | Implement/qualify every keyed/non-keyed action and uncertainty branch; P04-S02 and consumers. |
| Q-007 | D23-D25/D30 deny public demo CSV despite Pro sample status; eligible private Pro export only. | Direct demo denial, projections and private Pro/Starter checks; P10-S02/P11-S02. Earlier forward-Q text does not permit demo export. |
| Q-008 | D14-D16/D29-D31 define archive/use/snapshot constraints and genuine eligibility controls. | Qualify every dependency and archive/admission race; P03-S01/P03-S02/P03-S03. |
| Q-009 | D21/D24/D29-D31 classify Draft/In Transit as unfinished; downgrade needs exactly one active warehouse/no unfinished transfer; retain history/replay. | Both blocker dimensions, plan/usage races and legal completed-history branch; P08/P11-S01. Anomaly-policy fixtures stay labeled. |
| Q-010 | D08/D26-D28/D34 define browser/layout/AT scope, representative/boundary data and budgets; D35/D36 add target/recovery qualification. | Procedures SPECIFIED; actual measurements NOT RUN, no capacity guarantee; P12/P13. |
| Q-011 | D03/D35 select the tool graph/local replica set and Render/Atlas reference; D36 selects quiesced encrypted backup and 24h RPO/4h RTO objectives. | PARTIALLY TARGET-BOUND: actual accounts/region/domain/proxy/edge/custody/quota/restore facts remain G37-04/G37-05. No provisioned resource or successful rehearsal; P01/P13. |
| Q-012 | D12/D13/D29/D30/D32/D35 specify configured owner, session/CSRF/cookie/rate/seed behavior and secret/target inputs. | Contracts SPECIFIED; real credentials/adapter races/proxy/sample evidence NOT RUN; P02-S01/P11-S02/P13-S01. |

Resolve changes in the owning contracts and decisions/control records before dependent implementation. This matrix cannot introduce a new allocation policy, weaken export/recovery, change sample data or add live payments by relabeling a question closed.

## 12. Explicit exclusions and scope guard

These ten D02 DEF records are excluded from the release, with no required implementation task or PASS contribution. D11 owns their roadmap. Included denial/boundary checks still prevent accidental exposure.

| Exclusion | Deferred capability | Included boundary |
| --- | --- | --- |
| DEF-001 | Live subscription payments, payment-provider integration and real charging. | D24 simulated plans only; AS-012-C06 has no real charge/card/provider flow. |
| DEF-002 | Full accounting, tax invoicing and payroll. | D23 operational reports only; no accounting/tax/payroll module. |
| DEF-003 | Manufacturing and AI forecasting. | No manufacturing/AI service or route imported from references. |
| DEF-004 | Storefront and carrier integrations. | D20 optional tracking text does not imply carrier/storefront synchronization. |
| DEF-005 | Barcode scanning and expiry/serial tracking. | Whole-unit stock/ordinary forms; no scan, expiry or serial obligation. |
| DEF-006 | Returns processing for shipped orders. | Reject shipped cancellation; picked pre-shipment returns follow D19/D20, not a returns module. |
| DEF-007 | Partial sales shipments and split fulfillment. | D20 full single-warehouse sales shipment; no partial/split fallback. D21 also requires full transfer receipt. |
| DEF-008 | Warehouse Manager, Warehouse Operator, Purchasing Coordinator, Sales Coordinator and Read-only Auditor roles. | Configured owner/public visitor only; operational custody duties add no app seats/roles. |
| DEF-009 | Public signup, invitations, self-service workspace onboarding and supplier/customer portal logins. | D12 configured owner; D15 contacts have no portal account; no signup/invitations. |
| DEF-010 | A native mobile application; responsive web behavior remains included. | D34 responsive web scope, no native package/app-store work. |

A reference project's feature does not authorize its implementation here. Scope changes require D02/D11 and affected contracts/traceability first. Negative boundary verification is not implementation of an excluded capability.

## 13. Contract-sensitive coverage and known gaps

### 13.1 All durable accepted actions

Bind each of D29-D31's thirteen actions; BR-023 is broader than receipt/shipment. This table adds no endpoint/schema/action.

| Existing action | Primary release obligations | Planned boundary |
| --- | --- | --- |
| opening.post | FR-INV-004, FR-SED-001; BR-018/BR-023/BR-025 | P04-S01; operator-only virgin positive setup and replay/first-use/evidence |
| purchase.issue | FR-PUR-002; BR-002/BR-023 | P05-S01; expectation/lock, no physical movement |
| purchase.cancel | FR-PUR-005; BR-008/BR-023 | P05-S01; eligible unreceived state, no physical change |
| purchase.close | FR-PUR-006; BR-008/BR-023 | P05-S02; full eligible remainder closure and retained progress |
| purchase.receive | FR-PUR-003; BR-007/BR-021/BR-023 | P05-S02; receipt/placements/movements/progress together |
| sales.confirm | FR-SAL-002; BR-009/BR-023 | P06-S02; full reviewed reservation, no physical deduction |
| sales.pick | FR-FUL-002; BR-010/BR-023 | P07-S01; complete preparation, unchanged H/R |
| sales.cancel | FR-SAL-003; BR-012/BR-023 | P06-S02/P07-S01; exact own release and picked return acknowledgements |
| sales.ship | FR-FUL-003; BR-011/BR-021/BR-023 | P07-S02; full own commitment/effect exactly once |
| transfer.dispatch | FR-TRF-002; BR-013/BR-023 | P08-S01; full available-source dispatch, unavailable transit |
| transfer.receive | FR-TRF-003; BR-013/BR-023 | P08-S02; full destination leg exactly once |
| transfer.cancel | FR-TRF-004; BR-014/BR-023 | P08-S01; Draft-only, no physical effect |
| count.post | FR-CNT-003/FR-CNT-004; BR-015..BR-017/BR-023 | P09-S02; freshness/floor, accepted zero variance without movement |

For each applicable action, cover original accepted replay with old revision, payload conflict, lost response, current access and no duplicate effects. Existing accepted evidence is reconciled before genuinely new plan/state/revision gates under D31. Later rejection cannot settle earlier uncertainty.

Ordinary master/source Draft CRUD, count capture/review/recount/cancel, settings/plan saves, reads and export do not gain this ledger. They still need their own revisions/access/controls and non-keyed lost-response inspection. Operator backup/restore/reset/recovery gets no fictitious business posting action.

### 13.2 G37 planning and qualification gaps

G37 IDs are local matrix gaps, not new requirements/tasks/Q records. OPEN records real missing work without inventing an assigned BLOCKED task.

| Gap | Affected trace | Required resolution / current state |
| --- | --- | --- |
| G37-01 Atomic tasks absent | All 102 requirements/114 criteria | Author agreed control/master/dependency/phase/sprint records and bind real task IDs/assertions. All UNBOUND, NOT STARTED; no invented tasks. |
| G37-02 Code/tests/evidence absent | All runtime checks | Implement assigned outcomes and record actual files/assertions/commands/revision/environment/evidence. All 95 V families/114 criteria NOT RUN. |
| G37-03 C32-01 report correction | Q-002; FR-INV-002, FR-DSH-001, FR-REP-001/FR-REP-002; AS-013-C01 and report oracles | RECONCILED 2026-12-07 (P00-S02-T006): D23 section 12 now uses legal two-PO open7+open2=9. Runtime P10 oracle/query assertions remain NOT RUN until those tasks bind evidence. |
| G37-04 Actual target qualification | Q-010/Q-011/Q-012; NFR-001/002/005/013/017 | Establish D35's real host/DB/config/proxy/native/edge/routing/capacity facts and evidence. A selected reference is not a qualified service. |
| G37-05 Backup/security/tail | NFR-014/015/016/017; AS-018-C03..AS-018-C06 | Qualify D36 tools/custody/barrier/restore/security/timings. Older-prefix equality cannot settle lost accepted history or reopen posting. |
| G37-06 Branch expansion | Cross-cutting access/plan/lifecycle/transport/recovery/UI | Bind actor/foreign/archived/stale/terminal/fault/concurrency/rollback/uncertain branches. A family-level pass cannot replace independent assertions. |
| G37-07 Earlier forward references | Earlier documents naming later specs/Q records as planned | Follow actual availability/owning later contracts. Correct earlier inventory/wording only when authorized; do not reopen specified behavior merely due to old forward-Q text. |

### 13.3 C32-01 binding rule

D23's older incoming9 illustration has eligible ordered10/received3/closed2. D29 permits no closedRemainder on an Issued/Partially Received source; Closed closes the entire remainder and contributes zero incoming.

Use D32 section16.1/D34 F34-09: one PO ordered10/received3/closed0 contributes open7; another ordered2/received0/closed0 contributes open2 for the same product/warehouse. Draft100 and genuinely Closed ordered8/received3/closed5 contribute zero. This retains incoming9 and two receivable PO IDs with genuine receipt/closure history.

Carry this reconciliation into P10 tasks and report oracles. It changes no sibling file now. Distinguish arithmetic remainder from status-qualified open receivable, particularly Draft/Cancelled history; do not manufacture an invalid fixture.

## 14. Binding actual work and maintaining evidence

### 14.1 Actual association record

When an implementation task exists, bind its real associations here. Use AGENTS/README's stable task-ID convention; a naming example is not a created task. The task must exist in its sprint, have satisfied dependencies and observable acceptance.

| Binding field | Required information |
| --- | --- |
| Requirement/criterion | Exact existing FR/BR/NFR and AS child IDs; no unrelated family-only replacement |
| Owning contract | Exact document/section/decision, including D29/D30/D31 where affected |
| Actual task | Existing atomic ID, sprint location and status; supporting tasks separately |
| Dependencies | Actual prerequisite tasks/contracts/capabilities; exact blocker/next action |
| Implementation | Actual source/config/operator/asset paths and revision/change context |
| Verification | V family plus exact test/assertion or manual/native/provider procedure, fixture/workload and branch |
| Execution | Actual command/procedure, date/timezone, revision and runtime/OS/browser/DB/host environment |
| Expected/actual | Independent observable assertion and actual result; exit code or “works” alone is insufficient |
| Evidence | Existing sanitized evidence reference; restricted artifacts stay outside Git |
| Outcome | PASS/FAIL/NOT RUN for the assertion, limitations and next action |
| Change impact | Other affected requirements/consumers/checks, or reason unchanged evidence remains valid |

A requirement can need several tasks/tests; one task can serve several requirements. Keep many-to-many associations without duplicate implementations or assuming a shared helper proves all consumers. Planned paths/commands are not executed evidence.

Never fabricate an evidence path, commit, URL, test filename or atomic ID to remove UNBOUND. Content review of this matrix may pass while all application requirements stay NOT STARTED/NOT RUN.

#### Phase 02 scoped associations, 2026-12-08

These rows identify executed branches in the uncommitted checkout on `codex/p02-auth-shell` based on `4700413`. Individual branch evidence does not close its owning task or requirement.

| Requirement / criterion and contract | Actual owning and supporting tasks | Implementation and independent verification | Result |
| --- | --- | --- | --- |
| NFR-005, AS-018-C01/C06/C07, D31 §§4/15/16, D34 and D35 | P02-S01-T001, P01-S02-T004/T007/T009 | Inspected compiled packages, schema setup, test target guards, session adapter and Core runner. Independent local tests observed isolated ownership, after-write rollback, deadline refusal, commit retry and preserved uncertainty. | PASS and T001 DONE for isolated entry. [Entry evidence](Implementation/Evidence/P02/P02-S01-T001/20261208T063330Z-r01/README.md) |
| FR-ACC-001/002, AS-014-C01 through C04, D12 §§5–8, D29 §14, D30 §7 | P02-S01-T003/T004/T006/T007/T008/T012 | Owner and access services. `owner.access.test.ts` verifies guarded provisioning, persistent token rotation, exact adapter expiry, delayed touch after logout, and earlier-session invalidation after recovery. `runtime.restart.test.ts` verifies the eligible session across a restart of the compiled API. | PASS for these local branches. [Replica-set evidence](Implementation/Evidence/P02/P02-S01-T012/20261208T062707Z-r01/README.md) |
| FR-ACC-003, BR-005, AS-015-C01/C06, D12 §§9–10, D29 §5.2, D31 §6 | P02-S02-T009/T011 | Transactional workspace and profile saves. API assertions verify stale revision and whole-card rejection with a zero-valued currency-bearing product. Browser assertions verify independent profile save, explicit currency review and authoritative reload. | PASS for these branches. [Replica-set evidence](Implementation/Evidence/P02/P02-S01-T012/20261208T062707Z-r01/README.md) · [Browser evidence](Implementation/Evidence/P02/P02-S02-T013/20261208T062707Z-r01/README.md) |
| FR-ACC-004, NFR-008, AS-010-C05, AS-017-C07/C08, D07 and D28 §6 | P02-S02-T004/T010/T012 | Access boundary and settings coordinator. `owner-access-lifecycle.spec.mts` suppresses real accepted save delivery, observes one dispatch, reconciles through fresh read, and verifies another tab retires after confirmed logout. | PASS in Chromium for those branches. [Browser evidence](Implementation/Evidence/P02/P02-S02-T013/20261208T062707Z-r01/README.md) |
| NFR-006, AS-017-C09/C10, D34 §§11/13 | P02-S02-T013 | Available automated channels and widths are recorded in the browser run. Manual NVDA with Edge and current desktop Firefox are unqualified. | NOT RUN for the missing lanes. [Browser evidence](Implementation/Evidence/P02/P02-S02-T013/20261208T062707Z-r01/README.md) |

### 14.2 Forward and reverse update procedure

1. Identify changed requirements/children and exact owning behavior/data/API/consistency/UI/testing sections.
2. Confirm prerequisites and inspect existing code/tests, then implement the smallest complete API/UI/operator outcome.
3. Add meaningful affected assertions using D34's independent synthetic fixtures and real required replica-set/native/browser/provider evidence.
4. Run relevant checks, fix introduced failures and preserve FAIL/NOT RUN/unknown. Broaden reruns only for affected changes, failures or release gates.
5. Bind actual task/files/assertions/evidence here and check the reverse direction for unaccounted changed behavior/tests.
6. Update owning sprint/phase, PROGRESS.md and handoff/decision/blocker records under the protocol; preserve their distinct ownership.

Task count, source lines, authored documents or linked cells do not measure requirement completion. A task checkbox means actual required implementation and verification passed. Shared-helper completion does not check downstream workflows before those consumers exist.

Keep a failing assertion alongside older pass evidence until fixed/rerun. Preserve diagnostic rerun history; a later pass does not erase the earlier failure. Reuse valid unchanged evidence only with its relevant revision/environment context; provider/schema/browser/restore results do not automatically transfer targets.

### 14.3 Criterion, requirement and release roll-up

A criterion is verified only when all applicable clauses/branches have actual passing evidence. A requirement is DONE only when tasks, owning contracts, implementation and applicable criteria/checks agree, without hidden gaps or unresolved reconciliations.

If a required check cannot run, keep NOT RUN and record dependency/next action. A mock cannot prove a real transaction race; a screenshot cannot prove server isolation or complete CSV bytes; a dump cannot prove restore; WebKit cannot certify native Safari/AT. A recovery objective is not a measured guarantee.

Not applicable cannot silently waive an included actor/plan/state/negative branch. Scope changes belong first in D02/D11 and affected contracts/decisions. Deferred items remain excluded, not PASS, without reducing included denial obligations.

The final [release checklist](Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md) must reconcile:

- All 102 requirements/114 child criteria with actual task/assertion/evidence associations.
- Applicable D31-D36 branches and owning-contract reconciliations.
- Current owner/demo/plan/isolation and inventory/history correctness.
- Actual build/host/browser/workload/backup/restore/security results and limitations.
- Phase exits, consolidated status, handoff and operational next action.

An older restored prefix, a green health endpoint or local unit pass cannot override unresolved accepted-operation/physical-history inconsistency. Normal posting and release completion require the actual consistency/operational gate.

## 15. Authoring validation and completion boundary

This matrix preserves 57 FR, 27 BR, 18 NFR, 18 AS, 114 child criteria, 13 UJ, 12 Q and 10 DEF identifiers. It enumerates the existing 95 V IDs, 14 F34 fixtures and all 30 agreed sprint routes. Every release row has specification/criterion/verification planning links.

**P00 planning bindings (2026-12-07):** NFR-018 / AS-018-C07 / V33-01/V33-08 scoped planning contributions are associated with actual tasks P00-S01-T001..T006 and P00-S02-T001..T008 (Evidence/P00/...). G37-03/C32-01 is RECONCILED in D23 section 12. Primary feature/runtime task/test/evidence associations remain UNBOUND; all application V/AS runtime results remain NOT RUN.

Appropriate verification for P00 is content/path/identifier/consistency review. No application build, browser/database test, backup/restore, credential change or deployment is reported PASS by P00.

Next execution route after P00 is authorized P01 foundation tasks. The application/release is complete only when actual requirements, contracts, implementation, verification, operational evidence and progress records agree.


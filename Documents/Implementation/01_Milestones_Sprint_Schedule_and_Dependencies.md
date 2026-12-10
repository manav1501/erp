# 01 - Milestones, Sprint Schedule and Dependencies

> Updated: 2026-12-09 (Asia/Calcutta); DEC-023

## 1. Active schedule and milestones

Execute the 30 source implementation sprints across P00–P13 before the 15 P14 qualification sprints. The master owns capability order; source tasks own implementation dependencies. Pending tests/evidence/AT/host qualification is not a development dependency. Real missing interfaces, contracts or safe-action prerequisites still gate their affected action.

| Milestone | Source implementation | Qualification |
| --- | --- | --- |
| M1 Foundation | P00–P02 | P14-S01–S03 |
| M2 Master data and purchasing | P03–P05 | P14-S04–S06 |
| M3 Sales and fulfillment | P06–P07 | P14-S07–S08 |
| M4 Inventory operations and reports | P08–P10 | P14-S09–S11 |
| M5 Portfolio preparation | P11–P13 | P14-S12–S14 |
| Final qualification and release disposition | All source implementation DONE | P14-S15 after all required source/integrated qualification |

## 2. Source and qualification register

| Phase | Implementation responsibility | Source sprints | Qualification owner |
| --- | --- | --- | --- |
| [P00](Phase_00_Scope_and_Contract_Baseline/00_Phase_Plan.md) | Scope and Contract Baseline | [P00-S01](Phase_00_Scope_and_Contract_Baseline/P00-S01_Requirements_Scope_and_Open_Decisions.md), [P00-S02](Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md) | [P14-S01](Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md) |
| [P01](Phase_01_Foundation_and_Tooling/00_Phase_Plan.md) | Foundation and Tooling | [P01-S01](Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md), [P01-S02](Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) | [P14-S02](Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md) |
| [P02](Phase_02_Authentication_and_Application_Shell/00_Phase_Plan.md) | Authentication and Application Shell | [P02-S01](Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md), [P02-S02](Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md) | [P14-S03](Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md) |
| [P03](Phase_03_Catalog_Contacts_and_Warehouse_Setup/00_Phase_Plan.md) | Catalog Contacts and Warehouse Setup | [P03-S01](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md), [P03-S02](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md), [P03-S03](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md) | [P14-S04](Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md) |
| [P04](Phase_04_Inventory_Core_and_Stock_Integrity/00_Phase_Plan.md) | Inventory Core and Stock Integrity | [P04-S01](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md), [P04-S02](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) | [P14-S05](Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md) |
| [P05](Phase_05_Purchasing_and_Receiving/00_Phase_Plan.md) | Purchasing and Receiving | [P05-S01](Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md), [P05-S02](Phase_05_Purchasing_and_Receiving/P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md) | [P14-S06](Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md) |
| [P06](Phase_06_Sales_Orders_and_Reservations/00_Phase_Plan.md) | Sales Orders and Reservations | [P06-S01](Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md), [P06-S02](Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md) | [P14-S07](Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md) |
| [P07](Phase_07_Picking_and_Shipments/00_Phase_Plan.md) | Picking and Shipments | [P07-S01](Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md), [P07-S02](Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md) | [P14-S08](Phase_14_Verification_Testing_and_Reconciliation/P14-S08_P07_Qualification.md) |
| [P08](Phase_08_Inter_Warehouse_Transfers/00_Phase_Plan.md) | Inter Warehouse Transfers | [P08-S01](Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md), [P08-S02](Phase_08_Inter_Warehouse_Transfers/P08-S02_In_Transit_Stock_and_Destination_Receiving.md) | [P14-S09](Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md) |
| [P09](Phase_09_Stock_Counts_and_Adjustments/00_Phase_Plan.md) | Stock Counts and Adjustments | [P09-S01](Phase_09_Stock_Counts_and_Adjustments/P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md), [P09-S02](Phase_09_Stock_Counts_and_Adjustments/P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md) | [P14-S10](Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md) |
| [P10](Phase_10_Dashboard_Inventory_and_Reports/00_Phase_Plan.md) | Dashboard Inventory and Reports | [P10-S01](Phase_10_Dashboard_Inventory_and_Reports/P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md), [P10-S02](Phase_10_Dashboard_Inventory_and_Reports/P10-S02_Operational_Reports_Filters_and_CSV_Export.md) | [P14-S11](Phase_14_Verification_Testing_and_Reconciliation/P14-S11_P10_Qualification.md) |
| [P11](Phase_11_Plans_Public_Demo_and_Landing_Page/00_Phase_Plan.md) | Plans Public Demo and Landing Page | [P11-S01](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md), [P11-S02](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md), [P11-S03](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md) | [P14-S12](Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md) |
| [P12](Phase_12_End_to_End_Verification_and_Hardening/00_Phase_Plan.md) | Implementation hardening and integration fixes | [P12-S01](Phase_12_End_to_End_Verification_and_Hardening/P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md), [P12-S02](Phase_12_End_to_End_Verification_and_Hardening/P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md) | [P14-S13](Phase_14_Verification_Testing_and_Reconciliation/P14-S13_P12_Qualification.md) |
| [P13](Phase_13_Deployment_and_Portfolio_Release/00_Phase_Plan.md) | Deployment and portfolio preparation | [P13-S01](Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md), [P13-S02](Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md) | [P14-S14](Phase_14_Verification_Testing_and_Reconciliation/P14-S14_P13_Qualification.md) |
| [P14](Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md) | All qualification and final acceptance | P14-S01–S15 | P14 |


## 3. Dependency and action gates

Implement shared scope/security/entitlement/transaction/recovery controls before their first real consumer. Exact staged SG-01–SG-08 operational safeguards in D34–D36 remain before actual actions; formal proof is P14. P12 no longer gates P13 on browser/AT/performance PASS. P13 prepares deployment/recovery tools and drafts, while target qualification and acceptance move to P14-S14. External deployment/publication/recovery actions retain actual user authorization.

P14-S01–S14 run in source dependency order after P00–P13 implementation. Source-phase test tasks have been migrated, and source evidence requirements no longer gate development. P14-S13 owns integrated/system/current browser/AT/workload qualification; P14-S14 owns actual-host/recovery/final smoke; P14-S15 owns final reconciliation. Reuse valid prior evidence and rerun only affected or unearned assertions.

## 4. Forecast policy

No new elapsed dates or per-sprint estimates are invented by the migration. Six-hour focus days and the former 20% planning allowance remain historical assumptions. The previous 54 / 82 / 124 FD combined remaining estimate included implementation and qualification together; its per-phase allocation is superseded. It must not be treated as a development-only promise or added again to P14. Re-estimate implementation and qualification separately from inspected remaining work before promising dates; external waits remain additional.

## 14. Current remaining-work forecast

Active forecast: UNESTIMATED after the implementation/qualification split. Reforecast the next selected implementation slice, then P14 qualification separately. No calendar completion date is established. The following pre-migration combined-work table is retained for estimate history only; its task counts, ownership and dependency assumptions are not current execution gates:

| Phase | Authored tasks | Remaining low / reference / high FD | Basis / remaining outcome |
| --- | --- | --- | --- |
| P00 | 14 | 0 / 0 / 0 | Recorded P00 planning complete; new product-contract changes are separate scope |
| P01 | 18 | 1 / 2 / 4 | Existing foundation code; exact missing local assertions/bindings and reconciliation remain |
| P02 | 27 | 2 / 4 / 7 | Existing access/shell/settings; incomplete required security/UI/AT branches |
| P03 | 41 | 3 / 5 / 8 | Existing API/UI slice; finish actual domain/read/guard gaps and qualification |
| P04 | 28 | 5 / 7 / 10 | 28 tasks; shared stock/accepted coordinator and real race/recovery proof |
| P05 | 26 | 4 / 6 / 9 | 26 tasks; purchase issue/receipt/closure vertical slices |
| P06 | 26 | 4 / 6 / 9 | 26 tasks; reviewed full allocation, shortages and cancellation |
| P07 | 28 | 4 / 6 / 9 | 28 tasks; preparation, return cancellation and full own-reservation shipment |
| P08 | 28 | 4 / 6 / 9 | 28 tasks; two-leg transfer, transit and concurrency |
| P09 | 30 | 4 / 6 / 9 | 30 tasks; count generations, reservation floors and posting |
| P10 | 31 | 5 / 7 / 10 | 31 tasks; coherent dashboard/read/report queries and bounded CSV |
| P11 | 44 | 6 / 9 / 13 | 44 tasks; complete plan consumers, seed/demo projection and actual landing captures |
| P12 | 31 | 7 / 10 / 15 | 31 tasks; integrated hardening plus required responsive/browser/AT/performance verification |
| P13 | 31 | 5 / 8 / 12 | 31 tasks; actual host/edge/native and attended backup/restore/security/release qualification |

Current task inventories and status come only from [PROGRESS](PROGRESS.md), not this historical table.

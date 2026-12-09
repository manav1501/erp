# 01 - Milestones, Sprint Schedule and Dependencies

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Reconciled: 2026-12-09; original reference baseline retained as history; current forecast in section 14.
> Location: Documents/Implementation/01_Milestones_Sprint_Schedule_and_Dependencies.md\
> Reconciled: 2026-12-09; original reference baseline retained as history; current forecast in section 14.

## 1. Purpose, authority and current state

This schedule owns milestone/sprint dependencies, effort assumptions and forecasts. The complete 14-phase/30-sprint/403-task tree is authored. P00 has content-only completion evidence; P01/P02 existing source has open qualification; P03 has partial source. PROGRESS owns current execution counts and HANDOFF the actual next action.

Sections 2-13 preserve the original provisional 75/105/120-FD base and relative D001-D105 reference sequence. Those numbers were authored before full task decomposition; they are historical reference allocations, not the current remaining-work forecast or elapsed dates. Section 14 supplies the reconciled remaining-work forecast. Hard capability dependencies and SG gates remain applicable; estimates cannot waive them. No additional staffing, parallel agents, paid services or calendar start is assumed.

## 2. Scheduling assumptions and units

These are selected initial planning assumptions, not observations of Stockroom delivery speed. Re-estimate after real task decomposition and completed foundation work.

| Assumption | Initial baseline |
| --- | --- |
| Execution capacity | One active implementation lane, one active task per agent; no parallel writers/subagents authorized |
| Sprint meaning | An outcome grouping from the agreed tree, not a fixed two-week timebox |
| Focus-day (FD) | Six hours of combined focused engineering, relevant verification, ordinary defect correction, review and record updates |
| Range | Provisional low/high FD effort band for remaining work against the current authored-specification baseline |
| Reference allocation | Ceiling of the midpoint of each sprint's low/high band; a reproducible planning weight, not an expected-value/confidence estimate |
| Reference sequence | Master's default phase/sprint order, serialized on the single lane |
| Relative day | D001 is the first future allocated FD; labels have no calendar date |
| Start date | Not established; document authoring date is not implementation Day 1 |
| Included effort | Implementation/integration and its task/phase-scope checks, ordinary fix/rerun, evidence and handoff |
| Excluded from FD bands | Unavailable operator/reviewer time, external authorization/account/network/provider waits, missing equipment/keys, holidays and new scope |
| Contingency | Separate 20% planning allowance on summed base effort, rounded up; no extra sprint/phase or authorized feature budget |
| Estimates of code | No known implementation or verification result is credited; existing specifications need reconciliation/binding, not automatic full rewriting |
| Forecast calibration | Actual focus effort, blocked time, rework and remaining estimates recorded through owning tasks/PROGRESS.md when available |

FD is an effort unit. It is not six hours of uninterrupted model execution, a stock transaction timeout, an outage allowance or the wall-clock RPO/RTO in document 36. A reviewer/operator need not be a second application user or funded worker; their actual availability must be established before calendar conversion.

The range is an uncalibrated envelope, not a statistical confidence interval or maximum possible effort. Agent assistance may change observed delivery speed; do not infer it from generated token counts, a short successful coding run or another repository's velocity.

The base bands already include routine implementation/testing fixes. The separate contingency covers remaining estimation/discovery risk beyond that allowance; it does not replace required tests or absorb unlimited external wait. Do not automatically consume it, enlarge scope or treat its end as a deadline that waives acceptance.

## 3. Five milestones and release gates

All milestone outcomes inherit the master's exact phase charters and applicable requirement/criterion checks. In the historical original execution baseline, every milestone was NOT STARTED; current M1 is IN PROGRESS and current states are in PROGRESS; no milestone is accepted merely because its dates or documents are written.

| Milestone | Primary phases | Sprints | Low / reference / high FD | Reference window | Observable handoff |
| --- | --- | --- | --- | --- | --- |
| M1 - Foundation | P00, P01, P02, P03, P04 | 11 | 26 / 37 / 43 | D001-D037 | Executable scoped tasks/contracts, reproducible workspace/real DB harness, configured owner/isolation/shell/masters and auditable inventory/posting/recovery foundations |
| M2 - Purchase to receipt | P05 | 2 | 5 / 7 / 8 | D038-D044 | Valid issue, partial/final receipt, eligible cancellation/full remainder closure with coherent immutable effects |
| M3 - Order to shipment | P06, P07 | 4 | 10 / 14 / 15 | D045-D058 | Complete reservation or shortage rollback, no-deduction pick, own-commitment full shipment and release/return boundaries |
| M4 - Warehouse operations | P08, P09, P10 | 6 | 16 / 22 / 25 | D059-D080 | Conserved transfer/transit and fresh justified count, meaningful scoped dashboard/reports/complete eligible export implementation |
| M5 - Portfolio release | P11, P12, P13 | 7 | 18 / 25 / 29 | D081-D105 | Complete plans/demo/real-capture landing, integrated qualification and authorized actual-host/backup/restore/security release evidence |

The first four milestone handoffs do not certify remaining public/deployment/restore branches. M4's local CSV result does not close actual edge-byte integrity. M5 cannot finish while required host, security, lost-tail or restoration evidence remains FAIL/NOT RUN.

Milestone order follows the master: Foundation -> Purchase to receipt -> Order to shipment -> Warehouse operations -> Portfolio release. Hard capability dependencies permit some independent tasks, but the default reference lane remains serialized. No extra staffing or parallelization is inferred.

## 4. Phase budget and relative timeline

All phase plans now exist. The following budget/window rows retain the original reference allocation; section 14 supersedes them for remaining-work planning. The table is an estimate/dependency summary, not their exit/status ledger. Reference windows cover base work only; the project contingency is separate.

| Phase / owning plan | Low / reference / high FD | Reference window | Milestone |
| --- | --- | --- | --- |
| [P00 - Scope and contract baseline](Phase_00_Scope_and_Contract_Baseline/00_Phase_Plan.md) | 3 / 5 / 5 | D001-D005 | M1 |
| [P01 - Foundation and tooling](Phase_01_Foundation_and_Tooling/00_Phase_Plan.md) | 4 / 6 / 7 | D006-D011 | M1 |
| [P02 - Authentication and application shell](Phase_02_Authentication_and_Application_Shell/00_Phase_Plan.md) | 6 / 8 / 10 | D012-D019 | M1 |
| [P03 - Catalog, contacts and warehouse setup](Phase_03_Catalog_Contacts_and_Warehouse_Setup/00_Phase_Plan.md) | 6 / 9 / 10 | D020-D028 | M1 |
| [P04 - Inventory core and stock integrity](Phase_04_Inventory_Core_and_Stock_Integrity/00_Phase_Plan.md) | 7 / 9 / 11 | D029-D037 | M1 |
| [P05 - Purchasing and receiving](Phase_05_Purchasing_and_Receiving/00_Phase_Plan.md) | 5 / 7 / 8 | D038-D044 | M2 |
| [P06 - Sales orders and reservations](Phase_06_Sales_Orders_and_Reservations/00_Phase_Plan.md) | 5 / 7 / 8 | D045-D051 | M3 |
| [P07 - Picking and shipments](Phase_07_Picking_and_Shipments/00_Phase_Plan.md) | 5 / 7 / 7 | D052-D058 | M3 |
| [P08 - Inter-warehouse transfers](Phase_08_Inter_Warehouse_Transfers/00_Phase_Plan.md) | 5 / 7 / 8 | D059-D065 | M4 |
| [P09 - Stock counts and adjustments](Phase_09_Stock_Counts_and_Adjustments/00_Phase_Plan.md) | 6 / 8 / 8 | D066-D073 | M4 |
| [P10 - Dashboard, inventory and reports](Phase_10_Dashboard_Inventory_and_Reports/00_Phase_Plan.md) | 5 / 7 / 9 | D074-D080 | M4 |
| [P11 - Plans, public demo and landing page](Phase_11_Plans_Public_Demo_and_Landing_Page/00_Phase_Plan.md) | 7 / 10 / 11 | D081-D090 | M5 |
| [P12 - End-to-end verification and hardening](Phase_12_End_to_End_Verification_and_Hardening/00_Phase_Plan.md) | 7 / 9 / 11 | D091-D099 | M5 |
| [P13 - Deployment and portfolio release](Phase_13_Deployment_and_Portfolio_Release/00_Phase_Plan.md) | 4 / 6 / 7 | D100-D105 | M5 |

### 4.1 Aggregate planning envelope

| Allocation | Low FD | Reference FD | High FD |
| --- | --- | --- | --- |
| Base sprint effort | 75 | 105 | 120 |
| Separate 20% contingency | 15 | 21 | 24 |
| Planning envelope including contingency | 90 | 126 | 144 |

The serialized reference base ends at D105. A separately identified 21-FD reference allowance would extend a fully allocated planning envelope through D126. It is not sprint 31, a new phase, elapsed time already consumed or an approved completion date. The low/high contingency envelope is 90-144 FD; external wait remains additional and may dominate calendar duration.

For illustration only, if actual capacity later equals six focused hours per working day and five working days per week, 105 FD is 21 working weeks before contingency/waits/holidays. This arithmetic is not an adopted working calendar or forecast promise. Do not assign calendar dates until the start, effective capacity and external prerequisites are known.

## 5. Complete sprint register and baseline sequence

All 30 IDs and file paths are taken from the agreed tree/master. No atomic task IDs are created. The required outcome column summarizes the master's scope; exact specifications, acceptance, task breakdown and phase exits remain authoritative.

FD columns are low/reference/high. The reference window is a single-lane allocation using section 2's rules. It does not say that a sprint's hard prerequisites will really be ready on that calendar day.

| Slot | Planned sprint file | Required outcome grouping | FD band | Reference window |
| --- | --- | --- | --- | --- |
| 01 | [P00-S01](Phase_00_Scope_and_Contract_Baseline/P00-S01_Requirements_Scope_and_Open_Decisions.md) | Scope/requirements/decisions and real planning/traceability ownership | 1 / 2 / 2 | D001-D002 |
| 02 | [P00-S02](Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md) | Domain/data/API/consistency contract baseline and scoped reconciliations | 2 / 3 / 3 | D003-D005 |
| 03 | [P01-S01](Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md) | Pinned workspace, compiled contracts, app/config and check entry points | 2 / 3 / 3 | D006-D008 |
| 04 | [P01-S02](Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) | Real replica set, exact constraints, safe test/setup and transaction plumbing | 2 / 3 / 4 | D009-D011 |
| 05 | [P02-S01](Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md) | Configured owner/session/security, mutation controls and shared plan service | 3 / 4 / 5 | D012-D015 |
| 06 | [P02-S02](Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md) | Shared shell/tokens/forms/lists/access epochs and profile/workspace settings | 3 / 4 / 5 | D016-D019 |
| 07 | [P03-S01](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md) | Products, SKU/precision/snapshot/archive and searchable stock context | 2 / 3 / 3 | D020-D022 |
| 08 | [P03-S02](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md) | Contacts/addresses/history selection and archive without portal accounts | 2 / 3 / 3 | D023-D025 |
| 09 | [P03-S03](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md) | Warehouses/bins, slot/plan/parent/archive controls | 2 / 3 / 4 | D026-D028 |
| 10 | [P04-S01](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md) | Balance/movement/first-use core and fully safe accepted operator opening | 3 / 4 / 5 | D029-D032 |
| 11 | [P04-S02](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) | Shared coordinator/recovery, bounded retries and mechanism qualification | 4 / 5 / 6 | D033-D037 |
| 12 | [P05-S01](Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md) | Purchase Draft/issue/unreceived cancel and preserved snapshots | 2 / 3 / 3 | D038-D040 |
| 13 | [P05-S02](Phase_05_Purchasing_and_Receiving/P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md) | Partial/final receipt, bin placement, progress and full remainder closure | 3 / 4 / 5 | D041-D044 |
| 14 | [P06-S01](Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md) | Sales Draft/snapshots and real confirmation-entry contract | 2 / 3 / 3 | D045-D047 |
| 15 | [P06-S02](Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md) | Reviewed complete allocation/reservations, shortage rollback and release | 3 / 4 / 5 | D048-D051 |
| 16 | [P07-S01](Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md) | Pick preparation/list and picked-return cancellation integration | 2 / 3 / 3 | D052-D054 |
| 17 | [P07-S02](Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md) | Full own-reservation shipment/tracking/history and terminal races | 3 / 4 / 4 | D055-D058 |
| 18 | [P08-S01](Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md) | Pro transfer Draft/full dispatch and Draft-only cancellation | 3 / 4 / 4 | D059-D062 |
| 19 | [P08-S02](Phase_08_Inter_Warehouse_Transfers/P08-S02_In_Transit_Stock_and_Destination_Receiving.md) | Unavailable transit/full destination receipt and two-leg history | 2 / 3 / 4 | D063-D065 |
| 20 | [P09-S01](Phase_09_Stock_Counts_and_Adjustments/P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md) | Count scope/capture/review/generation/freshness/recount | 3 / 4 / 4 | D066-D069 |
| 21 | [P09-S02](Phase_09_Stock_Counts_and_Adjustments/P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md) | Justified/floor-safe/nonzero and zero-count accepted posting | 3 / 4 / 4 | D070-D073 |
| 22 | [P10-S01](Phase_10_Dashboard_Inventory_and_Reports/P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md) | Known-zero inventory/dashboard metrics and filtered drilldowns | 2 / 3 / 4 | D074-D076 |
| 23 | [P10-S02](Phase_10_Dashboard_Inventory_and_Reports/P10-S02_Operational_Reports_Filters_and_CSV_Export.md) | Operational reports and bounded complete private Pro CSV | 3 / 4 / 5 | D077-D080 |
| 24 | [P11-S01](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md) | Complete billing/usage/changes/downgrade/history integration | 2 / 3 / 3 | D081-D083 |
| 25 | [P11-S02](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md) | Exact sample modes/manifest/preservation and fixed safe public demo | 3 / 4 / 5 | D084-D087 |
| 26 | [P11-S03](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md) | Accurate landing/entry links and actual verified-sample WebP captures | 2 / 3 / 3 | D088-D090 |
| 27 | [P12-S01](Phase_12_End_to_End_Verification_and_Hardening/P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md) | Integrated workflow/race/security/recovery and traceability assertions | 4 / 5 / 6 | D091-D095 |
| 28 | [P12-S02](Phase_12_End_to_End_Verification_and_Hardening/P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md) | Declared browser/AT/layout/workload/resource qualification | 3 / 4 / 5 | D096-D099 |
| 29 | [P13-S01](Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md) | Authorized actual-host/CSV/one-writer/backup/restore/security qualification | 3 / 4 / 5 | D100-D103 |
| 30 | [P13-S02](Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md) | Release smoke/walkthrough, reconciled acceptance and exact handoff | 1 / 2 / 2 | D104-D105 |

The ranges are deliberately provisional until atomic tasks and actual evidence exist. In particular the P04 posting engine, P02 session/control/plan service, P10 complete CSV and P13 target/restore tasks must not be shortened by omitting failure, race, disclosure or operational checks.

A sprint owns an outcome grouping, not permission to bypass an unfinished dependency. Refine estimates when the real tasks are authored; keep the same agreed filenames unless the user changes the structure.

## 6. Sprint prerequisite register

All listed predecessor relationships are finish-to-start handoffs of the required verified capability, with zero artificial lag. They are the minimum modeled technical dependencies, not a claim that all earlier registered sprints are intrinsic prerequisites. Transitive prerequisites are inherited.

The default one-lane schedule also serializes every slot after the previous reference slot. That resource ordering is distinct from a technical dependency: for example contacts do not intrinsically depend on products, and valid opening stock can support sales/transfer/count work without a PO receipt.

| Consumer | Required producer sprint(s) | Required handoff / reason |
| --- | --- | --- |
| P00-S01 | No predecessor sprint; SG-01 and authorized scope apply | Assigned documentation scope and sources exist; execution-control tasks are authored before code. |
| P00-S02 | P00-S01 | Stable scope/IDs and known questions are available for exact contract reconciliation. |
| P01-S01 | P00-S02 | The relevant contract baseline is usable; a report-only correction need not block unrelated tooling. |
| P01-S02 | P01-S01 | Actual packages/config/server boundaries can host the real database and test harness. |
| P02-S01 | P01-S02 | Replica-set/schema/target/transaction primitives exist before provisioning or protected writes. |
| P02-S02 | P02-S01 | Current access and control primitives support the shell, settings and scoped client state. |
| P03-S01 | P02-S02 | Shared UI/access/validation and guarded workspace/entitlement foundations exist. |
| P03-S02 | P02-S02 | Contacts reuse access/UI/controls and do not depend on product implementation. |
| P03-S03 | P02-S02 | Parent relationships/limits use the already valid shared plan service, never a direct plan patch. |
| P04-S01 | P03-S01, P03-S03 | Eligible products and bin identities exist; safe accepted runner core precedes the first opening within this sprint. |
| P04-S02 | P04-S01 | Real balance/opening paths provide a genuine mechanism oracle; later consumers add their own action evidence. |
| P05-S01 | P04-S02, P03-S02 | Stock/posting/recovery plus supplier/address contracts support keyed issue/cancel and valid Drafts. |
| P05-S02 | P05-S01 | A real issued PO and frozen snapshots can be received/closed atomically. |
| P06-S01 | P04-S02, P03-S02 | Customer/address and stock/control foundations support Drafts; valid opening can supply stock without purchasing. |
| P06-S02 | P06-S01 | Saved Draft/line identity and reviewed entry contract feed actual server allocation and confirmation. |
| P07-S01 | P06-S02 | Complete confirmed reservations/allocation facts drive pick and exact return acknowledgements. |
| P07-S02 | P07-S01 | Picked state and own commitments exist before full shipment and ship/cancel races. |
| P08-S01 | P04-S02, P03-S03 | Available stock, distinct locations and valid Pro service/usage controls exist without depending on P11 UI. |
| P08-S02 | P08-S01 | Accepted dispatch/source evidence establishes the transit/full-receipt boundary. |
| P09-S01 | P04-S02 | Real balance/freshness/control and ordinary mutation primitives support capture/review. |
| P09-S02 | P09-S01 | Captured/reviewed counts and revisions support legitimate post/recount/floor tests. |
| P10-S01 | P05-S02, P07-S02, P08-S02, P09-S02 | Complete receipt/shipment/transfer/count facts support the final dashboard/report metrics. |
| P10-S02 | P10-S01 | Shared query/filter observations feed complete matching reports/export; host byte qualification stays explicit. |
| P11-S01 | P10-S02 | All entitlement consumers exist for final cross-feature billing/usage/downgrade integration. |
| P11-S02 | P10-S02 | Complete domain/report services can construct the canonical sample. Private billing UI is not a seed bypass. |
| P11-S03 | P11-S02 | Verified synthetic screens exist before final WebP captures and public demo entry validation. |
| P12-S01 | P11-S01, P11-S03 | All product/public experiences, including plan UI and verified captures, are ready for integrated assertions. |
| P12-S02 | P12-S01 | Integrated defects/states are understood before final browser/AT/performance candidate qualification. |
| P13-S01 | P12-S02 | Qualified local/integration candidate plus SG-07/SG-08 authorization/target readiness; no silent missing gate. |
| P13-S02 | P13-S01 | Actual deployment and recovery assertions passed before final release smoke/status/handoff. |

The register is acyclic in the listed baseline order. A producer's handoff covers its declared implemented/verified scope; it does not mean every downstream assertion of a shared requirement is already globally DONE.

Actual atomic dependencies must be authored in the sprint files and bound in document 37. A task may consume a smaller verified capability only when the detailed plans/dependencies support it and any changed schedule assumption is reconciled; do not silently treat a partial, failed or unrun handoff as complete.

The minimal P11-S02 dependency does not require a completed private billing UI to write the canonical sample: the shared authoritative Pro service and complete domain APIs already exist. The default reference lane still executes P11-S01 first, and integrated candidate acceptance needs both. Sample initialization is never an alternative way to patch a private owner's plan.

## 7. Dependency-path analysis and safe resequencing

### 7.1 Precedence path versus resource-constrained sequence

Using only the reference weights and hard predecessors above, the longest modeled dependency chain is **74 FD**. This is a precedence diagnostic that ignores the one-lane resource limit, contingency, external waits and unknown rework. It is not an alternative delivery forecast, approved parallel schedule or guarantee.

One longest path is:

~~~text
P00-S01 -> P00-S02 -> P01-S01 -> P01-S02 -> P02-S01 -> P02-S02 -> P03-S01 -> P04-S01 -> P04-S02 -> P06-S01 -> P06-S02 -> P07-S01 -> P07-S02 -> P10-S01 -> P10-S02 -> P11-S02 -> P11-S03 -> P12-S01 -> P12-S02 -> P13-S01 -> P13-S02
~~~

P03-S01 and P03-S03 have equal reference duration and both feed P04-S01, so the corresponding warehouse branch is also binding. Delays on another feeding branch can make it the longest path after reforecast; this path is not permanently privileged.

The selected one-lane reference requires 105 FD because it must also perform the other required branches. Tasks outside the displayed path are not optional, safely skippable or proof of available spare capacity.

### 7.2 Dependency structure

The phase-level view is the master's capability graph. Detailed producer relationships remain in section 6, with SG conditions below as additional gates.

~~~mermaid
flowchart TD
    P00["P00 Contracts"] --> P01["P01 Tool and DB foundation"]
    P01 --> P02["P02 Owner, controls and shared plan service"]
    P02 --> P03["P03 Masters and locations"]
    P03 --> P04["P04 Stock, accepted runner and recovery"]
    P04 --> P05["P05 Purchasing"]
    P04 --> P06["P06 Sales"]
    P06 --> P07["P07 Fulfillment"]
    P04 --> P08["P08 Transfers"]
    P04 --> P09["P09 Counts"]
    P05 --> P10["P10 Dashboard and reports"]
    P07 --> P10
    P08 --> P10
    P09 --> P10
    P10 --> P11["P11 Plans, demo and landing"]
    P11 --> P12["P12 Integrated candidate"]
    P12 --> P13["P13 Qualified release"]
~~~

### 7.3 When work is blocked

Keep one active task per agent. On a real blocker, record its exact affected task, unmet capability, resolution condition and next action in existing control records. Continue independent authorized work when its actual dependencies are satisfied, preserving the master's capability boundaries and a clear revised handoff.

Examples include contact implementation while a product-only issue is resolved, or a count task using verified opening stock while a purchase-only issue remains. This does not authorize starting unassigned work, skipping shared stock/access controls or marking an incomplete predecessor phase DONE.

Parallel writers/subagents require explicit authorization and actual ownership/isolation coordination. Extra agents do not automatically reduce the estimate by their count; shared contracts, database/test targets, review and one-open-instance deployment remain constraints. No delegation or resource purchase occurs through this schedule.

## 8. Additional scheduling gates and external prerequisites

SG IDs are local scheduling-gate references, not application requirements, atomic tasks or verification-result IDs. Their satisfaction must be supported in the owning actual tasks/evidence. They are not established by this document.

| Gate | Required condition | Needed before / owning evidence |
| --- | --- | --- |
| SG-01 Executable scope and records | Actual authorized task, applicable protocol, phase/sprint/dependency context and exact specs exist; missing files are searched/reconciled rather than invented | Before code execution; P00 planning/control work and document 37 actual bindings |
| SG-02 Safe real persistence | Actual replica set, target/run ownership, constraints and bounded lifecycle/transaction primitives; no private/deployed fixture fallback | P01-S02 before provisioning/data writes; V34-02/V34-21 and relevant V35 setup checks |
| SG-03 Current access and plan controls | Persisted owner/session/CSRF and genuine existing-user/workspace/plan ordering; valid guarded Starter-to-Pro service for Pro tests | P02-S01 before master mutations, warehouse limits, transfer/export; V34-03/V34-16/V31-12/V31-13 |
| SG-04 Safe first accepted action | Fully valid accepted-key/coordinator/stock protocol for actual opening; no temporary duplicate-posting gap. Application marker/outcome recovery before first protected browser keyed action | Within P04-S01 before opening, P04-S02 before P05 keyed UI; V31-01/V31-05/V31-06/V31-09/V34-19 |
| SG-05 Reconciled report oracle | C32-01/G37-03 correction is carried in the owning D23/fixture/task baseline; legal incoming9 and status-qualified open quantities | Before affected P10 report implementation/qualification; D32/F34-09 and V34-14 |
| SG-06 Complete safe sample | All required domain services and exact D32 descriptors/manifest/projections pass while unpublished; no credentials/private contamination | P11-S02 before public enablement and P11-S03 actual captures; V32/V34-17/V34-20/V35-07 |
| SG-07 Target readiness and earned qualification | Before host work, establish authority, concrete target/config/network/tool/access/cost choices. The consuming task produces actual proxy/edge/routing/native results; these must pass before target acceptance | Entry readiness before affected host actions; earned V35 results before release. D35 owns both stages; read-only investigation may occur earlier within scope |
| SG-08 Recovery readiness and safe promotion | Before capture/import, establish authority, protected keys, capacity/custody for two copies, supported tools and owned empty restore target. The procedure then earns actual copy/restore/reconciliation/security/tail results | Entry readiness before the respective tool action; successful V36 outcomes before promotion/release. A successful restore is not a prerequisite to starting its own rehearsal |

SG-07 and SG-08 are staged gates: entry readiness enables the qualified procedure, and its earned result enables later promotion/acceptance. Do not require a task's future successful output before allowing that same verification task to start, or treat entry readiness as a passing result.

Missing accounts, workstation access, browser/AT capability, network allowlists, decryption identities, storage or explicit action authorization are external conditions with unknown elapsed wait. Do not put a fabricated one-day lag in the graph and call them resolved.

Plan their read-only feasibility/availability work before the final sprint when authorized; keep actual creation/deployment/restoration/destruction within its scoped authority. A selected provider, backup route or free-tier candidate in D35/D36 is not a provisioned or qualified resource. No paid fallback, secret, account or target is selected here.

## 9. Preventing circular or unsafe prerequisite handling

### 9.1 Shared controls before named feature integration

The master deliberately front-loads existing-workspace mutation/entitlement services in P02. P03 slot checks, P08 transfer and P10 export must not wait for P11's final billing UI, use client-side-only denial, patch a plan directly or introduce a test/public privilege switch.

The early service follows D24/D29/D31 in the same owning module; P11 reuses it and finishes usage/benefit/UI/downgrade/history integration. Actual supporting tasks and assertions must be added to document 37 when authored. A primary P11 requirement route is not a reason to leave an earlier consumer unguarded.

### 9.2 P04 opening versus coordinator completion

P04-S01 may not create an unsafe opening merely because P04-S02 is named Atomic Posting, Idempotency and Concurrency. Order the P04-S01 atomic tasks so the reusable accepted-operation path needed by opening is complete and verified **before that first real opening**.

P04-S02 then completes shared mechanism/recovery/instrumentation and wider fault/limit assertions using that same implementation. It does not replace a temporary opening engine or retroactively make an earlier untracked stock write safe. This is supporting prerequisite work within the master's P04 handoff, not a new sprint, reverse dependency or relaxed D31 contract.

If detailed decomposition reveals that the required supporting work does not fit the initial band, raise/reforecast that band. Never solve the estimate by splitting stock/evidence commits or assuming duplicate protection can be added later.

### 9.3 Draft/entry work versus accepted consumer behavior

P06-S01 establishes real Draft/snapshot/entry contracts; P06-S02 supplies the actual full allocation/confirmation service and its wiring. Do not fake an accepted confirmation in the earlier UI or claim FR-SAL-002 DONE from a rendered review form.

The same distinction applies to P03 archive predicates before future admission writers, P04 runner before all thirteen action consumers, and P10 local CSV before actual edge bytes. Bind remaining integration assertions explicitly rather than turning component results into a global requirement pass.

### 9.4 Full sample and real captures

Early auditable fixtures/opening support do not imply the final sample can be published. P11-S02 follows the real purchase/sales/fulfillment/transfer/count/report services; P11-S03 follows its verified screens. Do not use mockups as captured evidence, perform direct balance patches to meet sample counts or reset private/edited records to fit the window.

### 9.5 Release versus restore tail

P13 requires the master's actual target/recovery gates, not merely a successful build/dump/health request. A coherent older backup can still omit later accepted effects and their duplicate protection. Unresolved physical/accepted tail or unsafe security rollback blocks normal posting regardless of the forecast endpoint.

## 10. Verification and milestone evidence allocation

[34_Testing_Strategy_and_Test_Data.md](../34_Testing_Strategy_and_Test_Data.md) owns actual test layers, independent fixtures, native/browser/AT matrix and W34 workloads. [35](../35_Deployment_and_Environment_Standards.md) owns actual environment/host/transport; [36](../36_Monitoring_Backup_and_Recovery.md) owns custody/recovery procedures/objectives. This schedule budgets work and records prerequisites; it changes no test budget, resource ceiling or acceptance rule.

| Gate group | First scoped verification | Required later closure |
| --- | --- | --- |
| Contracts/tooling/real constraints | P00/P01 content, package and real replica-set evidence | Every affected consumer; P12/P13 actual graph/native/target checks |
| Owner/session/CSRF/isolation/plan | P02 authentic adapter/access and shared service | Master/source consumers, P11 end-to-end and P13 actual proxy/session |
| Opening/shared posting/recovery | P04 real accepted/rollback/ambiguity/first-row cases | Every action's actual source/effect/key/lifecycle/race cases, P12 integrated |
| Purchase/sales/fulfillment | P05-P07 independent domain fixtures and real overlaps | Complete proposal arithmetic, archive/currency/plan/recovery cross-feature assertions |
| Transfer/count | P08/P09 conserved transit, full receipt, freshness/floor/zero/faults | P10 metrics, P11 history/downgrade/sample, P12 integrated conservation |
| Dashboard/report/export | P10 legal oracle/matching26/byte/permit/eligibility/UI cases | P12 workload/browser and P13 actual uncompressed edge Content-Length |
| Sample/public/landing | P11 exact D32 preservation/projections and actual WebP | P12/P13 direct API/private-public/route/release checks |
| Operational release | Design/readiness dependencies earlier; authorized P13 actual checks | All required V35/V36, restored-session/security/tail and reconciled release/handoff |

V31-01..V31-17, V32-01..V32-12, V33-01..V33-08, V34-01..V34-24, V35-01..V35-18 and V36-01..V36-16 keep their exact owning obligations. AS-001..AS-018 retain all 114 independent children. A verification-family ID is not one test or a passed result.

Current snapshot: every runtime check is NOT RUN, actual atomic/test/evidence bindings UNBOUND and implementation NOT STARTED. Actual progress belongs in PROGRESS.md and owning sprint/phase records, not a second live status list here. Calendar arrival or exhausted FD allocation cannot close a check.

When one environment's qualification remains assigned to P13, mark it explicitly NOT RUN until that task executes. Earlier task/phase completion requires its own declared scope to pass; it cannot silently waive an actual required exit. Local results do not certify real host compression, native Safari/AT, backup recoverability or lost-tail safety.

## 11. Forecast arithmetic and calendar conversion

The tables were calculated, not hand-shifted. Use these rules when actual tasks or estimates change:

~~~text
referenceFD(s) = ceil((lowFD(s) + highFD(s)) / 2)
referenceStartFD(first sprint) = 1
referenceStartFD(next sprint) = referenceEndFD(previous reference slot) + 1
referenceEndFD(s) = referenceStartFD(s) + referenceFD(s) - 1

phase/milestone low, reference, high = sum of its sprint allocations
project reserve for a column = ceil(0.20 * that column's base total)

precedence earliestStart(s) = 0 if no hard predecessors,
                            otherwise max(earliestFinish(predecessor))
precedence earliestFinish(s) = earliestStart(s) + referenceFD(s)
~~~

The precedence calculation uses a zero-based finish offset for path analysis. Displayed reference D labels are one-based inclusive allocations. Do not mix those conventions to add/remove a working day.

Before publishing real dates, establish actual approved start, daily focused-hour capacity, operating calendar/holidays, reviewer/operator availability, target readiness and any authorized changes to resource sequencing. Convert remaining effort using that capacity, then include dependency/external waits; actual constraints may cause idle time or a different dependency-ready order.

No start/finish dates are set now. Authoring date 2026-12-03 is metadata, not calendar authorization. Already performed documentation is not retrospectively recorded as completed sprint effort; compare remaining P00 planning needs with the actual baseline when execution begins.

## 12. Reforecast, blockers and change control

Reforecast when atomic decomposition supplies better information, P01/P02 deliver actual pace, a sprint finishes/fails, a contract/requirement changes, a material defect appears or target/operator readiness changes. Do not keep the original D105 endpoint by silently removing work.

Use actual remaining effort and dependency facts, not time already spent plus the whole original estimate. Capture focused effort, elapsed/blocked time and unplanned rework separately in existing owning records. Early calibration is evidence for revised estimates, not proof that all later domains have the same velocity.

For a material schedule update:

1. Inspect the master, actual sprint/task/traceability state and target facts; identify the affected requirement/criterion and producer/consumer.
2. Preserve completed valid evidence and the original baseline context; classify changed scope, changed estimate, defect or external wait.
3. Update the owning task dependencies/acceptance and document 37's actual associations where needed; do not create duplicate tasks or invent missing evidence.
4. Recompute the affected low/reference/high totals, phase/milestone windows, contingency and longest dependency path; inspect downstream start conditions and external waits.
5. Record rationale/impact in existing decisions/blockers/progress/handoff records and update this owning schedule when authorized. Reconcile the master if its capability/order baseline changes.
6. Keep required FAIL/NOT RUN/unknown conditions visible and state the exact next action. Continue independent authorized work without bypassing the gate.

A task becomes BLOCKED only for its real unmet dependency; a planned missing file is not an assigned blocked task. Normal reversible task choices need no repeated permission, while actual deployment/destructive/purchase/external communication follows the user's scope and root rules. Nothing here authorizes creating accounts, spending money, pushing/merging or resetting data.

The 20% allowance does not authorize reducing tests, loosening transaction/export bounds, deleting history or accepting an older unsafe restored state. New product scope belongs first in requirements/roadmap/owning contracts; deferred features do not become reserve work.

## 13. Ownership, handoff and completion

The [AGENT_PROTOCOL.md](AGENT_PROTOCOL.md), [PHASE_TEMPLATE.md](PHASE_TEMPLATE.md) and [SPRINT_AND_TASK_TEMPLATE.md](SPRINT_AND_TASK_TEMPLATE.md) will define execution mechanics and task fields when authored. Phase plans own entry/exit records; sprint files own actual tasks/checkboxes; [PROGRESS.md](PROGRESS.md) owns consolidated status; [37](../37_Requirements_Traceability_Matrix.md) owns actual requirement/assertion/evidence bindings.

During authorized implementation, record evidence using the planned [Evidence guide](Evidence/README.md), with revision/change context, target/environment/date, procedure, expected/actual and limitations. Keep private archives, credentials, owner hashes, sessions/CSRF and raw private data outside published evidence under D35/D36.

Before ending an implementation session, update existing [HANDOFF.md](HANDOFF.md) and relevant progress/task/phase/blocker/decision records with exact state and next action. This record discipline does not authorize creating those files during this one-file schedule request.

Final milestone/release acceptance reconciles the [release checklist](RELEASE_ACCEPTANCE_CHECKLIST.md), all included requirements/criteria, actual task and phase exits, target/recovery results and handoff. Arrival at the last relative FD is not completion.

This schedule is complete as an authored planning baseline once all 14 phases, 30 sprint paths, milestone totals, dependency references and arithmetic reconcile. Application implementation, actual dates and runtime evidence remain unestablished. Only this file is created; the master, index, numbered specifications and control records are unchanged.

## 14. Current remaining-work forecast

Reconciled 2026-12-09 after inspecting the 403 authored tasks, current source commits and incomplete qualification. These are **provisional engineering estimates**, not measured velocity, guaranteed completion dates or credit for every checked historical task. Code presence reduces construction effort in P01-P03; unrun required assertions remain budgeted. Cross-cutting tasks are grouped by actual outcome, not converted at a uniform minutes-per-task rate.

Use the same six-hour focus-day unit. Bands include implementation/integration, relevant qualification, ordinary fixes and record reconciliation; external operator/provider/equipment/authorization waits remain additional. Development-first mode defers qualification cadence while coding, but does not remove that work from the release forecast.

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

Current remaining base: **54 / 82 / 124 FD**. Separate 20% allowances rounded up: **11 / 17 / 25 FD**; remaining planning envelopes **65 / 99 / 149 FD**. These are remaining effort estimates from this snapshot, not new sprint/phase scope or elapsed calendar days.

The original sprint FD/day windows remain traceable historical weights. Current remaining estimates are phase-level until a selected sprint slice is inspected; do not treat both sets as additive or promise the original D105 finish. Preserve the agreed 30 sprints and their exact task dependencies. No calendar start/end is established.

Recalibrate after the next actual P03 vertical slice: record focused implementation effort, separate required qualification/rework, and external blocked time; compare remaining outcomes rather than token counts or task checkboxes. Update this section and PROGRESS together. Do not fabricate past hours. Missing host/AT/operator resources may dominate calendar delivery and remain visible in BLK-005/006/007. The current forecast is recorded in DEC-022 and does not relax any acceptance condition.

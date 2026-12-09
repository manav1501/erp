# Stockroom Implementation Progress

> Reconciled: 2026-12-09 (Asia/Calcutta)\
> Stage: P00 DONE (historical content/contract scope); P01, P02 and P03 IN PROGRESS. Their source is merged to `main`, but per-row VERIFY bindings and P02/P03 manual NVDA+Edge sign-off are NOT RUN.\
> Release: OPEN; P04–P13 NOT STARTED

## 1. Purpose, authority and scope of this snapshot

This is the consolidated record for `main`. All 403 canonical task definitions are counted here from their sprint blocks. Every block's `| Task status |` row agrees with its `- [x]` checkbox. Sprint blocks own task states and checks; phase plans own exits; this file derives totals. [D37](../37_Requirements_Traceability_Matrix.md#16-current-planned-task-bindings) owns planned and actual associations. Existing evidence retains its original date, revision and limitations.

A task is `DONE` only when its implementation, every VERIFY row with its own run record, the evidence under its primary task, and the owning records all agree (AGENT_PROTOCOL §5.1 and §10.1). Aggregate runs are supporting observations; they do not bind individual VERIFY rows.

## 2. Current execution context and headline totals

| Field | Current inspected value |
| --- | --- |
| Repository / branch | `D:\POC\ERP` / `main` (pushed to `origin/main`) |
| Integration base | `main`; this record-correction commit follows `07f2330` |
| Phase source commits | P01/P02: merged via `3e9c827` (`codex/p01-foundation-tooling` at `4700413`, `codex/p02-auth-shell` at `1e06bdb`); P03: `99effc6`, `4f9e13a`, `68af443`, `bb3bd4f`, `206a881`, `0ab1c69` (defect fixes), `f5f95a2` (canonical reads and address-book editor), `5a8ed6f` (P03 tests), `8413388` (evidence); P03 merged via `fca208d` |
| Toolchain | Node 24.22.1 / pnpm 10.34.5 under DEC-020; Docker MongoDB 8.0.38 replica set `stockroom-local` under DEC-021; actual Linux/provider qualification remains P13 |
| Active task claim | None. P01–P03 remain IN PROGRESS until their VERIFY rows are individually bound; P02/P03 also need manual NVDA+Edge sign-off |
| Next selection | User decisions pending: (1) per-row VERIFY binding scope for P01–P03, (2) manual NVDA+Edge results. P04 is not claimed |

| Inventory | Total | NOT STARTED | IN PROGRESS | BLOCKED | DONE |
| --- | --- | --- | --- | --- | --- |
| Atomic tasks | 403 | 312 | 71 | 0 | 20 |
| Phases | 14 | 10 | 3 (P01, P02, P03) | 0 | 1 (P00) |
| Sprints | 30 | 21 | 7 | 0 | 2 (P00-S01, P00-S02) |

Counts are derived from the canonical task blocks. The 62 P12/P13 blocks carry no `Task status` row and are counted as NOT STARTED.

## 3. Authored documentation and execution records

All 37 numbered specifications, both documentation indexes, 14 phase plans, 30 canonical sprint plans, the evidence guide and all agreed implementation controls/templates are authored (403 canonical atomic tasks).

Aggregate automated observation sets are recorded under `Evidence/P01/P01-EXIT/20261209T072000Z-r01/`, `Evidence/P02/P02-EXIT/20261209T072000Z-r01/` and `Evidence/P03/P03-EXIT/20261209T072000Z-r01/`. Each carries a record-correction note: its phase-level folder label is not a primary task ID and its timestamp was approximated, so it does not bind individual VERIFY rows. Unrelated untracked files `ops/local/close-phase-records.mjs` and later-phase draft plans (`P08`, `P09`) remain untouched and uncommitted.

## 4. Milestone summary

| Milestone | Phases / sprints | Current state | Acceptance |
| --- | --- | --- | --- |
| M1 Foundation | P00-P04 / 11 | IN PROGRESS: P00 DONE; P01, P02 and P03 IN PROGRESS; P04 NOT STARTED | OPEN; per-row binding, P02/P03 manual NVDA+Edge and P04 remain |
| M2 Purchase to receipt | P05 / 2 | NOT STARTED | NOT RUN |
| M3 Order to shipment | P06-P07 / 4 | NOT STARTED | NOT RUN |
| M4 Warehouse operations | P08-P10 / 6 | NOT STARTED | NOT RUN |
| M5 Portfolio release | P11-P13 / 7 | NOT STARTED | NOT RUN; actual target/recovery qualification still required |

## 5. Phase summary

| Phase | Authored tasks | Current state | Qualification / next boundary |
| --- | --- | --- | --- |
| [P00](Phase_00_Scope_and_Contract_Baseline/00_Phase_Plan.md) | 14 | DONE (14 / 0 / 0) | Recorded content/contract PASS only; runtime not credited |
| [P01](Phase_01_Foundation_and_Tooling/00_Phase_Plan.md) | 18 | IN PROGRESS (4 DONE / 14 IN PROGRESS) | Aggregate local observations `EV-P01-EXIT-20261209T072000Z-r01` @ `5a8ed6f`; per-row VERIFY and exit rows NOT RUN; P13 host/failover/backup separate |
| [P02](Phase_02_Authentication_and_Application_Shell/00_Phase_Plan.md) | 27 | IN PROGRESS (2 DONE / 25 IN PROGRESS) | Aggregate automated observations `EV-P02-EXIT-20261209T072000Z-r01`; per-row VERIFY NOT RUN; manual NVDA+Edge NOT RUN |
| [P03](Phase_03_Catalog_Contacts_and_Warehouse_Setup/00_Phase_Plan.md) | 41 | IN PROGRESS (0 DONE / 32 IN PROGRESS / 9 NOT STARTED) | Aggregate automated observations `EV-P03-EXIT-20261209T072000Z-r01`; per-row VERIFY NOT RUN; manual NVDA+Edge NOT RUN |
| [P04](Phase_04_Inventory_Core_and_Stock_Integrity/00_Phase_Plan.md) | 28 | NOT STARTED | NOT RUN; begins after the P01–P03 baseline is accepted |
| [P05](Phase_05_Purchasing_and_Receiving/00_Phase_Plan.md) | 26 | NOT STARTED | NOT RUN; implement after P04 |
| [P06](Phase_06_Sales_Orders_and_Reservations/00_Phase_Plan.md) | 26 | NOT STARTED | NOT RUN; implement after P04 |
| [P07](Phase_07_Picking_and_Shipments/00_Phase_Plan.md) | 28 | NOT STARTED | NOT RUN; implement after P06 |
| [P08](Phase_08_Inter_Warehouse_Transfers/00_Phase_Plan.md) | 28 | NOT STARTED | NOT RUN; implement after P04 |
| [P09](Phase_09_Stock_Counts_and_Adjustments/00_Phase_Plan.md) | 30 | NOT STARTED | NOT RUN; implement after P04 |
| [P10](Phase_10_Dashboard_Inventory_and_Reports/00_Phase_Plan.md) | 31 | NOT STARTED | NOT RUN; implement after P05–P09 |
| [P11](Phase_11_Plans_Public_Demo_and_Landing_Page/00_Phase_Plan.md) | 44 | NOT STARTED | NOT RUN; implement after P10 |
| [P12](Phase_12_End_to_End_Verification_and_Hardening/00_Phase_Plan.md) | 31 | NOT STARTED | NOT RUN |
| [P13](Phase_13_Deployment_and_Portfolio_Release/00_Phase_Plan.md) | 31 | NOT STARTED | NOT RUN |

## 6. Sprint summary

| Sprint | Tasks | DONE / IN PROGRESS / NOT STARTED | State | Verification |
| --- | --- | --- | --- | --- |
| [P00-S01](Phase_00_Scope_and_Contract_Baseline/P00-S01_Requirements_Scope_and_Open_Decisions.md) | 6 | 6 / 0 / 0 | DONE | Historical content PASS |
| [P00-S02](Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md) | 8 | 8 / 0 / 0 | DONE | Historical content PASS |
| [P01-S01](Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md) | 8 | 3 / 5 / 0 | IN PROGRESS | Per-row VERIFY for 5 reopened tasks NOT RUN; aggregate `EV-P01-EXIT` supporting only |
| [P01-S02](Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) | 10 | 1 / 9 / 0 | IN PROGRESS | Per-row VERIFY for 9 reopened tasks NOT RUN; aggregate `EV-P01-EXIT` supporting only |
| [P02-S01](Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md) | 13 | 2 / 11 / 0 | IN PROGRESS | Per-row VERIFY for 11 IN PROGRESS tasks NOT RUN; aggregate `EV-P02-EXIT` supporting only |
| [P02-S02](Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md) | 14 | 0 / 14 / 0 | IN PROGRESS | Per-row VERIFY NOT RUN; aggregate `EV-P02-EXIT` supporting only; manual NVDA+Edge open |
| [P03-S01](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md) | 13 | 0 / 10 / 3 | IN PROGRESS | Per-row VERIFY NOT RUN; aggregate `EV-P03-EXIT` supporting only; manual NVDA+Edge open |
| [P03-S02](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md) | 13 | 0 / 10 / 3 | IN PROGRESS | Per-row VERIFY NOT RUN; aggregate `EV-P03-EXIT` supporting only; manual NVDA+Edge open |
| [P03-S03](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md) | 15 | 0 / 12 / 3 | IN PROGRESS | Per-row VERIFY NOT RUN; aggregate `EV-P03-EXIT` supporting only; manual NVDA+Edge open |
| [P04-S01](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md) | 14 | 0 / 0 / 14 | NOT STARTED | NOT RUN |
| [P04-S02](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) | 14 | 0 / 0 / 14 | NOT STARTED | NOT RUN |
| [P05-S01](Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md) | 12 | 0 / 0 / 12 | NOT STARTED | NOT RUN |
| [P05-S02](Phase_05_Purchasing_and_Receiving/P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md) | 14 | 0 / 0 / 14 | NOT STARTED | NOT RUN |
| [P06-S01](Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md) | 12 | 0 / 0 / 12 | NOT STARTED | NOT RUN |
| [P06-S02](Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md) | 14 | 0 / 0 / 14 | NOT STARTED | NOT RUN |
| [P07-S01](Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md) | 14 | 0 / 0 / 14 | NOT STARTED | NOT RUN |
| [P07-S02](Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md) | 14 | 0 / 0 / 14 | NOT STARTED | NOT RUN |
| [P08-S01](Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md) | 14 | 0 / 0 / 14 | NOT STARTED | NOT RUN |
| [P08-S02](Phase_08_Inter_Warehouse_Transfers/P08-S02_In_Transit_Stock_and_Destination_Receiving.md) | 14 | 0 / 0 / 14 | NOT STARTED | NOT RUN |
| [P09-S01](Phase_09_Stock_Counts_and_Adjustments/P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md) | 14 | 0 / 0 / 14 | NOT STARTED | NOT RUN |
| [P09-S02](Phase_09_Stock_Counts_and_Adjustments/P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md) | 16 | 0 / 0 / 16 | NOT STARTED | NOT RUN |
| [P10-S01](Phase_10_Dashboard_Inventory_and_Reports/P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md) | 15 | 0 / 0 / 15 | NOT STARTED | NOT RUN |
| [P10-S02](Phase_10_Dashboard_Inventory_and_Reports/P10-S02_Operational_Reports_Filters_and_CSV_Export.md) | 16 | 0 / 0 / 16 | NOT STARTED | NOT RUN |
| [P11-S01](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md) | 14 | 0 / 0 / 14 | NOT STARTED | NOT RUN |
| [P11-S02](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md) | 18 | 0 / 0 / 18 | NOT STARTED | NOT RUN |
| [P11-S03](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md) | 12 | 0 / 0 / 12 | NOT STARTED | NOT RUN |
| [P12-S01](Phase_12_End_to_End_Verification_and_Hardening/P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md) | 18 | 0 / 0 / 18 | NOT STARTED | NOT RUN |
| [P12-S02](Phase_12_End_to_End_Verification_and_Hardening/P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md) | 13 | 0 / 0 / 13 | NOT STARTED | NOT RUN |
| [P13-S01](Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md) | 19 | 0 / 0 / 19 | NOT STARTED | NOT RUN |
| [P13-S02](Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md) | 12 | 0 / 0 / 12 | NOT STARTED | NOT RUN |

## 7. Active work, readiness and next action

On 2026-12-09 the progress records were audited against AGENTS.md §10 step 4 and AGENT_PROTOCOL §5.1, §9 and §10.1. The audit found that the earlier records had marked tasks and phases `DONE`/`PASS` while their VERIFY rows were still `NOT RUN`. The correction:

- Reopened 13 task records to IN PROGRESS: `P01-S01-T002..T005`, `P01-S01-T008`, and `P01-S02-T002..T010`. Their checkboxes, status rows, sprint summaries and exit rows no longer claim PASS.
- Kept `P01-S01-T001/T006/T007` and `P01-S02-T001` DONE, and `P02-S01-T001/T002` DONE, because each has PASS VERIFY rows bound to its own record.
- Moved `P03-S01-T009`, `P03-S02-T009` and `P03-S03-T011` from NOT STARTED to IN PROGRESS, recording source commit `f5f95a2`. Their VERIFY rows remain NOT RUN.
- Re-labelled P01 phase exits, P02/P03 headers, the D37 status line and BLK-004 from `PASS`/`RESOLVED` to aggregate or OPEN wording.
- Recomputed all counts from the canonical task blocks (script audit, zero checkbox/state mismatches).

Next actions:

1. Decide the per-row VERIFY binding scope for P01–P03 (351 NOT RUN rows: 70 in the reopened P01 tasks, 96 in P02 and 185 in P03). No P01–P03 task can become `DONE` without it.
2. Record user manual NVDA+Edge results for P02 and P03 (AT lane).
3. While binding, re-home the three phase-level evidence folders under their primary task IDs, with measured run timestamps.
4. Keep P04 unclaimed until the user confirms the P01–P03 close-out path.

## 8. Known gaps, dependencies and decision visibility

[BLK-004](BLOCKERS_AND_OPEN_QUESTIONS.md#blk-004) is OPEN for its remaining per-row qualification; local readiness is retained. [BLK-003](BLOCKERS_AND_OPEN_QUESTIONS.md), [BLK-005](BLOCKERS_AND_OPEN_QUESTIONS.md#blk-005), [BLK-006](BLOCKERS_AND_OPEN_QUESTIONS.md#blk-006) and [BLK-007](BLOCKERS_AND_OPEN_QUESTIONS.md#blk-007) remain OPEN at their stages. [BLK-001](BLOCKERS_AND_OPEN_QUESTIONS.md#blk-001) and [BLK-002](BLOCKERS_AND_OPEN_QUESTIONS.md#blk-002) remain resolved for their stated scope.

Other known gaps:

- P01-ENTRY-001/002 in the P01 phase plan carry older `PASS (local)` labels that predate this correction; treat them as unbound until P01 VERIFY rows are bound.
- A Firefox `owner-settings` 390px E2E case failed once and passed on rerun; its cause is not root-caused.
- Prettier `format:check` fails on 178 files because files are CRLF while `endOfLine` is `lf` (pre-existing; not changed).
- `ops/local/status-replica-set.ps1` requires `mongosh` on PATH, which is not installed; integration tests connect through the Node driver directly.
- P03 defect fixes (`0ab1c69`) are referenced in `HANDOFF.md` and on the three tasks moved to IN PROGRESS; the other P03 IN PROGRESS task blocks still show their earlier branch context and need commit references when their VERIFY rows are bound.

DEC-020/021 retain the observed local toolchain and Docker replica-set variance. DEC-022 records the status/traceability reconciliation and selected release-build toolchain. No product rule, security gate, or inventory invariant is waived.

## 9. Verification, evidence and release readiness

| Evidence scope | Retained observation | Current limitation |
| --- | --- | --- |
| P00 | Content/contract inspection records under `Evidence/P00` | Planning only; no runtime credit |
| P01 | `EV-P01-EXIT-20261209T072000Z-r01` @ `5a8ed6f`: lint, typecheck, build, 64/64 unit, 20/20 replica-set integration and 14/14 5-browser E2E observed | Aggregate only; not bound to VERIFY rows or exits; phase-level folder label and approximated timestamp; Linux/provider/failover/backup remains P13 |
| P02 | `EV-P02-EXIT-20261209T072000Z-r01` @ `5a8ed6f`: automated unit, replica-set integration and 5-browser E2E observed | Aggregate only; per-row VERIFY NOT RUN; manual NVDA+Edge NOT RUN |
| P03 | `EV-P03-EXIT-20261209T072000Z-r01` @ `5a8ed6f`: automated contract, replica-set integration, component and Playwright E2E observed | Aggregate only; per-row VERIFY NOT RUN; manual NVDA+Edge NOT RUN |
| P04–P13 | Authored plans | Not started |
| Release | 32 release gates remain unchecked / NOT RUN | No accepted candidate, qualified deployment or recovery point established |

## 10. Effort, schedule and forecast tracking

The initial 105-FD reference / 126-FD contingency envelope is retained as historical planning baseline, not a remaining-work or calendar commitment. The [schedule's current remaining-work forecast](01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) supersedes it for planning after the 403-task decomposition.

## 11. Maintaining this consolidated record

Derive task/sprint/phase counts from canonical task blocks after authorized record changes. After any task status change, update in the same change: the sprint block, its sprint header and summary row, the phase plan, this file (sections 2, 5, 6, 7 and 12), the D37 bindings, affected blockers, and `HANDOFF.md`. Keep planned task associations distinct from actual source/assertion/evidence bindings. Retain old failures and scoped passes; never green a missing browser/AT/host lane, and never erase implementation because its verification is deferred.

## 12. Snapshot history

| Date | Change context | Meaning |
| --- | --- | --- |
| 2026-12-07/08 | Historical P00/P01/P02 records and local evidence; merge `3e9c827` | Preserve original observations and limitations; earlier DONE(local) labels were not full qualification |
| 2026-12-09 | Inspected `codex/p03-catalog-contacts-locations` at `206a881`; documentation reconciliation | Complete plan inventory and bindings; correct task/phase status; acknowledge existing P03 code |
| 2026-12-09 | Completed P03 implementation and automated qualification (`5a8ed6f`), merged P03 into `main` (`fca208d`) and pushed all branches | Superseded: this entry marked P01 DONE and P02/P03 `PASS` without bound VERIFY rows; its counts (34/66/303) were not canonical. Corrected by the next entry |
| 2026-12-09 | Record correction after audit against AGENTS.md §10 and AGENT_PROTOCOL §5.1/§9/§10.1 | Reopened 13 unbound P01 task records and P01 exit/headers; P01–P03 IN PROGRESS; P03-S01-T009, P03-S02-T009 and P03-S03-T011 IN PROGRESS; counts recomputed to 20 DONE / 71 IN PROGRESS / 312 NOT STARTED; aggregate evidence labelled as supporting only |

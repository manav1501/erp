# Phase 10 Cursor implementation plan

> Project — Stockroom Inventory and Warehouse ERP
>
> Prepared — 2026-12-09, Asia/Calcutta
>
> Coverage — 31 existing tasks across two sprints
>
> Operating mode — Development first

## 1. Assignment and workflow

When assigned to implement Phase 10, deliver canonical inventory and movement reads, a coherent dashboard with working drilldowns, four scoped report views and complete private Pro CSV downloads. The [phase plan](00_Phase_Plan.md) owns scope and exits. [Sprint 01](P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md) and [Sprint 02](P10-S02_Operational_Reports_Filters_and_CSV_Export.md) own task IDs, dependencies and AC/VERIFY. Use the [master plan](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [agent protocol](../AGENT_PROTOCOL.md), and [master execution prompt](../MASTER_EXECUTION_PROMPT.md) during authorized execution. Older authoring baselines are historical. This file is a handoff for a later Cursor assignment.

### Development-first mode

- Follow [AGENTS.md §3](../../../AGENTS.md) and the [Cursor development-first rule](../../../.cursor/rules/development-first.mdc). Implement compiled contracts, backend services and React consumers. Keep one active task and fix affected compile/type errors before advancing.
- Defer routine unit/integration/Playwright suites, import and performance matrices, evidence, AC/VERIFY closure and phase/D37/PROGRESS/HANDOFF reconciliation until explicitly enabled. Keep required unrun checks open. Missing browser, AT, spreadsheet import or host lanes leave qualification pending while dependency-ready code advances.
- Preserve runtime read, export admission and file-offer safeguards in §3. Consume only actual canonical source interfaces, and keep producer-dependent claims open when those services are missing. Implement the full local CSV pipeline before exposing real successful export or file-offer behavior. The deployed representation checks remain with P13.

### Future Git workflow

1. Inspect current status, worktree, log and integration revision. Start or resume `codex/p10-dashboard-inventory-reports` from the agreed baseline containing usable producers. Preserve unrelated and staged work.
2. Stage scoped changes and make a local Conventional Commit for each implemented task or tightly coupled slice, for example `feat(P10-S02-T006): prepare complete scoped Pro CSV exports`. Follow the [task-wise commits rule](../../../.cursor/rules/task-wise-commits.mdc). A code commit leaves deferred qualification open.
3. When applicable Phase 10 requirements and owning records support completion for the authorized scope, inspect integration, check out `main` and merge with a merge commit such as `git merge --no-ff codex/p10-dashboard-inventory-reports -m "merge(P10): dashboard inventory and reports"`. Report both tips and keep the branch unless asked to delete it. Remote pushes, PRs and deployment require separate assignment.

## 2. Starting snapshot and source reuse

On 2026-12-09 in `D:\POC\ERP`, the initial checkout was `codex/p03-catalog-contacts-locations` at `f5f95a2`. During authoring the checkout moved to `main` at `5e6f5a3` with unrelated staged files. Both Phase 10 sprint files exist. The inspected tree had inventory, purchasing and sales read source and an inventory router mount. Private Inventory, Movements and Reports were still represented by placeholder routes, and the Dashboard shell lacked the planned metrics. The API manifest and lockfile listed `csv-stringify` at `6.9.0`. Refresh the snapshot, actual installed dependency and composed producer status at startup.

| Capability | Existing source and producer locators |
| --- | --- |
| Inventory, known zero, scoped orders and contract outputs | [Inventory read service](../../../backend/src/modules/inventory/inventoryReadService.ts), [inventory routes](../../../backend/src/modules/inventory/inventoryRoutes.ts), [purchasing reads](../../../backend/src/modules/purchasing/purchasingReadRoutes.ts), [sales reads](../../../backend/src/modules/sales/salesReadRoutes.ts), [inventory contracts](../../../packages/contracts/src/inventory.ts) |
| Physical facts, installed definitions and bounded observation | [Balance model](../../../backend/src/modules/inventory/models/stockBalance.model.ts), [movement model](../../../backend/src/modules/inventory/models/stockMovement.model.ts), [checked primitives](../../../backend/src/infrastructure/database/checkedPrimitives.ts), [database setup](../../../backend/src/scripts/database/setupDatabase.ts), [workspace access](../../../backend/src/modules/workspaces/workspaceAccess.ts) |
| Scope, finite methods and existing plan authority | [HTTP access security](../../../backend/src/http/accessSecurity.ts), [API router](../../../backend/src/http/router.ts), [HTTP boundary](../../../backend/src/http/apiResponse.ts), [plan policy](../../../backend/src/modules/billing/billingPolicy.ts), [settings and plan routes](../../../backend/src/modules/workspaces/settingsRoutes.ts), [API manifest](../../../backend/package.json) |
| Shared private web | [App router](../../../frontend/src/app/router/AppRouter.tsx), [providers](../../../frontend/src/app/providers/AppProviders.tsx), [typed transport](../../../frontend/src/lib/api/accessApi.ts), [URL parser](../../../frontend/src/lib/query/readUrl.ts), [list hook](../../../frontend/src/lib/query/useReadList.ts), [server table](../../../frontend/src/components/tables/ServerTable.tsx) |

Start with `P10-S01-T001`. Compare [HANDOFF](../HANDOFF.md), [PROGRESS](../PROGRESS.md), [decisions](../DECISIONS_LOG.md), and [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) with current implementation and installed definitions. Complete S01 metrics consume P04 and actual P05-S02, P07-S02, P08-S02 and P09-S02 along with P02/P03 scope, timezone, master and plan capabilities. Assess the exact missing source when relevant, and continue supported independent contract/read work. S02 extends the same S01 read owners and uses the early guarded P02 plan path without waiting for P11 billing UI.

## 3. Contracts, gates and application surfaces

| Area | Owning specifications |
| --- | --- |
| Inventory, reports, exact views and field meanings | [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D23 §§3–12](../../23_Dashboard_Reports_and_CSV_Export_Spec.md), [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) |
| Source predicates and immutable effects | [D18](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D19](../../19_Sales_Orders_and_Reservations_Spec.md), [D20](../../20_Picking_and_Shipment_Confirmation_Spec.md), [D21](../../21_Inter_Warehouse_Transfers_Spec.md), [D22](../../22_Stock_Counts_and_Adjustments_Spec.md) |
| Scope, plans, demo and current access lifetimes | [D07](../../07_State_Management_Architecture.md), [D12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md), [D24](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D25](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) |
| UI, BSON, exact wire and observations | [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D29](../../29_Data_Model_Spec.md), [D30 §§2–5, 12, 14–15](../../30_API_Contract_Spec.md), [D31 §16](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) |
| Legal fixtures, qualification, edge and traceability | [D10](../../10_User_Journeys_and_Acceptance_Criteria.md), [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md), [D34](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [D36](../../36_Monitoring_Backup_and_Recovery.md), [D37](../../37_Requirements_Traceability_Matrix.md) |

- **Legal source oracle.** DEC-019/C32-01 is already reconciled in the owning source. Use D23 §12, D32 §16.1 and F34-09 with two genuinely open remainders `7+2=9`, separate completed and terminal histories, normal greedy reservations, and transit3 independent of availability. Runtime qualification is still open.
- **Coherent scoped read.** Use current private or exact fixed-demo context and bounded primary observation. Rows, full matching counts, summaries, time zone and required context for one response share one snapshot. A new page, refresh, drilldown or export is a new observation. Fail required read errors as unavailable/integrity. Report views and export preparation never change stock, business state, controls, permanent currency/use facts or accepted operations.
- **Export admission and output.** Private current Pro with origin/CSRF and exact `ExportInput(kind)` is required for new preparation. Use actual admission limits plus one preparation per workspace and per initial API process, with no queue. Collect the full filtered set in a fresh bounded observation, close snapshot/cursors, encode all bytes, then freshly resolve session/workspace/Pro immediately before success headers. Discard output if revoked or downgraded before that check. An admitted file can complete after later changes. Retain ownership of in-flight work and release resources when it settles. Enforce independent D34/D35 target/cleanup bounds for qualification.
- **Browser and later edge boundary.** Validate success, expected CSV media, declared uncompressed length, full bounded bytes and current lifetime before Blob/file offer. A download event does not show a saved or imported file. P13 owns actual provider/edge `V35-10` representation and `V35-13` workload. Keep fixed demo read projections finite and deny recognized CSV paths even with an owner cookie or sample Pro status.

| API under `/api/v1` | Private web |
| --- | --- |
| `GET /inventory`, `GET /movements`, `GET /movements/:id` | `/app/inventory`, `/app/movements`, `/app/movements/:movementId` |
| `GET /dashboard` | `/app` with W-only scope and real low-stock, receipt, sales and movement destinations |
| `GET /reports/current-inventory`, `/low-stock`, `/outstanding-purchases`, `/movements` within the report family | The four matching `/app/reports/<kind>` views and compatible-state `/app/reports` redirect |
| `POST /reports/:kind/export` for the four exact report slugs | Pro file preparation on the corresponding report view. Starter retains report reads and billing explanation. |

Export is a protected non-keyed read-preparation POST. `ExportInput(kind)={filters,sort,order}` carries only the corresponding normalized non-paginated report predicate. Reject page, pageSize, selection and column overrides and `Idempotency-Key`. Use exact D30 no-store, scope, query, method and safe Problem rules, including fixed-demo export denial for GET/HEAD/POST.

## 4. Sprint P10-S01 — Inventory, dashboard and drilldowns

Use the [S01 task blocks](P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md). Dependency lines retain the original procedure references during development-first deferral.

### P10-S01-T001 — Establish actual source and legal-oracle readiness

**Depends on** inspecting actual P04/P05-S02/P07-S02/P08-S02/P09-S02 and consumed P02/P03 capabilities.

Inspect real accepted source/stock/commitment/movement/transfer/count and closed-source facts, durable zero, scoped public readers, exact session/master/timezone and legitimate Pro setup. Confirm the corrected source oracle and separately identify F34-10 exact matching IDs, owned target, installed definitions, scripts, cleanup and actual later qualification lanes. Record the exact missing interface or next ready task.

### P10-S01-T002 — Exact shared read contracts

**Depends on** T001.

Integrate closed `InventoryQuery`, `MovementQuery`, `DashboardQuery` and `LowQuery` with exact W/B parents and exclusivity, literal trimmed NFC search up to 100 code points, finite repeated enums/sort/order and Day fields. Dashboard is W-only, defaults active and has no pagination. Keep exact finite inventory balance/warehouseZero/binZero identities/nulls, InventorySummary and warehouseContext, MovementSummary, LowRow/LowSummary and Dashboard shapes. Use checked safe output integers and scoped missing, wrong-parent, changed-filter and unavailable errors.

### P10-S01-T003 — Bounded scoped observation and collaborator ports

**Depends on** T002.

Extend the existing scoped read owner. Pass trusted current workspace/mode, same session and deadline through narrow public reader interfaces. Use a primary read-only bounded snapshot or equivalent single aggregate for coherent response fact sets. Execute sequential same-session work, with 5s DB and 8s client limits, finite projections and tracked driver/cursor settlement. Keep business data and controls unchanged. Use exact required-read failures and avoid cross-module raw model coupling.

### P10-S01-T004 — Canonical inventory, low stock and supply context

**Depends on** T003.

Honor active/archive/all and retained rows. Derive `warehouseZero` for eligible no persisted pair and `binZero` for explicit eligible absent bin, with exact null balance identity/revision. Preserve durable zeros and prevent duplicate warehouse/bin representations for a pair. Compute checked H/R/A, and low stock by active product/full warehouse `A<=threshold` before bin narrowing, including threshold0/A0. Expose purchase-only positive eligible incoming and separate inbound/outbound transit and once-counted workspace transit. Group inventory by product/unit with warehouseId null. Return full counts and only visible keys' full-filter totals and bounded visible warehouse context, each at most 100. Detect archived nonzero/integrity and required read failures. Supply common low projection to Dashboard/Reports.

### P10-S01-T005 — Recorded movement reads and affected-location dates

**Depends on** T003.

Read immutable nonzero physical contributions with recorded labels, source/leg/contribution, signed amount, actor/time/reason and scoped detail links. Use exact type/reference filters, affected location and postedAt/ID sorting with allowed order. Map local Day bounds under observed workspace timezone to inclusive start/exclusive next-day UTC and reject invalid or unresolved ranges. Full matching visible groups aggregate net change by product/unit/affected warehouse. Keep nonphysical events out and preserve legal archived history.

### P10-S01-T006 — One-observation dashboard

**Depends on** T004 and T005.

Resolve All active explicitly, including one or zero active warehouses, or an exact one currently active warehouse. Return `FILTER_CONTEXT_CHANGED` for stale archived selection and scoped missing for unknown/foreign. Compute distinct low product IDs across selected warehouses, distinct Issued/Partially Received POs with positive receivable lines, Confirmed/Picked SOs, and latest ten physical movements by affected location. Supply exact DTO and one observation. A required component failure makes the whole dashboard unavailable.

### P10-S01-T007 — Inventory and movement screens

**Depends on** T004 and T005.

Wire actual APIs and URL-owned applied filters/search/sort/page, IME-aware debounce/Enter, parent clearing and page reset, direct/reload/back behavior. Render H/R/A and units, durable/derived zero, separate supply/context and visible-group full-match caption. Display recorded signed movements, workspace event Days and authorized source links. Distinguish setup-empty, zero, no match, errors, offline and same-query stale data. Scope query keys and retire private callbacks, cache and state on access change.

### P10-S01-T008 — Dashboard UI and real destinations

**Depends on** T004, T006, T007.

Wire dashboard scope and actual observed cards. Build stable links to `/app/reports/low-stock`, `/app/receipts?view=receivable`, `/app/sales-orders?status=confirmed&status=picked`, `/app/movements` and safe source detail. Preserve supported warehouse context, reset page and use correct private/demo prefix. Implement early exact `LowQuery` endpoint and real low-stock view via the common T004 reader in the report owner. Validate actual receipt and SO destination adapters. Preserve distinct SKU versus pair and PO document versus line counts. Keep other report-family UI/export with S02.

### P10-S01-T009 — Snapshot, full-match, date and no-effect qualification, deferred

**Depends on** T004–T008.

When authorized, compare independent F34-09 normal source facts and F34-10 25+1 static JSON IDs, including dates, exclusions and stable ties. Interleave actual posting/master writes between internal reads to prove one bounded snapshot or unavailable. Verify visible full-match totals before pagination, context before bin narrowing, >100 possible keys, checked numbers and independent Kolkata/New York DST day boundaries. Compare business state and controls before/after reads and faults.

### P10-S01-T010 — Both-plan, demo and lifetime qualification, deferred

**Depends on** T007–T009.

When authorized, prove both-plan reads, exact foreign/wrong-parent/current-session and filter errors, safe sample read transforms/links and owner-cookie demo denial. Exercise obsolete access/filter responses, stale state and storage. Use lawful Pro transfer completion, clearance/archive and downgrade to test authorized retained history where actual producers are available. Keep full public sample and accepted transfer replay with their owning tasks.

### P10-S01-T011 — Workload, numeric bounds and cleanup, deferred

**Depends on** T004, T005, T006, T008, T009, T010.

When authorized, measure §6 representative W34-R inventory/dashboard/low/movement reads, scoped query plans, checked BSON/aggregate/JSON conversions and D30 rate/capacity boundaries. Use actual 5s/8s deadline and W34-F pool/cursor/settlement checks, with setup and pacing separately recorded. Change indexes only through the owner with actual measured justification.

### P10-S01-T012 — Actual route, browser and AT qualification, deferred

**Depends on** T007–T011.

When authorized, verify actual inventory/movement/dashboard and destination navigation on §6 lanes. Cover archived/invalid selector without broadening, reload/history, IME, exact filter/caption/group/unit context and truthful zero/error/stale states. Check keyboard, AT, focus and one status announcement using actual current screens.

### P10-S01-T013 — Composed dashboard and drilldown outcomes, deferred

**Depends on** T008–T012.

When authorized, trace normal inventory→dashboard→each destination against independent identifiers and quantities. Assert correct selected warehouse, known and durable zero, incoming/transit, archive/history, 26 static JSON results, and changed observations. Verify early low-stock is a usable real S01 endpoint/view. Keep all-report/CSV and later layers with their owners.

### P10-S01-T014 — Validate reusable reads and low-stock handoff, deferred

**Depends on** T013.

When authorized, validate actual strict scoped queries/DTOs, known-zero/read contexts, observation, limits and all four dashboard links. Hand S02 common normalized predicate/order/projections and early low-stock view for the remaining report family and complete matching export. Preserve exact local versus deployed export obligations. Real interfaces can be inspected before formal handoff qualification.

### P10-S01-T015 — Reconcile task evidence and records, deferred

**Depends on** T014.

When authorized, reconcile exact S01 requirements, results and artifacts through D37 and existing phase/progress/decisions/blockers/HANDOFF. Record actual revision, limits and next task. Preserve DEC-019 source resolution and separate runtime results. Keep both-sprint and later phase claims open.

## 5. Sprint P10-S02 — Four reports, filters and complete CSV

Use the [S02 task blocks](P10-S02_Operational_Reports_Filters_and_CSV_Export.md) and the same canonical S01 readers.

### P10-S02-T001 — Inspect actual read, entitlement and fixture readiness

**Depends on** inspecting actual S01 handoff/source and current P02/P03/normal stock source capabilities.

Verify canonical JSON observations, exact source contexts and usable low route, actual current owner/plan/CSRF/timezone, locked serializer/driver, checked secure targets and lawful downgrade fixture. Keep F34-09, exact 26 F34-10, serializer-only cases and W34 workloads distinct. Identify missing actual capability or import/browser lane and proceed with ready code.

### P10-S02-T002 — Exact report, export input and response contracts

**Depends on** T001.

Reuse S01 queries and add `OutstandingQuery` with q/warehouseId/supplierId/productId/expected Day and allowed sorts, excluding warehouseScope. Integrate all four finite DTOs, metadata and visible group rules. Export accepts only exact slugs and `{filters,sort,order}` with matching strict normalized filters, without pagination or arbitrary columns. Define exact bounded scalar/date/error/header/byte contracts and no-store/no-transform. Keep export outside posting keys, marker and ledger.

### P10-S02-T003 — Four canonical JSON queries

**Depends on** T002.

Reuse current inventory and low projection plus immutable movement history. Outstanding is one positive eligible line per Issued or Partially Received PO with ordered/received/closed/open and required recorded expected Day. Default unbounded dates include overdue. Treat missing/invalid persisted required dates as integrity errors. Preserve whole-warehouse low rules, distinct granularities and history labels. Share normalized filtering/order/projection before pagination and use one bounded coherent snapshot for exact rows/counts/visible full-match groups/context. Expose that same scoped reader to export rather than paging or cached response reuse.

### P10-S02-T004 — Report routes and applied state

**Depends on** T003.

Mount all four real views and current-inventory redirect with compatible validated state. Use validated URL, local unapplied search, IME/debounce/Enter, exact page resets and deliberate compatible filters on report switch. Render correct counts, units/group/warehouse context, time semantics, recorded labels and clear zero/empty/error/offline/stale states. Scope source links and retire old epoch state. Starter gets readable reports and reachable billing explanation, demo has no CSV, and actual Pro offer waits for T007.

### P10-S02-T005 — Fixed typed CSV encoding

**Depends on** T002 and T003.

Verify resolved `csv-stringify` and use fixed D23 §9 columns with observation/timezone first. Emit UTF-8 BOM, comma, double-quote escaping and CRLF, exact whole numerics/ISO UTC and Day, and empty optional cells. Protect text via validated column type, with ASCII/fullwidth dangerous prefixes, leading tab/CR/LF and prefixes after whitespace/control. Prepend one apostrophe to original dangerous text, retain `escape_formulas:true`, and avoid double prefixes or premature numeric stringification. Preserve numeric `-3` as numeric and text `-3` protected. Explain import-as-text for `000123` identifiers. Bound actual UTF-8 bytes including all expansion and validate header-only zero-match output. Private contact/credential/control fields stay excluded.

### P10-S02-T006 — Bounded complete private Pro preparation

**Depends on** T003 and T005.

Require current private Pro, exact origin/CSRF/schema and applicable rate admission. Acquire one permit per workspace and per initial API process, return `EXPORT_BUSY` with `Retry-After: 1` when busy and keep no queue. Collect at most 10,000 matching data rows with bounded 10,001st sentinel in a new primary snapshot under the same normalized filters/order. Enforce 5s read, 10s total preparation and 10,485,760 complete encoded bytes. Close read snapshot/cursors before final fresh session/workspace/Pro check. Only then emit `text/csv; charset=utf-8`, uncompressed exact `Content-Length`, safe ASCII `stockroom-<kind>-<UTC yyyyMMddTHHmmssZ>.csv`, no-store/no-transform and D30 report/correlation headers. Disable application CSV compression. Before headers return typed Problems without attachment. After headers abort on failure without appended JSON or partial success. Track prepare and delivery resources through real settlement on every completion/disconnect.

### P10-S02-T007 — Real browser export and full-file validation

**Depends on** T004 and T006.

Build request from applied report filters/order only, excluding page and temporary search. Show export-time observation, scope and pending/busy/limit/problem/aborted/offered states. Use current same-origin protected Fetch and 60s complete file budget. Validate status and expected media and read complete bounded bytes against declared uncompressed length and metadata before Blob/link. Keep current principal/workspace/mode/epoch/lifetime, abort/discard retired data and revoke URLs/release buffers. Use deliberate new observation on retry and local duplicate guard with no queue. Preserve known stock acceptance through report refresh failures.

### P10-S02-T008 — Four report oracles, exact 26 and observation qualification, deferred

**Depends on** T003, T004, T006, T007.

When authorized, independently verify legal F34-09 row sets, current versus recorded labels, F34-10 exact included 26 and exclusions, unchanged JSON 25+1 and complete exports from either page. Interleave real writes inside a response and between observations. Verify visible keys/full-filter groups, finite bounds, literal filters, expected Day inclusivity and event-day timezone/DST semantics. Actual new export can differ from viewed data when legitimate work intervenes.

### P10-S02-T009 — Independent CSV parsing, import and boundaries, deferred

**Depends on** T005–T008.

When authorized, use independent literal column arrays, parser and byte oracle including 0/1/25/26 rows, numeric negative, dangerous text, Unicode and leading-zero SKU. Distinguish normal domain-valid records from encoder-only control/CRLF vectors. Exercise actual supported spreadsheet import with app/version/locale/options. Verify 10,000 versus 10,001 and 10,485,760 versus +1 complete bytes, keeping guard-only vectors separate from legal endpoint maxima when needed. Local complete bytes leave P13 edge proof open.

### P10-S02-T010 — Permits, deadlines, failure and cleanup, deferred

**Depends on** T006–T009.

When authorized, test actual same-workspace and process-wide contention, per-workspace 3 exports/minute and bounded current admission windows/8,192-key store. Delay actual preparation, exercise pool/cursor/deadline/settlement and inject pre-header/read/encoding/checkpoint faults plus midbody disconnect. Verify no successful partial attachment, no business effects, covered permit/cursor/session/buffer/connection lifecycle and no early permit release while work continues.

### P10-S02-T011 — Final checkpoint, isolation and retired access, deferred

**Depends on** T004, T006, T007, T008, T009, T010.

When authorized, cover actual both-plan report reads, Starter and demo direct denials, all foreign/nested selector/count/file scope and exact current auth. Use a genuine Pro one-active/zero-unfinished fixture for downgrade before versus after final checkpoint and real access revocation. Before checkpoint loss discards prepared bytes, checkpoint-first may admit and fresh export denies. Verify retained recorded history after lawful location clearance/archive/downgrade and actual browser retired response/URL cleanup. Keep full public positive and transfer replay with their owners.

### P10-S02-T012 — Report/export workload, numeric and resource qualification, deferred

**Depends on** T003, T006, T007, T008, T009, T010, T011.

When authorized, measure all four representative JSON and full CSV paths under §6 workload and real rate windows. Record actual scoped plans, preparation/client latencies, encoded bytes, rows, resource and permit/cursor settlement. Exercise actual 5s/10s, 8s/60s and safe numeric/BSON/JSON/CSV/request limits at their owning layers. Keep local measurements distinct from V35-13 deployed workloads.

### P10-S02-T013 — Report/download browser and assistive qualification, deferred

**Depends on** T004, T007, T008, T009, T010, T011, T012.

When authorized, run §6 current real routes/AT lanes for all report kinds, state/filter/history and export states including Starter/sample, Pro, pending/busy/limits/problem/partial/retired. Independently inspect full declared media/bytes/rows alongside UI file-offer events. Verify due-date versus event-time cues, current group captions, keyboard/focus and URL/buffer cleanup.

### P10-S02-T014 — Reconcile full current report and CSV outcomes, deferred

**Depends on** T008–T013.

When authorized, trace filtered normal reports through export from either page to independent complete bytes and compare actual snapshots. Reconcile AS-013-C01–C07 and P10-V01–V26 with exact sources/tasks/results, preserving failed or unavailable current lanes. Distinguish local completed-file proof and the P13 actual edge boundary. Check exact shared readers/predicates and plan/scoped lifetimes before handoff.

### P10-S02-T015 — Downstream and deployed-edge handoff, deferred

**Depends on** T014.

When authorized, give P11 real entitlement/checkpoint/no-recall and finite demo report interfaces, support actual captures after ready sample, and give P12 exact current versus global branches. Record P13 V35-10 ordinary browser `Accept-Encoding` plus gzip/br/identity negotiation, raw representation/Content-Encoding/accurate uncompressed length/full bytes, boundary and disconnect, and V35-13 deployed W34-S/R/L/B/F measurements. If the selected target transforms delivery or misses bounds, reconcile the exact D35 target configuration before release. Local no-transform header or Fetch body length does not qualify production edge behavior.

### P10-S02-T016 — Reconcile traceability and resumable records, deferred

**Depends on** T015.

When authorized, reconcile `P10-EXIT-001`–`P10-EXIT-029`, both sprint AC/VERIFY and actual artifacts/D37/PROGRESS/HANDOFF/DEC/BLK. Preserve previous valid work, source C32-01 resolution and actual failures/gaps. Record exact revision, next dependency-ready consumer and outstanding target. M4 also needs P08/P09 outcomes. Actual edge, full sample, global/native-host/restore and release remain scoped obligations.

## 6. Build checks and retained qualification

- Confirm manifests/lockfile and scripts in [root package.json](../../../package.json). Build shared contracts before consumers. Use `pnpm run typecheck` and `pnpm run build` for affected integration, with scoped compile checks during development. Inspect mounted routes, runtime exports and task diffs before authorized commits.
- Keep S01-T009–T015 and S02-T008–T016 and all mixed-task qualification open until explicitly enabled. Use actual normal owned service fixtures and applicable format/lint, unit/component/API/real replica/Playwright and import procedures. F34-09 checks product P at A H12/R5/A7 and B H5/R1/A4, threshold5, threshold0 known-zero Z, two distinct low SKUs versus three low pairs, A card1/B card2, incoming9 and transit3. F34-10 is a separate static 26-ID case with exact exclusions, JSON 25+1 and CSV 26 from either page. Use independent expected results and keep event-day DST, expected Day and distinct source granularity explicit.
- Measure W34-R one-writer normal setup (30-minute setup cap, at most 100 lines/action) with 1,000 products, 2 warehouses, 10 bins, 9,500 balances, 9,600 default inventory rows, 9,680 movements and 745 accepted operations. Use current D34/D30 paced JSON 3 warmups/20 measured and CSV 1 warmup/20 measured with actual permit and 3/minute windows. Separate setup/pacing/explain/cold start from latency, record p50/p95/max/errors and measure actual resource cleanup. Keep W34-L boundaries and W34-F faults at their real layers.
- Cover stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit, applicable 320×800, 390×844, 768×1024, 1024×768 and 1440×900 with every changed screen at least 390 and 1440. Label touch emulation. Include actual keyboard and NVDA/Edge, contrast, 200% text/zoom, 320 CSS-pixel reflow, spacing, forced colors and reduced motion. Keep unavailable current lanes `NOT RUN`. Bind exact current results and later limits through [D37 §14](../../37_Requirements_Traceability_Matrix.md) and the [evidence guide](../Evidence/README.md) when enabled.

Stop at the Phase 10 boundary. Full billing/demo/captures, global verification and deployed representation/recovery remain with their assigned phases.

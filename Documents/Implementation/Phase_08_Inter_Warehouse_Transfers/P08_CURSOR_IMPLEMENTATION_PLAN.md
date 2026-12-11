# Phase 08 Cursor implementation plan

> Project — Stockroom Inventory and Warehouse ERP
>
> Prepared — 2026-12-09, Asia/Calcutta
>
> Coverage — 28 existing tasks across two sprints
>
> Operating mode — Development first

## 1. Assignment and workflow

When assigned to implement Phase 08, deliver Pro transfer Drafts with explicit manual source allocations, Draft-only cancellation, full dispatch, unavailable transit, full destination receipt, and immutable two-leg history. Reuse the canonical stock, plan and accepted-operation owners. The [phase plan](00_Phase_Plan.md) owns scope and exits. [Sprint 01](P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md) and [Sprint 02](P08-S02_In_Transit_Stock_and_Destination_Receiving.md) own atomic task IDs, dependencies and AC/VERIFY rows. Follow the [master plan](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [agent protocol](../AGENT_PROTOCOL.md), and [master execution prompt](../MASTER_EXECUTION_PROMPT.md) during authorized execution. Historical authoring snapshots and original schedule figures retain their original context. This file is a handoff for a later Cursor assignment.

### Development-first mode

- Apply [AGENTS.md §3](../../../AGENTS.md) and the [Cursor development-first rule](../../../.cursor/rules/development-first.mdc). Work through shared contracts, backend and React, with one active task. Fix affected compile/type failures and advance to dependency-ready code.
- Defer routine test suites, expanded verification matrices, evidence files, AC/VERIFY, phase exits and D37/PROGRESS/HANDOFF reconciliation until explicitly enabled. Keep missing required checks open. Unavailable browser, AT or host lanes leave qualification pending while code work proceeds.
- Preserve the product contract and dispatch gates in §3. Implement real API and UI consumers while holding live keyed forms behind applicable source-specific safety qualification. Continue settled independent work if the dispatch contract discrepancy or a producer is unresolved. Separate code delivery, runtime readiness and formal proof.

### Future Git workflow

1. Refresh status, worktree and log. Start or resume `codex/p08-inter-warehouse-transfers` from the agreed integration baseline with actual consumed P02–P04 capabilities. Preserve unrelated edits and untracked files.
2. Stage scoped files and create a local Conventional Commit per implemented atomic task or tightly coupled slice, for example `feat(P08-S02-T004): receive a full transfer into destination bins`. Follow the [task-wise commits rule](../../../.cursor/rules/task-wise-commits.mdc). Leave deferred acceptance open after code commits.
3. Once the applicable scope and owning records support authorized Phase 08 completion, inspect the integration state, check out `main` and merge with a merge commit such as `git merge --no-ff codex/p08-inter-warehouse-transfers -m "merge(P08): inter-warehouse transfers"`. Report both tips. Retain the phase branch unless asked to delete it. Remote pushes, PRs and deployment require separate assignment.

## 2. Starting snapshot and source reuse

On 2026-12-09, `D:\POC\ERP` was on `codex/p03-catalog-contacts-locations` at `a8735f1`, with local `main` at `3e9c827` and a pre-existing untracked local helper. Both P08 sprint files exist. The inspected transfer module held the persistence model, and the private Transfers route was a placeholder. The billing owner already exposed canonical unfinished-transfer observations and the workspace owner had plan control writes. Refresh this snapshot and verify the actual integration and installed constraints at startup.

| Capability | Existing owners and producer locators |
| --- | --- |
| Transfer/stock identity, persistence and installed definitions | [Transfer model](../../../backend/src/modules/transfers/models/transfer.model.ts), [balance model](../../../backend/src/modules/inventory/models/stockBalance.model.ts), [movement model](../../../backend/src/modules/inventory/models/stockMovement.model.ts), [accepted operation model](../../../backend/src/modules/inventory/models/postingOperation.model.ts), [model registry](../../../backend/src/infrastructure/database/registerModels.ts), [database setup](../../../backend/src/scripts/database/setupDatabase.ts) |
| Current scope, guarded Pro and unfinished-work policy | [Plan policy](../../../backend/src/modules/billing/billingPolicy.ts), [settings and plan routes](../../../backend/src/modules/workspaces/settingsRoutes.ts), [workspace controls](../../../backend/src/modules/workspaces/workspaceAccess.ts), [HTTP security](../../../backend/src/http/accessSecurity.ts), [router](../../../backend/src/http/router.ts), [API response boundary](../../../backend/src/http/apiResponse.ts) |
| Guarded stock, sessions and accepted recovery | [Core runner](../../../backend/src/infrastructure/database/transactionRunner.ts), [checked primitives](../../../backend/src/infrastructure/database/checkedPrimitives.ts), [reservation model](../../../backend/src/modules/inventory/models/reservation.model.ts), [P04 plan](../Phase_04_Inventory_Core_and_Stock_Integrity/P04_CURSOR_IMPLEMENTATION_PLAN.md). Verify actual P04-S02 source and caller interfaces. |
| Product/location eligibility, use and archive controls | [Product service](../../../backend/src/modules/products/productService.ts), [warehouse service](../../../backend/src/modules/warehouses/warehouseService.ts), [location archive](../../../backend/src/modules/warehouses/locationArchive.ts). Inspect active parents, original reviewed selections, unit-use and exact direct dependency queries. |
| Compiled contracts and shared private web | [Contract exports](../../../packages/contracts/src/index.ts), [app router](../../../frontend/src/app/router/AppRouter.tsx), [providers](../../../frontend/src/app/providers/AppProviders.tsx), [typed transport](../../../frontend/src/lib/api/accessApi.ts), [URL parser](../../../frontend/src/lib/query/readUrl.ts), [list hook](../../../frontend/src/lib/query/useReadList.ts), [server table](../../../frontend/src/components/tables/ServerTable.tsx), [selector](../../../frontend/src/components/forms/IdentitySelect.tsx), [review dialog](../../../frontend/src/components/ui/ReviewDialog.tsx), [outcome panel](../../../frontend/src/components/feedback/OperationOutcomePanel.tsx) |

Start with `P08-S01-T001`. Compare [handoff](../HANDOFF.md), [progress](../PROGRESS.md), [decisions](../DECISIONS_LOG.md), and [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) with current source and available producer evidence. Hard predecessors are P04-S02 and P03-S03. Verify the early guarded P02 plan service and lawful two-warehouse setup without waiting for P11 billing UI. Use authorized guarded opening or real intake as stock origin. Reserved-stock assertions need actual sales commitments from P06. Independent stock-without-reservations cases can proceed when their prerequisites are available. S02 consumes real S01 dispatch evidence and intact transit.

## 3. Contracts, gates and routes

| Area | Owning specifications |
| --- | --- |
| Transfers, stock semantics, location dependencies and plan usage | [D21 §§3–11](../../21_Inter_Warehouse_Transfers_Spec.md), [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D16](../../16_Warehouses_and_Bins_Spec.md), [D24](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md) |
| Exact persistence, wire, consistency and recovery | [D29 §§7, 10, 12–13, 15–16](../../29_Data_Model_Spec.md), [D30 §§2–6, 11, 13–15](../../30_API_Contract_Spec.md), [D31 §§4–8, 11, 14–16](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) |
| Current private authority and product/unit snapshots | [D12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md), [D14](../../14_Product_Catalog_Spec.md), [D19](../../19_Sales_Orders_and_Reservations_Spec.md) |
| Client state, UI and exact routes | [D07](../../07_State_Management_Architecture.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) |
| Independent assertions, downstream and traceability | [D10](../../10_User_Journeys_and_Acceptance_Criteria.md), [D23](../../23_Dashboard_Reports_and_CSV_Export_Spec.md), [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md), [D34](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [D36](../../36_Monitoring_Backup_and_Recovery.md), [D37](../../37_Requirements_Traceability_Matrix.md) |

- **Dispatch contract reconciliation.** P08-GATE-003 is open at this snapshot. D21 §6.1 describes stale detection against a reviewed balance revision. D30 dispatch takes `Expected` only and D31 §11 validates the entire saved allocation plan and authoritative current balances under CAS. D29 has no corresponding frozen review field. Resolve the observable guarantee in the owners under S01-T002 before dependent dispatch implementation. Retain the exact current contract unless the owning decision explicitly changes it. A current observation and in-transaction balance CAS do not bind a browser-reviewed balance revision. Independent Draft/read/cancel can proceed on their settled contracts.
- **Genuine plan and location controls.** Every genuinely new create/edit/cancel/dispatch/receive requires current Pro and participates in `planControlRevision` before applicable canonical usage/unfinished evaluation. Use real user/workspace and ordered master/balance controls through the same business session. Draft and In Transit are unfinished. Both warehouses, selected source bins and products retain applicable dependencies until the transfer finishes. Receipt validates current fixed-destination selected bins. Downgrade requires exactly one active warehouse and zero unfinished transfers. Current-authorized history and exact accepted replay remain available on Starter after lawful downgrade.
- **Whole two-leg transfer.** Dispatch uses manual selected-bin `A=H-R`, reduces source H, preserves R and establishes full unavailable transit from the accepted In Transit source. Receipt validates every dispatched line at full quantity, adds destination H, preserves source H and both sides' R, and ends transit. Derive transit from source state and accepted facts. Incomplete or damaged arrival stays In Transit pending investigation. Only Draft has cancellation.
- **Accepted commands and promotion.** `transfer.dispatch`, `transfer.receive`, and `transfer.cancel` require `Idempotency-Key` and use shared authorized preflight, mandatory same-session recheck, abort of provisional controls on a hit and fresh authorized primary-majority reconfirmation. Current Pro gates new work after accepted identity checks. Create/PATCH remain non-keyed. Qualify each real keyed consumer under SG-04 with actual source/API/lookup/replay/marker/storage/epoch/error/outcome before live dispatch. An owned composition can execute the real services to earn readiness when authorized. Verify independent D34/D35 target/app/database/run/worker/ports/installed definitions before mutable procedures, and reconcile and quiesce late work before exact cleanup.

| API under `/api/v1` | Private web |
| --- | --- |
| `GET/POST /transfers`, `GET/PATCH /transfers/:id` | `/app/transfers`, `/app/transfers/new`, `/app/transfers/:transferId`, `/app/transfers/:transferId/edit` |
| `POST /transfers/:id/cancel` with `Expected` | Draft consequence review on transfer detail |
| `POST /transfers/:id/dispatch` with `Expected` | `/app/transfers/:transferId/dispatch` |
| `POST /transfers/:id/receive` with `TransferReceiveInput` | `/app/transfers/:transferId/receive` |
| Existing `POST /operations/lookup`, `GET /operations/:operationId` | Protected source-bound lookup, recorded result and safe outcome/history links |

Apply D30 strict methods, DTOs, Problems and no-store behavior. Keyed success returns recorded `AcceptedOperation`. Fetch current source data separately. Lookup uses `{action, operationKey, sourceId}` without the key header and has bounded accepted/unresolved results under current authority. Keep demo projections finite and recognized mutation denials active even with an owner cookie. Transfer list/detail remain private readable after downgrade.

## 4. Sprint P08-S01 — Drafts, manual allocation and dispatch

Use the [S01 task blocks](P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md) and their actual external capabilities. Dependency lines retain the owning verification references. Verification deferral does not remove a runtime or promotion gate.

### P08-S01-T001 — Establish Pro, location and stock readiness

**Depends on** inspection of actual P04-S02, P03-S03, P02 and other consumed producers.

Verify current owner/session/CSRF, genuine guarded Starter→Pro, lawful two active distinct locations and scoped bins/products, same-client stock/CAS/source-effect/accepted runner and lookup. Inspect current manifests and owned target/teardown. Identify the real reservation producer needed for the R2 branch. Document an exact readiness or missing-capability map when record work is authorized.

### P08-S01-T002 — Reconcile the dispatch-review guarantee

**Depends on** T001.

Compare D21 §6.1, D29 saved facts, D30 `Expected` body and D31 §11 current availability/CAS. Resolve the exact observable promise in the owning contract and decision sources during authorized work. Keep source-revision stale and current selected-bin insufficiency distinct. Do not introduce a caller `balanceRevision`, token, endpoint or stored review to bridge the wording. If material product intent remains unresolved, identify the specific decision and affected dispatch branches and hold T006/T007. T003–T005 remain independent of this dispatch-only reconciliation. Review real owner consistency and run any applicable executable qualification only if enabled.

### P08-S01-T003 — Guarded manual Transfer Draft create and replace

**Depends on** T001.

Implement strict compiled `TransferCreate`, `TransferDraftReplace`, `Transfer` and list/query contracts and actual Pro POST/PATCH. Use genuine user/workspace/plan and sorted product/location/dependency/unit-use controls. Require distinct active same-workspace warehouses, 1–100 distinct product lines, explicit positive source-bin allocations with exact line sums and at most 200 allocations total. Require correct parent and unique bin per line. A bin may serve separate products. Create uses new/select, server IDs and exact assignments. Complete Draft replacement uses original revision, preserves same relationship IDs and assigns new ones for replacement product/bin. Clear incompatible selections when parents change. Permit valid plans above current A with nullable absent balance identity. Draft holds no stock and creates no reservation, transit, movement or accepted posting. Preserve no-op material revision/time rules and stale conflict.

### P08-S01-T004 — Manual Draft forms, transfer list and detail

**Depends on** T003.

Use finite `TransferQuery` q/status/product/source/destination/created Days, created-at descending with stable ID tie-break, 25 default/100 max and full matching metadata. Scope composite reads and distinguish empty from outage. Build list/detail/new/edit with stable client row correlation and real typed selections, manual lines/allocations and exact checked sums. Show planned quantity versus current observation and no stock hold. Preserve dirty inputs and original revision. Ordinary save uncertainty uses authorized current-state inspection without keyed replay or automatic duplicate create. Use real current access, loading, stale, field errors and route focus.

### P08-S01-T005 — Draft-only cancellation and retained source

**Depends on** T003 and T004.

Implement `transfer.cancel` with `Expected` and exact keyed current authority. For new work require Pro and original Draft revision with no accepted dispatch under genuine plan/master/source controls. Set Cancelled, stamp and revision, end unfinished classification and commit accepted evidence. Retain saved source/destination/line/bin facts with no H/R, transit, movement or lock effect. Build actual consequence dialog and qualify the source-specific cancellation API/lookup/marker/frozen intent/epoch/outcome before enabling. Keep refresh failure separate from known acceptance.

### P08-S01-T006 — Atomic full dispatch and unavailable transit

**Depends on** T002, T003, T005.

Use reconciled review contract, exact `Expected` and original key/source/body. For new dispatch recheck current Pro, Draft/revision and all active same-workspace product/unit/warehouse/source bin relationships under genuine controls. Resolve nullable saved balance IDs only to the real eligible selected tuple. Apply full grouped selected-bin A bounds. An absent/insufficient selected balance rejects the whole transfer. Conditionally reduce H without changing R and advance applicable freshness. Record one negative `transferDispatch` movement per source allocation with transfer source, transfer line, source allocation contribution, `dispatch` leg and destination counterpart. Freeze actual accepted source balance IDs and full facts, CAS to `inTransit` with stamp, preserve prior lock/use provenance and insert accepted evidence last. Derive unavailable transit from this same source. Do not add destination H or any substitute stock effect. Use stable IDs across allowed retries. T007 owns live promotion.

### P08-S01-T007 — Complete dispatch review and In Transit feedback

**Depends on** T004, T005, T006.

Show both warehouses, full saved source plan, every allocation, exact quantities and current H/R/A observation under T002's decided guarantee. Freeze original source revision, `Expected`, action key and scope/epoch. Use the §6 shared marker/outcome pattern with actual source/API and protected lookup before promotion. Clearly show full unavailable transit and preserve original reviewed input on stale or shortage. Record acceptance before scoped invalidation of transfer/source stock/movements/transit/plan/archive and implemented dashboard/report consumers. Keep known acceptance through refresh failure. Unknown uses original lookup and eligible original replay without automatic resend or physical rehandling.

### P08-S01-T008 — Plan, unfinished-work and master qualification, deferred

**Depends on** T003, T005, T006.

When authorized, prove actual guarded Pro and genuine plan control on each writer with canonical usage. Cover Draft/In Transit unfinished, Cancelled finished, both warehouse and direct source-bin/product protection, legal Draft creation versus destination archive orderings, and active-warehouse plus unfinished downgrade reasons. Test unfinished-only and Starter-with-unfinished as explicitly labeled policy/anomaly branches. For S01 history, use a lawful zero-stock Draft, cancel it, archive eligible empty source location, then downgrade at one-active/zero-unfinished and replay exact original cancellation. Preserve normal unit-use and currency provenance.

### P08-S01-T009 — Dispatch faults, stock floors and races, deferred

**Depends on** T005–T008.

When authorized, prove definite rollback after applicable real controls/balance/source/movement/acceptance writes. Race same/fresh-key dispatch, Draft dispatch versus cancel and normal stock/reservation contention at the selected last available unit. Check both legal orderings and real overlap using separate sessions, pre-fence barriers and D34 repeats. Use actual normal reservations for the R2 branch. Assert complete loser rollback, unchanged R, and intact prior stock/use history.

### P08-S01-T010 — Dispatch and cancel recovery, deferred

**Depends on** T005–T009.

When authorized, exercise normal original-key replay, changed source/body/revision conflicts, preflight gap and gated recheck/fresh-majority reconfirmation. Cover definite-body retry versus possible commit, lost response, late settlement, marker capacity/privacy, reload with body loss, exact explicit replay, no queue, current scope retirement and acceptance before refresh. Verify ordinary save uncertainty separately. Actual dispatch replay after Received and lawful downgrade belongs to S02.

### P08-S01-T011 — Scope, Pro and fixed-demo denial, deferred

**Depends on** T003, T004, T005, T006, T007, T008.

When authorized, test owner/session/origin/CSRF, strict ingress/methods, scoped/foreign/wrong-parent relationships and current-authorized key lookup. Verify Pro positives and all direct new Starter denials without impossible positive two-warehouse Starter fixtures. Verify fixed-demo projection and mutation denial even with owner cookie. Exercise access retirement and lawful admission/archive orderings using canonical controls.

### P08-S01-T012 — Current UI, coherent reads and conservation, deferred

**Depends on** T004–T011.

When authorized, assert independent no-effect Draft/cancel and real dispatch H/R/transit and exact links using §6 oracles. Measure finite query/index/deadline workload, full counts and coherent source/transit observation with interleaved posting. Use the §6 current UI and AT lanes for the full manual editor/dispatch/cancel/In Transit paths, including complete bounded review, errors, unknown and accepted-refresh-failed. Preserve the actual received/downgrade and two-leg cases for S02.

### P08-S01-T013 — Validate actual dispatch and unfinished-work handoff, deferred

**Depends on** T008–T012.

When authorized, verify T002 resolution and actual frozen source/line/allocation/balance, source revision, negative leg, stamp, result and unfinished facts. Give S02 existing guard/recovery interfaces and the exact full-receipt contract, with no re-dispatch or old source balance fence. Keep first destination row, positive effect, terminal history and real receipt/downgrade proof open. Actual code interfaces can be inspected during development while formal handoff waits.

### P08-S01-T014 — Reconcile S01 acceptance and records, deferred

**Depends on** T013.

When authorized, reconcile exact S01 AC/VERIFY, sanitized D37 evidence and phase/PROGRESS/decision/blocker/HANDOFF records. Capture actual revision, contract resolution, resource or unresolved intent, and next dependency-ready S02 action. Keep Phase 08 and M4 open until their applicable additional outcomes are earned.

## 5. Sprint P08-S02 — Transit, full receipt and two-leg history

Use the [S02 task blocks](P08-S02_In_Transit_Stock_and_Destination_Receiving.md) and real S01 producers for data-backed work.

### P08-S02-T001 — Establish dispatch and destination intake readiness

**Depends on** inspection of actual S01 dispatch and consumed P02–P04 stock/current authority capabilities.

Verify the owning dispatch resolution from `P08-S01-T002`, actual guarded Pro, intact normal accepted negative leg/In Transit source, current revision/full frozen quantities and accepted source identity. Inspect canonical guarded intake/first row, own R invariants, scope/CSRF, plan/location controls and exact owned fixtures. Identify actual reservations for source/destination R assertions. Continue code work supported by real interfaces while formal qualification waits.

### P08-S02-T002 — Exact complete receipt and terminal contracts

**Depends on** T001.

Implement closed `TransferReceiveInput=Expected+{lines}`. Require every dispatched `transferLineId` exactly once with positive placements `{bin:BinSelect,quantity}` summing to its full line, distinct destination bin per line and at most 200 placements total. Keep form row keys temporary and generate stable destination placement IDs server-side. Map exact bounds, source state, nullable stamps, frozen history and checked wire/BSON fields. Verify canonical tuple, operation/action-source, independent movement contribution, reference/seed/read constraints through existing owners.

### P08-S02-T003 — Unavailable transit and fixed-destination review reads

**Depends on** T002.

Read actual accepted dispatch and full per-line transit from scoped frozen source and negative legs. Use normal finite query/status and coherent list/detail contracts. Keep both sites' unavailable transit separate from H/R/A, and retain it after unrelated source activity. Read active reviewed `BinSelect` only under the fixed same-workspace destination. Show incomplete/damaged arrivals as unresolved In Transit and required-read failure as unavailable. Leave history compatible with Received without materializing transit or assuming destination bins.

### P08-S02-T004 — Atomic full destination receipt and canonical intake

**Depends on** T002 and T003.

Implement `transfer.receive` with original reviewed input, stable placement/movement/operation IDs, current authority and mandatory accepted ordering. For new work require Pro, original In Transit revision, intact accepted dispatch and complete full placed quantities. Verify current destination bin metadata revisions and active parent. Under genuine same-session controls, resolve/create the canonical balance tuple and apply checked grouped positive H and applicable freshness while preserving R and prior firstUse. Use current destination stock context. Do not re-run source A or deduct source again. Save full placements, one positive `transferReceipt` movement per placement with transfer source/line, placement contribution, `transferReceipt` leg and source warehouse counterpart. CAS to Received with stamp, end unfinished classification and insert accepted evidence last. Any definite receipt failure leaves prior dispatch and transit intact. Return recorded acceptance only after known commit.

### P08-S02-T005 — Full placement review and safe receipt form

**Depends on** T003 and T004.

Build actual receive route with every dispatched line, fixed warehouse, explicit active destination selections and complete quantities. Permit split or consolidated placements within each full line and aggregate bounds. Keep original source/bin revisions and deliberate review through refetch. Use visible field/summary errors and the §6 marker/outcome integration. Qualify normal API/accepted result/lookup/replay/security/error/unknown before enabling. After acceptance refresh current transfer/transit/inventory/movement/plan/archive and implemented reporting contexts. Preserve safe Close/Escape, no queued posting and read-only recovery when original body is lost.

### P08-S02-T006 — Immutable two-leg history and current consumers

**Depends on** T003–T005.

Integrate actual normal dispatch→receipt, independent source allocations and destination placements, negative/positive leg evidence, stamps and accepted/current links. Preserve recorded source/destination/product/unit/bin/actor/time and separate live labels. Received exits In Transit and shows zero unresolved transit. Refresh actual scoped readers with accepted-first ordering. Original accepted dispatch after receipt remains historical and leaves current Received intact. Verify real normal history after allowed metadata changes when enabled.

### P08-S02-T007 — Receipt atomic faults and one-time intake races, deferred

**Depends on** T004–T006.

When authorized, fault after applicable real controls/first-row/H/source/placement/movement/acceptance writes and compare full receipt rollback against the intact dispatch. Race same/fresh-key receipt and legal concurrent first intake from distinct sources into one initially absent tuple. Use genuine controls, separate sessions, both legal orderings and ten fresh critical overlaps before the exclusive gate. Assert one accepted intake per transfer, one durable tuple for shared intake, preserved firstUse and full legal summed effects.

### P08-S02-T008 — Finishing, archive and lawful downgrade, deferred

**Depends on** T004–T007.

When authorized, use a legal Pro transfer with source5/R0 and destination0. Dispatch to source0/transit5 and prove required archive remains blocked. Full receipt ends transit and unfinished. With other stock/work and child constraints clear, archive eligible empty source bins then warehouse. At one active destination and zero unfinished downgrade through the real guarded service. Verify retained two-leg history and original exact dispatch/receipt replay on Starter with no effect, direct fresh denial, and no invented one-active normal unfinished transfer. Check zero-active and other applicable blocker branches separately.

### P08-S02-T009 — Receipt and historical replay recovery, deferred

**Depends on** T004–T008.

When authorized, verify actual original old-revision/old-key replay after receipt and legal downgrade, changed source/revision/ordered placements/bin or quantity key conflict, mandatory recheck/fresh reconfirm and no replay writes. Exercise real ambiguity, response loss, late ownership and unavailable evidence. Qualify marker/lookup/body loss/exact replay, fresh-key denial, old-epoch isolation and acceptance surviving refresh failure. Keep uncertain physical handling in investigation.

### P08-S02-T010 — Receipt scope, current Pro and demo privacy, deferred

**Depends on** T003, T004, T005, T006, T008, T009.

When authorized, verify strict closed payload, source/line/placement/bin/parent and scoped error/result joins, current session/origin/CSRF, current new-action Pro and preserved historical access on Starter. Exercise lawful control contention, direct demo mutation denial with valid owner cookie, wrong-parent same-code bins and retired access callbacks. Keep full published demo and actual host qualification with their owners.

### P08-S02-T011 — Receipt and two-leg UI matrix, deferred

**Depends on** T003, T005, T006, T008, T009, T010.

When authorized, use §6 current lanes with real full/split/consolidated placements and complete history. Cover invalid/partial/damaged arrival, stale/dirty/unknown/error/accepted-refresh-failed and normal downgraded read. Verify full bounded keyboard/AT review, reachable close, field errors, one announcement and truthful physical reconciliation guidance.

### P08-S02-T012 — Complete conservation, canonical identity and coherent reads, deferred

**Depends on** T006–T010.

When authorized, prove §6 full source/destination/transit oracle, grouped signed movements and active R under a coherent observation. Include distinct lawful existing destination R, absent first tuple, later legitimate destination H changes with unchanged bin metadata, source zero or later source activity and split/consolidated multi-product placements. Measure exact query/index/deadline and finite counts/detail at representative workload with interleaved posting. Keep failure unavailable and preserve independent firstUse and provenance checks.

### P08-S02-T013 — Validate both sprints and downstream interfaces, deferred

**Depends on** T007–T012.

When authorized, verify concrete transfer plan/controls, one-time two-leg effects, result/history, lawful downgrade and current scope and qualification. Hand P09 actual freshness/reservation/concurrent stock facts and P10 actual transit/inventory/report context alongside its P05/P07/P09 prerequisites. Hand P11/P12 normal service/seed/projection/global conservation and P13 operational reconciliation and late-work boundaries with exact limits.

### P08-S02-T014 — Reconcile phase exits and resumable records, deferred

**Depends on** T013.

When authorized, reconcile `P08-EXIT-001`–`P08-EXIT-022`, actual both-sprint requirements/results, sanitized D37 bindings and current PROGRESS/HANDOFF/decision/blocker records. Preserve failure history, unknown work, exact current limitations and next dependency-ready task. Full M4 also depends on the applicable P09/P10 contributions. Later seed/report/global/native-host/restore and release remain under their owners.

## 6. Build checks and retained qualification

- Confirm actual Node/pnpm, lockfile and scripts in [root package.json](../../../package.json). Build shared contracts before backend/web consumers. Use `pnpm run typecheck` and `pnpm run build` for affected integration, with narrower compile checks during development. Review mounted API and private route composition and scoped diffs before task commits.
- Reuse P04 route-lived coordination for all three keyed forms. Write the exact closed minimal `stockroom.operations.v1` marker before Fetch, with 20 unresolved per tab and 2 KiB UTF-8 per marker. Keep quantities, full placements/allocations and original body in authorized memory only. Use `retry:false`, `networkMode:always`, pre-Fetch offline check, local duplicate guard and no queue. Use at most four scheduled read-only lookups at 1/2/4/8 seconds respecting `Retry-After`. Only explicit replay with the exact surviving original body/key/current authority is eligible. Missing evidence or a later denial leaves original uncertainty open. Track late driver work and preserve D31 time/retry bounds, with no new body after possible commit dispatch.
- Retain S01-T008–T014 and S02-T007–T014, plus mixed-task procedure portions and live promotion gates. When authorized, run relevant format/lint, unit/component/API/replica and Playwright checks. For the independent transfer oracle, source12/R2 and destination3 start at total15. Dispatch5 yields source7/R2/A5, destination3 and transit5. Full receive yields source7/R2/A5, destination8 and transit0. Replay has no additional effect. Verify alternative Draft cancellation and a separate destination-R branch. Use actual P06 commitments for R2. Compare complete signed effects and active reservation totals per product in a coherent snapshot.
- Apply required stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit, applicable 320×800, 390×844, 768×1024, 1024×768 and 1440×900 with each changed screen at least 390 and 1440. Label touch emulation. Include actual keyboard and NVDA/Edge, contrast, 200% text/zoom, 320 CSS-pixel reflow, spacing, forced colors and reduced motion. Leave missing required branches `NOT RUN`. Bind actual qualified layers and procedure results through [D37 §14](../../37_Requirements_Traceability_Matrix.md) and [evidence guide](../Evidence/README.md) when enabled.

Stop at Phase 08. Counts, final reports/CSV, full sample/publication and integrated operational or deployed work remain with their assigned phases.

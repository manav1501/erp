# Phase 06 Cursor implementation plan

**Current execution contract (DEC-023):** This guide is implementation scope only. P00–P13 DONE means complete buildable implementation and brief progress/handoff updates; continue without asking to run deferred checks. All test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation in the older guide below are routed to [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md) through the [migration index](../Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). Source task records/protocol own current completion rules. Preserve required production behavior.

> Project — Stockroom Inventory and Warehouse ERP
>
> Prepared — 2026-12-09, Asia/Calcutta
>
> Coverage — 26 existing tasks across two sprints
>
> Operating mode — Development first


**Current resume authority (2026-12-09):** read [HANDOFF](../HANDOFF.md), [PROGRESS](../PROGRESS.md) and the canonical task state before acting. Historical branch/HEAD/task-start instructions in this prompt are superseded by those records. P01/P02 source exists with qualification open; P03 already has partial catalog/contact/location API/UI code on the existing P03 branch. Do not restart P02 or scaffold P03 from an old checkpoint. This prompt owns no task status, verification pass or automatic phase merge.

## 1. Assignment and workflow

When assigned to implement Phase 06, deliver private sales Drafts, recorded order detail and events, server allocation preview, whole-order confirmation with owned reservations, and eligible Draft/Confirmed cancellation. The [phase plan](00_Phase_Plan.md) owns scope and exits. [Sprint 01](P06-S01_Sales_Order_Drafts_and_Confirmation.md) and [Sprint 02](P06-S02_Bin_Reservations_Shortages_and_Cancellation.md) own the task IDs, dependencies and AC/VERIFY rows. Use the [master plan](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [agent protocol](../AGENT_PROTOCOL.md), and [master execution prompt](../MASTER_EXECUTION_PROMPT.md) for future authorized execution. Historical snapshots in those files describe their original context. This handoff is planning material for a future Cursor assignment.

### Development-first mode

- Apply [AGENTS.md §3](../../../AGENTS.md) and the [Cursor development-first rule](../../../.cursor/rules/development-first.mdc). Implement through compiled contracts, backend persistence and API, and React. Keep one active task. Fix affected compile/type failures and continue dependency-ready development.
- Defer routine suite runs, browser/AT matrices, evidence authoring, AC/VERIFY closure and phase/D37/PROGRESS/HANDOFF reconciliation until explicitly re-enabled. Keep missing or unrun checks open. Unavailable qualification lanes leave acceptance pending while code work proceeds.
- Keep the actual source, transaction and browser-dispatch gates in §3. Develop the application and its normal API integration while qualification is pending. Hold each live keyed browser dispatch until the source-specific required safety procedure passes. Preserve the distinction between implementation, fixture readiness and formal qualification in the owning tasks.

### Future Git workflow

1. Inspect status, worktree, log and current source. Use `codex/p06-sales-reservations` from the agreed integration revision containing the actual consumed P01–P04 producers. Inspect an existing phase branch before resuming it. Preserve unrelated edits and untracked files.
2. Stage scoped changes and make local Conventional Commits per finished code task or tightly coupled slice, for example `feat(P06-S02-T004): reserve the reviewed sales allocation`. Follow the [task-wise commits rule](../../../.cursor/rules/task-wise-commits.mdc). A code commit leaves deferred AC/VERIFY entries open.
3. When the applicable phase requirements and owning records support authorized Phase 06 completion, inspect integration state, check out `main` and make a merge commit such as `git merge --no-ff codex/p06-sales-reservations -m "merge(P06): sales orders and reservations"`. Report both tips and retain the branch. Remote pushes, PRs, and deployment require a separate assignment.

## 2. Starting snapshot and source reuse

On 2026-12-09, `D:\POC\ERP` was on `codex/p03-catalog-contacts-locations` at `206a881`, with local `main` at `3e9c827` and pre-existing untracked files. Both P06 sprints exist. The inspected Sales module held persistence models and the private sales-orders route was a placeholder. The inspected Inventory and Purchasing modules held models. P03 contact source was present. Refresh Git and inspect actual compiled/routed producer capability before selecting the phase baseline.

| Capability | Existing owners and implementation entry points |
| --- | --- |
| Sales and installed definitions | [Sales order model](../../../backend/src/modules/sales/models/salesOrder.model.ts), [sales event model](../../../backend/src/modules/sales/models/salesOrderEvent.model.ts), [model registry](../../../backend/src/infrastructure/database/registerModels.ts), [database setup](../../../backend/src/scripts/database/setupDatabase.ts) |
| Inventory, control and accepted evidence | [Balance model](../../../backend/src/modules/inventory/models/stockBalance.model.ts), [reservation model](../../../backend/src/modules/inventory/models/reservation.model.ts), [accepted operation model](../../../backend/src/modules/inventory/models/postingOperation.model.ts), [Core runner](../../../backend/src/infrastructure/database/transactionRunner.ts), [checked primitives](../../../backend/src/infrastructure/database/checkedPrimitives.ts). Confirm the actual P04 coordinator, kernel, lookup and client recovery through the [P04 Cursor plan](../Phase_04_Inventory_Core_and_Stock_Integrity/P04_CURSOR_IMPLEMENTATION_PLAN.md) and implementation. |
| Authority, scope and currency | [HTTP security](../../../backend/src/http/accessSecurity.ts), [workspace access](../../../backend/src/modules/workspaces/workspaceAccess.ts), [router](../../../backend/src/http/router.ts), [API response boundary](../../../backend/src/http/apiResponse.ts) |
| Customer/address and other master ownership | [Contact service](../../../backend/src/modules/contacts/contactService.ts), [address book](../../../backend/src/modules/contacts/addressBook.ts), [product model](../../../backend/src/modules/products/models/product.model.ts), [warehouse model](../../../backend/src/modules/warehouses/models/warehouse.model.ts), [bin model](../../../backend/src/modules/warehouses/models/bin.model.ts). Inspect actual select/retain and grouped use, parent and archive control producers. |
| Wire exports and private app conventions | [Contract exports](../../../packages/contracts/src/index.ts), [scalar codecs](../../../packages/contracts/src/common/scalars.ts), [app router](../../../frontend/src/app/router/AppRouter.tsx), [providers](../../../frontend/src/app/providers/AppProviders.tsx), [transport](../../../frontend/src/lib/api/accessApi.ts), [list hook](../../../frontend/src/lib/query/useReadList.ts), [server table](../../../frontend/src/components/tables/ServerTable.tsx), [identity selector](../../../frontend/src/components/forms/IdentitySelect.tsx), [dirty baseline](../../../frontend/src/components/forms/dirtyBaseline.ts), [review dialog](../../../frontend/src/components/ui/ReviewDialog.tsx), [outcome panel](../../../frontend/src/components/feedback/OperationOutcomePanel.tsx) |

Start with `P06-S01-T001`. Compare the [handoff](../HANDOFF.md), [progress](../PROGRESS.md), [decisions](../DECISIONS_LOG.md), and [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) with actual code. Verify P04-S02 and P03-S02 as hard producers and the relevant P01/P02/P03 scalar, master, auth and controls capabilities. Identify missing interfaces by owning task and affected consumer. Legitimate positive stock can come from verified P04 opening or actual P05 receipts. P05 is an optional stock origin for Phase 06. S02 data-backed work consumes actual S01 Drafts and saved facts.

## 3. Contracts, gates and routes

| Area | Owning specifications |
| --- | --- |
| Sales Draft, allocation, confirmation, cancellation and P07 boundary | [D19 §§3–11](../../19_Sales_Orders_and_Reservations_Spec.md), [D20](../../20_Picking_and_Shipment_Confirmation_Spec.md), [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md) |
| Persistence, wire, transaction and replay | [D29 §§2–5, 7.2, 9, 13, 15–16](../../29_Data_Model_Spec.md), [D30 §§2–6, 10, 13–15](../../30_API_Contract_Spec.md), [D31 §§4–8, 10, 14–16](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) |
| Current authority, masters and plans | [D12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md), [D14](../../14_Product_Catalog_Spec.md), [D15](../../15_Suppliers_and_Customers_Spec.md), [D16](../../16_Warehouses_and_Bins_Spec.md), [D24](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md) |
| Client state, design and exact URLs | [D07](../../07_State_Management_Architecture.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) |
| Acceptance, fixtures, target ownership, operations and traceability | [D02](../../02_Features_and_Requirements.md), [D10](../../10_User_Journeys_and_Acceptance_Criteria.md), [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md), [D34](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [D36](../../36_Monitoring_Backup_and_Recovery.md), [D37](../../37_Requirements_Traceability_Matrix.md) |

- **Authority and source admission.** Use current private workspace authority on Starter and Pro, and current origin/CSRF on writes. Use the one business client's genuine ordered controls for mutating source, masters and inventory. Before mutable procedures, establish independent D34/D35 ownership of the synthetic app, DB, topology, run/worker, ports, installed definitions and exact cleanup capability. Use normal Draft, opening or receipt services to establish data. Reconcile and quiesce uncertain work before cleanup.
- **Whole-order confirmation.** Discover the full eligible balance universe in the one fulfillment warehouse. Use `available = onHand - reserved`. Take stock greedily by immutable canonical bin code ascending and stable bin ID. Read absence under a successful observation as no candidate stock. Propagate unreadable or inconsistent data as failure. Recompute in the confirmation transaction after current controls, covering every applicable writer to the candidate predicate. Evaluate all lines before effects. Distinguish actual shortage, sufficient but changed reviewed plan/freshness, and a required plan over 200 allocations.
- **Accepted operations and SG-04.** `sales.confirm` and `sales.cancel` use `Idempotency-Key`. Ordinary saves and protected lookup forbid it. Scope accepted preflight by workspace/action/key and original intent. On an in-transaction evidence hit, abort provisional controls and freshly reconfirm via current-authorized primary majority before replay. Keep accepted historical status/revision separate from the current SO. Each form needs actual source/API/lookup/replay/marker/frozen-input/epoch/error/result integration and its safety procedure before live dispatch. Missing evidence leaves possible dispatch unresolved.
- **P07 gate.** Hand off frozen source and exact own commitments to the same sales cancellation owner. P07 supplies actual pick/pick-list, complete original-bin physical-return acknowledgement and Picked cancellation before enabling Mark picked. Shipment is a later full consumption of that same committed set.

| API under `/api/v1` | Private web routes |
| --- | --- |
| `GET/POST /sales-orders`, `GET/PATCH /sales-orders/:id` | `/app/sales-orders`, `/app/sales-orders/new`, `/app/sales-orders/:salesOrderId`, `/app/sales-orders/:salesOrderId/edit` |
| `GET /sales-orders/:id/events` | Independently paginated order detail timeline |
| `GET /sales-orders/:id/confirmation-preview`, `POST /sales-orders/:id/confirm` | `/app/sales-orders/:salesOrderId/confirm` with saved-source entry in S01 and actual preview/review in S02 |
| `POST /sales-orders/:id/cancel` | `/app/sales-orders/:salesOrderId/cancel` for eligible Draft and Confirmed orders |
| Existing `POST /operations/lookup`, `GET /operations/:operationId` | Current-authorized accepted lookup, source and outcome history through existing UI owners |

Use exact D30 allowlisted query/body, method/header/no-store, scoped error and response rules. Keep recognized demo mutation denials enforced on the API. No new action routes are needed for reservation edits, ad hoc release or repair.

## 4. Sprint P06-S01 — Sales Drafts and confirmation entry

Apply the [S01 task blocks](P06-S01_Sales_Order_Drafts_and_Confirmation.md). Dependency lines retain the owning verification references. Build downstream code against available upstream implementation while applicable actions and acceptance remain gated.

### P06-S01-T001 — Inspect actual producers and owned context

**Depends on** actual P04-S02, P03-S02 and consumed P01/P02/P03 producer capabilities.

Verify actual supplier/customer family boundaries, reviewed customer addresses, product/location eligibility and sorted controls, unit/currency guards, same-client Core runner, current session/CSRF and scoped providers. Inspect real installed definitions, public contracts, lockfiles and current scripts. Identify exact gaps and the independently owned data context before mutable procedures. Keep S01 scope on Draft, events and entry.

### P06-S01-T002 — Exact order, event and entry contracts

**Depends on** T001.

Align canonical D29 SO storage, its five states, nullable saved shipping, reviewed line snapshots and allocation/action stamps. Use the exact `SO-` HumanRef from `_id`. Implement strict `SOCreate`, complete `SODraftReplace`, new/existing IDs and select/retain unions, `Expected`, exact Long/bigint and wire rules, and decoded duplicate member handling. Limit to 1–100 unique products and line IDs with positive whole quantities and nonnegative minor prices. Map `SO`, `SourceRow`, `Event` and assignments explicitly. Define Draft events with matching source revision, `draftCreated`/`draftUpdated`, null operation/shipment, effect `none`, and empty allocation and acknowledgement arrays. Check `uq_sales_events_revision` and the exact partial `uq_sales_events_operation`. Define `ConfirmationPreview`, `ConfirmInput` and `CancelSalesInput` types for S02 without mounting future success responses.

### P06-S01-T003 — Atomic normal Draft creation

**Depends on** T002.

Implement protected ordinary `POST /sales-orders`. Use genuine user/workspace/currency and sorted current master controls in one session. Validate active same-workspace customer, warehouse and distinct products, required ship Day, configured currency and reviewed prices. Creation requires new IDs and select modes. Accept explicitly null shipping or reviewed same-customer address. Establish grouped unit-use and monetary-data guards even with zero price, keeping existing permanent currency provenance intact. Write source and its `draftCreated` event atomically. Return 201 with Location and assignments. Leave H/R, reservations, confirmation, movements and keyed operation evidence untouched.

### P06-S01-T004 — Complete Draft replacement and material events

**Depends on** T002 and T003.

Implement Draft-only PATCH with original `expectedRevision` and complete replacement. Use union of old/retained/new/removed reference controls. Keep same-product row IDs across reorder or quantity/price edit, issue new IDs on product replacement and reject reused/foreign IDs. Retain reviewed same-source snapshots and exact saved price after catalog defaults change. Refresh only through explicit reviewed selections. Changing customer clears incompatible saved destination. Material edit advances revision/time once and appends `draftUpdated` atomically. Fresh unchanged save uses `changed:false` with no material event. Stale equal values still conflict. Ordinary response loss uses authorized current inspection without automatic recreate or durable posting replay.

### P06-S01-T005 — Scoped lists, detail, events and source readers

**Depends on** T002–T004.

Implement private scoped list/detail and `GET /sales-orders/:id/events`. Use canonical `SOQuery` q/status/customer/warehouse/ship Day, ship-date ascending default and stable ID tie-break. Use `EventQuery` pagination and created-at order (ascending by default) independently. Keep full counts and bounded coherent DTOs, recorded shipping/price/unit/location facts and safe scope/read errors. Provide narrow trusted same-context source revision, saved facts, nonterminal dependency and lookup ports. Feed actual customer/archive consumers. Await S02 for live allocation/commitment history.

### P06-S01-T006 — Draft source/event atomicity and control qualification, deferred

**Depends on** T002–T005.

When authorized, qualify real strict API, constraints and scope. Prove rollback after applicable user/workspace/master/unit/source/event writes, no material event on no-op, stale conflicts, stable assignment/snapshots and ordinary save uncertainty. Use actual master, address, archive and settings races with independent raw comparisons. Separate ordinary Draft proof from later keyed business outcomes.

### P06-S01-T007 — Sales list, recorded detail and timeline UI

**Depends on** T002, T005, T006.

Wire actual list/detail through shared access/query/table components and D28 URL filters, sort and pagination. Display recorded customer/destination/price/currency, ship Day, per-line quantity plus unit and current lifecycle. Explain deliberately unselected shipping. Render independently paginated actual timeline with scope-safe source/events, stable ordering, actor and time. Keep loading, no match, not found, stale and unavailable distinct. Protect queries and callbacks by current scope. Link implemented Draft and confirmation-entry destinations.

### P06-S01-T008 — Draft create/edit forms and deliberate shipping selection

**Depends on** T002–T007.

Implement exact new/edit routes and complete RHF/Zod forms. Keep raw numeric text, exact minor money and zero versus blank behavior. Separate React row keys from `lineId`/`clientKey`. Apply assignments only to the originating save. Offer explicit null shipping, same-customer saved retention, and reviewed default/select/refresh under D19. Changed customer clears incompatible address. Changed warehouse invalidates the future preview. Preserve raw dirty values and original revision through refetch and stale errors, with deliberate re-review. Use ordinary `retry:false`, `networkMode:always`, connectivity/duplicate-save guard, no queue, accessible field/summary errors and ordinary uncertain-create guidance.

### P06-S01-T009 — Saved-source confirmation entry

**Depends on** T002, T005, T006, T007, T008.

Wire the confirmation route to actual saved order details and original revision. Display reviewed customer/destination, warehouse, date, per-line quantities, unit, price and currency, with an edit path for missing saved shipping. Implement typed ready/shortage/server review presentation and exact `ConfirmInput` conversion with original array order and source/bin/balance identities/revisions. Keep review on actual saved facts until S02 supplies the real preview. Gate actionable confirmation and defer key/marker creation to actual S02 dispatch. Leave allocation and shortage computation to the server.

### P06-S01-T010 — Draft and entry browser/AT qualification, deferred

**Depends on** T007–T009.

When authorized, exercise actual list/new/edit/detail/timeline/entry under §6 lanes, with saved null/retained addresses, exact zero prices and long/bounded content. Cover dirty/refetch and stale/unknown/access changes, focus, field errors and navigation. Label preview presentation vectors as component/contract evidence.

### P06-S01-T011 — S01 integration and S02 readiness, deferred

**Depends on** T002–T010.

When authorized, trace real Draft create, reads and event pagination, material edit, no-op and confirmation entry through actual UI/API. Verify source/event atomicity, source/line/ship/price facts, scope and affected read consumers, and no physical or reservation effect. Confirm S02 can consume actual source and typed entry contracts with declared limits.

### P06-S01-T012 — Sprint records and S02 handoff, deferred

**Depends on** T001–T011.

When authorized, reconcile S01 task results and traceability. Hand S02 actual Draft/source snapshot identity, nullable/complete saved destination, prices, revisions, controls, events, reads and review types. Assign full allocation, source-specific keyed wiring, shortages, reserve/release and actual qualification to S02. Preserve P07's fulfillment boundary.

## 5. Sprint P06-S02 — Reservations, shortages and cancellation

Apply the [S02 task blocks](P06-S02_Bin_Reservations_Shortages_and_Cancellation.md). Extend the canonical Sales and Inventory owners.

### P06-S02-T001 — Inspect saved source and guarded stock context

**Depends on** S01 T012 and actual stock/control/owned context.

Inspect actual S01 Draft/line/destination/event entry code and handoff status. Verify P04 accepted recheck/reconfirmation and own reservation primitives, current authority, currency and active master controls, and client marker/recovery. Identify qualified normal stock origin and owned fixture scope before writes. Available producer code can support independent development while formal handoff waits.

### P06-S02-T002 — Allocation, reservation and action contracts

**Depends on** T001.

Complete strict D30 `ConfirmationPreview` and `ConfirmInput` with source-line, product, bin and balance IDs, reviewed bin and balance revisions, exact positive quantities and 1–200 submitted allocations. Preview `shortage` returns all line observations and `allocations:[]`. Map exact error contexts and DTOs. Reuse canonical reservations with immutable order/line/allocation/product/warehouse/bin/balance/quantity/confirmation identity, status `active`/`released`/`consumed`, and exact nullable terminal stamp/revision. Inspect allocation, order-line/bin, action and event unique definitions. Define `CancelSalesInput` with `returnAcknowledgements:[]` for Draft/Confirmed and exact Picked full-set shape for P07. Keep V1 array order in semantic intent.

### P06-S02-T003 — Complete read-only greedy preview

**Depends on** T002.

Mount exact scoped GET preview without query/body. Resolve Draft, saved complete destination, current currency and active eligible masters. Return `SHIPPING_REQUIRED` where applicable. Observe the full warehouse candidate universe under bounded coherent primary reads and compute all lines with the policy in §3. Ignore zero availability after successful reads and do not materialize missing balances. Return complete ready plan with reviewed source/bin/balance identities and freshness, line-level shortage with empty plan, or `ALLOCATION_LIMIT` for computed complexity. Candidate discovery must reach stock after the first 200 bins. Preview makes no holds, fences, leases or stock writes.

### P06-S02-T004 — Atomic exact reviewed confirmation

**Depends on** T002 and T003.

Implement `sales.confirm` using exact reviewed input and P04 accepted order. Freeze original body/source/key and stable generated operation, allocation and reservation IDs across retries. For new work require Draft, original source revision, complete recorded shipping and current eligibility. Under the common genuine write boundary, re-read and recompute the entire candidate predicate. Return `STOCK_SHORTAGE` for current insufficient stock, `ALLOCATION_STALE` for sufficient changed review/plan/bin or balance identity/freshness, and `ALLOCATION_LIMIT` for a required plan over 200. Match unique submitted facts exactly with the server, preserving original semantic array order. Apply checked grouped R increases and exact `active` rows, one complete Confirmed source CAS with frozen plan/stamp, allowed use/lock facts, one `confirmed` event with `reserve` effect and accepted evidence last in the same majority transaction. Keep H and movements unchanged. Return the recorded `AcceptedOperation` after majority commit. Fetch the current SO in a separate read.

### P06-S02-T005 — Draft/Confirmed cancellation and exact own release

**Depends on** T002 and T004.

Implement `sales.cancel` through the same coordinator, original source/expected revision/key and exact empty return acknowledgements for new Draft/Confirmed work. Draft records terminal source and cancellation event with effect `none`. Confirmed validates the entire exact current own active set and complete R sums against frozen allocation, confirmation identity and current balances. Release R by this order's quantities and stamp every own row `released`. Preserve H, other orders, quoted facts and frozen history. Apply ordered source/dependency/master/balance controls and documented in-scope cleanup. Commit one Cancelled source CAS, release event and accepted evidence atomically. Preserve Picked full acknowledgement validation at the same owner's boundary for P07.

### P06-S02-T006 — Populated commitments, timeline and accepted history

**Depends on** T003–T005.

Connect normal confirm/cancel to actual SO/detail/timeline and protected P04 lookup/history. Scope lookup to actual source before evidence, with safe `KEY_REUSE` and bounded unresolved outcomes. Distinguish recorded accepted status/revision, current order, frozen plan and current active/terminal commitments. Feed actual inventory, location, customer and archive contexts. For authorized qualification reconcile full physical H, active R, exact allocation/line and reservation sets, source/event/result links and control freshness independently of page totals. Surface integrity/read failures without rewriting persisted history.

### P06-S02-T007 — Candidate, last-unit, identity and rollback qualification, deferred

**Depends on** T002–T006.

When authorized, prove actual greedy and all-line shortage cases, candidates beyond 200 and computed 200/201, new earlier stocked candidate, selected bin changes and away-and-back freshness. Use last-unit contention across two real SOs, same-source concurrent actions, actual current controls and faults after real writes, with separate sessions, both legal orderings, pre-fence barriers and D34 repetitions. Verify independent record totals, exact own release, source/key collisions versus no-write replay, mandatory accepted recheck/reconfirmation and actual commit ambiguity/late cleanup. Actual later count/transfer/pick/ship combinations keep their owners.

### P06-S02-T008 — Live server confirmation review and gated dispatch

**Depends on** T003, T004, T006, T007.

Bind S01 entry to actual GET preview. Show complete saved facts and all server line requested/available/shortage or complete reviewed bin plan. Explain missing shipping, shortage, stale, limit and unavailable distinctly. Freeze exact review and key under the existing route-lived P04 owner. Persist the validated minimal `stockroom.operations.v1` marker before Fetch (20 per tab, 2 KiB UTF-8 each). Keep private payload and address/price/plan in authorized memory only. Use `retry:false`, `networkMode:always`, pre-Fetch offline check and local duplicate rejection. Record known acceptance before scoped invalidation, preserve it through failed refresh and keep Close view/Escape usable. Enable only after actual normal confirm/API/lookup/replay/marker/storage/scope/outcome safety qualification.

### P06-S02-T009 — Actual cancellation review and P07 return interface

**Depends on** T005–T008.

Wire real cancellation route and full Confirmed own-bin review with exact empty return acknowledgements for Draft/Confirmed. Explain what release changes and show the resulting source/event links and refresh warning while preserving other commitments. Reuse the exact T008 recovery integration for cancellation and qualify normal source-specific dispatch before enabling. Preserve P07 full original-bin acknowledgement input and gated UI/service points. Under D20, incomplete preparation on a Confirmed order must be restored to assigned bins before cancellation or abandonment. No simulated physical return or dispatchable empty-ack Picked branch.

### P06-S02-T010 — Actual keyed recovery and access lifetimes, deferred

**Depends on** T004–T009.

When authorized, suppress actual accepted response and recover original identity through lookup, then replay original confirm after real cancellation without re-reservation or duplicate events. Exercise changed source/plan/revision/order/acknowledgements, marker closed shape/limits/blocked storage, no queue and local known-not-sent. Verify at most four automatic read-only lookups at 1/2/4/8 seconds with `Retry-After`, explicit original same-memory replay only, read-only recovery after payload loss and earlier unknown surviving later denials. Check reload, unmount, logout/demo/reauth, access epochs and late result privacy.

### P06-S02-T011 — Sales/reservation browser and AT qualification, deferred

**Depends on** T008–T010.

When authorized, qualify actual preview, ready/shortage/stale/limit states, cancel, full bounded review, actual result/unknown/refresh failure and affected Draft/read/timeline flows. Cover keyboard/NVDA, safe close/back/focus, exact source/bin/line labels and single announcements. Apply §6 lanes and keep missing current assertions open.

### P06-S02-T012 — Composed Phase 06 integration, deferred

**Depends on** T002–T011.

When authorized, run affected runtime export, API, real replica and web checks. Trace Draft→saved shipping→preview→confirm→commitment/timeline/lookup and independent own cancel. Verify independent balance, source, audit and accepted facts, original replay and no partial effect, and S01 ordinary behavior. Audit scoped target/resource/privacy and real form gates. Preserve later producer-specific tests.

### P06-S02-T013 — Frozen commitment and same-owner P07 interface

**Depends on** T004, T005, T006, T007, T012.

Expose narrow same-session typed frozen source, current own-active-set and shared cancellation inputs within the sales owner. Fulfill the recorded accepted plan later, including valid A=0 when the order already owns all of its needed units. Use current own reservation identity and balance context. Keep cancelled/consumed history separate from active commitments and preserve original review as history. Provide exact Picked full-return-set validation for P07. When authorized, qualify actual confirmed and cancelled source cases. Assign real pick/list/return/cancel gates to P07-S01 and shipment plus ship/cancel overlap to P07-S02.

### P06-S02-T014 — Phase exits and downstream handoff, deferred

**Depends on** T001–T013 and applicable both-sprint results.

When authorized, reconcile `P06-EXIT-001`–`P06-EXIT-021`, actual assertion and evidence bindings and the owning records. Hand downstream owners exact source/commitment/source-bound lookup/current read interfaces. Keep P07 pick/ship/return, P09 genuine count-floor, P10 reports/workload, P11 full seed/projection, P12 complete scenario and integrated producer races, and P13 topology/restore/release separately assigned. Phase 06 alone does not complete M3.

## 6. Build checks, deferred qualification, and stop point

- Confirm current runtime, lockfile and scripts in [root package.json](../../../package.json). Build shared contracts before consumers. Use `pnpm run typecheck` and `pnpm run build` for affected integration, with narrower checks during development. Verify private route/API composition and the actual producer interfaces. Review staged task scope before commits.
- Retain deferred S01-T006/T010/T011/T012 and S02-T007/T010/T011/T012/T014, and all mixed-task qualification portions including form dispatch gates and P07 interface proof. Run corresponding scoped format/lint, unit/component/API, real replica and Playwright checks only when authorized. Use required stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit, applicable 320×800, 390×844, 768×1024, 1024×768 and 1440×900 layouts with each screen at least 390 and 1440. Label touch emulation. Include keyboard, NVDA+Edge, contrast, 200% text and zoom, 320 CSS reflow, text spacing, forced colors and reduced motion.
- Use independent representative oracles. Demand 5 at bins A-01 available 3 and A-02 available 4 gives 3/2. A5/B1 with demand A3/B2 gives only B short 1 and no business change. A separate B2 case commits both. Two orders contending for H1 yield one winner at H1/R1/A0 and the loser remains Draft. With H10/O1R4/O2R2, cancelling Confirmed O1 yields H10/R2/A8 with no movement. Use actual normal sources and keep the full no-opening purchase/ship/count scenario and P07 Picked/shipment branches with their assigned owners.
- When qualification is enabled, bind actual results and limits through [D37 §14](../../37_Requirements_Traceability_Matrix.md) and the [evidence conventions](../Evidence/README.md). Keep `NOT RUN` and `FAIL` visible and derive status from the owning sprint records. Complete Phase 06 only when its applicable exits agree with the actual results.

Stop implementation at the Phase 06 boundary. Pick-list execution, marking Picked, actual Picked-return execution and shipment belong to Phase 07.

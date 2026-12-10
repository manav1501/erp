# Phase 05 Cursor implementation plan

**Current execution contract (DEC-023):** This guide is implementation scope only. P00–P13 DONE means complete buildable implementation and brief progress/handoff updates; continue without asking to run deferred checks. All test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation in the older guide below are routed to [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md) through the [migration index](../Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). Source task records/protocol own current completion rules. Preserve required production behavior.

> Project — Stockroom Inventory and Warehouse ERP
>
> Prepared — 2026-12-08, Asia/Calcutta
>
> Coverage — 26 existing tasks across two sprints
>
> Operating mode — Development first


**Current resume authority (2026-12-09):** read [HANDOFF](../HANDOFF.md), [PROGRESS](../PROGRESS.md) and the canonical task state before acting. Historical branch/HEAD/task-start instructions in this prompt are superseded by those records. P01/P02 source exists with qualification open; P03 already has partial catalog/contact/location API/UI code on the existing P03 branch. Do not restart P02 or scaffold P03 from an old checkpoint. This prompt owns no task status, verification pass or automatic phase merge.

## 1. Assignment and workflow

When assigned to implement this plan, deliver private purchasing from valid Draft through issue, unreceived cancellation, partial or final receipt into explicit bins, and reasoned closure of all outstanding remainder. Own purchase source state and immutable receipt facts in Purchasing. Compose the shared P04 stock and accepted-operation mechanism for keyed actions. The [phase plan](00_Phase_Plan.md) owns scope and phase exits. [Sprint 01](P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md) and [Sprint 02](P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md) own atomic tasks, prerequisites, and AC/VERIFY rows. Use the [master plan](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [agent protocol](../AGENT_PROTOCOL.md), and [master execution prompt](../MASTER_EXECUTION_PROMPT.md) for the authorized execution workflow. Historical authoring statements describe their original snapshots. This file is a handoff for a future Cursor assignment.

### Development-first mode

- Apply [AGENTS.md §3](../../../AGENTS.md) and the [Cursor development-first rule](../../../.cursor/rules/development-first.mdc). Build the behavior through compiled contracts, API/persistence and React. Keep one active task and fix affected compile/type errors before advancing.
- Defer routine suite runs, verification matrix expansion, evidence files, AC/VERIFY closure, phase exits, D37, PROGRESS and HANDOFF reconciliation until the user explicitly re-enables that work. Keep each applicable assertion open. Unavailable browser, AT, or host lanes leave qualification pending.
- Preserve the prerequisite and dispatch gates in §3. Build backend and UI code while qualification is pending, including actual typed API integration. Keep production browser dispatch disabled for each unqualified keyed form. Use real normal services in separately authorized owned procedures to earn the applicable readiness. Continue work whose actual producer contracts are available.
- For unsettled ordinary Draft save, inspect authorized current source state. For a possible keyed dispatch, retain original key and intent, and use P04's accepted lookup and recovery. Keep these semantics in the implementation throughout development-first mode.

### Future Git workflow

1. Inspect current Git status, log, and worktree. Start or resume `codex/p05-purchasing-receiving` from the agreed integration baseline that contains usable P02–P04 producers. Preserve unrelated source and draft documents.
2. Follow the [task-wise commits rule](../../../.cursor/rules/task-wise-commits.mdc). Stage only scoped changes and make a local Conventional Commit per finished code task or tightly coupled sprint slice, for example `feat(P05-S02-T004): post atomic purchase receipts`. A development commit does not close deferred checks.
3. When applicable requirements and owning records support authorized Phase 05 completion, inspect the integration state, check out `main` and merge with a merge commit such as `git merge --no-ff codex/p05-purchasing-receiving -m "merge(P05): purchasing and receiving"`. Report both tips and retain the phase branch unless asked to delete it. Remote pushes, PRs, and deployments require separate assignment.

## 2. Starting snapshot and source reuse

The 2026-12-08 inspection in `D:\POC\ERP` found `codex/p03-catalog-contacts-locations` at `99effc6`, local `main` at `3e9c827`, and pre-existing untracked Phase 03 work and documents. Both P05 sprint files exist. The inspected Purchasing module contains the PO and receipt models. The current router recognizes relevant demo denial paths and the private PO and Receipts pages are still placeholders. The inspected inventory module has the base models and snapshots. Confirm the actual P03 services and P04 coordinator, lookup, and recovery before selecting the P05 development baseline. Refresh Git and source status at the start of implementation.

| Capability | Existing source to inspect and reuse |
| --- | --- |
| Purchasing persistence, current index owner, and model registration | [PO model](../../../backend/src/modules/purchasing/models/purchaseOrder.model.ts), [receipt model](../../../backend/src/modules/purchasing/models/receipt.model.ts), [model registry](../../../backend/src/infrastructure/database/registerModels.ts), [database setup](../../../backend/src/scripts/database/setupDatabase.ts) |
| Current authority, genuine workspace and currency controls, HTTP entry | [Access security](../../../backend/src/http/accessSecurity.ts), [workspace access](../../../backend/src/modules/workspaces/workspaceAccess.ts), [router](../../../backend/src/http/router.ts), [response boundary](../../../backend/src/http/apiResponse.ts) |
| Canonical values and checked writes | [Contracts exports](../../../packages/contracts/src/index.ts), [scalars](../../../packages/contracts/src/common/scalars.ts), [money](../../../backend/src/domain/money.ts), [checked primitives](../../../backend/src/infrastructure/database/checkedPrimitives.ts), [Core runner](../../../backend/src/infrastructure/database/transactionRunner.ts) |
| Supplier/address, product, and location producers | Trace current P03 selection/retain/revision/unit-use, parent eligibility, and archive participation from the [supplier model](../../../backend/src/modules/suppliers/models/supplier.model.ts), [product model](../../../backend/src/modules/products/models/product.model.ts), [warehouse model](../../../backend/src/modules/warehouses/models/warehouse.model.ts), and [bin model](../../../backend/src/modules/warehouses/models/bin.model.ts). |
| P04 accepted evidence, inventory and recovery | Confirm the implemented P04 runner, source adapter interfaces, balance intake, source-bound lookup/history, and client coordinator at startup. The [P04 handoff plan](../Phase_04_Inventory_Core_and_Stock_Integrity/P04_CURSOR_IMPLEMENTATION_PLAN.md) and existing [posting operation](../../../backend/src/modules/inventory/models/postingOperation.model.ts), [balance](../../../backend/src/modules/inventory/models/stockBalance.model.ts), and [movement](../../../backend/src/modules/inventory/models/stockMovement.model.ts) models provide the starting locators. |
| Shared private web and access state | [Router](../../../frontend/src/app/router/AppRouter.tsx), [app providers](../../../frontend/src/app/providers/AppProviders.tsx), [API transport](../../../frontend/src/lib/api/accessApi.ts), [list hook](../../../frontend/src/lib/query/useReadList.ts), [URL parser](../../../frontend/src/lib/query/readUrl.ts), [server table](../../../frontend/src/components/tables/ServerTable.tsx), [selector](../../../frontend/src/components/forms/IdentitySelect.tsx), [dirty baseline](../../../frontend/src/components/forms/dirtyBaseline.ts), [review dialog](../../../frontend/src/components/ui/ReviewDialog.tsx), [outcome panel](../../../frontend/src/components/feedback/OperationOutcomePanel.tsx) |

Begin with `P05-S01-T001`. Read [HANDOFF](../HANDOFF.md), [PROGRESS](../PROGRESS.md), [decisions](../DECISIONS_LOG.md), and [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) against actual source and available results. Confirm P04-S02 and P03-S02 as hard producers for P05-S01 and inspect consumed P03 product/warehouse/bin and P01/P02 client, authority, transaction, and installed-definition capabilities. Identify a missing prerequisite by its owner and affected consumer. Keep dependent data actions gated while available producer interfaces support independent code work.

## 3. Contracts, gates, and application surfaces

| Area | Owning references |
| --- | --- |
| Purchase lifecycle, progress, intake, and historical facts | [D18 §§3–12](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md) |
| Exact BSON, indexes, schemas, and authority/transaction protocol | [D29 §§2–5, 8, 12–16](../../29_Data_Model_Spec.md), [D30 §§2–6, 9, 13–15](../../30_API_Contract_Spec.md), [D31 §§4–9, 14–16](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) |
| Current access, currency/plan, and master/snapshot rules | [D12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md), [D14](../../14_Product_Catalog_Spec.md), [D15](../../15_Suppliers_and_Customers_Spec.md), [D16](../../16_Warehouses_and_Bins_Spec.md), [D24](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md) |
| Query lifetime, URL/forms, tokens, and shared feedback | [D07](../../07_State_Management_Architecture.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) |
| Requirements, later consumers, and qualification | [D02](../../02_Features_and_Requirements.md), [D10](../../10_User_Journeys_and_Acceptance_Criteria.md), [D11](../../11_POC_Scope_and_Future_Roadmap.md), [D23](../../23_Dashboard_Reports_and_CSV_Export_Spec.md), [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md), [D34](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [D36](../../36_Monitoring_Backup_and_Recovery.md), [D37](../../37_Requirements_Traceability_Matrix.md) |

- **Source admission.** Derive workspace and actor from current private authority. Use the real business client's session, ordered controls, same-context source scoped reads and checked writes. Both plans include purchasing. Before mutable qualification, verify independently owned synthetic app/database/replica/run/worker/port bindings, actual installed definitions and exact cleanup authority under D34/D35. Seed a valid source through normal services. Keep uncertain work tracked through settlement and reconciliation before cleanup.
- **SG-04 / first real keyed browser action.** Each real issue/cancel form needs its actual source, real private API, protected accepted lookup and replay, pre-Fetch marker, frozen intent, result/error handling and access epochs implemented and qualified before dispatch. Apply the analogous receive and close gates in S02. A shared P04 component or controlled transport fixture only covers its own layer. Forms can be built with dispatch gated while development-first qualification waits. Code written for an authorized qualification procedure uses the normal API and owned source fixtures.
- **Progress.** On each line `remaining = ordered - received - closedRemainder`. Only positive remaining on Issued and Partially Received contributes to open receivable and incoming. Keep original ordered, received, closed and open distinct. Issuing raises expected supply. Only accepted intake raises H and leaves R as observed. Cancellation and closure end expectation and preserve physical history.
- **Accepted operations.** Freeze original source, key, input, reviewed revisions, and attempt-stable generated IDs. Use authorized majority preflight, mandatory same-session evidence recheck, abort provisional controls on a hit, and freshly authorize and reconfirm evidence before replay. Apply new-action predicates after accepted identity checks. Persist business changes and accepted evidence in one transaction with the accepted record last. A matching old key returns recorded acceptance. Changed intent conflicts, and a fresh `purchase.receive` can be a distinct valid intake. Current source status and progress come from a separate read.

### Routes to deliver

All API paths below are relative to `/api/v1`. Use D30 method rules, strict DTOs, safe Problems and no-store. Keep recognized demo mutations denied at the API boundary.

| API | Private web |
| --- | --- |
| `GET/POST /purchase-orders`, `GET/PATCH /purchase-orders/:id` | `/app/purchase-orders`, `/app/purchase-orders/new`, `/app/purchase-orders/:purchaseOrderId`, `/app/purchase-orders/:purchaseOrderId/edit` |
| `POST /purchase-orders/:id/issue`, `/cancel`, `/close-remainder` | Reviewed actions on the eligible PO detail |
| `POST /purchase-orders/:id/receipts` | `/app/purchase-orders/:purchaseOrderId/receive` |
| `GET /receipts` with `view=receivable` (default) or `view=history`, `GET /receipts/:id` | `/app/receipts` with its two views, `/app/receipts/:receiptId` |
| Existing `POST /operations/lookup`, `GET /operations/:operationId` | Current-authorized recovery and result/history links through the existing app owner |

Require `Idempotency-Key` on the four keyed purchase commands. Draft saves and protected lookup forbid it. Successful commands use D30's `Idempotency-Replayed` and `meta.replayed`. Lookup takes `{action, operationKey, sourceId}` and returns scoped recorded acceptance or bounded unresolved state. A key bound to another source returns safe `409 KEY_REUSE`. Absent evidence keeps the original outcome unresolved.

## 4. Sprint P05-S01 — Purchase Drafts, issue, and cancellation

Apply the [S01 task blocks](P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md). Dependency lines retain the sprint's verification task references. When verification is deferred, code tasks can use the actual upstream implementation while the applicable safety, acceptance, and promotion gates remain open.

### P05-S01-T001 — Inspect producers and owned context

**Depends on** actual P04-S02/P03-S02 and the consumed P01/P02, product and location capabilities.

Inspect compiled contracts, installed indexes/validators, same-client Core runner, current session/authority/currency controls, majority evidence replay, P04 app-level recovery, and P03 supplier/address/warehouse/product select/retain semantics. Locate source/history/read and archive dependency ports. Inspect current scripts and the independent owned environment safeguards before proposing mutable procedures. Identify the exact missing capability or next ready change.

### P05-S01-T002 — PO contracts and storage

**Depends on** T001.

Align the canonical PO model and validators with D29's six persisted states and exact stamps, nulls, line progress, and 1–100 unique stable line/product identities. Generate immutable `PO-` HumanRef from the PO `_id`. Build strict `POCreate`, complete `PODraftReplace`, `Expected`, select/retain, and new/existing identity contracts at shared compiled and HTTP boundaries. Apply duplicate decoded member rejection, positive whole-unit quantity, nonnegative exact minor cost, checked line and order totals, and exact string input/output conversions. Serialize recorded snapshots and status-sensitive open receivable. Keep server authority, assigned identities, progress, and derived totals server-owned and return only the contract's explicit DTO fields.

### P05-S01-T003 — Non-keyed Draft create and replacement

**Depends on** T002.

Use the private write boundary and genuine user → workspace/currency → sorted master dependency controls over old, new, retained and removed relations. Validate active supplier/warehouse, authorized supplier-address family, reviewed products, required expected Day and configured currency. Create accepts new/select only. Editing requires Draft and original `expectedRevision`, retains IDs for the same product, assigns new IDs for replacement products, and rejects recycled/foreign identities. Preserve saved snapshots on explicit retain, clear incompatible address on changed supplier, and use current reviewed selections on explicit refresh. Establish monotonic unit use without self-staling original review. Fresh unchanged replacement follows `changed:false` rules while stale equal values still conflict. Return documented `meta.assignments` and create Location. Draft saves establish monetary-data guards and leave permanent lock, incoming, physical stock, and the keyed ledger untouched.

### P05-S01-T004 — PO list, detail and source read interfaces

**Depends on** T002 and T003.

Implement exact finite private GET list/detail contracts. Use normalized literal reference search, wire status enum, supplier/warehouse and expected Day filters, expected-date ascending default with stable ID tie-break, and 25 default/100 maximum pagination. Return full matching counts and line-specific progress from a bounded coherent read. Supply narrow same-context PO identity, eligibility, current progress, incoming and nonterminal archive predicates to operation lookup, supplier history and inventory consumers. Treat canonical read or relationship failure as unavailable/integrity error. Keep S02 receipt history attached to its real producer when it lands.

### P05-S01-T005 — Keyed issue and PO accepted lookup

**Depends on** T002–T004.

Implement `POST /purchase-orders/:id/issue` as `purchase.issue` with exact `Expected`, key and private protections. Use the shared accepted ordering in §3. New issue requires a valid complete Draft at its original revision and current eligible source masters. Preserve saved reviewed commercial/master/address facts. Change state/revision and issue stamp with one checked source CAS. Establish exact first permanent currency lock provenance when absent and preserve a prior lock. Commit accepted evidence last. Return the recorded accepted summary and connect real PO source binding to protected lookup/history. Issue records expectation only. Existing currency-bearing product and Draft data already supply the applicable currency-change blockers.

### P05-S01-T006 — Keyed wholly unreceived cancellation

**Depends on** T002–T005.

Implement `purchase.cancel` using exact `Expected`, key and current private authority. Preserve accepted replay precedence. A new cancellation requires original revision, Draft or Issued, and every line's received and closed quantities zero. Use genuine dependency-removal controls with the documented in-scope inactive-reference cleanup rules. Set terminal state, cancellation stamp and source revision while retaining ordered quantities, cost/currency/snapshots and prior issue provenance. Incoming becomes zero. Preserve use, currency lock, physical stock and history. Use exact reason-free cancellation input and link the accepted result to current authorized lookup/history.

### P05-S01-T007 — Actual server source, atomicity and races, deferred

**Depends on** T002–T006.

When authorized, qualify actual strict contracts, source reads, both plans, auth/CSRF/origin/demo boundaries and independent storage/control comparisons. Cover no-opening PO100 issue, separate Draft-origin and Issued-origin cancellations, failures after real writes, edit/issue/cancel and archive/settings races, exact replay/key/source conflict, majority reconfirmation, response loss and late settlement. Use normal producer services and pre-fence barriers. Leave partial/received/closed runtime branches and receipt races with S02.

### P05-S01-T008 — PO list, detail, new and edit screens

**Depends on** T002, T003, T004, T007. T007 qualification remains open until its procedure runs.

Wire the four PO routes in §3 into the private shell. Parse canonical search/filter/page/date/sort state, including URL `partially-received` versus wire `partiallyReceived`. Display recorded snapshots, state, exact cost and line progress. Use shared RHF field bindings, raw quantity/minor-money helpers, deliberate blank/zero handling, scoped master selectors and distinct row keys/server IDs/clientKey assignment mapping. Keep a stable dirty baseline and original `expectedRevision`. Preserve input during refetch/rejection, and require deliberate review on stale source. Use non-keyed current-state inspection for save uncertainty and no queued mutation. Handle setup, loading, no match, stale, not found and unavailable states with focus/error feedback. Keep issue/cancel dispatch gated through T009.

### P05-S01-T009 — Real issue/cancel review and keyed recovery integration

**Depends on** T005–T008.

Show full saved issue review with expected-supply wording and eligible unreceived cancellation review. Freeze exact `Expected`, source/action/key and principal/workspace/epoch into the P04 route-lived owner. Persist the exact minimal `stockroom.operations.v1` marker before Fetch, with 20 unresolved entries per tab and 2 KiB UTF-8 per entry. Exclude reviewed commercial data, credentials and DTOs from storage. Apply `retry:false`, `networkMode:always`, offline precheck and local duplicate rejection. Use actual source-bound lookup/history, four bounded read-only inspections at 1/2/4/8 seconds with `Retry-After`, and explicit original in-memory same-key replay only. After payload loss offer authorized inspection and safe guidance. Record acceptance before scoped invalidation and preserve it through read refresh failure. Close/Escape retires the view, and scope changes guard every late callback. Keep dispatch disabled until the actual source/API/result/marker/loss/replay/privacy safety procedure qualifies both forms.

### P05-S01-T010 — Current purchasing UI and accessibility, deferred

**Depends on** T008 and T009.

When authorized, qualify actual list/Draft/detail and review states under the D34 lanes in §6. Cover dirty state and late refetch, label/snapshot distinctions, signed-in scope changes, pending/unknown Close view/Escape, focus and single announcements, long text, reflow and accessible row/error/summary navigation.

### P05-S01-T011 — S01 integration and receiving readiness, deferred

**Depends on** T002–T010.

When authorized, qualify the composed source, API and UI branches, including a no-opening issue with real incoming and exact acceptance/recovery. Audit the installed indexes, source snapshots, revisions, query interfaces, currency lock, trusted intake collaborators and prepared S02 source capability. Retain required unrun checks and exact owner boundaries.

### P05-S01-T012 — Sprint records and issued-source handoff, deferred

**Depends on** T001–T011.

When authorized, reconcile S01 task assertions, evidence, traceability and the current handoff. Give S02 the real normal Draft/issue capability, immutable reviewed facts, revision/progress and lookup/client interfaces, their qualification limits, and precise next action. Keep all S02 receiving effects and later global scenarios assigned.

## 5. Sprint P05-S02 — Partial receipts, bin placement, and remainder closure

Apply the [S02 task blocks](P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md) and consume real S01 issued POs for data-backed work.

### P05-S02-T001 — Inspect issued-source and safe receiving context

**Depends on** actual P05-S01 T012 and the consumed current producer/context.

Inspect S01 source/API and handoff status. Confirm working Draft→Issued transition, original recorded snapshots, source revision/progress, currency lock, P03 active bin/parent reads and controls, P04 intake/runner/evidence/recovery, and current private transport. Verify independent owned context for future mutations. Continue code work supported by actual interfaces while the formal evidence handoff is deferred. Keep real receiving procedures gated on normal issued sources and applicable readiness.

### P05-S02-T002 — Receipt, placement, closure and result contracts

**Depends on** T001.

Implement strict `ReceiptInput` with original `Expected`, 1–100 distinct source lines, positive arriving amounts, exact positive placement sums, unique bin per line and no more than 200 placements overall. Use exact reviewed `BinSelect` and server-owned receipt/line/placement identities. Map immutable receipt source, supplier/location/currency snapshots, costs and posted time with D29 BSON bounds. Derive `RC-` reference from receipt `_id`, enforce workspace/operation uniqueness and inspect actual reference/read/seed definitions. A PO can have multiple receipts. Preserve the `purchase.receive` exception to the single-source-action partial index and `purchase.close` inclusion. Implement exact `Expected` plus normalized required reason of up to 500 for closure, and exact receipt/revision Problem contexts.

### P05-S02-T003 — Receiving queue, receipt history and related reads

**Depends on** T002.

Implement strict default receivable and explicit history modes for `GET /receipts`, plus private detail with exact `Receipt` DTO. The queue requires positive-open Issued/Partially Received with q/supplier/warehouse/expected-day filters. History uses q/source PO/warehouse/posted-day with posted-at descending and stable tie-break. Reject incompatible view filters. Use full counts, canonical pagination, bounded coherent reads, expected calendar dates and workspace-zone posting-day intervals. Expose narrow same-context PO/receipt/source relationship ports for lookup, links, dependency and inventory reads. T007 integrates populated conformance using real T004/T005 histories.

### P05-S02-T004 — Atomic partial or final receipt

**Depends on** T002 and T003.

Implement real `purchase.receive` through the exact receipt POST. Freeze original reviewed body, source, key and attempt-stable operation/receipt/line/placement IDs. Reuse D31 authority, ordered controls and accepted recheck/reconfirmation. Apply new admission only to an in-scope Issued/Partially Received source with original revision, frozen currency, active same-workspace supplier/products/warehouse and reviewed active bins in the fixed warehouse. Validate each line against current remaining inside the transaction and match each placement sum. Use canonical inventory materialization/intake with checked tuple CAS, positive H change, unchanged R, and correct firstUse/freshness/control. Use one whole-source CAS to update included lines and transition to Received only when all lines are fully received. Write one immutable receipt and one positive `purchaseReceipt` movement per placement with source=receipt, source line=receipt line, contribution=placement, `receipt` leg, and null reason and counterpart. Insert accepted evidence last in the same majority transaction. Return recorded acceptance and the real receipt Location on first 201 and documented 200 replay. Preserve distinct later equal-quantity receipts reviewed at the new revision.

### P05-S02-T005 — Reasoned whole remainder closure

**Depends on** T002–T004.

Implement `purchase.close` with original revision and required normalized reason through the existing keyed source adapter. New closure requires a genuinely Partially Received PO, accepted cumulative intake, and positive open amount. Use complete source/receipt facts and ordered dependency-removal controls. Set every line's `closedRemainder = ordered - received`, including zero for completed lines, and set Closed with reason/stamp/revision in one checked source write. Preserve ordered/received/cost/currency/snapshots, stock, permanent lock and immutable history. Record acceptance atomically and refresh source/incoming separately. The action closes all remaining expectation at once.

### P05-S02-T006 — Receipt/terminal races and atomicity, deferred

**Depends on** T002–T005.

When authorized, prove partial/final, invalid quantity and placement, later-line rollback, same-key replay/conflict, and legitimate successive receipts using normal services. Exercise two same-old-revision receipts, including jointly fitting quantities, first receipt versus cancel on an unreceived Issued PO, and receipt versus close on a partial PO. Use separate sessions, A-first/B-first/simultaneous pre-fence barriers and scoped D34 repetitions. Compare raw source/balance/use/receipt/movement/evidence facts. Cover cancellation denial after real intake, master/bin/settings/security races, after-write faults, current-authorized evidence and actual ambiguity/late settlement.

### P05-S02-T007 — Populated history and read consumers

**Depends on** T003–T006. T006 supplies qualification for the actual fixtures used in populated checks.

Compose complete PO line progress, separately paginated receipts, immutable receipt/placement and accepted-history projections, source links, and existing inventory/movement/supplier/archive reads. Keep recorded labels distinct from live allowed metadata and preserve authorized history with archived references. Compare all accepted receipts and contribution relationships to source totals during authorized conformance, with independent observations and no hidden page-derived progress. Surface failed reads and integrity anomalies. Observe incoming `100 → 40 → 0` in the normal oracle while only receipts change H. Preserve the real reserved-stock receiving case for actual later SO consumers.

### P05-S02-T008 — Receivable, history and immutable receipt pages

**Depends on** T003, T004, T005, T007.

Wire `/app/receipts` and `/app/receipts/:receiptId` and update PO detail with progress and actual paginated history. Apply exact view-specific URL adapters and visibly clear incompatible view filters on intentional UI transitions. Render eligible queue, complete recorded source/line/placement context, cost/currency/bin/time/actor and authorized links. Keep loading, stale, offline, no eligible work, no history, no match and errors distinct. Use scoped query keys and access epochs. Post controls remain gated until each owning form's integration and safety qualification.

### P05-S02-T009 — Arriving-now placement form and receipt review

**Depends on** T002, T004, T006, T007, T008.

Wire the real PO receive route. Start with no included lines. Require deliberate source line inclusion and positive arriving/placement fields with exact sums, reviewed stable bin references and all line/placement limits. Show every included line's original ordered, prior received, closed, open and arriving values and all placements, with frozen recorded source/cost/unit context. Keep raw input and original source/bin revisions through refetch and require explicit re-review after stale or remaining errors. Reuse the marker, frozen-intent and outcome integration from `P05-S01-T009` for `purchase.receive`. Link the accepted receipt ID/Location and recorded movements. Update scoped reads after acceptance and retain actionable unknown with safe close/back navigation. Keep dispatch gated until real receipt source/API/lookup/replay/storage/epoch/error qualification succeeds.

### P05-S02-T010 — Full remainder-closure review

**Depends on** T002, T005, T006, T007, T008.

Offer closure only in the eligible partial state. Show all original ordered, cumulative received, open and to-close values, including zero on completed lines. Require the exact normalized reason and reviewed source revision. Keep reason in the request and authorized memory. Use the same pre-Fetch marker, duplicate guard, explicit replay and route-lived recovery for `purchase.close`. Show preserved physical stock and distinguish Closed from Received. Keep dispatch gated until the real partial-receipt-to-closure API, lookup, reason conflict, replay, storage/privacy, error and outcome procedure passes.

### P05-S02-T011 — Real receipt and closure recovery, deferred

**Depends on** T004, T005, T006, T007, T009, T010.

When authorized, suppress the browser reply after real commit and recover the original receipt or closure through current-authorized lookup. Replay old accepted issue/receipt after later progress. Check semantic mismatch, exact marker capacity/bytes and storage-before-Fetch, known offline and no queue, bounded inspections, later definitive denial with prior unknown, and lost-body read-only recovery. Test tab/reload/reauth/logout/demo and late callbacks against real scope. Capture uncertainty and quiesce before owned cleanup.

### P05-S02-T012 — Receiving screens and accessibility, deferred

**Depends on** T008–T011.

When authorized, qualify queue/history/detail, arriving form and full placement review, closure and outcome dialogs, and affected PO routes on real partial/final/closed/cancelled sources. Cover narrow/long/large states, errors, provider lifetimes, keyboard, screen-reader focus and one announcement, and enabled close/back during unknown. Use §6 lanes and label touch emulation accurately.

### P05-S02-T013 — Full P05 integration and readiness audit, deferred

**Depends on** T002–T012.

When authorized, run affected repository and actual API/replica/web assertions over normal source histories. Trace issue→receipt60 with independent invalid41, valid40, closure40 and cancellation branches. Audit exact recorded snapshots, stock/movement/source/result/lookup transitions, races, scope/privacy, and all four forms' actual dispatch gates. Verify the purchase-side contracts available to later reports, seed, integrated and operational consumers.

### P05-S02-T014 — Phase exits, traceability and downstream handoff, deferred

**Depends on** T001–T013 and the applicable results from both sprints.

When authorized, reconcile `P05-EXIT-001`–`P05-EXIT-020`, sprint assertions, current evidence and status records. Hand P10 canonical positive incoming, progress, receipt and movement facts together with its other source prerequisites and the reconciled C32-01 `7+2=9` report oracle. Hand P11 normal seeded service/frozen identity and safe projection boundaries. Hand P12 actual downstream reservation/source, integrated no-opening scenario and concurrency assertions. Keep P13 actual topology/proxy/restore/lost-tail requirements open until their own procedures run.

## 6. Build checks, qualification, and stop point

### Development checks

- Confirm current Node/pnpm and scripts in [root package.json](../../../package.json) against the lockfile. Build shared contracts before consumers. Use `pnpm run typecheck` and `pnpm run build` for affected integration, with narrower checks during development as needed. Review task-scoped diffs and fix introduced compile/type failures.
- Check actual API composition, private routes, source/receipt/operation linkage and implemented P03/P04 collaborators before committing each code slice. Preserve D30 scalar and lookup boundaries through the browser bundle and API.

### Deferred qualification to keep assigned

- Retain S01-T007/T010/T011/T012, S02-T006/T011/T012/T013/T014, and the qualification portions of mixed tasks, including all four form safety gates. When enabled, execute the owners' exact AC/VERIFY and evidence procedures. Label actual composed, replica, browser, AT and policy-layer results separately.
- Use independent no-opening purchase oracles. Issued PO100 shows open100 and H/R/A at zero. Receipt60 gives open40 and H60/R0/A60. Invalid41 has no effect. Valid40 completes receipt with H100. In a separate branch close40 after receipt60 gives ordered100/received60/closed40/open0 with H60 and unchanged movement count. Independent unreceived cancellation keeps ordered100 with received/closed/open0 and zero physical effect. Keep the later full AS-001 shipment/count reconciliation, actual receipt into a reserved bin, full D32 sample, full reports/CSV and host/restore checks with their receiving phases.
- Run applicable format/lint, unit/component, API/replica, and Playwright checks when qualification is enabled. Cover stable Windows Chrome, Edge and Firefox plus Playwright Chromium, Firefox and WebKit. Use applicable 320×800, 390×844, 768×1024, 1024×768 and 1440×900 lanes with each evaluated screen at least 390 and 1440. Label Chromium/WebKit touch emulation. Run keyboard and NVDA with Edge, contrast, 200% text and zoom, 320 CSS-pixel reflow, text spacing, forced colors and reduced motion. Keep missing required lanes `NOT RUN`.
- Bind actual procedures and independently observed assertions via [D37 §14](../../37_Requirements_Traceability_Matrix.md) and [evidence conventions](../Evidence/README.md) only when qualification is enabled. Derive summaries from the owning sprints. Mark Phase 05 and M2 complete only when the applicable scope and actual phase exits agree.

Stop at the Phase 05 boundary. Receiving and closure consume canonical stock and accepted-operation services. Later source workflows, public sample, reports, and deployed-host work remain with their named phases.

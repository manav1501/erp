# Phase 07 Cursor implementation plan

**Current execution contract (DEC-023):** This guide is implementation scope only. P00–P13 DONE means complete buildable implementation and brief progress/handoff updates; continue without asking to run deferred checks. All test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation in the older guide below are routed to [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md) through the [migration index](../Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). Source task records/protocol own current completion rules. Preserve required production behavior.

> Project — Stockroom Inventory and Warehouse ERP
>
> Prepared — 2026-12-09, Asia/Calcutta
>
> Coverage — 28 existing tasks across two sprints
>
> Operating mode — Development first


**Current resume authority (2026-12-09):** read [HANDOFF](../HANDOFF.md), [PROGRESS](../PROGRESS.md) and the canonical task state before acting. Historical branch/HEAD/task-start instructions in this prompt are superseded by those records. P01/P02 source exists with qualification open; P03 already has partial catalog/contact/location API/UI code on the existing P03 branch. Do not restart P02 or scaffold P03 from an old checkpoint. This prompt owns no task status, verification pass or automatic phase merge.

## 1. Assignment and workflow

When assigned to implement Phase 07, turn Phase 06's normally Confirmed sales orders into full preparation, same-owner Picked cancellation with return acknowledgement, one full shipment from the order's own active reservations, and immutable shipment history. The [phase plan](00_Phase_Plan.md) owns scope and exits. [Sprint 01](P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md) and [Sprint 02](P07-S02_Shipment_Posting_Tracking_and_History.md) own the atomic tasks, dependencies and AC/VERIFY rows. Use the [master plan](../00_Master_Implementation_Plan.md), [central schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [agent protocol](../AGENT_PROTOCOL.md), and [master execution prompt](../MASTER_EXECUTION_PROMPT.md) for authorized execution. Treat older absence or unbound statements as historical observations. This file is a handoff for a later Cursor assignment.

### Development-first mode

- Follow [AGENTS.md §3](../../../AGENTS.md) and the [Cursor development-first rule](../../../.cursor/rules/development-first.mdc). Implement compiled contracts, canonical backend behavior and real React consumers. Keep one active task. Fix affected compile/type failures and advance to the next code task with usable dependencies.
- Defer routine suite runs, matrix expansion, evidence files, AC/VERIFY closure, and phase/D37/PROGRESS/HANDOFF reconciliation until explicitly re-enabled. Leave those obligations open. Missing browser, AT or host targets leave qualification pending while independent code work proceeds.
- Preserve the action gates in §3. Implement real normal API and browser consumers with live dispatch held until the applicable source, recovery and per-form safety qualification earns promotion. An isolated constructor-injected composition can exercise normally applied services when authorized. Preserve any real prerequisites for dependent runtime work.

### Future Git workflow

1. Refresh Git status, worktree, log and producer source. Start or resume `codex/p07-picking-shipments` from the agreed integration revision containing the consumed P02–P04 and P06 capabilities. Preserve unrelated edits and untracked files.
2. Stage scoped changes and make a local Conventional Commit per implemented atomic task or tightly coupled slice, for example `feat(P07-S02-T003): post a full own-reservation shipment`. Follow the [task-wise commits rule](../../../.cursor/rules/task-wise-commits.mdc). Keep deferred qualification open after code commits.
3. When the applicable scope and owning records support authorized Phase 07 completion, inspect integration state, check out `main` and merge with a merge commit such as `git merge --no-ff codex/p07-picking-shipments -m "merge(P07): picking and shipments"`. Report both branch tips and retain the phase branch unless asked to delete it. Remote pushes, PRs and deployment require separate assignment.

## 2. Starting snapshot and source reuse

On 2026-12-09, `D:\POC\ERP` was on `codex/p03-catalog-contacts-locations` at `206a881`, with local `main` at `3e9c827` and pre-existing untracked files. Both Phase 07 sprint files exist. The inspected Sales, Inventory and Purchasing modules held persistence models. Private Sales Orders and Shipments were placeholder routes. Recognized sales write patterns exist at the demo denial boundary. Inspect current code again when Cursor starts and confirm actual P06/P04 producers before using them.

| Capability | Existing source and producer locators |
| --- | --- |
| Sales source, event, immutable shipment and installed definitions | [Sales order model](../../../backend/src/modules/sales/models/salesOrder.model.ts), [event model](../../../backend/src/modules/sales/models/salesOrderEvent.model.ts), [shipment model](../../../backend/src/modules/sales/models/shipment.model.ts), [model registry](../../../backend/src/infrastructure/database/registerModels.ts), [database setup](../../../backend/src/scripts/database/setupDatabase.ts) |
| Frozen confirmed plan, own active set and same-owner cancellation | Inspect actual P06-S02 source and its T013/T014 interface and results. Start from the [Phase 06 Cursor plan](../Phase_06_Sales_Orders_and_Reservations/P06_CURSOR_IMPLEMENTATION_PLAN.md) and canonical [reservation model](../../../backend/src/modules/inventory/models/reservation.model.ts). |
| Core transaction, checked stock and accepted evidence | [Core runner](../../../backend/src/infrastructure/database/transactionRunner.ts), [checked primitives](../../../backend/src/infrastructure/database/checkedPrimitives.ts), [balance model](../../../backend/src/modules/inventory/models/stockBalance.model.ts), [movement model](../../../backend/src/modules/inventory/models/stockMovement.model.ts), and [accepted operation model](../../../backend/src/modules/inventory/models/postingOperation.model.ts). Verify actual P04 implementations through the [Phase 04 Cursor plan](../Phase_04_Inventory_Core_and_Stock_Integrity/P04_CURSOR_IMPLEMENTATION_PLAN.md) and current code. |
| Current scope and HTTP composition | [Workspace access](../../../backend/src/modules/workspaces/workspaceAccess.ts), [HTTP security](../../../backend/src/http/accessSecurity.ts), [router](../../../backend/src/http/router.ts), [response boundary](../../../backend/src/http/apiResponse.ts), [contract exports](../../../packages/contracts/src/index.ts) |
| Shared private frontend | [Router](../../../frontend/src/app/router/AppRouter.tsx), [app providers](../../../frontend/src/app/providers/AppProviders.tsx), [typed transport](../../../frontend/src/lib/api/accessApi.ts), [URL parser](../../../frontend/src/lib/query/readUrl.ts), [list hook](../../../frontend/src/lib/query/useReadList.ts), [server table](../../../frontend/src/components/tables/ServerTable.tsx), [review dialog](../../../frontend/src/components/ui/ReviewDialog.tsx), [outcome panel](../../../frontend/src/components/feedback/OperationOutcomePanel.tsx) |

Start with `P07-S01-T001`. Compare the [handoff](../HANDOFF.md), [progress](../PROGRESS.md), [decisions](../DECISIONS_LOG.md), and [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) with the actual checkout. P06-S02 is the S01 hard prerequisite. Verify consumed P04 coordinator/own-set/recovery and P02/P03 current authority, master and location controls. S02 consumes actual S01 preparation and same-owner return cancellation. Positive stock can come from guarded P04 opening or normal P05 receipts. P05 is an optional stock origin and is specifically needed for the real no-opening receive-to-ship prefix.

## 3. Contracts, gates and routes

| Area | Owning specifications |
| --- | --- |
| Fulfillment, frozen sales commitments and stock semantics | [D20 §§3–11](../../20_Picking_and_Shipment_Confirmation_Spec.md), [D19 §§7–10](../../19_Sales_Orders_and_Reservations_Spec.md), [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md) |
| Exact BSON, wire and transaction contracts | [D29 §§7.2, 9, 12–13, 15–16](../../29_Data_Model_Spec.md), [D30 §§2–6, 10, 13–15](../../30_API_Contract_Spec.md), [D31 §§4–8, 10, 14–16](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) |
| Current private authority, masters, archive and plans | [D12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md), [D14](../../14_Product_Catalog_Spec.md), [D15](../../15_Suppliers_and_Customers_Spec.md), [D16](../../16_Warehouses_and_Bins_Spec.md), [D24](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md) |
| Client state, design and exact routes | [D07](../../07_State_Management_Architecture.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) |
| Acceptance, target/workload, later consumers and traceability | [D10](../../10_User_Journeys_and_Acceptance_Criteria.md), [D23](../../23_Dashboard_Reports_and_CSV_Export_Spec.md), [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md), [D34](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [D36](../../36_Monitoring_Backup_and_Recovery.md), [D37](../../37_Requirements_Traceability_Matrix.md) |

- **First live Mark picked.** P07-GATE-003 requires the same Sales cancellation owner, exact full-return input, real Picked cancellation server path and usable return UI to qualify first. Build normal preparation in owned integration while live Mark picked remains disabled. T005 qualifies full return and T006 qualifies the actual Mark picked consumer before promotion.
- **Source and physical handling.** Use the exact frozen plan in one warehouse with current own active reservations. A user explicitly attests to each allocation's full preparation or actual return to its assigned bin. Incomplete preparation stays Confirmed/reserved. Any goods already handled must go back to their assigned bins before abandoning preparation or using Confirmed cancellation. Application acceptance does not independently observe goods or coordinate concurrent physical work. Conflicts and uncertainty direct the user to reconcile the source and original action before more handling.
- **Transactional admission.** Both Starter and Pro use current private authority and write origin/CSRF checks. Use the one business client/session and genuine ordered controls. Check current exact own rows, H/R and source state/revision. New pick and ship require current eligible relations. The narrow same-scope inactive-reference cleanup exception belongs to cancellation. Honor independent D34/D35 run/target/binding/constraint ownership before mutable procedures and quiesce and reconcile late work before exact cleanup.
- **Accepted identity and dispatch.** `sales.pick`, `sales.cancel` and `sales.ship` require `Idempotency-Key`. Reuse P04's original-intent accepted preflight, mandatory same-session recheck, abort of provisional controls on a hit, and fresh authorized primary-majority reconfirmation. Use recorded acceptance before new-admission predicates and separate it from the current SO DTO. Each browser form requires real source/API, pre-Fetch marker, result lookup, replay, and scoped lifecycle checks before live dispatch. First shipment additionally requires actual current Picked with an intact own set, the full transaction and history integration.

| API under `/api/v1` | Private web |
| --- | --- |
| `GET /shipments` with `view=to-pick` (default), `ready-to-ship`, or `history` | `/app/shipments` with the corresponding views |
| `GET /sales-orders/:id/pick-list`, `POST /sales-orders/:id/pick` | `/app/sales-orders/:salesOrderId/pick-list` with full Mark picked review |
| Existing `POST /sales-orders/:id/cancel`, extended for Picked | `/app/sales-orders/:salesOrderId/cancel` with whole original-bin return checklist |
| `POST /sales-orders/:id/shipments`, `GET /shipments/:id` | `/app/sales-orders/:salesOrderId/ship`, `/app/shipments/:shipmentId` |
| Existing `GET /sales-orders/:id/events`, `POST /operations/lookup`, `GET /operations/:operationId` | Actual linked SO timeline, accepted result and recovery through existing owners |

Use exact finite D30 query/body, method/header/no-store, response and scoped Problem contracts. Keep custody of physical actions with the owner. Pick-list is the preparation screen, and the shipment service owns a single full acceptance with immutable tracking text. Demo write denials remain server-enforced even with a valid private cookie.

## 4. Sprint P07-S01 — Queues, preparation and Picked return cancellation

Use the [S01 task blocks](P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md). All tasks also depend on their actual consumed external interfaces. Verification-only dependencies remain attached to their original gates and procedure claims.

### P07-S01-T001 — Establish P06 and stock-platform readiness

**Depends on** inspection of actual P06-S02 and consumed P04/P02/P03 capabilities.

Verify normal confirmation, frozen current full plan/active own set, source revision/events, same cancellation owner, P04 runner/evidence/current lookup and client recovery, genuine master/stock/access controls, manifests and installed constraints. Identify lawful stock producer and independently owned fixture context for later procedures. Report the exact missing producer or next ready code task. Readiness is earned by inspection and applicable procedure results.

### P07-S01-T002 — Canonical pick and return contracts

**Depends on** T001.

Reuse source/event/reservation/accepted owners. Implement strict `PickList`, queue and event DTOs, `Expected+{acknowledgements:InAck[1..200]}`, and exact existing `CancelSalesInput`. `InAck` contains only `allocationId` and canonical positive string `quantity`. Retain public number mapping and D29 bounds/nullable fields. Confirm exact source-action/key, order revision/event, reservation and operation validators and indexes through existing setup. Persist pick acknowledgements in the picked event and Picked returns in cancellation/event, with every prior state and existing Draft/Confirmed empty-return rule intact.

### P07-S01-T003 — Scoped fulfillment queues and complete pick list

**Depends on** T002.

Implement default To pick=Confirmed and Ready to ship=Picked in exact `FulfillmentQuery` using q/customer/warehouse/ship Day, ship-date ascending, stable ID tie-break, full matching counts and 25 default/100 maximum pagination. Build bounded read-only `PickList` from accepted saved facts, up to 200 allocations ordered by recorded bin code/SKU/stable IDs. Preserve accepted history on historically confirmed terminal orders. Never-confirmed Draft/Cancelled returns scoped `STATE_CONFLICT`. Missing or inconsistent relations yield unavailable/integrity feedback. Wire real authorized queues, pick-list links and complete accessible list. Keep action dispatch gated by its actual action task. S02 owns posted history.

### P07-S01-T004 — Atomic full preparation

**Depends on** T002 and T003.

Implement `sales.pick` on the existing sales/accepted coordinator. Validate current auth and original key/body/source, then for new work require Confirmed, original revision, valid current relations and whole exact own active set. Require a complete nonduplicated acknowledgement of each full planned quantity. Use current own rows even at A=0 and use current facts for control writes. Commit genuine control-only balance participation, one source CAS to Picked with stamp, one `picked` event with effect `none` and full acknowledgements, and accepted evidence last in one sequential transaction. H/R, reservation lifecycle, stock freshness and movements remain unchanged. Stable IDs span allowed retries. Live promotion also requires T005 and T006.

### P07-S01-T005 — Same-owner Picked return cancellation

**Depends on** T003 and T004.

Extend the existing `sales.cancel` branch for Picked. Require exact original revision and complete full-quantity acknowledgements after actual return to the original assigned bins. Show every SKU, unit, bin and quantity with explicit per-allocation unchecked inputs. Preserve the existing Draft/Confirmed branch. In the same keyed transaction, verify full current own active rows and shared controls, release only this order's exact R and stamp rows released, preserve H, other orders and frozen plan/stamps, and commit Cancelled source, full returns, release event and accepted evidence. No positive movement is created. Integrate actual current authorized result/lookup/history and the marker/recovery pattern from §6. Qualify the real Picked return path before enabling it or promoting Mark picked.

### P07-S01-T006 — Full preparation review and safe Mark picked

**Depends on** T003, T004, T005.

Build complete owner preparation and explicit row acknowledgements with all rows initially unchecked and each stable allocation preserved through grouping/scrolling. Freeze reviewed SO revision/body/order/key at dispatch. Keep incomplete work Confirmed with the original-bin instructions in §3. Use concrete normal source, shared route-lived outcome, minimal marker before Fetch, exact lookup/explicit original replay and epoch guards. Retain outcome across Close/Escape. Invalidate current source/timeline and queues only after known acceptance, keeping H/R authoritative. Qualify actual source/API/error/accepted/unknown/refresh behavior before enabling Mark picked, after T005's return gate has passed.

### P07-S01-T007 — Real Picked and returned read consumers

**Depends on** T003, T005, T006.

Connect actual source membership, finite timeline, pick-list and result reads. Confirmed appears To pick, Picked moves to Ready to ship, and Cancelled stays in historical source and pick-list reads. Preserve frozen commitments, picking/return evidence and released row identities after allowed metadata/address edits. Scope source/customer/bin/product/movement links and preserve errors. Refresh R/A after accepted cancellation and keep stock unchanged after pick. Recorded accepted Picked and current Cancelled may both be correct. Qualify populated membership with normal producer records when enabled.

### P07-S01-T008 — Preparation and return faults and races, deferred

**Depends on** T004–T007.

When authorized, compare complete real source/stock/own rows/event/control/use/evidence facts around staged faults and same/different-key preparation and pick/cancel races. Use separate sessions and both legal orderings plus true pre-fence overlap and D34 fresh fixtures. Cancel-first rejects pick. Pick-first cannot let the stale Confirmed empty-return request release the Picked order. Keep unrelated commitments and genuine physical facts intact.

### P07-S01-T009 — Original-intent recovery and action lifetimes, deferred

**Depends on** T004–T008.

When authorized, exercise real accepted response loss, definite abort, commit ambiguity, bounded recovery and late settlement. Test original replay after state changes, in-transaction recheck/reconfirmation and changed source/revision/acknowledgement/order key conflicts. Verify exact minimal marker, storage limits/failure, explicit same-memory replay, reload payload loss, bounded read-only lookup and current access retirement. Keep the original unknown until adequate evidence and avoid repeated physical handling. Preserve D31 bounds and no fresh body after possible commit dispatch.

### P07-S01-T010 — Current scope, admission and cleanup, deferred

**Depends on** T004–T007.

When authorized, verify private scope, source/secondary parent identities, both plans, current session/origin/CSRF and direct demo denials. Exercise lawful master/control contention and active archive blockers. Treat the narrow same-scope cleanup exception as cancellation behavior and qualify it at its actual layer. Verify targeted quiesced teardown and access epochs. Keep actual deployed proxy/security separate.

### P07-S01-T011 — Current browser and assistive matrix, deferred

**Depends on** T005, T006, T007, T009, T010.

When authorized, use §6 lanes for real queues, full preparation and return. Cover every row in the bounded 200-allocation review, dirty source/checklist behavior, incomplete handling, error, unknown and accepted-refresh-failed. Check keyboard, focus/summary, on-screen instructions and one announcement. Required missing lanes stay open.

### P07-S01-T012 — Stock/history coherence and workload, deferred

**Depends on** T007–T010.

When authorized, compare independent physical and active R facts in one coherent observation and prove the pick/release alternatives in §6. Include fully owned A=0 and unrelated lawful balance freshness change with intact own rows. Measure queue/list/event/result bounds, index plans, counts and representative workload under D29/D30/D34. Keep S02 physical clearance and later integrated producers pending.

### P07-S01-T013 — Validate the actual shipment handoff, deferred

**Depends on** T008–T012.

When authorized, validate real Picked producer, frozen line/destination/price/bin/allocation identities, exact current own active set, control versus stock freshness, same-owner cancellation, and first-pick gate evidence. Hand S02 current source revision, exact nullable tracking contract, scope/accepted/history interfaces and remaining ship/ship-cancel/zero cases. The actionable code interfaces can be inspected during development while formal readiness and affected runtime proof await qualification.

### P07-S01-T014 — Sprint reconciliation and resumable records, deferred

**Depends on** T013.

When authorized, reconcile current S01 task/phase results, sanitized D37 binding, blockers and actual HANDOFF with branch/revision, consumer limitations, unknown outcomes and next ready task. Record only earned scope. Retain further P07, M3 and system obligations with their owners.

## 5. Sprint P07-S02 — Full shipment, tracking and history

Use the [S02 task blocks](P07-S02_Shipment_Posting_Tracking_and_History.md) with their actual external capabilities.

### P07-S02-T001 — Establish Picked-source and posting readiness

**Depends on** inspection of actual S01 T013/T014 interfaces and results, plus consumed P02–P04 and P06 capabilities.

Verify actual normal Picked source, own active set, frozen recorded snapshots and source revision, real return-cancel and accepted evidence. Inspect current same-client runner/stock scope, installed constraints, lockfiles/scripts and independently owned context. Report exact missing interface and proceed with supported independent code work. Gated runtime work uses normal Confirmed→Picked and guarded stock producers.

### P07-S02-T002 — Shipment, tracking and immutable contracts

**Depends on** T001.

Implement strict `Expected+{trackingReference:Text(120)|null}` with required member, explicit null for absence, trimmed NFC plain text and D30 Unicode/control/line-break rules. Reject missing key, non-null blank and extra quantity/bin overrides. Reuse immutable `Shipment`, `PostedShipmentRow` and exact result/event/movement/own row contracts with 100 lines and 200 total allocations. Check installed `uq_shipments_order`, `uq_shipments_operation`, reference/query and seed definitions, action-key/single-source-action, movement source-effect and event constraints. Preserve historical `SH-` reference and exact source-derived snapshots through existing setup and DTO owners.

### P07-S02-T003 — Atomic full own-reservation shipment

**Depends on** T002.

Implement `sales.ship` with stable operation/shipment/line/event/movement IDs and current auth/CSRF/origin. Reconcile matching accepted intent before new state/master/revision gates. For new action validate Picked and original revision, complete frozen source/destination and exact full own active set. Group own quantities by balance and check current active sums, exact row/quantity identity and guarded CAS. Decrement both H and R by own quantities, advance stock freshness, consume each whole matching row with the ship stamp and preserve other orders. Own intact reservations work at free A=0. Store one immutable source-derived shipment and a linked negative `salesShipment` per allocation using source=shipment, source line=shipment line, contribution=original allocation and leg=`shipment`. CAS source to Shipped with shipment ID/stamp, append one `shipped` event with `consume` and full plan/shipment links, and insert accepted evidence last in the same majority transaction. First acceptance is 201 with actual Location, exact replay 200 with applicable Location. Keep tracking as inert immutable text and all external physical/carrier activity outside the transaction callback.

### P07-S02-T004 — Shipment history and linked detail screens

**Depends on** T002 and T003.

Implement `view=history` and scoped detail with actual immutable records, literal shipment/SO-reference search, customer/warehouse/source filters and posted-at descending with stable ID tie-break. Translate workspace posting Days into inclusive-start/exclusive-next-day intervals and keep planned ship Day separate. Preserve scoped 25/100 page limits, exact full counts and per-response coherent observation. Wire history, detail and authorized source/customer/movement links with real loading/empty/error/stale states. Display recorded price/unit/destination/location/tracking/actor/time separately from current labels. No tracking search or editing surface.

### P07-S02-T005 — Full shipment review and safe dispatch

**Depends on** T003 and T004.

Build the Picked-only route with complete recorded plan, customer, destination, prices, units, quantities and own bins. Treat shipping date as context. Track temporary plain text with deliberate empty-to-null mapping and send required `trackingReference`. Freeze the exact review, source/key/revision and scope through the marker and outcome coordination in §6. Keep return-cancel reachable only in valid current scope and without a conflicting local intent. Record accepted shipment before invalidating current source, queues, reservations, inventory, movements and shipment/customer/history consumers. Link the actual result and retain accepted/unknown through Close/Escape. Qualify normal null/supplied tracking and source/API/lookup/replay/storage/access/error behavior before enabling dispatch.

### P07-S02-T006 — Consumed commitments and retained source consumers

**Depends on** T003–T005.

Integrate actual Shipped source and immutable shipment, consumed own rows, the complete shipped event and physical negative contributions. Preserve confirmed/picked stamps and readable historical pick list. Move the accepted record into History and remove current work from Ready to ship. Connect actual source/timeline/customer/bin/product/movement/history/accepted reads, and refresh existing archive, dashboard and report consumers where implemented. Preserve accepted historical status and source snapshots through current changes and replay.

### P07-S02-T007 — Atomic shipment faults and terminal races, deferred

**Depends on** T003, T005, T006.

When authorized, inject staged after-write faults across controls, H/R, reservation rows, source/shipment/movement/event/acceptance and compare complete coherent before/after facts. Race same-key and distinct-key shipment and actual full-return cancellation versus shipment with separate sessions, A-first/B-first/true pre-fence overlap and ten fresh-fixture critical repeats. Assert exactly one legal terminal result, no mixed consumed/released set and no orphan effect. Use the independent stock outcomes in §6.

### P07-S02-T008 — Actual shipment replay and recovery, deferred

**Depends on** T003, T005, T006, T007.

When authorized, prove response loss/restart, exact old-revision replay, same-key changed source/revision/tracking conflict, majority visibility/recheck and no replay writes. Exercise actual definite abort versus ambiguous commit and late ownership. Verify marker-before-Fetch, no queue, accepted-before-refresh, original in-memory replay, body-loss read-only recovery and access-epoch isolation. Keep absent or denied lookup separate from original no-effect and never prompt blind reship or physical return.

### P07-S02-T009 — Scope, eligibility and history security, deferred

**Depends on** T003–T006.

When authorized, verify current and expired/disabled access, same-workspace wrong-parent and foreign source/effects, both private plans, strict method/origin/CSRF/DTO and direct demo denials. Exercise real legal master/control overlaps and lawful active archive blockers. Qualification distinguishes authorized original replay/history after allowed archive or plan change from new shipment eligibility. Verify no private late response or cache leak.

### P07-S02-T010 — Current shipment browser and assistive matrix, deferred

**Depends on** T004, T005, T006, T008, T009.

When authorized, cover actual dispatch, history and detail on §6 lanes, including full 100-line/200-allocation review, null/supplied/invalid inert tracking, stale, access retirement, duplicate, unknown, and accepted-refresh-failed states. Check full keyboard traversal, live status, focus and reachable close/back. UI reports recorded dispatch rather than a delivery or carrier result.

### P07-S02-T011 — Durable zero and lawful archive qualification, deferred

**Depends on** T003, T004, T006, T009.

When authorized, use guarded opening4→confirm4→pick→ship4 to prove H0/R0/A0 with the same canonical balance, firstUse and unit/currency provenance. Fresh-key opening on the used zero tuple fails and original accepted opening replay never replenishes. Prove lawful archive blockers before ship, then archive only after all stock, commitments, open operations and child constraints permit it. Verify recorded source, shipment, pick-list, customer/product/bin, accepted and physical history remain scoped and readable. Keep later count/restore/global first-row proof open.

### P07-S02-T012 — Conservation, real receive-to-ship prefix and read bounds, deferred

**Depends on** T006, T007, T008, T009, T011.

When authorized, compare coherent full physical contributions and active own sums to balances with independent values, including multi-bin/product and zero. Where actual P05 is ready, run no-opening PO100→receive60→confirm30→pick→ship30. Expect H30/R0/A30, POopen40 and exactly +60/-30 physical effects. Normal closure40 then leaves H30/open0 and adds no movement. Keep this branch open when its producer is unavailable. Measure exact list/queue/detail/event/result projections, query/index plans and finite counts/deadlines under representative data. Verify coherent observation across interleaved internal reads.

### P07-S02-T013 — Validate P07 and M3 contribution, deferred

**Depends on** T007–T012.

When authorized, validate actual both-sprint interfaces and acceptance, including current versus recorded scope and lineage, terminal races, A0/zero/archive and recovery. M3 additionally needs earned P06 confirmation, shortage and own-cancel results. Hand P09 current reservation/freshness facts, P10 actual shipment/dispatch/history facts with remaining source prerequisites, P11 normal seed/projection entry points, P12 full conservation and P13 operational reconciliation/late-work boundaries.

### P07-S02-T014 — Phase exits and resumable records, deferred

**Depends on** T013.

When authorized, reconcile `P07-EXIT-001`–`P07-EXIT-020`, both sprint task results, exact sanitized evidence and existing D37/PROGRESS/HANDOFF/DEC/BLK records. Keep prior failures and unknown intent visible. Record real branch/revision, supported consumers and next dependency-ready action. Retain later count29/-1 and complete no-opening scenario, full D32 seed, reports/CSV/workload, native/host/restore and release under their owners.

## 6. Build checks and retained qualification

- Confirm actual Node/pnpm, lockfile and scripts in [root package.json](../../../package.json). Build shared contracts before API and web consumers. Use `pnpm run typecheck` and `pnpm run build` for affected integration, with narrower checks during development. Check runtime exports, mounted routes and scoped diffs before each authorized code commit.
- Use the P04 route-lived coordinator on each real form. Write a valid closed minimal `stockroom.operations.v1` marker before Fetch, up to 20 unresolved per tab and 2 KiB UTF-8 each. Keep tracking/address/checklist and the exact body in authorized memory only. Apply `retry:false`, `networkMode:always`, pre-Fetch offline check and local duplicate rejection. Storage failure gates new dispatch and leaves safe reads available. Lookup is protected and source-bound, with bounded read-only inspection at 1/2/4/8 seconds respecting `Retry-After`. Only explicit replay with the original surviving complete body/key and current authority is eligible. Reload after payload loss permits read-only recovery. Guard old-epoch responses and distinguish uncertain delivery, accepted and separated refresh failure. Use D31's shared eight-second body window and 15-second response budget, at most three body attempts and three same-transaction commit calls with the specified time remaining and retry policy.
- Retain S01-T008–T014 and S02-T007–T014 plus the exact safety/qualification portions of mixed tasks. When re-enabled, run applicable format/lint, scoped unit/component/API/replica and Playwright assertions. Use normal owned fixtures and verify independent H/R/A. From H10/O1R4/O2R2, pick gives H10/R6/A4, alternative full return/cancel gives H10/R2/A8 without physical effect, and alternative ship gives H6/R2/A4 with negative4 only once. The fully owned H4/R4/A0 branch can ship. Capture controls/events/effects and source/accepted records along with numeric outcomes.
- Cover stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit. Use applicable 320×800, 390×844, 768×1024, 1024×768 and 1440×900 layouts with each changed screen at least 390 and 1440. Label touch emulation. Include actual keyboard and NVDA with Edge, contrast, 200% text/zoom, 320 CSS-pixel reflow, spacing, forced colors and reduced motion. Record `NOT RUN` for missing required lanes. Bind actual scoped results to [D37 §14](../../37_Requirements_Traceability_Matrix.md) and [evidence conventions](../Evidence/README.md) when enabled.

Stop implementation at the Phase 07 boundary. M3 is a combined P06/P07 result. Later transfer, count, dashboard/report, sample/publication and operational work stays with its named phase.

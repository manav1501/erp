# 19 - Sales Orders and Reservations Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/19_Sales_Orders_and_Reservations_Spec.md`  
> Status: authored sales/reservation domain specification; no sales, reservation or cancellation checks executed.

## 1. Purpose and contract ownership

Define sales drafts, reviewed whole-order confirmation, bin allocation, shortages, reservation history and pre-shipment cancellation. This document elaborates **FR-SAL-001 through FR-SAL-004**, UJ-007 and related assertions in AS-003 through AS-006 from the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

| Owner | Responsibility |
| --- | --- |
| This document | SO lifecycle/fields/snapshots, sales allocation policy under Q-001, whole-order commitments, shortage behavior and cancellation/release contract. |
| [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md) | Current owner/workspace access, currency controls, CSRF, privacy and demo separation. |
| [14](14_Product_Catalog_Spec.md), [15](15_Suppliers_and_Customers_Spec.md), [16](16_Warehouses_and_Bins_Spec.md) | Product/unit/default rules, customer/shipping snapshots and eligible warehouse/bin identity/archive controls. |
| [17_Inventory_Balances_Movements_and_Audit_Spec.md](17_Inventory_Balances_Movements_and_Audit_Spec.md) | Canonical balances/reservations, quantity/revision invariants, movements and reconciliation. |
| [20_Picking_and_Shipment_Confirmation_Spec.md](20_Picking_and_Shipment_Confirmation_Spec.md) | Pick queue/list/preparation, detailed physical-return interaction and full shipment/tracking/history, consistent with the cancellation boundary here. |
| [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md), [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact fields/enums/indexes, preview/action DTOs/paths/errors and conditional-write/key/replay algorithms. |
| [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [34](34_Testing_Strategy_and_Test_Data.md), [37](37_Requirements_Traceability_Matrix.md) | Actual synthetic data, executable procedures and task/check/evidence mapping. |

Linked future files may be absent. This request creates only this document; it creates no orders, allocations, code, related specifications or progress entries.

## 2. Included scope and selected decisions

Both Starter and Pro owners can draft, confirm, cancel and inspect sales in their eligible active warehouse. Fulfillment ships the full order from that warehouse under document 20. Public demo visitors can browse supported synthetic sales/history views and cannot reserve, cancel, pick or ship.

No partial sales confirmation/shipment, split-warehouse fulfillment, automatic backorder, reservation expiry/reallocation, returns, customer portal, notification delivery, invoice/payment/tax ledger or price-list engine is introduced. A purchase receipt may increase later availability but never automatically confirms a waiting Draft.

The local **D19** labels are domain decisions, not new feature IDs, tasks or implementation evidence.

| Decision | Selected first-release rule |
| --- | --- |
| D19-01 | Lifecycle is Draft → Confirmed → Picked → Shipped, with explicit Cancelled from eligible unshipped states. Literal persisted/wire enum spelling belongs in 29/30. |
| D19-02 | Only Draft permits ordinary customer/warehouse/date/shipping/line edits. Confirmation freezes the reviewed commercial/destination facts and reserves every line or none. |
| D19-03 | Persisted Draft has one active customer, one active fulfillment warehouse, a valid ship date and 1-100 valid lines, with one product per line and no duplicate product. Shipping may remain unselected in Draft, but must be complete before confirmation. |
| D19-04 | Automatic allocation uses eligible bins in canonical bin-code ascending order, then stable bin ID, greedily taking available units until each line is satisfied. No FIFO/age/expiry policy is implied. |
| D19-05 | The owner reviews a server-generated plan. Confirmation validates the exact reviewed allocations/revisions and current policy; no silent bin substitution or manual override is included. |
| D19-06 | At most 200 total line/bin allocations per confirmed order. Insufficient stock and an allocation-complexity limit are distinct failures; neither permits partial reservation. |
| D19-07 | Reservations remain until matching full shipment consumption or eligible cancellation release; session expiry, picking or date passage does not release them. |
| D19-08 | Draft cancellation has no commitment effect; Confirmed cancellation releases only matching commitments; Picked cancellation additionally requires the complete return-to-assigned-bin acknowledgement in section 8. |
| D19-09 | Confirmation/cancellation have durable intent identity and atomic source/reservation/audit effects. Accepted replay is reconciliation, not a new state transition. |

These resolve the sales portion of Q-001 and refine the cancellation procedure left open by earlier documents. Document 20 must preserve them while elaborating fulfillment. Bounds are selected domain limits requiring compatible API/resource qualification, not throughput guarantees.

## 3. Lifecycle and commitment invariants

| State | Required meaning | Eligible behavior |
| --- | --- | --- |
| Draft | Saved planned order; no active reservations or physical effect. An incomplete shipping selection is visibly ineligible for confirmation. | Edit, review allocation, confirm if fully eligible, or cancel. |
| Confirmed | Every ordered line is fully allocated/reserved in the one fulfillment warehouse; commercial/destination facts frozen. | Pick under document 20, or cancel/release before shipment. |
| Picked | Preparation recorded against the same allocations; on hand/reserved remain unchanged by picking. | Full shipment under document 20, or picked cancellation with required physical-return acknowledgement. |
| Shipped | Entire order shipped once; matching reservations consumed and on hand reduced. | Read history only. |
| Cancelled | Unshipped order ended; no active matching reservation remains. Retain original facts and any reservation/release/pick history. | Read history only. |

No reopen, unconfirm-to-Draft, partial reservation status, edit-after-confirm or direct ship-from-Draft/Confirmed shortcut is included. The UI may display a failed confirmation's shortages without persisting a new order lifecycle state.

For each accepted line allocation:

```text
allocatedQuantity > 0
allocatedQuantity = remainingActive + consumedByShipment + releasedByCancellation
all component quantities are nonnegative whole units
sum allocatedQuantity for an order line = its complete ordered quantity
```

Confirmed/Picked allocations remain fully active. Full shipment consumes them; cancellation releases them. No allocation may be both consumed and released, and no terminal action may consume another order's reservation. Exact storage fields/state enums belong in document 29; the equation is a domain invariant, not an instruction to maintain redundant unchecked counters.

For each product/bin, canonical reserved equals remaining active allocations across all orders and stays within on hand. Confirm/release/consume changes advance the balance mutation revision under document 17. Picking alone changes neither balance quantity nor that stock/commitment revision.

## 4. Draft fields, identity and frozen facts

### 4.1 Header and line concepts

These are domain values, not final database/JSON definitions. Documents 29/30 own precise shapes, optional/null semantics, IDs, reference format/allocator and errors.

| Concept | Required rule |
| --- | --- |
| SO identity/reference | Stable internal ID, server-derived workspace and stable server-assigned reference unique within workspace/document family. No gap-free numbering promise. |
| Customer | One active authorized customer record, not a supplier/login identity. Same-name customers remain distinct stable IDs. |
| Fulfillment warehouse | One active authorized warehouse; no per-line warehouse or split fulfillment. |
| Ship date | Required valid date-only planned date; past dates permitted for late/historical planned orders. Date passage does not post/cancel/release automatically. |
| Currency | Configured workspace currency bound to reviewed monetary context; no order-specific exchange rate/currency override. |
| Lines | 1-100 entries, stable line IDs, distinct active in-scope products, positive whole ordered quantity and nonnegative integer minor-unit price. |
| Totals | Checked quantity × unit price and order amount sum within the shared range. No implicit tax/discount/freight/receivable balance. |
| Customer snapshot | Required customer business identity/name and relevant deliberately reviewed contact facts; no entire address book or user security data. |
| Shipping snapshot | Either explicitly unselected in Draft or a complete reviewed address copied from the selected customer's eligible address book under document 15. At minimum address line 1 and supported country are required for confirmation. |
| Product/location snapshots | Stable IDs and required recorded SKU/name/unit, ordered quantity/price/currency and fulfillment warehouse code/name context. |
| State/revision/audit | Server-controlled lifecycle, public SO revision, actor/time and accepted source/event linkage. |

Reject empty/malformed/duplicate-product lines, unsafe arithmetic, negative/fractional quantities, invalid date/address/currency and privileged stock/status/role/workspace fields atomically. Blank numeric input is not zero; zero price is valid. A transient incomplete form need not be saved, but an accepted Draft must satisfy its required core fields/lines.

Retain line identity while reordering or changing quantity/price for the same Draft product. Replacing a product creates a new line identity; removed IDs must not be recycled in that order. After confirmation, no ordinary line/header/destination edit or allocation reassignment is allowed.

### 4.2 Defaults and shipping review

Selecting a product may initialize current default sales price; the owner can deliberately change a permitted Draft price. Catalog changes/refetch cannot reprice a saved line or dirty form. A recorded 1250-minor-unit line stays 1250 after the default becomes 1500; future new selections may use 1500.

On new customer/address selection or explicit refresh, validate reviewed customer revision, same-contact address identity and complete copied values. The designated default shipping address may initialize the selection, but a primary address alone is not an implicit shipping default. No valid address means the Draft visibly needs shipping setup before confirmation.

Changing customer invalidates the prior customer/address selection. Changing warehouse invalidates any allocation preview. No hidden foreign/default address, previous warehouse bin or same-code replacement may survive those changes silently.

Persist the required snapshots at Draft save. Later master name/address/default removal/edit does not rewrite them; deliberate refresh/reselection in Draft is explicit and reviewed. A previously saved complete address may be retained even if removed from the current master book; a new selection cannot select a removed entry. Confirmation freezes the saved reviewed destination, and shipment uses that snapshot rather than current customer defaults.

### 4.3 Draft admission and currency

Create/edit validates current owner/workspace, active customer/product/warehouse, reviewed new master selection/unit context and all required Draft fields. New creation has no prior SO revision; edit requires baseline `expectedRevision`. Save all submitted fields/reference controls atomically, preserving useful input on rejection.

Drafts create no reservations, physical movements or guaranteed stock. They do establish nonterminal master/location dependencies, product unit-use history and document 12's monetary-data guard, including zero prices. Draft save does not itself establish the permanent first-posting currency lock; accepted confirmation does. Cancellation does not erase saved monetary meaning or unlock product units/currency.

Use the genuine shared master/workspace controls from documents 12-16/31. A stale old-currency form cannot save the same numbers under another currency, and a unit change cannot win independently against first saved line reference. Snapshot preservation distinguishes retained facts from newly selected current master data.

## 5. Server allocation policy and owner review

### 5.1 Deterministic sales allocation under Q-001

For each line in the order's one fulfillment warehouse:

1. Resolve active product, active warehouse and active same-workspace child bins with authoritative current balances. Incoming purchases, transit, stock in other warehouses and another order's reservations are unavailable.
2. Compute available as on hand minus reserved for every eligible candidate balance; ignore candidates with zero available for allocation, without treating a failed query as zero.
3. Order candidates by immutable canonical bin code ascending, then stable bin ID. Take `min(unfilled line quantity, candidate available)` and continue until the line is filled or eligible stock is exhausted.
4. Preserve stable source line/bin identity for every positive proposed allocation. Do not allocate a product through a bin from another warehouse or fabricate absent-balance stock.
5. Evaluate every line. A stock shortage anywhere prevents the whole order from being confirmed.

One product per order line avoids duplicate-line competition inside the same SO. Multiple bins for one line are allowed within the same warehouse. For quantity 5 with A-01 available 3 and A-02 available 4, the proposed plan is A-01=3/A-02=2. Code order is a deterministic POC rule, not FIFO, age-based stock rotation or expiry management.

Do not cap candidate reads at the first 200 bins and report the rest as out of stock. Compute the true bounded-query stock result and required plan under the owning workload contract. If the complete plan would exceed 200 allocations, return a separate actionable allocation-complexity conflict, leaving Draft/reservations unchanged. Never silently truncate, choose a different allocation policy or partially confirm.

### 5.2 Preview, freshness and exact reviewed intent

Provide a server read/preview contract in document 30 that shows current complete proposed allocations or per-line shortages, SO revision, relevant balance identities/revisions and observation context. Preview performs no reservation, hold, durable operation acceptance or stock write. It is not a promise that the displayed units remain available.

The owner reviews SKU/unit, requested quantity, warehouse/bin plan, price/currency/destination and shortage feedback before explicit confirmation. No manual bin override or cross-warehouse search fallback is included. The submitted intent binds the exact reviewed plan, baseline SO revision and relevant balance revisions under document 30/31; browser-supplied allocations remain untrusted input.

For a new confirmation, the server validates the plan's source/product/bin relationships and recomputes current eligible stock/policy under the transaction boundary. If any line is now insufficient, return the authorized line-level shortage. If stock is sufficient but the reviewed plan, balance revisions or policy result changed, return a distinct stale-allocation conflict and require new explicit review. Do not silently allocate another bin or adopt new revisions.

A balance change away and back to the same quantities still changes its revision. A new candidate/policy observation must be validated consistently under document 31; a stale client plan or a no-op database touch cannot establish safe admission. Accepted replay is handled before these new-command freshness checks.

## 6. Whole-order confirmation and shortages

### 6.1 Atomic confirmation

The sales coordinator owns the transaction and passes its session to inventory and master/workspace collaborators. For a genuinely new accepted confirmation:

1. Resolve current access/security and safe key/payload/source identity; reconcile an existing accepted matching action first when applicable.
2. Validate Draft state and baseline SO revision, complete reviewed shipping/line snapshots, active same-scope customer/product/warehouse/bin eligibility and current currency context.
3. Recompute all lines' current availability, verify the reviewed allocation policy/plan/revisions and confirm that every line can be fully satisfied within the allocation bound.
4. Conditionally increase reserved quantities through inventory for every allocation, preserving on hand and `reserved <= onHand`; persist the stable order/line/bin reservation identities.
5. Set Confirmed, freeze reviewed commercial/destination/allocation facts, record sales reservation/confirmation events and document 12's first-posting currency lock, and persist accepted action identity atomically.
6. Return committed order/reservation/source context after commit; refresh views separately from the accepted outcome.

Every line and all required source/reservation/audit/control effects commit or roll back together. Confirmation creates no physical movement, consumes no on hand, creates no shipment and does not guarantee customer delivery. Bounded sequential writes use one transaction session; no nested commit, premature success or external side effect occurs in a retried callback.

### 6.2 Shortage contract

For each short line, return only authorized source line/product/unit, requested quantity, current eligible warehouse availability and shortage (`requested - available`), with safe refresh/review guidance under document 30. Do not disclose foreign bins or silently offer a partial order/other warehouse.

The order remains Draft; no allocation, reservation, confirmation event, first-posting lock or balance change from that rejected attempt may remain. If earlier lines were tentatively written before a later failure, they must roll back. Existing independent reservations/locks stay intact.

The AS-003 fixture A available 5/B available 1 with requested A=3/B=2 leaves both untouched and reports B short 1. In an independent sufficient branch with B available 2, all A=3/B=2 commitments are recorded. A preview/shortage response becomes stale like any other observation and must not be cached as permanent availability.

Competing confirmations for the last available unit share guarded balance/control writes. Exactly one can reserve it; a losing request re-evaluates and returns the documented unavailable-stock result without a losing allocation or physical movement. A sufficient-but-changed reviewed plan is the separate stale-allocation case, not falsely reported as a shortage.

## 7. Reservation identity, history and fulfillment handoff

Inventory owns canonical reservation persistence under document 17. Logical uniqueness includes workspace + SO + stable source line + bin allocation identity; different orders may legitimately reserve the same bin's different available units. Do not index a bin or product as exclusively belonging to one order.

Confirmed detail shows the full recorded plan, remaining active commitments and order timeline. Document 20 builds its pick list from these committed allocations, not a new greedy search. Marking Picked preserves allocations/on hand/reserved, and shipment consumes exactly this order's matching commitments once. No manual swap/reallocation, reservation stealing or picking-time second deduction is included.

Reservations do not expire with login sessions or planned ship dates. A stale browser, lost response or logout never releases stock automatically. A genuine count cannot reduce on hand below active reservations; provide authorized blocking-order context through document 22/17 rather than bypassing commitments.

Retain accepted reservation/release/consumption explanation and terminal source facts. Sales timeline events live in the canonical sales-event surface; they are not physical movement rows or an unbounded mutable array in React/order documents. Required events contain trusted actor/time, source/action and allocation linkage, with stable identity preventing duplicate replay events.

Full shipment under document 20 consumes matching reserved/on-hand quantities and creates linked negative physical contributions. Shipped history remains readable; neither reservation release nor source cancellation is a substitute for deferred returns.

## 8. Cancellation before shipment

### 8.1 Draft and Confirmed

Permit whole-order cancellation from Draft with no reservations/physical effect. This is the included way to end unwanted saved planned work; no hard-delete endpoint is selected. Retain original customer/product/currency/quantity/price/shipping facts and accepted cancellation actor/time/identity.

From Confirmed, revalidate current SO revision/state and all matching remaining active allocations. In one transaction, release this order's quantities from reserved, advance affected balance revisions, mark its allocations terminal released, set Cancelled and append required release/cancellation events and accepted identity. On hand remains unchanged and no physical movement is created.

Do not decrement total reserved by ordered quantities without matching allocation ownership. If another order holds part of the same balance, preserve it. A missing/inconsistent commitment is a reconciliation failure, not permission to release another order's stock or clamp reserved to zero.

### 8.2 Picked goods return procedure

Picked cancellation requires physical return to the **original assigned bins** before commitment release. The POC uses an owner-performed return checklist tied to the current order revision and every committed allocation:

1. Show each recorded SKU/unit, original warehouse/bin and full picked allocation quantity. Keep shipping/cancellation actions locally guarded while this intent is being handled.
2. The owner returns the actual goods to those bins and explicitly acknowledges completion for every allocation, submitting its stable allocation identity and full returned quantity. Do not pre-check acknowledgement or infer return from opening/closing a dialog.
3. Require the complete set, no missing/duplicate/foreign allocations, and exact matching quantities/reviewed revision. A header boolean alone cannot replace the per-allocation acknowledgement. Incomplete, stale or mismatched acknowledgement rejects cancellation without releasing stock.
4. In the same checked cancellation transaction, persist the trusted owner's return acknowledgement/provenance, release matching reservations, set Cancelled, append release/cancellation facts and accepted identity. There is no intermediate persisted return/partial-release lifecycle or separate intake movement.

This records an owner attestation, not sensor-verified physical proof. Document 20/28 must explain the physical procedure and implement the usable checklist without implying that a checkbox performs or independently verifies the return. No new staff/approval role or warehouse destination is introduced.

Because picking never deducted on hand under the POC model, return acknowledgement changes no physical balance. Do not add a positive movement or double-adjust stock. A failed/uncertain cancellation leaves commitments held until authoritative acceptance is established; follow original-identity recovery rather than repeating physical steps blindly.

### 8.3 Terminal and concurrent outcomes

Shipped cancellation is forbidden. Do not delete/reverse shipment or reopen the order; returns remain deferred. Cancelled/Shipped are terminal for new actions, while a matching accepted original key still reconciles its historical result.

Shipment and cancellation contend on the same SO state/revision and matching commitment/balance controls. At most one terminal action wins; never mix consumption and release. If shipment wins while a cancellation was being prepared, cancellation rejects and UI shows the authoritative source outcome. Software cannot undo physical activity or verify that another tab/operator stopped handling goods; the owner must coordinate that work and use the owning reconciliation procedure if physical and recorded outcomes disagree.

Normal archive rules block customer/product/location archive while nonterminal work/active commitments exist. If inconsistent legacy/test master state appears, prohibit new confirmation/shipment into invalid references. A safely verified cancellation that only ends existing commitments may retain same-scope archived source references; it cannot silently replace identity or conceal missing reservation arithmetic.

No mandatory cancellation reason is added to the baseline. Picked-return acknowledgement/provenance is mandatory and distinct from an optional free-text note. Exact request fields/limits/code registry remain documents 29/30 work.

## 9. Concurrency, replay and recovery

| Competing actions | Required shared boundary/outcome |
| --- | --- |
| Confirm versus confirm on the same SO | SO state/revision/action identity plus balances; one complete set of commitments, no duplicate events. |
| Different orders contest stock | Conditional balance/revision writes and inventory allocation identities; no overselling or partial loser state. |
| Confirmation versus receipt/transfer/count | Relevant balance/control revisions and product/location eligibility; current stock/plan remains consistent, and changed reviewed allocations require explicit review. |
| Draft edit versus confirm/cancel | SO baseline revision/state; a stale Draft form cannot rewrite frozen facts. |
| Pick versus Confirmed cancellation | Same SO state/revision; if pick wins, cancellation requires the Picked return procedure, not a stale Confirmed-release request. |
| Ship versus Picked cancellation | Shared SO and matching commitments/balances; consumption or release wins once. |
| Master/archive/currency change versus source admission | Real customer/product/unit/warehouse/bin/workspace control writes under 12-17/31; no active orphan or old-currency relabeling. |

The owning sales coordinator uses inventory public primitives with the same transaction session. Do not rely on schema minima, middleware-only checks, snapshot-only absence predicates or no-op control writes. Document 31 owns actual conditional operations, canonical write ordering, uniqueness, bounded retries and conflict translation. Required audit failure rolls back source/commitment changes; diagnostic failure after known commit does not initiate another action.

Confirmation and cancellation require stable action/intent keys under documents 30/31. Current access/security and safe identity validation precede result disclosure. Reconcile a matching accepted operation before treating its old source/balance revision as new-command admission; different payload reuse conflicts. Keep action scope separate from HTTP request ID and SO/line/reservation identities.

Freeze the reviewed payload, exact plan/return acknowledgements, source revisions, original key and access context before explicit dispatch. Use document 07/13's common outcome coordinator and mandatory minimal pre-dispatch journal for reservation/release actions. Journal format/limits remain 20 entries per tab and 2 KiB per marker, containing IDs/action/key/time only; no quantities, prices, destinations, acknowledgements, full payloads or tokens may persist there.

A timeout, Fetch abort, later `401`/`403`, stale revision, terminal SO state or temporarily absent lookup does not alone prove that an earlier attempt failed. Use current-authorized bounded result/source lookup or exact same-intent replay; if inconclusive, retain unresolved outcome and block a fresh duplicate intent. No automatic replacement key, offline/reconnect command queue or refresh-triggered confirmation/cancellation is permitted.

After reload/reauthentication, resolve matching principal/workspace before journal reconciliation. A marker cannot reconstruct a lost full allocation/return payload or grant authority. A known accepted confirmation/cancellation with failed view refresh remains accepted. Draft create/edit has no assumed durable stock replay; document 30 must classify its correlation/retry/no-op behavior, and non-unique customer/date/line values cannot identify a lost create conclusively.

## 10. Sales detail, lists and API behavior

### 10.1 Detail and filtering

Use `/app/sales-orders` for the agreed sales entry and `/app/shipments` for linked fulfillment; document 28 owns exact route suffixes. Detail separates saved commercial/destination facts, current lifecycle, complete allocation/reservation context, pick/shipment links and the sales timeline.

Shortage and allocation preview are labeled observations, not durable reservations or new lifecycle states. Confirmed/Picked show committed bins/quantities; Cancelled/Shipped retain source and release/consumption/history context. Required historical links survive legitimate later master archive/plan changes without replacing recorded names/addresses with live values.

Sales lists support lifecycle/customer/fulfillment-warehouse/planned-ship-date filters and literal reference search. Search is trimmed/NFC-normalized, at most 100 code points, case-insensitive under the document 29 reference normalization; no raw regex/operator query. Default ordering is ship date ascending with stable SO ID tie-breaker. Exact query/sort encoding is document 30 work.

Use existing 1-based page/default 25/max 100 pagination with authorized totals/continuation. Stock/shortage queries and commitment totals cover the complete order/candidate scope, not just a visible list/bin page. Timeline/shipment history is separately bounded/paginated rather than unbounded embedded history. Planned dates and UTC event-time filters preserve document 06's date/interval conventions; independent pages are new observations.

### 10.2 HTTP and security contract

Document 30 must enumerate exact methods/paths/DTOs under `/api/v1/sales-orders`, its preview/confirmation/cancellation actions and the existing fulfillment family. This specification does not create a generic direct reservation CRUD or a client status/balance PATCH path. Document 20 owns exact pick/ship contracts consistent with the state/commitment invariants here.

Return document 06's success envelopes/Problem Details, request correlation and no-store responses. Missing private authentication is `401`; security/demo denial is `403`; missing/out-of-scope record/reference follows the non-disclosure `404` family where applicable. Shortage, changed reviewed plan, stale SO/balance revision, complexity bound, invalid state/key/currency/eligibility or incomplete current return acknowledgement use distinct documented conflicts; well-formed invalid schema/quantity/address input is `422`. Document 30 owns precise status/code separation and bounded safe context, including the `409` domain-conflict family.

Scope customer/product/bin/source/line/reservation/result lookups and aggregates to server-derived workspace and correct parent. Validate active eligibility for new stock admission and complete shipping readiness. Do not expose foreign allocation/order names, raw stored payloads, secrets, internal controls or driver errors. A browser preview, role/warehouse selector or valid ObjectId grants no authority.

Public demo binds only synthetic sample context and safe recorded customer/address/actor projections under document 13/25. Direct Draft/confirm/cancel/pick/ship attempts deny even with an owner cookie/CSRF. Both private plans retain included sales operations/history; no extra staff seat, customer login, billing or notification flow appears.

## 11. Forms, review and cache integration

Draft form groups customer/destination, one warehouse/date and product quantity/price lines. Use active scoped selectors, explicit shipping-ready feedback and stable line IDs separate from React field-array keys. Price/currency/unit constraints are visible; no partial reservation checkbox or hidden warehouse fallback is offered.

Initialize React Hook Form from authoritative DTO/revision and protect dirty input from background refetch. New master/default selection is deliberate. A stale save/preview preserves useful values and offers explicit reload/review, without auto-adopting revisions, destination or prices.

Confirmation review shows full requested quantities and planned bins, current availability/shortages, warehouse, destination and monetary facts. Explain that preview reserves nothing. A changed/short plan returns to review; a successful confirmation shows committed source/result links. No optimistic reservation, on-hand, lifecycle or allocation mutation is selected.

Cancellation review distinguishes Draft, Confirmed release and Picked physical-return checklist. Keep original bin/unit/quantity context visible, require explicit acknowledgements and make errors reachable by keyboard. Do not imply that cancel before shipment is a customer return or that browser navigation cancels a server request.

TanStack Query owns scoped server state and URL owns filters/page/sort. Refresh sales list/detail/timeline, reservation/inventory/product/bin views, pick queues, customer history, relevant dashboard/low-stock/report/archive blockers and workspace currency state after accepted confirmation/cancellation as applicable. Preserve immutable commercial/source snapshots and unrelated scopes; document 20 adds shipment-specific invalidation.

Distinguish loading, unselected shipping, shortage, stale preview, invalid reference, no matching history, offline/unavailable, accepted-refresh-failed and uncertain action. A failed stock query cannot become zero availability or a claim that no reservation exists. The outcome coordinator survives unmount and records accepted results before refresh.

Follow documents 07/12/13 for CSRF memory, private/demo QueryClients/access epochs and late response/toast/navigation guards. Document 08's keyboard/focus/contrast/reflow/responsive/review requirements and document [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md)'s detailed screen contracts apply. Do not persist private sales/address/return-checklist form data in browser storage.

## 12. Ownership and acceptance coverage

`backend/src/modules/sales/` owns the SO model/source lifecycle, Draft/preview/confirm/cancel coordinators, timeline and public fulfillment collaboration. Inventory owns canonical reservations/balances and physical stock primitives; customer/product/warehouse/workspace modules own eligibility/snapshot/currency operations. Reuse narrow public collaborators with the caller's session; do not duplicate a second reservation model or stock engine in sales/UI.

Documents 29/31 must encode stable SO/line/allocation identities, exact bounded snapshots/numeric/date/state representation, public versus stock/control revisions, reservation/effect/event uniqueness, accepted-action linkage and the actual allocation/admission/cancel/consume protocol. Shared public DTO/Zod contracts belong in `packages/contracts/src/`; matching frontend features/pages follow document 04.

The planned [P06-S01 Draft/confirmation sprint](Implementation/Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md), [P06-S02 reservation/cancellation sprint](Implementation/Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md) and [P07-S01 picked cancellation/pick sprint](Implementation/Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md) own future execution slices. They establish no task count or completion claim; document 20 and integrated checks remain required.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-SAL-001; AS-017-C05 | Draft customer/warehouse/date/1-100 lines, duplicate-product/ID/range rules, optional-unselected versus complete shipping, stable edits/reorder/replacement and no stock commitment before confirmation. |
| BR-006; AS-009-C01, AS-009-C05; AS-015-C05 | Recorded 1250-minor-unit price and saved destination remain faithful after default/customer/address/location edits/removal; new selection/explicit Draft refresh remains deliberate. |
| BR-005; AS-015-C03, AS-015-C04, AS-015-C06 | Exact zero/nonzero minor-unit validation, monetary Draft guard, product unit-use context and real confirmation/admission versus currency race. No silent relabeling or partial lock acceptance. |
| FR-SAL-002; AS-003-C01 through AS-003-C04 | Entire-order A=3/B=2 shortage/sufficient branches, deterministic bin-code allocation, no preview hold, complete shipping requirement, active/scoped references and no confirmation movement. |
| Q-001; AS-003-C04; AS-017-C08 | Multi-bin preview/review, exact plan/revision validation, changed-but-sufficient plan conflict, away-and-back balance revision and complexity limit without false shortage/truncation. |
| BR-022; AS-004-C01 through AS-004-C03 | Real last-unit contention: one complete winner, losing Draft with unavailable-stock result, no oversell/partial allocation/physical movement. Record actual harness/environment. |
| FR-SAL-003; BR-010 through BR-012; AS-006-C01 through AS-006-C06 | Correct matching release, pick without quantity change, complete Picked return acknowledgement, no shipment cancellation and one ship/cancel terminal winner. |
| FR-SAL-004; BR-019; AS-003-C04; AS-017-C01 | Committed line/bin allocation detail, pick/shipment/source links and bounded reservation/release timeline with trusted actor/time; retained terminal history. |
| BR-021, BR-023; AS-005 | Confirmation/cancellation rollback, duplicate event/release protection, accepted original-key old-revision replay, response loss/restart/reload and accepted-refresh-failed behavior. No replacement-key guess. |
| BR-015, BR-016; AS-008-C02 through AS-008-C04 | Reservations advance mutation revision and protect count floors/freshness; on hand cannot be adjusted below matching commitments. |
| BR-020, BR-024; AS-009-C06 | New source/stock admission versus customer/product/unit/location archive/edit uses real shared writes. Safe terminal cancellation retains history and cannot conceal corrupt commitments. |
| NFR-003; AS-010-C01 through AS-010-C06 | Foreign source/line/bin/customer/reservation/preview/result IDs, demo owner-cookie misuse, marker scope and old-epoch completions cannot disclose/mutate records. |
| NFR-006 through NFR-008; AS-017-C07 through AS-017-C10 | Actual dirty form/shortage/uncertainty/refetch states, keyboard review/return checklist, focus/errors, responsive tables, contrast/reflow and supported assistive matrix. |
| NFR-005, NFR-012, NFR-015, NFR-018; AS-016; AS-018-C07 | Isolated real replica-set/fault evidence, coherent seed commitments/events and actual requirements/check/evidence binding. No application acceptance from prose or hidden controls. |

Use Vitest for suitable allocation/quantity/lifecycle/validation policies, Supertest for protected/scoped preview/action outcomes, real isolated MongoDB integration for stock/identity/race assertions, and Playwright for review/shipping selection/cancellation/history/access transitions. [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md) owns exact fixtures/procedures and [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) owns actual mappings/evidence/limitations. No checks run through this authoring request.

### Independent reservation/cancellation oracle

Start each branch with one bin on hand 10, O1 reserved 4 and O2 reserved 2: reserved=6, available=4.

| Independent branch | On hand | Reserved | Available | Required explanation |
| --- | ---: | ---: | ---: | --- |
| Mark O1 Picked | 10 | 6 | 4 | Preparation only; no physical movement. |
| Cancel O1 while Confirmed | 10 | 2 | 8 | Release only O1's 4; preserve O2. |
| Cancel O1 while Picked after full return acknowledgement | 10 | 2 | 8 | Same release with recorded return provenance; no physical intake movement. |
| Instead ship picked O1 under document 20 | 6 | 2 | 4 | Consume only O1's 4 and create matching negative shipment contribution. |

These are alternative branches, not a sequence that picks/cancels/ships the same order repeatedly. Separate fixtures cover A/B all-or-nothing shortage, last unit, multi-bin code order, absent shipping and stale plan/return acknowledgements.

## 13. Remaining contracts and decision handoff

| Existing question/dependency | Established here | Remaining owning work |
| --- | --- | --- |
| Q-001 | Sales bin-code greedy order, exact reviewed-plan validation, no manual override, allocation bound and shortage/stale-plan distinction. | Exact preview/plan/revision DTO and transactional candidate/write protocol in 29-31; document 20 consumes accepted allocations. Transfer-specific policy remains 21. |
| Q-003 | Sales list/date/reference/pagination meanings and bounded preview/history reads. | Exact query/observation DTOs, indexes and representative performance limits in 29/30/34. |
| Q-004 | Frozen currency/price/destination facts, monetary Draft guard and confirmation first-posting lock. | Actual supported currency/ranges/context representation and shared protocol in 29-31. |
| Q-006 | Logical source/reservation terminal behavior, picked-return minimum acknowledgement, durable confirmation/cancellation identity and honest uncertainty. | Literal enums/reference allocator, exact paths/key/payload/result/terminal no-effect contracts and acknowledgement schemas in 29-31; detailed pick/ship/physical-return interaction in 20/28. |
| Q-008 | Nonterminal Draft/Confirmed/Picked dependencies and active commitments block incompatible master/location archive; terminal history persists. | Exact source/control/index representation and admission/release/consume ordering in owning specs and 29-31. |
| Q-010, Q-011 | Selected order/allocation bounds and actual UI/stock/race/recovery verification obligations. | Compatible body/query/concurrency limits, topology/fault harness, supported browser/assistive matrix and measured qualification in 29-35. |

Carry these choices into later owning specifications and execution/traceability records when requested. Missing exact contracts remain dependencies for affected implementation, not permission to partially reserve, silently reallocate, discard commitments or invent return/reopen features. Only this document is authored at this step; existing documents and implementation records remain unchanged.

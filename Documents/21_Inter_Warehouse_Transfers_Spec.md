# 21 - Inter-Warehouse Transfers Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/21_Inter_Warehouse_Transfers_Spec.md`  
> Status: authored transfer domain specification; no transfer, transit or plan-race checks executed.

## 1. Purpose and contract ownership

Define Pro transfer drafts, explicit source allocations, full dispatch, unavailable transit, full destination receipt, Draft cancellation and retained history. This specification elaborates **FR-TRF-001 through FR-TRF-004**, UJ-009, AS-007 and relevant plan/downgrade assertions from the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

| Owner | Responsibility |
| --- | --- |
| This document | Transfer lifecycle, source/destination allocation behavior, transit/effect identity, cancellation and the transfer-state classification under Q-009. |
| [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md), [14](14_Product_Catalog_Spec.md), [16](16_Warehouses_and_Bins_Spec.md) | Access/currency/privacy, product/unit identity, location relationships and archive controls. |
| [17_Inventory_Balances_Movements_and_Audit_Spec.md](17_Inventory_Balances_Movements_and_Audit_Spec.md) | Canonical balances, separate transit/incoming metrics, signed physical contributions and reconciliation. |
| [19_Sales_Orders_and_Reservations_Spec.md](19_Sales_Orders_and_Reservations_Spec.md), [20_Picking_and_Shipment_Confirmation_Spec.md](20_Picking_and_Shipment_Confirmation_Spec.md) | Protected sales commitments; transfers cannot consume or reallocate them. Sales allocation/preparation rules are not transfer actions. |
| [23_Dashboard_Reports_and_CSV_Export_Spec.md](23_Dashboard_Reports_and_CSV_Export_Spec.md), [24_Subscription_Plans_and_Simulated_Billing_Spec.md](24_Subscription_Plans_and_Simulated_Billing_Spec.md) | Read/report composition and plan/downgrade orchestration consistent with the transfer predicates here. |
| [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md), [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact stored enums/fields/indexes, wire contracts/errors and shared-control/transaction/key/replay algorithms. |
| [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [34](34_Testing_Strategy_and_Test_Data.md), [37](37_Requirements_Traceability_Matrix.md) | Actual synthetic dataset, executable procedures and task/check/evidence binding. |

Future linked files may be absent. This request creates only this specification, without transfer/stock records, code, other documents, deployment or implementation progress.

## 2. Included scope and selected decisions

The private owner may perform transfer mutations only on current Pro eligibility. Source and destination are distinct active warehouses in the same authorized workspace. The public synthetic Pro demo supports explicitly allowed read-only transfer/history views; its plan label never authorizes visitor writes.

The POC transfers whole product units through two accepted steps. It adds no inter-workspace transfer, same-warehouse bin relocation, partial dispatch/receipt, supplier/customer shipment, carrier tracking, transit loss/write-off, dispatched reversal, automatic stock balancing or background completion. A transfer creates no financial valuation or new currency.

The local **D21** labels refine existing requirements; they are not new feature IDs, tasks or implementation evidence.

| Decision | Selected first-release behavior |
| --- | --- |
| D21-01 | Lifecycle is Draft → In Transit → Received, plus Cancelled only from Draft. Exact persisted/wire enum spelling belongs in 29/30. |
| D21-02 | Draft contains one source, one destination, 1-100 distinct product lines and explicit complete source-bin allocations, with at most 200 total source allocations. |
| D21-03 | Source allocation is owner-selected from eligible source bins. No automatic greedy/FIFO policy or silent fallback is applied; document 19's sales algorithm does not apply. |
| D21-04 | Draft saves create no reservation, transit or movement. All specified source quantities must still be available at full dispatch. |
| D21-05 | Dispatch freezes the complete source plan and creates negative source contributions plus equivalent unavailable transit atomically. |
| D21-06 | Destination bins are selected at full receipt, with at most 200 total placements; receipt increases destination on hand and resolves all transit once. |
| D21-07 | Draft and In Transit are unfinished for plan downgrade. Received and Cancelled are terminal/finished. |
| D21-08 | Cancel/edit/delete cannot erase dispatched stock. History and accepted result access remain readable after legitimate downgrade/archive. |
| D21-09 | Dispatch and receipt have distinct durable action/leg identities and one-time source/effect constraints. Accepted replay precedes new-command plan/state/revision rejection. |

Bounds are selected domain limits requiring compatible API/resource qualification. They do not promise unlimited dataset size or throughput. No extra mutable transit-balance collection or virtual warehouse is selected.

## 3. Lifecycle, quantities and conservation

| State | Required meaning | Eligible new actions |
| --- | --- | --- |
| Draft | Planned transfer with complete source allocations; no physical stock held/deducted and no transit. | Edit, full dispatch or cancel, subject to Pro/current eligibility. |
| In Transit | Full source dispatch accepted; units are unavailable at source/destination until receipt. | Full destination receipt only. No edit/cancel/delete/reversal. |
| Received | Full destination placement accepted once, transit zero; source/dispatch facts retained. | Read history only. |
| Cancelled | Draft ended before dispatch, with retained planned facts and no physical effect. | Read history only. |

There is no reopen, dispatched-to-Draft, partially received transfer or terminal record deletion. Source quantities/products/warehouses are immutable after dispatch. Receipt adds its own destination placement facts without changing the dispatched source plan.

For each transfer product line:

```text
planned quantity > 0
sum source allocations = planned quantity
dispatched = 0 before dispatch, otherwise the full planned quantity
received = 0 before receipt, otherwise the full dispatched quantity
transit = dispatched - received
```

Draft/Cancelled contribute zero transit. In Transit contributes the full unresolved dispatched amount; Received contributes zero. Only committed source/leg evidence establishes those facts. Exact storage may derive progress from state/accepted evidence under document 29; do not maintain unchecked duplicate counters.

For transfer-only activity at one consistent observation:

```text
sum of product bin onHand across the workspace + unresolved transfer transit
  remains constant
```

Dispatch decreases source on hand, leaves sales reserved unchanged and therefore decreases source available. Receipt increases destination on hand, leaves destination reserved unchanged and increases its available. Transfer draft/dispatch never reserves sales units. Expected purchase supply is separate from transit, and neither inflates destination availability before physical receipt.

Inbound transit for the destination and outbound transit for the source describe the same units. A workspace total counts them once, not once per warehouse/leg/bin display. Never sum quantities of different product units into an unlabeled transfer total.

## 4. Draft fields, identity and source allocation

### 4.1 Domain concepts

This table defines behavior, not final JSON/Mongoose fields. Documents 29/30 own exact types, reference format/allocator, optional/null semantics and errors.

| Concept | Required rule |
| --- | --- |
| Identity/reference | Stable transfer ID, server-derived workspace and server-assigned human reference unique within workspace/document family; no gap-free numbering promise. |
| Source warehouse | One active authorized warehouse; stable ID and required recorded code/name context. |
| Destination warehouse | A different active warehouse in the same workspace; stable ID and required recorded context. |
| Lines | 1-100 entries with distinct active authorized products, stable line IDs, positive whole quantity and required recorded SKU/name/unit facts. |
| Source allocations | Explicit stable allocation identity, source line/bin and positive whole quantity; complete sum for each line, at most 200 allocations overall. |
| Source bin relationship | Active same-workspace child of the selected source warehouse. Same-code bin in another warehouse is not interchangeable. |
| Duplicate handling | Reject duplicate product lines, allocation IDs or the same source bin repeated within one product line. Different products may use the same source bin. |
| Destination placements | Not saved as a committed receipt in Draft; selected against the fixed destination warehouse at receipt. No fake default bin. |
| Revision/audit | Public transfer revision and server-controlled state/UTC actor/time/source action facts. No client state/progress/plan assignment. |

All quantities obey the shared whole-unit/safe arithmetic range; zero, negative, fractional or overflow values reject. This record contains no unit cost/price/exchange rate or independent currency selector. Do not infer unit conversions from product names or move reserved sales goods by relabeling them as transfer stock.

Draft allocations are a plan, not a stock hold. Saving a quantity currently above source availability is permitted as planned work, provided references/shape/sums are valid and the UI shows that dispatch eligibility is not established. Dispatch rejects insufficient current stock rather than partially sending or automatically changing that plan.

### 4.2 Draft create/edit and reference history

Resolve current owner/workspace/Pro state, validate the entire Draft and participate in the shared workspace unfinished-transfer boundary plus product/location eligibility controls. Save all fields/snapshots/reference facts atomically. New creation has no prior transfer revision; edit requires `expectedRevision` and Draft state.

Retain source line/allocation identity for unchanged products/bin relationships through quantity edits/reordering. Replacing a product or source bin creates a new corresponding identity; removed IDs must not be recycled in that transfer. Changing source warehouse requires explicitly corrected source allocations; old hidden bin IDs cannot remain. Changing destination updates only a permitted Draft and never relocates accepted stock.

Draft save creates no stock, reservation, movement or transit. It does create nonterminal dependencies on products/both warehouses and explicitly named source bins; product unit-use history remains locked after first reference under document 14. Destination-only warehouse references do not pretend to reference every destination bin under document 16.

Saving quantity-only transfer data does not itself establish the first-posting currency lock. Dispatch participates in document 12's selected currency/posting control and locks if needed. Existing product/order monetary-data guards remain intact; no transfer operation reprices or converts money.

Only Draft metadata/lines may be edited. Background reads cannot overwrite dirty form values or advance their baseline. Product/warehouse label changes do not silently replace saved reviewed facts; after dispatch the source snapshots are immutable. No hard delete or arbitrary status PATCH is included.

## 5. Plan gating and unfinished-transfer rules

### 5.1 Current Pro admission

Enforce current Pro eligibility at the API/service and transaction boundary for new Draft create/edit/cancel, dispatch and destination receipt. UI visibility or a client plan flag is insufficient. Starter direct calls deny without an accepted transfer/stock effect; Pro positive paths must be checked separately.

Transfers use two existing active warehouses within Pro's maximum three; they do not create a fourth or a transit warehouse. Parent/source/destination identity and active-state checks are independent of plan eligibility. A same-workspace request with identical source/destination rejects even if the warehouses' display names differ.

### 5.2 Q-009 classification and downgrade coordination

**Unfinished transfer = Draft or In Transit.** **Finished transfer = Received or Cancelled.** This is the owning transfer classification that document 24 must use with the separately required exactly-one-active-warehouse downgrade predicate.

Creating a Draft begins unfinished work even though no stock is held. Draft cancellation and full receipt end it. Dispatch changes its physical state while it remains unfinished. Every relevant create/state/admission change participates in the same genuinely modified workspace plan/usage/unfinished-work boundary used by downgrade.

If transfer admission wins, downgrade must observe its current unfinished blocker and reject; if a valid downgrade wins, the new transfer action fails current Pro admission. A preview/count read or a transaction writing only a separate transfer document cannot protect the predicate. If a counter is selected in document 29/31, update/reconcile it transactionally rather than maintain an unchecked second total.

Both warehouses remain nonterminal transfer dependencies through In Transit. Source stock reaching zero does not permit its archive before receipt. Clearing/archiving extra locations to reach one active warehouse must obey document 16; hiding/delete/cancel of an In Transit record is not a downgrade workaround.

Under these normal admission/archive rules, unfinished transfer work retains at least two active warehouses, so both downgrade blockers normally occur together. For AS-012-C01's independent unfinished-transfer-only branch, documents 24/34 must clearly identify a policy-level fixture or deliberately inconsistent legacy/test state and verify safe denial; they must not claim that the ordinary application can archive an unfinished transfer's warehouse to reach that state. Exercise both-blocker reporting through the reachable integration flow and keep the independent predicate assertion explicit rather than waive it.

After legitimate downgrade, completed/cancelled transfer and archived-location history stays readable. Current-authorized accepted dispatch/receipt/cancel result reconciliation performs no new transfer effect and must not be falsely rejected as a new Pro-only command. Unexpected legacy Starter-with-unfinished-transfer state is an explicit plan/reconciliation inconsistency, not permission to bypass gating or silently change plan.

## 6. Full source dispatch

### 6.1 Review and admission

Review the saved Draft revision, both warehouses, every product/unit/quantity and exact source-bin allocations. Show current source on hand/reserved/available and explain that dispatch makes those goods unavailable at both warehouses until destination receipt.

Obtain a server-authoritative current stock observation for the selected allocations. Freeze the saved source plan, transfer expectedRevision and action key under documents 29/30/31. Dispatch input is Expected only: no client balance revision, preview token or stock lease is submitted or persisted. The owner may explicitly edit/review the Draft plan first; dispatch cannot silently select a different source bin or trim quantities.

For a new dispatch, check current Draft state/revision, Pro/active sources/destination, product/unit/bin parentage, complete positive source sums and current available at every selected balance. Insufficient selected-bin availability returns safe per-line/bin requested/available/shortage context, with no effect. A changed transfer revision rejects as a stale source. Stock changes alone do not stale this Expected-only command: the transaction reads current trusted balances and uses their revision/control CAS while requiring the full saved quantities to remain available. A failed conditional update aborts and follows document 31 bounded retry/classification without rebasing the submitted transfer revision. The review observation is not a held stock guarantee.

Available is on hand minus **all** active sales reservations. Transfer dispatch cannot consume another order's commitments or rely on a pending receipt, another warehouse or earlier preview. Wrong/archived/foreign references and same source/destination reject before any accepted stock effect.

### 6.2 Dispatch transaction

The transfer coordinator owns one transaction and passes its session to inventory/master/workspace collaborators:

1. Validate current access/security and safe action identity; reconcile an already accepted matching dispatch before new-command state/revision checks.
2. For a new action, revalidate current Pro, transfer/source/stock revisions and all eligibility/quantity predicates under genuine shared conflict controls.
3. Conditionally reduce each selected source balance's on hand by its allocation while leaving reserved unchanged and preserving the reservation floor; advance affected stock mutation revisions.
4. Append negative dispatch-leg contributions, freeze source facts, set In Transit and persist equivalent full dispatched/transit obligation, trusted actor/time and required audit/accepted dispatch identity together.
5. Include document 12 currency-lock/control changes if applicable and shared unfinished/plan controls in the same acceptance boundary; return committed result only after commit.

All products/allocations succeed or all roll back. No destination balance increases at dispatch, no sales reservation is created/released and no positive counterpart movement is recorded prematurely. A failure after an intermediate write leaves no partial source deduction, movement, In Transit record or accepted operation.

Once accepted, preserve original source quantities/locations and unavailable transit until full receipt. Do not edit quantities, switch destination, cancel, delete or reverse dispatch through ordinary routes. A response-lost dispatch is an uncertain outcome requiring original-identity reconciliation, not another physical send.

## 7. In-transit state and destination receipt

### 7.1 Transit presentation and physical boundary

In Transit detail shows the accepted dispatch, exact products/units/source allocations, destination warehouse and unresolved quantities, with source movement/audit links. Source current stock may have changed independently after dispatch; that does not change the immutable transit obligation.

Do not represent dispatched goods as available in source bins or destination bins. Do not rerun source available-stock checks as if destination receipt were a second dispatch: the units have already left source on hand. Validate dispatch evidence/relationships, not a fresh source quantity requirement.

The first release accepts full destination receipt only. If actual arrival is incomplete/damaged or the destination cannot be validated, do not assert full receipt to clear transit. Keep the record unresolved with an explicit exception/reconciliation path. No partial receipt, loss/write-off, destination reroute or after-dispatch cancellation is selected by this document.

### 7.2 Receipt placement intent

The owner selects valid destination bins for every dispatched product line, reviewing the complete full quantity. No source quantity/product/warehouse edit is allowed.

| Receipt input | Required rule |
| --- | --- |
| Source/revision | Same authorized In Transit transfer, accepted dispatch identity and current reviewed transfer `expectedRevision`. |
| Product/source line | Every dispatched source line exactly once; use stable IDs, not array index/SKU-only matching. |
| Destination placements | One or more positive whole quantities per line, totaling exactly that line's full dispatched quantity. |
| Parent/eligibility | Active bins in the fixed active destination warehouse/workspace; no source/foreign/wrong-parent bin. |
| Identity/bounds | Stable receipt-placement identity under 29/30; no repeated bin within one product line, duplicate IDs or omitted line; at most 200 placements overall. |
| Action identity | A stable destination-receipt key distinct in action scope from dispatch; preserve the exact frozen placement intent on uncertain delivery. |

Different products may use the same destination bin. Source and destination placement counts need not match: a product dispatched from two source bins may be fully received into one or several destination bins. Preserve each leg's independent provenance rather than invent a one-to-one source/destination bin pairing.

No partial/zero receipt is accepted. The owner reviews actual complete arrival/placement before posting. Form rows are temporary UI state, not separate editable transfer-receipt Draft records. No new top-level purchase receipt or shipment model is introduced for this leg.

### 7.3 Receipt transaction

The coordinator, inventory and eligibility collaborators use one transaction:

1. Resolve current access/security and safe receipt identity; reconcile accepted matching original receipt before fresh Pro/state/revision checks.
2. For a new receipt, verify current Pro, In Transit state/revision, one-time dispatch/receipt source facts, complete dispatched product/unit relationships and eligible same-workspace warehouses/destination bins.
3. Revalidate every destination placement/sum and arithmetic range. Conditionally create first-use balance tuples or increase existing destination on hand through inventory; reserved remains unchanged and stock mutation revisions advance.
4. Append positive receipt-leg contributions, persist full destination placement/actor/time/audit, set Received/transit zero and accepted receipt identity, and update shared unfinished/plan/control facts atomically.
5. Return committed transfer/result/progress only after commit; refresh observations separately.

Do not deduct source again, consume sales reservations, add purchase incoming or materialize a fictitious transit-bin balance. Concurrent legitimate activity in a destination bin does not require its old pre-dispatch stock revision to remain unchanged; use current guarded intake and source-state/revision identity. A failure/invalid line rolls the complete new receipt back, leaving accepted transit and prior source dispatch intact.

At most one full dispatch and one full receipt are accepted per transfer under their separate source/action constraints. Two destination receipt requests cannot add the same stock twice, even with different fresh keys. A matching accepted original key remains reconcilable after Received; a new terminal action rejects.

## 8. Draft cancellation and retained history

Allow explicit whole-transfer cancellation only from Draft, with current owner/workspace/Pro, baseline transfer revision and safe action identity. Recheck that no accepted dispatch exists under the same source/control boundary; a currently missing result while dispatch may be committing is not proof of no dispatch.

Set Cancelled, record trusted actor/time/accepted cancellation identity and end the unfinished dependency atomically. Retain original source/destination/product/allocation snapshots. Create no physical movement, transit, reservation or balance change. No mandatory cancellation reason is added to the baseline.

If dispatch wins a race, cancellation rejects and the transfer remains In Transit. If cancellation wins, new dispatch rejects with no partial stock effect. Do not release sales commitments, change a currency lock or delete source history as cancellation cleanup.

Received/Cancelled records are read only; In Transit has only the full-receipt action. No ordinary mutation of posted leg quantities/actor/time/source/movement is allowed. Legitimate later product/location archive preserves required history and accepted result lookup.

## 9. Concurrency, effect identity and recovery

| Competing actions | Required shared obligation |
| --- | --- |
| Dispatch versus dispatch/cancel | Same transfer state/revision and accepted dispatch source identity, plus source balances; one eligible ordering, no duplicate or erased transit. |
| Receipt versus receipt | Same In Transit source/receipt identity plus destination balances; one full intake and transit resolution. |
| Dispatch versus sales confirmation/other dispatch/count | Conditional source available/revision and matching inventory controls; reserved stock remains protected and no negative/partial accepted state occurs. |
| Transfer create/state/admission versus downgrade | Same genuinely modified workspace unfinished/plan/usage control; Draft/In Transit cannot be missed by an independent predicate read. |
| Draft/edit/post versus product/unit/location archive | Real product/warehouse/bin eligibility controls, preserving direct source-bin and warehouse destination dependencies. |
| Dispatch versus currency first-posting/edit | Workspace currency/control boundary under document 12; no partial lock or inconsistent accepted source. |

Snapshot reads, middleware-only checks or no-op updates do not serialize these predicates. Document 31 owns actual conditional writes, canonical ordering, uniqueness and bounded transaction retry. Execute database work sequentially within the shared session; no nested independent commit, unguarded fallback save or external side effect in a retryable callback.

Dispatch/receipt/cancel use distinct durable action/key scope under documents 30/31. Keep request correlation, transfer identity, source/placement IDs and accepted operation identity separate. One posting can create multiple physical contributions, so movement uniqueness includes stable line/allocation/leg identity rather than operation ID alone.

Current authentication/workspace/security and safe payload identity precede result disclosure. Reconcile an existing accepted matching operation before current new-command plan/state/revision rejection. Different payload reuse conflicts. A remembered response never bypasses current read authorization or publishes private stored payloads.

After downgrade, an accepted original dispatch/receipt lookup or replay is a read of accepted history, not a new Starter transfer operation. Historical dispatch replay after Received must not roll current UI/source state back to In Transit; exact DTOs must distinguish accepted result from current projection under document 30.

Freeze reviewed source/placement payload, revisions, key and access context before dispatch. Use document 07/13's outcome coordinator and mandatory minimal pre-dispatch journal for physical dispatch/receipt actions; 20-entry/2-KiB marker bounds and storage-failure blocking apply. Markers contain IDs/action/key/time only, never quantities, notes, payload, credentials or CSRF tokens. Document 30/31 explicitly classifies nonphysical Draft-cancel marker coverage.

Timeout, Fetch abort, later auth/plan/state failure, missing lookup during possible commit or generic failure after dispatch cannot alone prove the previous action had no effect. Keep outcome unresolved, block a new duplicate intent and use authorized bounded result/source lookup or exact original replay. Do not automatically send again, receive again, invent a new key or replay on reconnect.

After reload/reauthentication, resolve the matching principal/workspace before journal reconciliation; a minimal marker cannot reconstruct the lost full intent or grant access. A known accepted leg whose inventory refresh fails remains accepted with result link and separate refresh warning. Draft create/edit has no assumed stock replay; document 30 must define correlation/retry/no-op behavior, and matching warehouses/products are not unique create identity.

## 10. Lists, detail, transit and API behavior

### 10.1 Read views and filters

Use `/app/transfers` under Inventory for the agreed list/Draft/detail and In Transit/receive views. Document [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) owns exact suffixes/tabs. Show reference, state, recorded source/destination, product units/line progress, accepted dispatch/receipt provenance and authorized movement/source links.

Draft detail distinguishes planned source quantities from currently observed availability. In Transit distinguishes physically dispatched/transit from destination available stock. Received retains both legs/placements; Cancelled retains the unexecuted plan and cancellation context without fabricated movements.

Lists support selected lifecycle, source warehouse, destination warehouse, product and creation-time interval filters plus literal transfer-reference search. The In Transit queue fixes state to In Transit and may sort by dispatch time ascending/stable transfer ID; the general list defaults to creation time descending/stable ID. Exact allowed sort/query encodings belong in document 30.

Search is outer trimmed/NFC-normalized, at most 100 Unicode code points, case-insensitive under the shared reference normalization, without raw regex/operator execution. Use existing 1-based page/default 25/max 100 and full authorized matching metadata; an out-of-range page is an empty success. Date-only controls resolve to documented UTC inclusive-start/exclusive-end intervals using workspace timezone, without inventing an unconditional UTC day.

Per-response quantity/conservation reads follow document 17's bounded snapshot contract. Independent pages/source/destination panels are different observations; do not diagnose stock loss solely from separately refreshed panels. Exact report/export observation/filter semantics remain document 23/30 work. No standalone transfer CSV export feature is selected.

### 10.2 HTTP and security boundary

Document 30 must enumerate actual methods/paths/DTOs under the established `/api/v1/transfers` family and supported demo reads. This file supplies behavior, not guessed action paths. There is no generic status/transit PATCH, movement edit/delete, dispatched cancel or direct balance-update endpoint.

Use document 06's success envelopes, Problem Details, request correlation and no-store policy. Missing private authentication is `401`; current new-command Pro/security/demo denial is `403`; missing/out-of-scope source/product/bin follows the non-disclosure `404` family where applicable. State/revision/shortage/key/currency/eligibility/receipt conflict is an actionable `409`; well-formed invalid quantity/identity/sum/schema input is `422`. Document 30 owns exact code/relationship classification and bounded safe line/bin context.

Derive actor/workspace server-side and validate both ownership and parentage. A valid ObjectId, matching bin code, client plan flag or warehouse selector cannot establish access. Scope lists/aggregates/history/movements/result lookups and all linked sources. Never reveal foreign names/IDs, stored operation bodies, internal session/control data or raw driver errors.

The public demo binds only to synthetic sample warehouses/history and safe actors under document 13/25. Direct Draft/dispatch/receive/cancel attempts deny even with private owner cookie/CSRF. Readable completed transfer history after Starter downgrade does not enable new transfer actions, and public Pro sample status does not decide Q-007 report CSV exposure.

## 11. Forms, review and cache integration

Draft form uses active scoped source/destination selectors and distinct product lines with explicit source-bin allocations. Display warehouse context for every bin. Changing a parent visibly clears/invalidate incompatible choices; do not silently select a same-code bin, auto-reserve, truncate quantities or apply document 19's sales greedy rule.

Use React Hook Form/shared Zod contracts and stable form-row keys distinct from persisted line/allocation IDs. Initialize from authoritative transfer DTO/revision. Background reads do not overwrite dirty quantities/placements, adopt a new revision or transform a Draft into dispatched stock locally.

Dispatch review shows exact source plan, currently observed reserved/available and all goods becoming unavailable in transit. Receipt review shows all dispatched quantities and complete destination placements; partial actual arrival is not a full-receipt success. Cancellation review explicitly identifies a Draft and retained plan, with no stock change.

Show loading, empty/no matches, current Pro restriction, active-location setup, insufficient source stock, stale review, invalid receipt placement, unavailable/stale read, accepted-refresh-failed and uncertain action distinctly. Failed source reads are not zero available/transit, and failed destination reads cannot declare a transfer Received.

TanStack Query owns scoped server state and URL owns list filters/sort/page. No optimistic source deduction/destination addition/transit/state/plan mutation is selected. After Draft/cancel, refresh transfer views and master/archive/billing unfinished blockers; dispatch/receipt additionally refresh affected source/destination product/bin inventory, movement/transit/report/dashboard views and currency/plan/archive context as applicable.

Preserve accepted leg results separately from view refresh. Guard late responses/toasts/navigation with the captured access epoch; private/demo QueryClients, CSRF memory, logout/reload markers and non-persistent private forms follow documents 07/12/13. No payload/quantity journal, offline queue or global mutable transit store is added.

Follow document 08's keyboard/focus/error summaries, full bounded review, responsive tables, contrast/reflow and announcement requirements. Actual supported browser/layout/assistive evidence is required; a hidden button or screenshot cannot prove direct API/read-only/stock correctness.

## 12. Ownership and acceptance coverage

`backend/src/modules/transfers/` owns the canonical transfer model/source lifecycle, Draft/dispatch/receipt/cancel coordinators, projections and narrow unfinished-work queries. Inventory owns balance/movement primitives; product/location/workspace/billing collaborators own their established boundaries. Pass the same transaction session through public collaborators; do not create a second transfer-receipt shipment/purchase model or copy stock into the frontend.

Document 29 must encode bounded source/destination allocations, stable line/placement/leg/effect IDs, frozen source/receipt snapshots, exact numeric/state/revision/provenance fields, one accepted dispatch/receipt per transfer and accepted-action uniqueness. Transit derives from accepted transfer evidence; history is not an unbounded mutable array. Shared public schemas/types belong in `packages/contracts/src/`; matching frontend transfer feature/pages follow document 04.

The planned [P08-S01 Draft/source/dispatch sprint](Implementation/Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md) and [P08-S02 transit/receipt sprint](Implementation/Phase_08_Inter_Warehouse_Transfers/P08-S02_In_Transit_Stock_and_Destination_Receiving.md) own future execution slices. Plan integration in document 24 and real stock/recovery qualification remain required. These links establish no task count or completion.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-TRF-001; AS-017-C01; AS-007-C05 | Pro Draft create/edit, distinct active warehouses, manual full source allocation, 1-100 products/200-allocation bounds, stable identities, duplicate/invalid/foreign rules and no hold/stock effect. |
| FR-TRF-002; BR-013; AS-007-C01 | Source 12/reserved 2/destination 3, dispatch 5 → source 7/reserved 2/available 5, destination 3, transit 5. Selected-bin availability is enforced, commitments unchanged, currency/source/negative leg accepted atomically. |
| FR-TRF-003; AS-007-C02 | Full valid destination placement → destination 8/transit 0, source unchanged. Multi-bin split/consolidation, omitted/zero/partial/excess/duplicate/wrong-parent/inactive placement and first-use balance rules are checked. |
| FR-TRF-004; BR-014; AS-007-C04 | Draft cancellation has no physical effect. In Transit edit/cancel/delete/reroute/short-receipt attempts cannot erase stock; terminal history/links remain readable. |
| BR-021 through BR-023; AS-005; AS-007-C03 | Distinct dispatch/receipt keys and source/effect constraints; accepted old-revision replay, conflicting reuse, new-key duplicates, precommit fault, response loss/restart/reload and accepted-refresh failure. No duplicate movement/transit change. |
| BR-022; AS-004; AS-007-C05 | Dispatch versus sales/other dispatch/count protects reserved/available, and dispatch/cancel or receipt/receipt races yield one valid outcome with no partial line effect. |
| BR-026, BR-027; AS-007-C06; AS-011-C02, AS-011-C03, AS-011-C05; AS-012-C01 through AS-012-C06 | Starter direct denial/Pro positive path; Draft/In Transit unfinished classification, separate/combined downgrade blockers, actual shared race controls, completed history and accepted-result reconciliation after downgrade. |
| BR-020, BR-024; AS-009-C06 | Product/unit/source-bin/both-warehouse dependencies block archive through In Transit; destination-bin selection remains specific, not every unused bin. Real admission/archive races use shared writes. |
| BR-005; AS-015-C03 | Dispatch locks/validates currency boundary under document 12 without monetary conversion or partial source acceptance. |
| NFR-003; AS-010-C01 through AS-010-C06 | Foreign selectors/IDs/aggregates/leg/result lookups, demo owner-cookie misuse, marker scope and delayed retired-access responses cannot expose/mutate private/sample records. |
| NFR-006 through NFR-008; AS-017-C06 through AS-017-C10 | Accurate transit/low-stock/read states, dirty source/placement review, uncertainty, keyboard/focus/errors, responsive layouts and supported contrast/reflow/assistive matrix. |
| NFR-005, NFR-012, NFR-014 through NFR-018; AS-016; AS-018-C03 through AS-018-C07 | Isolated replica-set/fault/conservation/restore checks, safe synthetic demo, coherent seed reruns, measured bounds and actual task/check/evidence mapping. |

Use Vitest for suitable quantity/state/placement/unfinished policies, Supertest for protected/scoped plan/action outcomes, real isolated MongoDB integration for stock/control/identity races, and Playwright for Draft/review/transit/receipt/history/recovery interactions. [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md) owns exact procedures/fixtures and [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) actual mappings/evidence/limitations. No check runs through this authoring request.

### Independent transfer oracle

| Accepted observation | Source on hand | Source reserved | Source available | Destination on hand/available | Transit | Bin on hand + transit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Initial | 12 | 2 | 10 | 3 | 0 | 15 |
| Draft save | 12 | 2 | 10 | 3 | 0 | 15 |
| Dispatch 5 | 7 | 2 | 5 | 3 | 5 | 15 |
| Receive full 5 | 7 | 2 | 5 | 8 | 0 | 15 |
| Replay accepted receipt | 7 | 2 | 5 | 8 | 0 | 15 |

Destination reserved is zero in this fixture; other independent fixtures preserve any existing destination commitments. Draft cancellation is a separate branch with unchanged initial quantities. Compare at a consistent snapshot and assert expected values independently; two separately refreshed panels or the implementation's own arithmetic are not a conservation oracle.

## 13. Remaining contracts and decision handoff

| Existing question/dependency | Established here | Remaining owning work |
| --- | --- | --- |
| Q-001 | Transfer source bins are explicitly owner-allocated; no sales greedy/FIFO fallback. | Exact line/allocation/review DTO and conditional validation in 29-31. |
| Q-002, Q-003 | Full accepted transfer transit, separate source/destination legs, one-count workspace conservation and scoped list/date/pagination meanings. | Exact state/metric/observation DTOs, report queries/indexes and measured bounded reads in 23/29/30/34, preserving document 17. |
| Q-004 | Dispatch first-posting currency boundary preserved; no transfer money/valuation fields. | Exact stored lock/provenance and shared transaction protocol in 29/31. |
| Q-006 | Logical lifecycle, full dispatch/receipt, Draft-only cancellation and distinct durable leg/source identities. | Literal enums/reference allocator, paths/schemas/key/payload/result/no-effect and nonphysical marker classification in 29-31. |
| Q-008 | Direct source-bin/product/both-warehouse dependencies and retained terminal history; no transit deletion workaround. | Exact stored eligibility/control/index fields and tested admission/archive ordering in owning specs and 29-31. |
| Q-009 | Draft/In Transit unfinished; Received/Cancelled finished. New mutations require Pro, accepted history/reconciliation remains readable and downgrade shares real workspace controls. | Document 24 adopts these predicates and owns plan orchestration; 29/31 specify actual counters/queries/control/write order and reconciliation. |
| Q-010, Q-011 | Selected bounds and real physical/conservation/plan/UI/recovery obligations. | Compatible body/query/concurrency limits, topology/fault harness, supported browser/assistive matrix, available backup route and measured qualification in 29-36. |

Carry these choices into later owning specifications and execution/traceability records when requested. Missing exact contracts remain dependencies for affected implementation, not permission to consume reserved stock, erase transit or invent dispatched reversals/partial receipts. Only this document is authored at this step; existing documents and implementation records remain unchanged.

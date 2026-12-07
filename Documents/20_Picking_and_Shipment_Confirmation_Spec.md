# 20 - Picking and Shipment Confirmation Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/20_Picking_and_Shipment_Confirmation_Spec.md`  
> Status: authored fulfillment domain specification; no pick, shipment or cancellation checks executed.

## 1. Purpose and contract ownership

Define the pick queue/list, full-order preparation acknowledgement, picked-order return interaction, full shipment posting, optional tracking reference and immutable shipment history. This specification elaborates **FR-FUL-001 through FR-FUL-004**, UJ-008 and related AS-001/AS-005/AS-006 assertions from the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

| Owner | Responsibility |
| --- | --- |
| This document | Fulfillment queues/read models, pick/ship review and acknowledgement, shipment source/effects/history and detailed picked-return interaction. |
| [19_Sales_Orders_and_Reservations_Spec.md](19_Sales_Orders_and_Reservations_Spec.md) | SO lifecycle/commercial/destination snapshots, allocation policy, committed plan, reservation/release and cancellation contract. |
| [17_Inventory_Balances_Movements_and_Audit_Spec.md](17_Inventory_Balances_Movements_and_Audit_Spec.md) | Canonical balances/reservations, negative shipment movements, mutation revisions and reconciliation. |
| [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md), [14](14_Product_Catalog_Spec.md), [15](15_Suppliers_and_Customers_Spec.md), [16](16_Warehouses_and_Bins_Spec.md) | Access/currency/privacy, product/unit facts, customer/address history and eligible location/archive controls. |
| [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md), [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact fields/enums/indexes, methods/DTOs/errors and atomic conditional-write/key/replay algorithms. |
| [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [34](34_Testing_Strategy_and_Test_Data.md), [37](37_Requirements_Traceability_Matrix.md) | Actual synthetic data, executable procedures and task/check/evidence bindings. |

Document 19's allocation and picked-cancellation decisions remain authoritative; this document elaborates them without adding a second SO/reservation lifecycle. Future linked files may be absent. This request creates only this file, without application code, stock/source records, sibling documents or implementation status.

## 2. Included scope and selected decisions

The configured private owner can prepare and ship eligible complete orders on both Starter and Pro. One confirmed order is fulfilled from its one committed warehouse/bin plan. The public demo exposes only supported synthetic read-only queue/history views.

There is no partial pick lifecycle, partial shipment, split fulfillment, manual reallocation, shipment Draft/approval workflow, carrier API, label/PDF generation, dispatch notification, returns, shipment cancellation/reversal or tracking-update feed. Physical handling remains owner-performed; an acknowledgement records that person's attestation rather than independently verifying goods.

The local **D20** labels refine existing requirements; they are not new feature IDs, tasks or implementation evidence.

| Decision | Required first-release behavior |
| --- | --- |
| D20-01 | The fulfillment entry has distinct To pick, Ready to ship and Posted shipment history views. Confirmed/Picked queue entries are SO read models, not pre-created shipment records. |
| D20-02 | Pick lists use the complete accepted SO line/bin allocations from document 19. No new allocation algorithm, bin substitution or stock search runs at picking. |
| D20-03 | Mark Picked requires an explicit complete per-allocation preparation acknowledgement and current SO revision. It changes preparation/source audit only, not quantities or reservation ownership. |
| D20-04 | Ship only from Picked, for every ordered line and committed allocation. Derive quantities/locations from the source; shipment input cannot reduce or redirect them. |
| D20-05 | At most one accepted shipment per workspace/SO. Shipment/source/reservation/balance/movement/audit/accepted-operation effects commit together. |
| D20-06 | Optional tracking reference is bounded plain text recorded at shipment; no provider selection, URL execution or post-shipment edit flow is included. |
| D20-07 | Consume the order's own reservations and on hand together. Unreserved available stock is not the admission basis for consuming an existing commitment. |
| D20-08 | Picked cancellation uses document 19's complete return-to-original-bin checklist and matching release. It creates no positive physical movement. |
| D20-09 | Pick/ship actions have durable intent identity and honest response-loss reconciliation. Known accepted outcomes remain accepted when later view refresh fails. |

Preserve document 19's maximum 100 source lines and 200 committed allocations; every full-order checklist/review covers the complete bounded source, not only a visible page. Compatible body/runtime limits and measured qualification belong in documents 30/34/35.

## 3. Lifecycle and quantity boundaries

| SO state | Fulfillment presentation | Eligible behavior |
| --- | --- | --- |
| Draft | Sales planned work; not pickable/shippable. | Confirm under document 19 after full eligibility/review. |
| Confirmed | To pick; complete active committed plan exists. | Review/prepare and mark Picked, or eligible cancellation under document 19. |
| Picked | Ready to ship; preparation accepted, original commitments remain active. | Review/post full shipment, or picked cancellation after required return acknowledgement. |
| Shipped | Posted shipment/source history. | Read only; accepted original action remains reconcilable. |
| Cancelled | Retained cancellation/release/pick history. | Read only; never appears as new pick/ship work. |

No direct ship from Confirmed/Draft, unpick-to-Confirmed action, order reopen or partial terminal transition is selected. A locally checked row is not a persisted partially picked status. Document 29/30 fixes literal enum/action representations consistent with document 19.

For this order's quantity `q` in one committed bin:

```text
mark Picked: onHand and reserved unchanged
ship:        onHand' = onHand - q
             reserved' = reserved - q
             this order's matching remaining reservation becomes consumed
             available' = onHand' - reserved' = onHand - reserved
cancel:      onHand unchanged; release this order's matching reserved q
```

The shipment equation describes the isolated accepted effect at a consistent observation; unrelated concurrent activity can change a later refreshed view. Never use the display equation as a browser mutation engine.

Picking/returning picked goods produces no additional physical movement under the selected POC representation. Shipment produces the negative contributions once. Reservation release/consumption events remain source/timeline facts, distinct from physical movements.

## 4. Queues and authoritative pick list

### 4.1 Fulfillment views

Use `/app/shipments` as the agreed fulfillment entry under Sales. Document [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) owns tab/route/detail suffixes; the views below do not invent API paths.

| View | Required scope and information |
| --- | --- |
| To pick | Authorized Confirmed SOs, reference/recorded customer, fulfillment warehouse, planned ship date and preparation action. |
| Ready to ship | Authorized Picked SOs, source reference/customer/warehouse/date, picked provenance and full-shipment/return-cancel entry. |
| Posted history | Actual accepted shipment records, source SO/customer/warehouse, actual posting time, optional tracking and source/movement links. |

Queue membership is authoritative source state, not a mutable client status or a separate shipment stub. A queue read does not hold goods, lock a future action or create a shipment. Exclude terminal orders from new work while retaining their history.

Show empty queues separately from unavailable/error reads. Do not infer no commitments from an empty filtered/page result, and do not count a page as all matching work. Source details and customer history use the same scoped records.

### 4.2 Pick-list content and ordering

Read the accepted SO revision, complete frozen product/unit/quantity/destination facts and committed line/bin reservation identities. Show each SKU, product name/unit, unambiguous warehouse/bin code and full allocated quantity, with useful order/customer/date context.

For a practical walking list, group rows by recorded bin code ascending and then recorded SKU/stable source line/allocation identity. This is display ordering over the accepted plan, not a new allocation or FIFO rule. Same-code bins in another warehouse cannot be selected or substituted. If several allocations share a location, preserve their source identities even when the UI visually groups them.

Do not regenerate allocations from current available quantities, current product defaults or the latest customer address. The original active reservation plan explains which units belong to the order. Mark source/current label differences clearly where needed; live joins cannot rewrite accepted facts.

Read-only bin/product/source links stay workspace/parent-scoped. Missing/inconsistent commitments are an actionable failure and reconciliation path, not a reason to omit a row, declare zero picked or silently acquire different stock.

## 5. Preparing and marking the full order Picked

### 5.1 Owner procedure and acknowledgement

1. Open the current Confirmed order's complete pick list and verify the displayed order, warehouse, SKU/bin/unit/quantity facts.
2. Physically prepare all goods from the assigned bins. Explicitly acknowledge each committed allocation's full prepared quantity using its stable allocation identity; acknowledgements are not pre-checked or inferred from a page visit.
3. If preparation cannot be completed, do not mark Picked. Keep the order Confirmed/reserved and inspect the source/reconciliation path. Any goods already handled must be returned to their assigned bins before abandoning preparation or using ordinary Confirmed cancellation; the POC records no partially picked state.
4. Review the complete checklist and submit Mark Picked with the baseline SO revision, stable action key and required complete acknowledgement set under document 30/31.

The form may display required quantities, but it must not present an unperformed physical task as completed by default. The owner attests to actual handling; software does not scan, sense or independently certify it. The UI must explain this boundary, including unfinished preparation before cancellation/navigation, without inventing an additional approval role or partial-pick workflow.

### 5.2 Server acceptance

For a genuinely new pick action, validate current owner/workspace/security, Confirmed state and baseline SO revision. Verify the complete committed plan and matching active reservations, eligible same-scope customer/products/warehouse/bins, acknowledgement identity/quantity equality and the source snapshots required by document 19.

Reject missing/duplicate/foreign allocations, partial/zero/fractional/mismatched acknowledgements and stale source state. Do not mark Picked after validating only visible rows. All source lines must be fully represented by the accepted commitments; an inconsistent plan cannot be repaired by this command.

In one checked transaction, set Picked, advance SO revision, record trusted owner/preparation time and required source events/acknowledgement provenance, and persist accepted pick identity. No balance/reservation quantity, physical movement or stock mutation revision changes. Required audit/identity failure rolls back the preparation transition.

Pick admission does not require unreserved `available >= allocated quantity`: these goods are already reserved for this order. Validate the matching active commitments and current stock invariants. Do not compare against obsolete pre-confirmation balance revisions or require unrelated stock activity to be undone merely to mark preparation.

If the owner already handled goods but the request fails or its response is uncertain, read/reconcile the original action. Do not instruct repeated physical picking or automatically release/reallocate goods because the browser lost the result. A successful matching replay records no second pick event or state change.

## 6. Full shipment review, fields and snapshots

### 6.1 Shipment intent

Only a current Picked SO with a complete active matching commitment set can admit a new full shipment. Review source reference/customer, frozen complete destination, warehouse, every product/unit/quantity/allocation and optional tracking before explicit submission. Planned ship date is context, not an automatic dispatch trigger or actual posting timestamp.

| Concept | Required domain rule |
| --- | --- |
| Source/actor/workspace | Stable scoped SO and server-derived owner/workspace; never a client role/tenant selector. |
| Source revision | Current reviewed Picked SO `expectedRevision`, distinct from raw database version, stock balance revision and operation key. |
| Shipped lines/locations | Entire accepted SO plan, derived/validated server-side. No partial quantity, product substitution, bin/warehouse reassignment or extra line input. |
| Customer/destination | Frozen confirmed customer/shipping snapshot from document 19; no refresh from live customer default/address book. |
| Tracking reference | Optional plain text, 1-120 Unicode code points when present, outer trimmed/NFC-normalized; reject invalid Unicode, line breaks/control characters and non-null blank values. Form may represent deliberate absence through omission/null under document 30. |
| Time/currency | Trusted server UTC posting instant and accepted source currency meaning. No user backdating, exchange rate or current-default repricing. |
| Intent key | Stable full-shipment action identity with frozen payload under documents 30/31. |

Tracking omitted and tracking supplied are both valid branches. It is display text, not a carrier identifier/provider integration, executable URL, shipping label or delivery guarantee. No automatic browser navigation/API call/message is generated from it. Once posted it is immutable with the shipment in this POC; an edit-tracking flow is not selected.

The client may echo reviewed source/acknowledgement context only as document 30 defines; it cannot create authority by supplying a complete-looking line array. The server derives the full consumption set from the persisted order/reservations and rejects unsupported overrides.

### 6.2 Source preservation

Preserve stable SO/customer/product/line/allocation/warehouse/bin relationships and the recorded facts needed to explain the posted shipment, including unit quantities and destination. Required price/currency facts remain on the frozen source and any explicitly required shipment snapshot under document 29; do not invent an invoice/financial ledger.

A subsequent customer/address/default/product/location rename/archive cannot change the recorded shipment. The complete destination saved at confirmation remains usable even if its master address was removed later. Current names/status may be shown separately; do not render historical destination solely from a live address pointer.

The currency lock already established by accepted SO confirmation must remain consistent. Shipment cannot select another currency, reprice lines or quietly repair an invalid source lock. Failed shipment does not undo earlier confirmation/currency history.

## 7. Atomic shipment posting

### 7.1 Required transaction

The sales/fulfillment coordinator owns one transaction and passes its session to inventory and eligibility collaborators. For a genuinely new accepted shipment:

1. Validate current access/security, safe source/key/payload identity and reconcile a matching accepted original result before new-command state/revision rejection.
2. Verify current Picked state/revision, absence of an existing accepted shipment, complete frozen source/destination and current same-scope eligible product/customer/location facts under the shared admission controls.
3. Load every matching active reservation by SO/line/bin allocation. Verify each full line is covered exactly, no allocation is released/consumed/missing, and current canonical balances/reservation totals satisfy the stock invariants.
4. Through inventory, conditionally decrease each affected bin's on hand and reserved by this order's matched quantity and mark its allocations fully consumed. Preserve other orders' commitments and advance affected stock mutation revisions.
5. Create the single posted shipment and its immutable source/line/allocation/bin facts, append matching negative physical contributions, set SO Shipped/advance revision, record trusted actor/time/required events, and persist accepted shipment identity together.
6. Return committed shipment/order/result context only after commit. Subsequent view invalidation/refetch is separate from acceptance.

All lines/allocations and all required source/balance/reservation/movement/audit/operation facts commit or roll back together. A failure after any intermediate write leaves no shipment, terminal source change, stock deduction, consumed reservation, physical movement or accepted identity from that attempt.

### 7.2 Matching commitments and stock protection

Consume the order's reservations, not arbitrary aggregate reserved units. Guard source identity/state and current stock/commitment predicates under document 31; do not blindly subtract ordered quantities, clamp values or let a missing allocation borrow another order's reservation.

Unreserved availability may be zero and shipping can still be valid. For example, on hand 4/reserved 4 entirely for this order can ship 4, ending both at zero. A condition `available >= shipment quantity` would incorrectly reject it. Conversely, sufficient physical on hand without this order's matching active reservations is not enough to admit shipment.

Use current transaction facts and guarded inventory updates rather than the stock revisions captured before confirmation. Another order's cancellation or an unrelated receipt may legitimately change balance revision while this order's own plan remains intact. No reallocation/review of a new greedy plan occurs during shipment.

If commitments/on hand/source state are inconsistent or eligibility fails, reject the full new action with safe context and reconciliation guidance. Do not ship only the valid lines, silently reduce quantity, patch balances, create negative stock or fabricate a replacement reservation.

### 7.3 Single accepted shipment and physical history

Enforce at most one accepted shipment per authorized workspace/SO at source/service and database-constraint boundaries. `shipments` holds committed posted records; queue/pick operations do not pre-create mutable shipment Drafts. Internal operation support must not appear as an accepted shipment before commit.

One shipment can create many physical movement contributions. Stable shipment + source line/allocation/bin effect identity prevents duplicate contributions without prohibiting multi-bin fulfillment. Record negative deltas, recorded product/unit/location, typed source/line and trusted actor/time under document 17/29. Picking/reservation/release/return acknowledgement remain nonphysical source events.

Posted shipment facts cannot be edited, deleted, cancelled or reversed through ordinary routes. New-key repeat shipment is rejected; an original accepted key reconciles its original result. There is no shipped-order cancellation/return/reopen flow. A genuine discrepancy uses the owning reviewed count/recovery procedure without rewriting the original order/shipment history.

## 8. Picked-order cancellation and physical return

Preserve document 19's cancellation service/ownership. Fulfillment offers a separate Return picked goods and cancel entry while the source is still Picked; do not implement a second reservation-release path in a shipment controller.

1. Load the current SO revision and complete recorded allocation set. Show order/customer/warehouse and every original SKU/bin/unit/full picked quantity.
2. Explain that goods must be physically returned to those assigned bins before commitment release; stop local shipping admission for the same pending intent.
3. The owner performs the return and explicitly acknowledges every allocation/full quantity. No pre-checked row, single header boolean, alternate bin, partial return or hidden page omission satisfies the contract.
4. Submit current source revision, complete stable allocation acknowledgements and original cancellation key through the owning sales service. Validate the exact set, quantities, current state and access; reject missing/duplicate/foreign/stale data atomically.
5. On acceptance, record return provenance, release only matching remaining reservations, set Cancelled and append required source/accepted-operation facts together. On hand remains unchanged; no positive receipt/return movement is created.

This is an owner attestation, not an independently verified physical return. It adds no staff role, device, approval, return inventory state or intermediate partially returned order. A rejected/uncertain request requires original-intent reconciliation, not blind repetition of the physical return or a new cancellation key.

If still Confirmed, document 19's normal cancellation remains available. Because unrecorded physical preparation can occur before Mark Picked, the UI must remind the owner to restore any goods already handled to assigned bins before abandoning/cancelling that Confirmed task. Software has no persisted partial-pick information and must not claim it can verify those actions.

Server source/commitment controls serialize pick/ship/cancel outcomes. They cannot prevent an owner doing incompatible physical tasks in another tab; coordinate handling and inspect authoritative history before taking another action after conflict/uncertainty. If ship won first, cancellation rejects with no release/reversal. If cancellation won, ship rejects with no physical deduction.

## 9. Concurrency, identity and response loss

| Competing actions | Required shared obligation |
| --- | --- |
| Mark Picked versus Mark Picked | Same SO revision/state/action identity; one accepted preparation transition/event set. |
| Pick versus Confirmed cancellation | Same SO boundary; cancel-first prevents pick, pick-first makes the stale Confirmed cancellation reject and require the Picked return procedure. |
| Ship versus ship | Same Picked SO and single-shipment identity plus matching reservations/balances; at most one full shipment/effect set. |
| Ship versus Picked cancellation | Same source/commitment/balance controls; consume or release wins once, never both. |
| Ship versus other stock actions | Guard the affected current balance/commitment state; transfers/counts/other orders cannot consume protected units or erase commitments. |
| Pick/ship versus master/archive/admission changes | Genuine customer/product/unit/warehouse/bin/workspace controls under owning contracts; no stale or orphan accepted source. |

Document 31 must specify actual conditional writes, uniqueness, canonical ordering and bounded retries on a real replica set. Middleware checks, snapshot-only predicate reads, no-op touches or optimistic client locks are insufficient. Execute database work sequentially with one transaction session; no nested independent commits, unguarded fallback saves or external messages inside retryable callbacks.

Pick and shipment use durable action/intent identity under documents 30/31. Current owner/workspace/security and safe key/payload validation precede result disclosure. Matching accepted result reconciliation comes before treating the original now-old revision/state as a new command. A conflicting payload, including changed tracking under an accepted key, rejects without a new effect.

If a pick key is reconciled after the order later shipped/cancelled, preserve its historical accepted meaning; do not overwrite current UI/source state with an old Picked snapshot. Document 30 must distinguish accepted result context from current source projection. A shipment replay creates no additional shipment, consumed allocation, movement or event.

Freeze the exact reviewed intent/revision/key before explicit dispatch. The common coordinator survives route unmount and records accepted outcome before awaiting view refresh. Shipment uses the mandatory minimal pre-dispatch journal under documents 07/13. Document 30/31 must explicitly classify journal coverage for the nonphysical pick action; neither checklist quantities, tracking, addresses, payloads nor tokens belong in persistent browser storage.

Use the journal's original matching principal/workspace/action/source identity, 20-entry/2-KiB bounds and safe storage failure behavior. After reload, a marker enables current-authorized result/source reconciliation, not reconstruction of the full lost payload or execution under another identity.

Timeout/abort/response-decoding failure/generic server failure after dispatch can be uncertain. A later `401`/`403`, terminal source state or temporarily missing result alone cannot prove the earlier attempt failed. Keep uncertainty visible, block a fresh duplicate and use bounded authorized lookup/exact original replay. No automatic new key, offline queue, reconnect shipment or physical re-pick instruction is allowed.

A valid accepted shipment followed by an inventory refresh failure stays accepted with result/history link and a separate refresh warning. Required business audit persistence failure before commit rolls everything back; diagnostic logging failure after commit cannot justify another shipment or a false rollback message.

## 10. Shipment record, history and filters

| Posted record concept | Required retained meaning |
| --- | --- |
| Identity/reference/workspace | Stable shipment ID and server-assigned human reference within its workspace/document family; exact format/allocator in 29/30, with no gap-free promise. |
| Source relationships | Stable SO/customer/warehouse and full source line/allocation/bin identity, consistent with the frozen order. |
| Recorded product/destination facts | Required SKU/name/unit/quantity/location and shipping snapshot context needed to explain the accepted dispatch. |
| Tracking | Accepted optional plain-text reference, clearly absent when not supplied; immutable in this release. |
| Actor/posting time | Server-trusted owner and UTC business posting instant, distinct from planned ship date, browser refresh time or claimed exact database commit timestamp. |
| Effect/result links | Authorized physical movement/consumed commitment/source timeline and durable accepted-operation relation. |

Shipment list/detail links back to source SO and recorded customer history, with warehouse/product/bin/movement context as permitted. Required links remain readable after legitimate master archive and plan downgrade. Current labels/status can be supplemental; they do not replace recorded facts or invent a delivered status.

Queues support fulfillment warehouse, customer, planned-ship-date filters and literal SO-reference search within their fixed Confirmed/Picked view. History supports warehouse/customer/source-SO/posting-time filters and literal shipment/SO-reference search. Exact query encodings/date bounds and allowed sorts belong in document 30.

Search is outer trimmed/NFC-normalized, at most 100 Unicode code points, case-insensitive under the selected reference normalization; no raw regex/operator query. Default queue order is planned ship date ascending/stable SO ID; history is posting time descending/stable shipment ID. Use existing 1-based `page`, default 25 and maximum 100, full authorized matching metadata and successful empty out-of-range pages.

The complete bounded pick/review/checklist must remain reachable even if presentation scrolls/groups rows. Queue/history pagination is not permission to acknowledge only visible allocations. Keep large timeline/history reads separately bounded instead of embedding unbounded events in source documents.

Date-only planned filters differ from UTC posting intervals with inclusive start/exclusive end; date-only history controls follow documented workspace-timezone conversion. Independent reads/pages are new observations, not a held stock snapshot. Actual report/export semantics remain document [23_Dashboard_Reports_and_CSV_Export_Spec.md](23_Dashboard_Reports_and_CSV_Export_Spec.md)'s responsibility; no new shipment CSV feature is selected.

## 11. API, privacy and client integration

Document 30 must enumerate exact queue/pick-list/pick/ship/history methods/DTOs under the established sales-order and shipment API families, including supported read-only demo counterparts. This document does not guess child endpoint paths or add direct reservation/balance/status PATCH or shipment edit/delete routes.

Preserve document 06's success envelopes, Problem Details, request correlation and no-store responses. Missing private authentication is `401`; security/demo denial is `403`; missing/out-of-scope source/line/allocation/history follows the non-disclosure `404` policy where applicable. Stale source/state/key, current commitment inconsistency or terminal-action conflict uses distinct documented `409` classifications; well-formed invalid tracking/checklist/quantity/schema input is `422`. Exact code/safe context and same-workspace relationship classification belong in 30.

Scope every customer/order/reservation/bin/movement/result lookup to authorized workspace and correct source/parent. Validate current eligibility for new physical admission; preserve document 19's safe same-scope cancellation cleanup without admitting stock into invalid locations. Never disclose foreign names/IDs, stored payloads, session material, internal controls or raw driver errors.

Public demo uses only the fixed synthetic Pro workspace and safe recorded customer/address/actor/tracking projections under document 13/25. It accepts no pick/ship/cancel action even with owner cookie or CSRF. Do not turn tracking into a live external link or expose private dispatch/destination data in screenshots, logs or evidence.

Use React Hook Form/shared Zod contracts for temporary tracking/checklists and TanStack Query for scoped queue/detail/history/server state. Bind source revision once for the reviewed action. Background refetch cannot auto-check rows, overwrite dirty tracking, move the revision forward or trigger dispatch. A stale action requires explicit refresh/review.

After accepted Picked, refresh SO/detail/timeline and To pick/Ready to ship/dispatch dashboard views; preserve stock caches as authoritative unchanged quantities. Shipment additionally refreshes shipment/customer history, matching reservations, product/bin inventory, movements, dashboard/report and relevant archive blockers. Picked cancellation uses document 19's release invalidation. Never optimistically deduct stock, release reservations or hide retained history.

Show loading, empty queues/history, read unavailable/stale, preparation incomplete, definitive rejection, accepted-refresh-failed and uncertain action distinctly. A failed reservation read cannot be treated as no work or zero commitments. Current-scope acceptance and view freshness are separate facts.

Follow documents 07/12/13 for CSRF memory, access epochs/private-demo QueryClients, logout/reload journal handling and late response/toast/navigation guards. Follow document 08's keyboard/focus/error summaries, responsive tables/checklists, contrast/reflow and status announcements. No private tracking/address/checklist payload is persisted in localStorage/sessionStorage or auth hints.

## 12. Ownership and acceptance coverage

`backend/src/modules/sales/` owns preparation/shipment coordinators, canonical shipment model, source/timeline read composition and the existing cancellation service. Inventory owns canonical balance/reservation/movement primitives. Customer/product/location/workspace collaborators expose narrow eligibility/read operations using the same caller transaction; no duplicate top-level fulfillment/reservation model or stock engine is introduced.

Documents 29/31 must encode single accepted shipment per workspace/SO, stable source line/allocation/effect/event identities, bounded snapshots/acknowledgements, exact tracking/null/state/revision types and audit/result linkage. Shared public schemas/types belong in `packages/contracts/src/`; matching frontend sales/fulfillment pages/features follow document 04.

The planned [P07-S01 pick/return-cancellation sprint](Implementation/Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md) and [P07-S02 shipment/history sprint](Implementation/Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md) own future execution slices. They establish no task count or completion. Document 19 and integrated stock/security/recovery qualification remain required.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-FUL-001; AS-003-C04; AS-017-C01 | Correct Confirmed/Picked/actual-shipment view membership and complete source SKU/bin/unit/quantity pick list; no new allocation, shipment stub or foreign source. |
| FR-FUL-002; AS-006-C02 | Complete explicit per-allocation preparation acknowledgement; incomplete/duplicate/wrong/stale cases reject. Accepted pick advances SO preparation/revision/audit only, with no balance/reservation quantity change, stock mutation revision change or physical movement. |
| FR-SAL-003; AS-006-C01, AS-006-C03 | Document 19's matching release and complete physical-return checklist/provenance; no header-only/partial/alternate-bin acknowledgement or positive intake movement. Unfinished Confirmed preparation is explained honestly. |
| FR-FUL-003; BR-011; AS-006-C04 | Full shipment consumes only matching active commitments and on hand once, preserves another order, and supports tracking absent/supplied. Available zero with own full reservation remains eligible. |
| AS-001-C04, AS-001-C07 | Pick contributes no physical change; shipment of reserved 30 changes on hand 60→30/reserved 30→0 and produces only the expected negative physical contribution. |
| BR-012, BR-022; AS-006-C05, AS-006-C06 | Reject ship-before-Picked, shipped cancellation, new-key repeat shipment, partial/redirected/invalid commitments. Real ship/cancel and pick/cancel races yield one valid source/stock/history ordering. |
| BR-021, BR-023; AS-005 | Injected precommit failure rolls back all shipment/source/balance/reservation/movement/audit/identity effects; replay/response-loss/restart/reload/accepted-refresh-failed paths create no duplicate or false rollback. |
| FR-FUL-004; BR-006, BR-018, BR-019; AS-009-C01, AS-009-C02, AS-009-C05 | Required frozen source/destination/product/location facts, immutable tracking/history and authorized customer/source/movement links; master/default/address changes do not rewrite dispatch. |
| BR-015, BR-016; AS-008-C02 through AS-008-C04 | Own commitments remain protected by count floors; picking does not reset stock revision, shipment consumption advances it, and metadata cannot reset durable zero/count identity. |
| BR-020, BR-024; AS-009-C06 | Real location/product/customer archive versus fulfillment admission and current relationship checks; no silently substituted bin/reservation or orphan physical effect. |
| NFR-003; AS-010-C01 through AS-010-C06 | Foreign IDs/aggregates/history/result lookups, demo owner-cookie mutations, journal scope and delayed old-epoch responses disclose/mutate nothing outside permitted context. |
| NFR-006 through NFR-008; AS-017-C07 through AS-017-C10 | Dirty tracking/checklist versus refetch, unavailable/uncertain/accepted states, complete keyboard review/return controls, focus/errors, responsive layouts and supported contrast/reflow/assistive matrix. |
| NFR-005, NFR-012, NFR-014, NFR-015, NFR-018; AS-016; AS-018-C07 | Isolated real replica-set/fault evidence, safe synthetic shipment/tracking/destination data, coherent seed reruns and actual requirement/check/evidence binding. |

Use Vitest for suitable lifecycle/quantity/tracking/checklist policies, Supertest for protected/scoped API outcomes, real isolated MongoDB integration for single-shipment/consume/release races and Playwright for queue/review/history/recovery interactions. [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md) owns exact procedures/fixtures and [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) actual mapping/evidence/limitations. No check is executed by authoring this file.

### Independent fulfillment oracle

Start each branch with on hand 10, O1 reserved 4 and O2 reserved 2: total reserved 6, available 4.

| Independent accepted branch | On hand | Reserved | Available | Physical contribution |
| --- | ---: | ---: | ---: | --- |
| Mark O1 Picked | 10 | 6 | 4 | None. |
| Cancel picked O1 after full return acknowledgement | 10 | 2 | 8 | None; O1 released, O2 preserved. |
| Instead ship picked O1 | 6 | 2 | 4 | -4 against O1's matching source/bin. |
| Replay that shipment's original accepted identity | 6 | 2 | 4 | No additional contribution. |

These are alternative cancellation/shipment branches. Separate fixtures cover on hand 4/reserved 4/available 0 owned entirely by the shipping order, multiple bins/products, optional tracking, wrong commitments, missing acknowledgement, same-key different tracking, double shipment and ship/cancel contention. Expected values must be independently asserted rather than computed only through the implementation under test.

## 13. Remaining contracts and decision handoff

| Existing question/dependency | Established or preserved here | Remaining owning work |
| --- | --- | --- |
| Q-001 | Picking/shipment consume document 19's accepted allocation plan; no reallocation policy. | Exact read/acknowledgement/source DTO and conditional protocol in 29-31; transfer policy remains 21. |
| Q-003 | Distinct queue/history predicates, search/order/date meanings and existing pagination. | Exact query/observation/index contracts and measured bounded reads in 29/30/34; report/export composition remains 23. |
| Q-004 | Frozen confirmed currency/price/destination and previously established lock; no shipment repricing. | Exact stored source/snapshot/provenance fields and currency consistency protocol in 29-31. |
| Q-006 | Full preparation/return acknowledgements, single full shipment, optional immutable tracking and durable pick/ship identity/recovery. | Literal enum/reference allocator, exact paths/schema/key/result/no-effect contracts and nonphysical pick-marker classification in 29-31. |
| Q-008 | Active fulfillment commitments block incompatible master/location archive; terminal historical links persist. | Exact eligibility/control/index fields and tested consume/release/archive ordering in owning domains and 29-31. |
| Q-010, Q-011 | Full bounded source review and real stock/race/browser/recovery obligations. | Compatible body/query/concurrency limits, topology/fault harness, supported browser/assistive matrix and actual workload qualification in 29-35. |

Carry these choices into later owning contracts and execution/traceability records when requested. Missing exact schemas/algorithms remain dependencies for affected implementation, not permission to ship partially, consume another order's commitments, rewrite history or invent returns. Only this specification is authored at this step; existing documents and implementation records remain unchanged.

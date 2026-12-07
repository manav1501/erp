# 17 - Inventory Balances, Movements and Audit Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/17_Inventory_Balances_Movements_and_Audit_Spec.md`  
> Status: authored inventory domain specification; no stock posting, reconciliation or acceptance checks executed.

## 1. Purpose and contract ownership

Define authoritative inventory quantities, current balance/reservation responsibilities, physical movement history, opening stock, audit context, filtered reads and reconciliation. This specification elaborates **FR-INV-001 through FR-INV-004**, the inventory BR rules and related acceptance in the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source ownership](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

| Owner | Responsibility |
| --- | --- |
| This document | Quantity meanings, inventory read/physical-effect rules, movement/audit semantics, opening-stock eligibility and reconciliation assertions. |
| [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md) | Authentication, currency lock/data guard, trusted access, privacy and demo isolation. |
| [14](14_Product_Catalog_Spec.md), [15](15_Suppliers_and_Customers_Spec.md), [16](16_Warehouses_and_Bins_Spec.md) | Product/unit/threshold rules, contacts/snapshots, locations and archive eligibility. |
| [18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [19](19_Sales_Orders_and_Reservations_Spec.md), [20](20_Picking_and_Shipment_Confirmation_Spec.md), [21](21_Inter_Warehouse_Transfers_Spec.md), [22](22_Stock_Counts_and_Adjustments_Spec.md) | Owning purchase/sales/fulfillment/transfer/count lifecycle, review and source-document contracts. |
| [23_Dashboard_Reports_and_CSV_Export_Spec.md](23_Dashboard_Reports_and_CSV_Export_Spec.md) | Dashboard/report composition, date/observation contracts and bounded eligible CSV. |
| [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md), [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact stored fields/indexes, wire DTOs/errors and transaction/conditional-write/retry algorithms. |
| [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [34](34_Testing_Strategy_and_Test_Data.md), [36](36_Monitoring_Backup_and_Recovery.md), [37](37_Requirements_Traceability_Matrix.md) | Actual sample data, test procedures, operational recovery and task/check/evidence bindings. |

Future linked files may be absent. This request creates only this document; it creates no balances, source records, code, operator commands, sibling specifications or implementation status.

## 2. Included scope and selected decisions

Both Starter and Pro include inventory browsing, physical movement history, ordinary purchase/sales/count effects and the included reports. Pro gates transfer operations and report CSV through their owning services. Public demo visitors may browse explicitly supported synthetic reads but cannot post or edit stock.

No direct balance/reservation editor, generic adjustment/reversal endpoint, inventory valuation, cost layering, forecast, fractional units, internal bin-relocation shortcut, returns or offline stock queue is introduced. Supported physical changes arise only from the owning workflows and controlled opening setup described here.

The local **D17** labels are design references, not new FR/AS IDs or completed tasks.

| Decision | Required behavior |
| --- | --- |
| D17-01 | Current stock identity is authorized workspace + product + bin; its warehouse is the validated bin parent. |
| D17-02 | On hand and reserved are durable current facts; available is derived. Preserve nonnegative whole-unit invariants and durable balance identity/revision at zero. |
| D17-03 | Incoming means eligible outstanding purchase quantity only. Transfer transit is separate, derived from accepted dispatch/receipt evidence and unavailable at either warehouse. |
| D17-04 | Every nonzero physical contribution creates an immutable movement affecting one product/bin balance. Reservation/release/picking/expectation events create no physical movement. |
| D17-05 | Opening stock is an explicit, guarded operator/seed posting with persisted source identity, reason and one-time positive physical effects; no extra owner opening-stock UI is selected. |
| D17-06 | A composite inventory response observes its quantities/aggregates at one bounded database snapshot; subsequent pages/requests obtain new observations. |
| D17-07 | Low-stock reads preserve document 14's available-based inclusive threshold per active product/active warehouse, including known zero-stock combinations. |
| D17-08 | Business audit/source facts commit with the operation. Diagnostic logging is separate and cannot determine whether a known committed posting happened. |
| D17-09 | Reconciliation detects discrepancies and preserves evidence; it never repairs history by silently overwriting quantities or deleting operation identities. |

## 3. Quantity model and canonical records

### 3.1 Per-bin and warehouse quantities

For one authorized workspace/product/bin at the same accepted observation:

```text
onHand >= 0
0 <= reserved <= onHand
available = onHand - reserved
reserved = sum of remaining active matching sales allocations
onHand = sum of signed accepted physical movement contributions for this balance
```

All quantities are whole units within documents 29/30's checked range. Movement deltas may be signed; current on-hand/reserved quantities may not. Zero is a valid quantity, distinct from blank, unavailable or a failed read. Checked sums/subtractions must reject overflow rather than round, clamp or accept an unsafe value.

Warehouse on hand/reserved/available aggregate the product's applicable bin quantities in that warehouse. Do not add different products' units into an unlabeled stock number or use another warehouse's availability to satisfy a single-warehouse order. Document 14's unit label/conversion and unit-use lock rules apply.

| Canonical record | Responsibility |
| --- | --- |
| `stock_balances` | Current guarded on-hand/reserved state, stable identity and monotonic stock/commitment revision. No independent mutable available field. |
| `reservations` | Remaining commitments traced to source sales order/line/bin allocations; terminal consumption/release retains required source history. |
| `stock_movements` | Immutable nonzero physical contributions explaining bin on hand, including opening adjustments. |
| Purchase orders/receipts | Ordered, received, cancelled/closed progress and receipt evidence for expected supply/physical intake. |
| Transfers | Accepted source dispatch, in-transit obligation and destination receipt evidence. Transit is not a bin or sales reservation. |
| Source documents, sales events and `posting_operations` | State transitions, reviewed reasons, actors/times and accepted intent/result linkage. |

These are coordinated facts with different responsibilities, not independent editors. Reads use current balances; do not recompute admission stock from a paginated movement list or rebuild reservations in React.

### 3.2 Durable zero identity and freshness

The balance tuple is unique even when created concurrently. Retain its ID and monotonically advancing mutation revision after quantities reach zero; normal posting/archive must not delete/recreate it. A stock change away from a value and back again must still be visible to count freshness checks.

Any accepted change to on hand or reserved advances the balance mutation revision. A reservation/release changes revision even though it creates no physical movement. Picking alone changes neither quantity and must not pretend that it moved stock. Location/product metadata revisions, browser access epochs and operation keys are separate concepts.

Where a count needs a snapshot for previously absent stock, an explicit guarded count/setup operation may materialize a durable zero balance without a physical movement. Ordinary GET/list rendering never creates rows. Document 22/29/31 must define the exact first-row/snapshot protocol and revalidation; numeric expected quantity or timestamps alone do not establish freshness.

## 4. Expected purchases and transfer transit

### 4.1 Incoming purchase quantity

For each eligible issued/open purchase line:

```text
remainingReceivable = ordered - received - closedRemainder
incomingPurchase(product, warehouse)
  = sum of remainingReceivable for eligible lines in that receiving warehouse
```

All component quantities are nonnegative and received + closed remainder cannot exceed ordered. Draft lines contribute zero incoming. Cancelled unreceived lines contribute zero under their owning terminal-state rule; cancellation is not a physical receipt or a reason to change original ordered history. Document 18 owns the precise cancelled/closed representation and lifecycle enum mapping.

Receipt reduces incoming by the accepted quantity and increases the selected receiving-bin on hand in the same transaction. Closing the remainder removes that remaining expectation, preserves ordered/received/closed facts and makes no movement. Completed/cancelled/closed history cannot remain in the eligible incoming sum.

Incoming is a **product/receiving-warehouse** metric. Do not distribute it among bins before accepted placement, repeat the entire total on every bin row as an additive value, include SO demand, or combine it with transfer transit under the same label. Use clear wording such as Incoming purchases.

### 4.2 Transit and conservation

Transfer Draft has no physical/transit effect. Accepted full dispatch reduces source-bin on hand and establishes an equal transit obligation. Destination receipt increases eligible destination bins once and resolves that obligation under document 21. Transit does not increase destination on hand/reserved/available, reserve sales stock, or consume a fictitious warehouse slot.

For the same product and consistent observation, transfer-only activity preserves:

```text
sum of bin onHand across the workspace + unresolved transfer transit
```

Expose inbound transit for a destination warehouse and outbound transit for a source warehouse as distinct context where supported. They are views of the same transfer units, not two independent quantities to add into workspace transit. Count each unresolved accepted transfer contribution once at workspace scope. Never infer source/destination receipt from UI navigation or a timeout.

This completes the inventory quantity distinction in Q-002 while preserving document 14's low-stock rule. Documents 18/21/23/29/30 must encode the exact eligible source states, row identities, report filters and observation fields; they must not silently turn transit into incoming purchase supply or available stock.

## 5. Allowed physical and commitment effects

| Accepted action | On hand | Reserved | Required durable explanation |
| --- | --- | --- | --- |
| Controlled positive opening adjustment | Increase specified bin/product | No change | Opening source/reason, positive movements and accepted operation identity. |
| PO issue | No change | No change | Expected purchase/state/audit only; no physical movement. |
| Purchase receipt | Increase receiving placement bins | No change | Receipt/PO progress and positive physical contributions. |
| Full SO confirmation | No change | Increase complete matching allocations | Reservation/source sales events; shortage rolls everything back. |
| Mark picked | No change | No change | Preparation event/state only. |
| Eligible unshipped cancellation | No change | Release that order's matching remaining allocations | Release/source events and required picked-item return procedure; no physical movement. |
| Full shipment | Decrease allocated bins | Consume that order's matching allocations | Shipment and negative physical contributions; other orders' reservations remain. |
| Eligible PO cancellation/remainder closure | No change | No change | Source progress/reason/expectation changes only. |
| Transfer dispatch | Decrease source bins | No change | Negative dispatch-leg contributions and equal transit obligation. |
| Transfer receipt | Increase destination bins | No change | Positive receipt-leg contributions and transit resolution. |
| Nonzero reviewed count variance | Apply signed variance | No change | Reasoned count-linked movement, snapshot freshness and reservation-floor enforcement. |
| Zero-variance count posting | No change | No change | Completed count/accepted identity and required audit; no physical movement. |

Every movement-producing action and related source/commitment/audit/accepted-operation effects commit atomically under document 31. Negative physical changes must respect matching reservation/available rules: a shipment consumes its own commitments; a transfer cannot dispatch another order's reserved stock; a count cannot take on hand below reservations.

At pick time goods remain represented in their assigned bin balances/allocations under the selected POC model. Returning picked goods for eligible cancellation is required workflow acknowledgement, not a second receipt/deduction. Returns after shipment, partial sales shipment and split fulfillment remain deferred.

## 6. Physical movement and audit contract

### 6.1 Movement meaning and minimum context

One physical contribution affects one stable product/bin balance with a nonzero signed delta. A posting can create multiple contributions for different source lines, allocations, bins or transfer legs. Their sum must match the corresponding current-state change; do not collapse away required source/line provenance or multiply a contribution by request count.

| Movement concept | Required meaning |
| --- | --- |
| Stable identity/workspace | Immutable movement identity within the authorized workspace. |
| Product context | Stable product identity and required recorded SKU/unit/descriptive context under document 29; current master labels cannot rewrite the recorded fact. |
| Affected location | Stable affected bin and validated warehouse parent; required recorded location context remains inspectable after archive/rename. |
| Quantity | Nonzero signed whole-unit delta in the product's recorded unit, with unambiguous increase/decrease presentation. |
| Type/reason | Semantic family: opening, purchase receipt, sales shipment, transfer dispatch, transfer receipt or count adjustment. Required opening/nonzero-count reasons remain linked. Literal enums belong in document 29/30. |
| Source | Typed source document/posting plus stable line/allocation/leg identity and authorized detail linkage. Array position or display text is not source identity. |
| Counterparty location | Applicable source/destination context for a transfer; it does not make both warehouses the physically affected warehouse for one leg. |
| Actor/time | Server-trusted owner or controlled operator/seed provenance and server UTC posting instant; never client-selected actor/time. |
| Accepted operation linkage | Durable relation to accepted posting identity, distinct from request correlation and the source ID. |

Physical deltas use the affected warehouse/bin for stock reconciliation and warehouse/bin movement filtering. A transfer dispatch affects the source; receipt affects the destination. The counterpart can be shown separately, but filtering by a warehouse must not count both legs as if both physically affected that warehouse. Report contracts may add an explicitly labeled related-transfer view without changing ledger sums.

Posting time is the server-assigned business posting instant persisted with the accepted facts, not a client refresh time or a claimed exact database commit timestamp. Preserve it on replay. Date-only expected/ship/count inputs and a contact/location rename do not backdate or rewrite it. Format UTC instants using workspace timezone without changing stored history.

### 6.2 Nonphysical business audit

PO issue/closure/cancellation, reservation/release, picking, zero-variance completion and relevant plan/status changes need their owning source/event audit facts, not zero-delta physical rows. Keep sales reservation/release events in the canonical sales timeline. Document 29 specifies exact source fields/events; do not introduce a competing universal audit collection merely because this document discusses audit.

Required durable audit context includes action/source, trusted actor/time, required reason and the result needed to explain the accepted transition. Physical movement/source/audit facts and accepted-operation linkage commit together. If required audit persistence fails, roll back the entire operation.

Diagnostic Pino logs remain document 13/36's restricted, redacted operational channel. A post-commit diagnostic failure cannot cause a second posting or turn a known committed outcome into a claimed rollback. Never publish raw payloads, session/CSRF material, passwords, private contacts or idempotency keys in logs/evidence.

### 6.3 Immutability and correction limits

Ordinary application routes cannot edit/delete posted movements, change their quantity/actor/source/time or rewrite accepted receipt/shipment/count facts. Archive preserves references; balance zero does not authorize history cleanup. Accepted operation identity/history has no automatic session/log TTL.

Correct a genuine physical discrepancy through a permitted reviewed count and new reasoned adjustment, retaining original history. That adjustment does not rewrite PO/SO quantities, monetary facts or a shipment destination. A source-document mistake requiring another business correction must follow its explicit owning contract; this file adds no generic reversal, backdated movement or deferred returns feature.

Database collections are not inherently tamper-proof against privileged operators. Restrict administrative access and preserve recovery evidence under documents 35/36; do not claim cryptographic audit certification or silently hide an administrative discrepancy.

## 7. Controlled opening stock

FR-INV-004 is fulfilled through an explicit guarded operator/seed setup workflow, with the same inventory transaction invariants as ordinary operations. No public reset/seed route or extra owner opening-stock form is selected. Documents 32/35 own actual command/environment interfaces and authorized target safeguards.

Use a bounded reviewed input manifest identifying workspace, active product/bin, positive whole-unit quantity, reason and stable setup/line identity. The operator/seed identity is trusted support provenance, not a new login role or a fabricated owner session. Document 29/31 must define the persisted opening-adjustment source/reference using canonical inventory/posting support records before implementation; a transient script filename is insufficient audit evidence.

For a genuinely new opening contribution, require an eligible initial product/bin state: no earlier accepted physical contribution, reservation/commitment or completed count for that balance, no open conflicting count/allocation, and zero current quantities. A previously materialized zero identity is not by itself stock, but its history/revision/dependencies still require checking. After ordinary stock use or a prior opening, reaching zero again does not make another new opening eligible.

Represent zero initial stock by omitting an opening contribution; a posting manifest requires strictly positive quantities. An all-zero setup therefore creates no accepted opening operation, movement or currency-lock trigger. Known absence can remain a derived zero, or an explicit count/snapshot workflow may materialize a zero identity. Negative or fractional opening quantities reject. Later adjustments use the count workflow, not a repeated initial-stock command.

Stable source/line and accepted-operation/effect identities prevent repeat seed runs from adding opening stock again. Reconcile a matching accepted setup intent before applying new-opening eligibility checks; current quantities may legitimately differ after subsequent operations. Conflicting reuse rejects. Do not deduplicate unrelated records only because their product/quantity happens to match.

Commit each defined bounded opening posting's source/audit, all balance contributions, positive movements, product/location eligibility effects, document 12 currency lock and accepted identity together. A partial manifest failure rolls back that posting. If a seed comprises several explicit postings, document 32 must identify those boundaries honestly; do not claim the entire seed is atomic without a corresponding contract.

Opening versus competing setup/count/receipt/admission needs real shared balance/source/eligibility writes, including guarded first-row creation. A precheck of empty balances cannot protect a concurrent run. Ordinary startup/install/dev commands never run opening setup implicitly, reset owner credentials or overwrite private/user-edited data.

## 8. Inventory and movement read behavior

### 8.1 Inventory scope and known zero

`/app/inventory` exposes SKU/product, warehouse/bin and low-stock filters with server-authoritative on hand, reserved and available. Use stable product/location identities and retain their unit/status context. Product/warehouse/bin detail uses the same scoped quantities, not a different calculation.

Bin stock rows represent canonical balance tuples, including retained zero balances where the supported filter requires them. Also represent eligible active product/warehouse combinations with no recorded balance so out-of-stock products do not disappear. Such a derived zero summary has no invented balance/bin identity or mutation revision. If an explicit valid bin filter needs an absent product/bin observation, clearly distinguish that derived zero from a persisted balance.

Document 30 must encode persisted versus derived-zero representations, stable display keys and consistent pagination/counting. Read-only zero summaries cannot be used as trusted count snapshots or fake target records for posting. Rendering a list never creates a balance; only the guarded owning operation may do so.

Default current views use active products/warehouses/bins; explicit supported history/status filters preserve archived zero/location context. Under valid archive invariants, archived locations cannot contain hidden nonzero stock/reservations. Unexpected inconsistency must remain diagnosable, never be excluded silently from reconciliation or used to claim a cleared location.

For `low stock`, evaluate the entire product/warehouse availability against its threshold **before** narrowing displayed bin rows. A bin filter narrows presentation, not the warehouse-level threshold basis. No warehouse selected means evaluate each active warehouse separately. Include eligible known-zero combinations and exclude incoming/transit from availability, as defined in document 14.

Keep incoming purchase and inbound/outbound transit summaries at product/warehouse scope, visibly separate from bin rows. Do not add a repeated summary column once per bin or count inbound and outbound views twice. Never fabricate zero when any required stock/source query failed.

### 8.2 Movement history and filters

`/app/movements` supports date, SKU/product, affected warehouse and semantic movement-type filters; a bin context link may narrow the same history. Each row/detail shows signed quantity/unit, recorded product/location, type/reason, trusted actor/time and authorized source reference. Include no reservation/picking pseudo-movements.

Use product identity from a selected record or a server-scoped canonical SKU lookup; historical archived products remain resolvable. A SKU/code string alone cannot choose another workspace or bin parent. Search matching rules used for product lookup stay aligned with document 14.

| Read concern | Required behavior |
| --- | --- |
| Filter validation | Validate workspace-scoped product/warehouse/bin identities and parent agreement; reject unsupported filters/operators/types rather than run an unfiltered query. |
| Time boundary | Inclusive start, exclusive end for UTC instant intervals. Date-only controls resolve through the documented workspace-timezone contract, not an unconditional 24-hour UTC day. |
| Ordering | Inventory uses deterministic product/warehouse/bin ordering with stable identity tie-breakers; movements default to posting time descending with stable movement ID tie-breaker. Exact allowlisted sort encodings belong in 30. |
| Pagination | Existing 1-based `page`, default `pageSize=25`, maximum 100; authorized matching metadata and successful empty out-of-range pages. |
| Scope consistency | Lists, totals, source links, drilldowns and eligible report/export consumers use the same metric/filter meanings. Never sum just the displayed page. |

No endpoint accepts raw database pipelines, regex operators, collection names or user-selected actor/workspace authority. Large histories are paginated, not embedded unbounded in a product/bin/source. Exact date controls, bounded ranges and query/index strategy remain documents 23/29/30/34 work.

### 8.3 Observation boundary

For one composite inventory response, read the required balance rows, matching totals and applicable incoming/transit source state at one bounded primary database snapshot. Use an explicit bounded read-only snapshot transaction when multiple reads are needed; do not combine separately observed queries and claim an atomic stock picture. Exact driver options, duration/query bounds and retry handling belong in documents 29-31 and workload qualification in 34.

Complete the read and release database resources before awaiting browser interaction/download. A later page/refetch/report is a new observation and may reflect intervening work. Do not promise a shared snapshot across independent pages, dashboard requests or client QueryClient entries. Observation metadata must describe the actual read scope/time honestly under document 30, not assert perpetual freshness or exact commit ordering from a browser timestamp.

Document 23 must define the bounded report/CSV observation implementation using these same quantity predicates. No long-lived stock transaction or background export service is introduced. Conservation/reconciliation assertions must compare data from a consistent point; separately refreshed source and destination panels cannot alone prove a mismatch.

## 9. Posting coordination, replay and recovery

Only inventory-owned mutation code changes canonical balances/reservations or appends physical movements. Purchasing, sales, transfers, counts and opening setup coordinate their own lifecycle and call narrow inventory operations with the **same transaction session**. Inventory does not import their controllers or decide every source lifecycle itself.

For a new intent, the owning coordinator validates trusted actor/workspace, product/unit/location eligibility, current plan/currency, source state/revision, allocation/quantity bounds and required reasons. It participates in the real product/location/workspace conflict controls established in documents 12-16 and 31. A middleware precheck or snapshot-only predicate does not replace shared modified controls.

Commit source state/progress, affected balances/reservations, physical movements, required sales/audit events, currency/control changes and accepted-operation linkage together. All lines succeed or all roll back. Transaction callbacks run operations sequentially with the same session; no nested commits, premature success, external messages or unguarded retry side effects.

Document 31 must enforce conditional quantity/state/revision predicates, uniqueness and real write contention for last-unit confirmations, competing receipts, ship/cancel, transfer dispatch/receipt and count floors/freshness. Schema minima or a later reconciliation job cannot prevent an invalid accepted operation.

For protected command replay, preserve document 06's processing order: validate current access/security and safe intent identity, reconcile a matching accepted result, then perform current new-command admission only when appropriate. An original accepted key with an old revision remains a result reconciliation; a different payload conflicts. Current read authorization still applies, including after downgrade.

One receipt identity cannot be the PO identity: a PO has several legitimate partial receipts. Matching quantities with a fresh key can be a second receipt. Full shipment/count/transfer-leg source constraints and stable movement contribution identity provide additional one-time-effect protection under document 29/31. Do not use one unique operation ID as the only movement uniqueness key when one posting has multiple contributions.

On response loss, keep the original frozen intent/key and use authorized bounded result/source lookup or exact same-intent replay. Client retry settings, minimal pre-dispatch journal, 20-entry/2-KiB marker limits, matching-identity reload handling and access retirement remain documents 07/13 requirements. No payload/quantity/contact/token persistence, reconnect posting queue or automatic new key is permitted.

A timeout, Fetch abort, later auth/CSRF failure, unknown commit result or temporarily absent lookup cannot alone establish no effect. Keep unresolved outcome visible when authoritative reconciliation is inconclusive. A known accepted command with failed refresh remains accepted. Exact lookup paths, terminal no-effect criteria, server retry limits and result projection belong in documents 30/31; no public generic operation-status endpoint is selected here.

## 10. Reconciliation, retention and correction boundaries

Reconciliation is a guarded operator/test/recovery procedure, not a public repair endpoint or an unsolicited background service. Compare related records at a consistent snapshot and record the authorized target, revision/configuration, scope and findings under documents 34/36.

| Assertion | Required comparison |
| --- | --- |
| Physical stock | Each balance's on hand equals its complete accepted signed movement history, including opening; nonnegative whole-unit/range rules hold. |
| Commitments | Balance reserved equals remaining active matching order/line/bin allocations; each commitment belongs to an eligible source and reserved does not exceed on hand. |
| Purchase progress | Ordered/received/closed/cancelled eligibility and receipt contributions reconcile; no excess receipt or terminal expectation remains. |
| Sales fulfillment | Shipment consumes only matching full-order commitments once; cancellation releases them once; picking/reservation events add no physical movements. |
| Transfers | Accepted dispatch/receipt contributions and unresolved transit agree; source/destination plus transit conserve product quantity for transfer-only changes. |
| Counts | Reviewed/posting snapshot revision, variance/reason and resulting adjustment agree; zero variance creates no movement. |
| Identity/history | No duplicate balance tuple, accepted source/effect identity, missing source/movement link or reset zero-balance revision; archived references remain valid. |
| Controls | Product/unit/location eligibility, workspace currency lock and plan/usage state agree with accepted dependent work under their owning specifications. |

On discrepancy, preserve raw facts in restricted operational handling, report sanitized affected references and stop affected new admission until the owning recovery procedure establishes safe state. Do not overwrite balances from a partial history page, delete duplicates blindly, invent movements, reopen transit or discard accepted keys to make totals match.

Coherent backup/restore must preserve source, balance, reservation, movement, event and accepted-operation state together. Session invalidation after restore remains document 13/36 work; it must not delete business operation identity. Session TTL/log rotation do not govern business history. Any later retention/migration must preserve permanent one-time-effect protection and historical explanation.

## 11. API, privacy and client experience

Document 30 must enumerate exact inventory/movement/lookup DTOs and paths under the established `/api/v1/inventory` and `/api/v1/movements` families. Domain posting actions remain with their source modules. Opening setup remains a controlled command; no generic PATCH of stock/reservations or direct movement create/edit/delete API is introduced.

Return explicit safe DTOs, success metadata/Problem Details and no-store responses under document 06. Private authentication/security, foreign IDs, wrong parentage, invalid filters/ranges, stale revision, stock shortage, reservation-floor, plan and key-conflict outcomes follow the owning classification. Do not leak foreign source/actor names, raw stored operation payloads, session internals or database errors in blocker context.

Public demo uses only the configured synthetic sample workspace and safe actor/contact/source projections. Attaching an owner cookie cannot elevate it. Recognized stock/source mutations deny at the API boundary; neither hidden controls nor locally simulated success satisfies read-only behavior. Public report CSV remains Q-007, independently of mandatory private Pro CSV.

Inventory UI shows clear scope, product unit and separate physical/committed/available/expected/transit meanings. Warehouse summaries and bin details cannot double-count the same units. Movement rows expose readable source/reason/actor/time, signed deltas and accessible links; current labels and recorded history must not be confused.

Use TanStack Query with document 07's scoped keys/clients and read retry policy. URL filters remain URL-owned; forms/review remain local. No optimistic stock/reservation/plan calculation or second client inventory engine is allowed. After acceptance, refresh affected source, inventory/reservation, movement, product/location, dashboard/report and currency/archive/plan-blocker views as applicable. Preserve known accepted results and immutable snapshots.

Show loading, empty, known zero, unavailable/offline, stale background read, definitive rejection, accepted-refresh-failed and uncertain-posting states distinctly. A disabled/unresolved access query is not empty stock. Retire private data/forms/tokens on access changes and guard late responses/toasts/navigation by access epoch under documents 07/12/13.

Follow document 08's responsive table, keyboard/focus, validation/review, contrast/reflow and announcement requirements; document 28 owns detailed screens/routes. Stockroom does not add a balance-entry form merely because the inventory table contains numeric cells.

## 12. Ownership and acceptance coverage

`backend/src/modules/inventory/` owns canonical balance/reservation/movement persistence, shared stock primitives and scoped inventory queries. Source coordinators own their documents and pass the transaction session through inventory's public boundary. Warehouse/product read composition and archive collaborators reuse narrow services without copying state or creating cyclic controller imports.

Shared public contracts belong in `packages/contracts/src/`; frontend inventory/movement features and shared query/formatters follow document 04. Keep server context, Mongoose documents, transaction sessions and authoritative stock rules out of browser contracts. Exact collection constraints/search indexes and operation effects remain document 29/31 work.

The planned [P04-S01 inventory sprint](Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md) and [P04-S02 consistency sprint](Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) own future execution slices. Source-module integration and release evidence remain required; these links establish no task count or completion status.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-INV-001, FR-INV-002; BR-001 through BR-004; AS-013-C01; AS-017-C06 | Scoped multi-bin/product/warehouse quantities, whole units/range checks, known zero versus failed read, incoming/transit distinction and document 14 inclusive low-stock/zero-combination behavior. |
| FR-INV-003; BR-018, BR-019; AS-001-C07; AS-009-C02 | Nonzero physical contributions explain on hand, with recorded source/line/leg, product/location/unit, actor/time/reason. No extra issue/reserve/pick/closure movements or ordinary history mutation route. |
| FR-INV-004; NFR-015; AS-016 | Controlled opening source/reason, positive exact effects, zero handling, repeated seed identity, conflicting reuse, post-use reopening rejection and no implicit reset/private overwrite. Injected failure leaves no partial opening/currency/audit/effect. |
| AS-001-C01 through AS-001-C07 | Full proposal arithmetic and exactly three physical contributions for the no-opening fixture below; picking/closure/confirmation do not add movements. |
| BR-007 through BR-012; AS-002, AS-003, AS-004, AS-006 | Partial receipt bounds/rollback, complete reservation or none, last-unit contention, matching commitment consumption/release and ship/cancel race; another order's stock remains protected. |
| BR-013, BR-014; AS-007 | Dispatch/receipt leg effects and current transit conserve 15 units in the defined fixture; duplicate legs occur once; unavailable/foreign/same-warehouse/Starter attempts reject correctly. |
| BR-015 through BR-017; AS-008 | Balance/reservation revision freshness including away-and-back changes, floor blockers, reason/sign/range, zero count and zero variance; durable zero identities remain. |
| BR-021 through BR-023; AS-005 | Failure before commit leaves no partial source/balance/reservation/movement/audit/accepted operation. Restart/response-loss/replay preserves one-time effects and honest uncertain status. |
| BR-020, BR-024; AS-009-C03 through AS-009-C06; AS-015-C03 | Product/location/archive/currency versus dependent admission uses real shared writes; no hidden stock or stale monetary assumptions. Metadata/archive cannot reset balance/count history. |
| NFR-003, NFR-008; AS-010 | Foreign IDs/filters/aggregates/source/result lookups and demo cookie misuse do not disclose/mutate records; old-epoch responses/markers cannot enter another context. |
| NFR-010; AS-013-C02 through AS-013-C07 | Authorized matching rows/filter/date/snapshot meaning and pagination agree with reports/eligible CSV; actual export contract remains document 23/30, including public-policy resolution. |
| NFR-006, NFR-007; AS-017-C07 through AS-017-C10 | Actual keyboard/responsive/feedback/review/access behavior, dirty intent protection and distinct accepted/uncertain/read-failure states. |
| NFR-005, NFR-012, NFR-014, NFR-016 through NFR-018; AS-018-C03 through AS-018-C07 | Real replica-set races, coherent reconciliation/restore, safe diagnostics/audit-failure paths, measured bounded reads and complete requirement/check/evidence mapping. |

Use Vitest for suitable quantity/metric/policy checks, Supertest for protected/scoped API behavior, real isolated MongoDB integration for atomicity/identity/races and Playwright for inventory/history/recovery interactions. Mocks, sequential happy paths and a matching visible total cannot establish contention or durable replay correctness. Documents 34/37 must record actual procedure, environment/revision, expected/observed assertions and limitations; no check is executed by this file.

### Required proposal fixture

With one SKU/bin, no initial stock and no unrelated work, preserve the independent AS-001 oracle:

| Accepted step | On hand | Reserved | Available | PO open | New physical contribution |
| --- | ---: | ---: | ---: | ---: | --- |
| Issue PO 100 | 0 | 0 | 0 | 100 | None. |
| Receive 60 | 60 | 0 | 60 | 40 | +60 receipt. |
| Confirm SO 30 | 60 | 30 | 30 | 40 | None. |
| Pick | 60 | 30 | 30 | 40 | None. |
| Ship full 30 | 30 | 0 | 30 | 40 | -30 shipment. |
| Close remaining PO 40 | 30 | 0 | 30 | 0 | None; ordered 100/received 60/closed 40 retained. |
| Count 29 and post | 29 | 0 | 29 | 0 | -1 count adjustment. |

This fixture has exactly three physical contributions. Separate opening, multi-bin, last-unit, cancellation, transit, zero-count and zero-variance fixtures remain independent rather than being folded into its expected totals.

## 13. Remaining contracts and decision handoff

| Existing question/dependency | Established here | Remaining owning work |
| --- | --- | --- |
| Q-001 | Inventory accepts validated source allocations and matching commitments; it selects no FIFO/alternative allocation policy. | Source allocation/review in 19/20/21 and exact inputs in 29-31. |
| Q-002 | Canonical bin/warehouse quantities, purchase-only incoming, separate transit, leg-based conservation and preserved product low-stock rule. | Exact eligible source enums/row structures and dashboard/report observation/drilldown/export composition in 18/21/23/29/30. |
| Q-003 | Scoped stock/movement filters, affected-location meaning, time interval convention, pagination and bounded per-response snapshot. | Exact query/zero-row/observation DTOs, date-only controls, indexes and measured bounds in 23/29/30/34. |
| Q-004 | Opening/posting currency lock preserved; setup never silently reinterprets monetary/source facts. | Stored lock/provenance and final shared transaction protocol in 29/31. |
| Q-005 | Durable zero identity/revision, reservation-sensitive count freshness and no movement for zero variance. | Exact first-row/count snapshot/review/recount and conditional protocol in 22/29-31. |
| Q-006 | Physical effect/source/line/leg identity, controlled opening repeatability and current-authorized uncertainty/replay obligations. | Exact key/payload binding, accepted result/terminal no-effect schemas, lookup paths and bounded retries in 29-31; actual guarded setup command/manifest in 32/35. |
| Q-007 through Q-009 | Public CSV stays unresolved; product/contact/location archive and plan rules remain enforced alongside stock. | Owning public-export, lifecycle/unfinished-transfer and exact admission/control contracts in 18-25/29-31. |
| Q-010, Q-011 | Real consistency/snapshot/reconciliation/restore and measured bounded-workload checks are required. | Actual topology, limits/fixtures, backup route, recovery objectives and runtime qualification in 29-36. |

Carry these decisions into later owning specifications and execution/traceability records when requested. Missing exact schemas/algorithms remain dependencies for affected implementation, not permission to bypass stock invariants or invent generic repair APIs. Only this document is authored at this step; existing documents and implementation records remain unchanged.

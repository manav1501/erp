# 18 - Purchase Orders and Partial Receiving Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/18_Purchase_Orders_and_Partial_Receiving_Spec.md`  
> Status: authored purchasing domain specification; no purchase/receipt implementation or acceptance checks executed.

## 1. Purpose and contract ownership

Define PO drafts, issue, partial/final receipt posting, purchase progress, unreceived cancellation and reasoned remainder closure. This document elaborates **FR-PUR-001 through FR-PUR-006**, UJ-006 and the purchasing assertions in AS-001/AS-002/AS-005 from the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

| Owner | Responsibility |
| --- | --- |
| This document | Purchase lifecycle, editable fields/snapshots, receipt placement/progress rules, cancellation and closure semantics. |
| [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md) | Current owner/workspace access, currency lock/data guard, CSRF, privacy and demo isolation. |
| [14](14_Product_Catalog_Spec.md), [15](15_Suppliers_and_Customers_Spec.md), [16](16_Warehouses_and_Bins_Spec.md) | Product/unit/default rules, supplier/address selection/snapshots and eligible receiving locations/archive controls. |
| [17_Inventory_Balances_Movements_and_Audit_Spec.md](17_Inventory_Balances_Movements_and_Audit_Spec.md) | Canonical balances, positive receipt movements, incoming quantities, audit and reconciliation. |
| [23_Dashboard_Reports_and_CSV_Export_Spec.md](23_Dashboard_Reports_and_CSV_Export_Spec.md) | Receiving summaries/outstanding purchase reports, filter/observation and eligible CSV composition. |
| [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md), [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact persisted enums/fields/indexes, wire DTOs/paths/errors and transaction/key/retry protocols. |
| [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [34](34_Testing_Strategy_and_Test_Data.md), [37](37_Requirements_Traceability_Matrix.md) | Actual synthetic fixtures, executable procedures and task/check/evidence bindings. |

Linked future files may be absent. This request authors only this specification, without creating POs, stock, code, sibling documents or execution status.

## 2. Included scope and selected decisions

Both Starter and Pro owners can use purchasing/receiving in eligible active warehouses. No Pro gate applies to ordinary PO drafts, issue, partial receipts, cancellation, closure or their histories. Public demo visitors can browse explicitly supported synthetic records and cannot mutate them.

The POC includes one supplier and one receiving warehouse per PO, whole-unit ordered/received quantities, per-line costs in the workspace currency and multiple legitimate receipts against one issued order. It adds no supplier portal, notification/email delivery, approvals hierarchy, goods-return workflow, invoice/payables/tax ledger, landed-cost valuation, multi-currency exchange, over-receipt tolerance or cross-warehouse receipt split.

The local **D18** labels are design choices refining existing requirements, not new feature IDs or tasks.

| Decision | Selected first-release behavior |
| --- | --- |
| D18-01 | PO lifecycle: Draft, Issued, Partially Received, Received, Cancelled or Closed, with exact semantics in section 3. Literal stored/wire enum spelling remains in 29/30. |
| D18-02 | Only Draft permits ordinary header/line edits. Issue freezes reviewed supplier/product/location/currency/cost/quantity facts and establishes expected supply, without physical stock. |
| D18-03 | Persisted drafts contain a valid supplier, receiving warehouse, expected date and 1-100 valid lines. One product occurs at most once per PO. |
| D18-04 | A receipt posts the quantities arriving now, optionally a subset of PO lines, split among valid bins in the PO warehouse. It is an atomic posting, not a persisted editable receipt draft. |
| D18-05 | At most 100 source lines and 200 total bin placements per receipt posting; every included line/placement is positive and placement sums agree. |
| D18-06 | Cancel the entire PO only from Draft/Issued with no accepted receipt. Close all remaining quantities only from Partially Received, with a required reason. |
| D18-07 | Retain original ordered/cost values, cumulative received and reasoned closed remainder. Terminal states cannot reopen or receive new stock. |
| D18-08 | Issue, receipt, cancel and close have durable action/intent identity under 30/31; replay reconciles accepted results before new-command state/revision rejection. |
| D18-09 | Every new receipt has its own identity. PO identity or equal product/quantity values cannot distinguish a retry from another legitimate receipt. |

Limits above are selected domain bounds, not throughput promises. Document 30 must set compatible body/schema limits, and document 34 must qualify the actual bounded workload.

## 3. Lifecycle and purchase quantities

### 3.1 State meanings and transitions

| State | Required meaning | Eligible next actions |
| --- | --- | --- |
| Draft | Saved planned order; no receipt/closed quantity, no incoming supply or physical effect. | Edit, issue or cancel. |
| Issued | Reviewed order committed as expected supply; zero accepted receipts, positive open receivable quantity. | Receive or cancel while still entirely unreceived. |
| Partially Received | At least one positive accepted receipt; some ordered quantity remains receivable. | Receive remaining quantities or close all outstanding remainder with a reason. |
| Received | Every line fully received; no closed remainder/open quantity. | Read history only. |
| Cancelled | Previously Draft/Issued and entirely unreceived; expectation ends, original ordered facts remain. | Read history only. |
| Closed | Previously Partially Received; remaining quantities deliberately closed, with retained reason/provenance. | Read history only. |

A receipt that finishes every line moves the PO directly from Issued/Partially Received to Received. A receipt leaving any remaining line quantity sets Partially Received. No separate partially issued, approval, rejected receipt or reopen state is introduced.

An unreceived issued order uses cancellation, not partial-remainder closure. A partially received order uses closure for its outstanding remainder, not cancellation that erases accepted intake. Received/Cancelled/Closed are terminal; a known matching accepted action is still reconcilable under its original identity without a new state change.

### 3.2 Line progress

For each stable issued line:

```text
ordered > 0
received >= 0
closedRemainder >= 0
received + closedRemainder <= ordered
remaining = ordered - received - closedRemainder
openReceivable = remaining in Issued or Partially Received, otherwise 0
```

Draft and Cancelled have received=0 and closed remainder=0; their **open receivable/incoming is zero**, despite retained planned/original ordered quantity. Received has received=ordered and closed=0. Closed records closed=ordered-received on each line, including zero on a previously fully received line; its open quantity is zero. Do not reinterpret cancelled quantities as received or closed remainder.

Display original ordered, cumulative received, closed and open receivable separately with status context. For a cancelled order, explain that original ordered quantity was cancelled before receipt; do not force a misleading universal ordered=received+closed+open equation onto Draft/Cancelled states. Incoming in document 17 sums only eligible Issued/Partially Received remaining quantities.

For multiple products, progress is line-specific. Header summaries may count completed lines or show monetary totals, but must not add boxes/pieces/reams into an unlabeled received-unit total or infer full receipt from one finished line.

## 4. Draft information and snapshots

### 4.1 Header and line concepts

These are domain concepts, not final database/JSON fields. Documents 29/30 own exact representation, null rules, IDs, document references and schema errors.

| Concept | Required rule |
| --- | --- |
| PO identity/reference | Stable internal ID, server-derived workspace and server-assigned stable human reference unique within its workspace/document family. Format/allocator belongs in 29/30; no gap-free numbering promise. |
| Supplier | One active authorized supplier record, distinct from customer/user identity. Same-name suppliers remain distinct IDs under document 15. |
| Receiving warehouse | One active authorized warehouse; bins are selected at receipt, not implicitly created or assigned at issue. |
| Expected date | Required valid date-only value using the shared calendar contract. Past dates are allowed for late/historical planned orders; no automatic cancellation or posting occurs from a date. |
| Workspace currency | One configured currency bound to the reviewed monetary context; no per-order currency selector or exchange rate. |
| Lines | 1-100 entries, unique stable line IDs and unique product identities per PO; required active in-scope product, positive whole ordered quantity and nonnegative unit cost. |
| Unit cost | Exact supported integer minor-unit amount; zero is valid. Quantity × cost and order sum use checked arithmetic/range under 29/30. No tax/discount/freight or valuation fields are implied. |
| Supplier snapshot | Required business identity/name and any deliberately selected relevant contact/address facts, with safe source provenance. A supplier address is optional; no entire address book is copied. |
| Product snapshot | Stable product ID plus required recorded SKU/name/unit and reviewed unit cost/currency/quantity. Category is copied only if the final owning schema needs it. |
| Receiving location snapshot | Stable warehouse ID and required reviewed/recorded code/name context, distinct from live display labels. |
| State/revision/audit | Server-controlled lifecycle, public PO revision and UTC actor/time facts; no client status/progress patch. |

A persisted Draft is valid planned work, rather than an autosave of arbitrary incomplete rows. Unsaved form input can be incomplete locally. Reject a malformed/empty draft as a whole; no hidden partial save or stock effect. Draft fields may be deliberately edited until issue, subject to revision/currency/reference checks.

### 4.2 Stable line identity and defaults

Assign stable line identities under document 29/30. Preserve them when reordering or changing quantity/cost for the same Draft product. Replacing a line's product creates a new line identity; removed identities must not be recycled within that PO. Once issued, no line insert/delete/reorder/reassignment or ordinary quantity/cost/header edit is allowed.

Duplicate products in a PO reject, even if separate rows have different IDs/costs. This POC has one commercial line per product; partial receipts and multiple bin placements handle arrival/storage splits without duplicate product lines. Different products may arrive into the same bin when otherwise eligible.

Selecting a product can initialize unit cost from its current default, but the owner can deliberately enter a permitted Draft cost. A later catalog refetch/edit cannot change the saved/dirty line amount. A recorded 1250-minor-unit line remains 1250 when the current default becomes 1500; future new selections may initialize from the new default.

### 4.3 Supplier/address and metadata changes

On first selection or explicit refresh/reselection, validate the reviewed supplier revision/address identity and product unit context, then persist the needed snapshots with the Draft. Changing supplier invalidates the previous selected supplier-address context visibly; changing receiving warehouse does not move stock and must not preserve hidden bin choices from an unrelated receipt form.

After save, supplier name/address/default edits or address removal do not rewrite the Draft snapshot. The owner may retain the already reviewed snapshot or explicitly refresh it in an editable Draft. New selection cannot choose a removed/foreign address. Product/location label changes likewise do not replace saved snapshot fields automatically.

Issue freezes the saved reviewed snapshots and original line quantity/cost/currency/expected date. Recheck current eligibility, while distinguishing new master selection from acceptance of a previously saved snapshot: a supplier master edit revision alone does not force live address replacement at issue. Receipts reference the issued source facts; they cannot replace the supplier, receiving warehouse, unit cost or original ordered quantity.

## 5. Save and issue behavior

### 5.1 Draft create/edit

Resolve the eligible private owner/workspace and validate the complete header/lines. New creation has no prior PO revision; edit requires the stored baseline `expectedRevision`. Save all fields/snapshots and reference/eligibility controls atomically. A stale edit preserves useful input and requires deliberate reload/review, not last-write-wins.

Draft creation/edit participates in product first-reference/unit-use controls, supplier/warehouse eligibility and document 12's workspace monetary-data boundary. Saving monetary lines, including zero costs, blocks a later effective currency change even before issue; cancellation/removing a line must not erase the retained historical meaning or unlock product units/currency through cleanup.

No Draft save adds incoming, on hand, reservations or movements. It does create nonterminal dependencies that prevent incompatible supplier/product/warehouse archival under documents 14-16. Draft cancellation is the explicit included way to end a whole unwanted Draft; no hard-delete endpoint is selected.

### 5.2 Issue

Before explicit issue, present supplier/receiving warehouse, expected date, product units/quantities/costs/currency and a clear statement that issue records expected supply, not physical stock. Freeze the reviewed action identity/payload and PO revision for submission.

The server validates current access/security, reconciles an existing accepted matching action when applicable, then for a new issue verifies Draft state/revision, complete valid snapshots/lines, active source references and current currency assumptions. Participate in genuine workspace currency and product/supplier/location eligibility controls in the same transaction.

Set Issued, retain/freeze source facts, record actor/time, establish eligible open purchase expectation and document 12's first-posting currency lock, and persist accepted issue identity together. No physical balance/reservation/movement changes occur. A failed issue rolls back status/audit/control/lock acceptance; an already existing lock from another operation remains intact.

Changing currency cannot win independently against issue/draft monetary admission; an old-currency intent must reject/review rather than relabel its amounts. Exact control fields/conditional writes and key binding remain documents 29-31 work.

## 6. Receiving queue and receipt intent

### 6.1 Eligible queue/detail

`/app/receipts` provides a receiving queue of Issued/Partially Received POs with positive open receivable quantity in the authorized scope. Show reference, recorded supplier, receiving warehouse, expected date, status and line progress. Draft/Received/Cancelled/Closed do not appear as receivable work, although their histories remain available through purchase detail.

The queue is a read, not a stock reservation or a guarantee of remaining quantity. Opening its form captures the current PO revision/progress. Refreshing while dirty must not silently advance that baseline or change arriving quantities/bin choices. A stale or over-receipt rejection requires explicit refresh/review.

### 6.2 Arriving quantities and placement

Each new receipt intent belongs to exactly one PO and its fixed receiving warehouse. It includes at least one positive arrival against a stable source line; omitted lines mean nothing is arriving on them in this receipt. Do not prefill the entire remaining order as an already reviewed receipt or interpret blank as receive all.

| Input | Required validation |
| --- | --- |
| Source PO/line | Scoped eligible PO and stable existing source line identity; not an array index, product-only lookup or another PO's line. |
| Arriving now | Positive whole quantity per included source line, no greater than current remaining receivable. Included zero/negative/fractional quantities reject. |
| Bin placements | One or more positive whole quantities in active bins belonging to the PO warehouse/workspace; sum exactly to the arriving line quantity. |
| Placement identity | Same bin may appear at most once per source line in one intent; reject duplicates rather than silently add/drop them. Distinct source products can use the same bin. |
| Bounds | At most 100 included source lines and 200 total placements in one receipt; validate the entire intent before acceptance. |
| Costs/currency/product | Inherit issued PO snapshots; no receipt-side price, product/unit, currency, warehouse or ordered-progress override. |
| Revision/key | Capture PO `expectedRevision` plus a stable receipt intent/operation key, preserved through uncertain delivery. Exact formats/binding belong in 30/31. |

The owner may receive any valid subset of lines/quantities now, including a full remaining quantity or several bin placements. Every selected placement must succeed or none commit. There is no accepted zero-row receipt or partly successful multi-line receipt.

Receipt forms are temporary editable UI state until review/submission. The persisted `receipts` record represents a successfully posted receipt; no durable receipt Draft/approval flow or public balance-edit route is introduced. Document 29 may use internal posting support, but an uncommitted claim is not a posted receipt.

## 7. Atomic receipt posting and progress

### 7.1 New receipt transaction

The purchasing coordinator owns the transaction and passes its session into inventory and master-eligibility collaborators. For a genuinely new accepted receipt:

1. Resolve trusted owner/workspace/security and safe action/source identity; reconcile accepted matching intent before new-state checks as in section 10.
2. Verify current PO Issued/Partially Received state and baseline revision, receiving warehouse, active same-scope supplier/product/location eligibility and complete source-line/bin relationships.
3. Recalculate every line's remaining bound inside the coordinated transaction. Validate all arrival/placement sums and checked numeric ranges; no line may exceed remaining quantity.
4. Conditionally advance the same PO progress/revision, create the posted receipt with stable source/line/placement identity, and increase affected canonical bin/product on hand through inventory.
5. Append positive physical movement contributions with source/line/bin/actor/time context, persist required receipt/PO audit and accepted receipt identity, and set the resulting PO state atomically.
6. Return committed source/result identities and relevant safe progress only after commit. Refresh reads separately; a failed refresh cannot change the posting outcome.

Reserved quantities remain unchanged. Increasing on hand normally increases available by the same amount, subject to the same committed observation; receiving does not implicitly fulfill or reserve an SO. Incoming purchase quantity decreases by exactly the accepted arrival. No transfer transit or financial ledger is created.

If the total now received equals original ordered quantities on every line, set Received; otherwise set Partially Received. Receipt sequence/order and accumulated progress must come from accepted source facts, not a browser subtotal or last rendered queue row.

### 7.2 Immutable receipt detail

Each posted receipt has its own stable identity/reference, source PO, source line/placement identities, received quantities, receiving warehouse/bins, recorded product/unit/cost/currency context as required, trusted actor/posting time and physical movement/result links. It remains readable after PO completion/closure or legitimate later master archive.

Posted receipt quantities/bin placement/source identity cannot be edited, deleted or cancelled through ordinary routes. A genuine physical discrepancy follows the reviewed count workflow; it does not rewrite PO received history or supply an unspecified supplier-return reversal. Preserve prior receipt records when a later receipt is posted.

### 7.3 Failure and races

Receipt admission must genuinely conflict on the shared PO progress/state and affected inventory/master controls. Two requests for a remaining 40 cannot both accept 40. A failure after an intermediate write leaves no partial receipt, PO progress/status, balance, movement, audit or accepted operation.

If a concurrent receipt wins and the new intent becomes stale, return the documented conflict/remaining information without silently changing its arriving quantity/revision. A lower remaining quantity displayed later does not authorize auto-trimming the intent. Closure/cancellation races use the same PO boundary, so stock cannot arrive after a terminal action that won first.

## 8. Cancellation and remainder closure

### 8.1 Cancel entirely unreceived work

Permit explicit whole-order cancellation from Draft or Issued only when cumulative received quantity is zero on every line and no accepted receipt exists. Recheck state/revision/receipt absence in the transaction. A pending browser request or currently missing result does not prove receipt absence; document 31 must serialize competing receipt/cancel acceptance.

Set Cancelled and record accepted actor/time/source action identity. Retain original supplier/product/location/currency/ordered/cost snapshots, set open receivable/incoming to zero through terminal eligibility, and leave received=0/closed remainder=0. Create no physical movement or balance/reservation change. No mandatory cancellation reason is added to the baseline.

Reject cancellation after any positive accepted receipt, in Received/Closed/Cancelled, or against genuinely stale new intent; an accepted matching original key remains reconcilable. Cancellation never removes receipts, resets currency lock, frees a product SKU or erases saved monetary history.

### 8.2 Close the remaining partial purchase

Permit closure only from Partially Received with positive total received and positive remaining quantity. Require a plain-text reason, outer trimmed/NFC-normalized, 1-500 Unicode code points, with no invalid Unicode/control characters. Present every affected remaining line/quantity before explicit confirmation.

The command closes **all** outstanding line remainders in that PO, not an arbitrary partial line subset. In one coordinated transaction, revalidate current state/revision/progress, set each line's closed remainder to ordered-received, retain its original ordered/received/cost values, set Closed, record reason/actor/time and accepted closure identity.

Fully received lines retain closed remainder zero. Open/incoming becomes zero; no physical movement, stock deduction, reservation release, receipt deletion or monetary revaluation occurs. Closed is not Received and the UI must show the deliberate unreceived remainder rather than claim every unit arrived.

The 100 ordered / 60 received / 40 closed example remains exactly those quantities, with stock still reflecting only 60 received until independent sales/count operations change it. Subsequent new receipt/close/cancel/edit attempts reject; matching accepted replay returns the original accepted result under current access.

### 8.3 Eligibility reduction and inconsistency

Normal archive rules prevent a supplier/product/warehouse becoming archived while its PO remains nonterminal. If legacy/test/operator inconsistency nevertheless exists, do not silently replace a source or receive into an archived location. New issue/receipt requires current eligible sources.

An explicitly permitted cancellation/closure that only ends outstanding work may retain in-scope archived source references, provided its own source state/progress is verified and no new stock is admitted. Do not strand cleanup merely because an unrelated master label/status changed, or use cleanup to conceal corrupted receipt arithmetic. Unverifiable progress/relationships remains a safe rejection and owning reconciliation dependency.

## 9. Transaction and archive integration

| Competing actions | Required shared obligation |
| --- | --- |
| Receipt versus receipt | Same PO line/progress/state control plus affected balances; cumulative accepted receipts cannot exceed ordered minus closed. |
| Receipt versus cancel | Shared PO state/progress/accepted receipt boundary; at most one valid ordering. Cancel cannot erase accepted intake. |
| Receipt versus close | Shared PO state/progress; receipt-first makes closure re-evaluate, close-first prevents a new receipt. No lost intake or unexpected reopened remainder. |
| Draft edit versus issue/cancel | PO revision/state check; frozen accepted issue cannot be overwritten by an old Draft form. |
| New supplier/address/product selection versus master edit | Validate reviewed selection revision/unit/address context and participate in owning controls; no stale snapshot substitution. |
| Draft/issue/receipt versus source archive | Genuine supplier/product/warehouse/bin eligibility/control writes with source work; no accepted active dependency beneath a winning archive. |
| Draft monetary admission/issue versus currency edit | Shared workspace currency boundary under document 12; retain correct stored meaning and first-posting lock atomically. |

Terminal cancel/close/receipt effects also update the dependency facts/control boundary needed by concurrent archive checks. Merely reading the supplier/location in middleware, a transaction that only reads a master, or a no-op touch does not serialize the predicate. Exact conditional updates/write ordering, uniqueness and bounded retry policy belong in document 31.

Only inventory-owned primitives change balances or append movements. Purchasing owns PO/receipt source lifecycle and its required audit. Do not parallelize database work within a transaction, commit collaborators independently, invoke external messages from retryable callbacks or repair a write conflict through an unguarded save.

## 10. Durable identity, replay and uncertain outcomes

Issue, receipt, cancellation and closure use stable action/intent identity as specified in documents 30/31. Current authentication/workspace/CSRF and safe key/payload validation precede any disclosure. Reconcile an existing accepted matching result **before** treating its original revision/state as admission of a new command; conflicting payload reuse rejects without a new effect.

An accepted receipt identity is separate from its PO and from each HTTP request ID. One receipt may have many line/bin contributions, so movement uniqueness needs stable posting/line/placement identity. At most one receipt result exists for a matching accepted intent, while multiple different receipt intents are legitimate until source bounds end.

Identical quantities on the same PO with a new key can be a second valid receipt. Do not deduplicate by PO/product/amount alone and do not issue a new key to guess whether the previous request committed. Source/terminal constraints prevent reissuing/reclosing/recancelling as new lifecycle effects; accepted original result lookup remains authorized history, not a new gated operation.

Freeze source identity, reviewed payload, revision and key on explicit submission. Use the common outcome coordinator for lifecycle actions and the mandatory minimal pre-dispatch recovery journal for receipt/stock posting under documents 07/13. Document 30/31 must explicitly classify pre-dispatch marker coverage for the nonphysical issue/cancel/close actions; no private reason, costs, quantities, addresses, payload or token may enter browser storage.

On response loss, abort, timeout, malformed success decoding or generic failure after dispatch, retain original identity and reconcile through the exact authorized source/result lookup or same-intent replay. A later `401`/`403`, stale revision, terminal PO state or temporarily absent lookup alone cannot prove that the earlier action failed. Keep an inconclusive result unresolved and block a fresh duplicate intent.

After reload, validate current matching principal/workspace before using the narrow marker; the marker cannot reconstruct a lost full payload or grant access. No automatic offline/reconnect queue, new-key retry or refresh-triggered repost is permitted. A known accepted receipt whose inventory refresh fails remains accepted, with posted result link and separate refresh warning.

Draft create/edit has no assumed durable posting replay. Disable automatic mutation retry; document 30 must classify its result/correlation/no-op behavior. Supplier/date/line matches are not unique draft identity and cannot prove that a response-lost create was accepted. Inspect current authorized records and keep uncertainty honest before a deliberate new create.

## 11. Lists, history and API behavior

### 11.1 Purchase/receiving reads

Use `/app/purchase-orders` for purchase list/detail/Draft entry and `/app/receipts` for receiving queue/posted receipt history. Detailed suffixes/screens belong in document 28. Show recorded supplier/warehouse/reference, expected date/status, original line costs/currency and ordered/received/closed/open progress with clear source/receipt/movement links.

Purchase lists support the selected lifecycle, supplier, receiving warehouse and expected-date filters plus literal reference search. Receiving queue uses the same scope/predicates with eligible positive-open states fixed. Posted receipt history supports source PO, receiving warehouse and posting-time filters plus literal receipt-reference search. Exact query field encodings and bounded ranges belong in document 30.

Search is outer trimmed, NFC-normalized, at most 100 Unicode code points, case-insensitive literal matching under the document 29 reference normalization; no raw regex/operator query. Default PO/queue ordering is expected date ascending with stable PO ID tie-breaker; receipt history is posting instant descending with stable receipt ID tie-breaker. Document 30 fixes the allowed sort encoding; no arbitrary database expression.

Use the existing 1-based page/default 25/max 100 convention and full authorized matching metadata. A page beyond matches is an empty success. Source lines are bounded; accumulated receipt/history arrays are separately paginated, never embedded unbounded into PO detail. Summary arithmetic uses the full source, not the visible receipt page.

Expected-date filters use calendar dates; receipt posting filters use UTC instant intervals with inclusive start/exclusive end and documented workspace-timezone conversion for date-only controls. Do not pretend independent pages retain a common snapshot. Inventory/incoming/outstanding report consumers preserve document 17's per-response quantity predicates and document 23's observation contract.

### 11.2 HTTP/security boundary

Document 30 must enumerate exact methods/action paths/DTOs under the established `/api/v1/purchase-orders` and `/api/v1/receipts` families. Frontend routes or this action inventory are not executable endpoint schemas. Receipt creation is a protected posting action; there is no generic receipt edit/delete or PO status/progress PATCH shortcut.

Preserve document 06's success envelopes, Problem Details, request correlation and no-store policy. Missing/invalid private authentication is `401`; security/demo denial is `403`; missing/out-of-scope source/product/supplier/bin follows the non-disclosure `404` family where applicable. State/revision/remaining/key/currency/eligibility conflicts are actionable `409`; well-formed invalid line/quantity/date/placement/reason input is `422`. Document 30 owns distinct stable codes and bounded safe line/remaining context.

Derive actor/workspace server-side; scope all source lines, references, lists, aggregates, history and result lookups. Bins must belong to the PO receiving warehouse as well as the workspace. Reject foreign fields/IDs without exposing record existence, raw database errors or stored private payloads. API validation still applies when the browser shares Zod schemas.

Public demo uses fixed synthetic sample reads and safe supplier/address/actor projections under document 13/25. Recognized Draft/issue/receive/cancel/close attempts deny even with private owner cookie or CSRF. Both private plans retain included purchase history; no billing/payment/portal action or public communication is introduced.

## 12. Screens, review and client state

Draft forms group supplier/warehouse/date and product quantity/cost lines, show currency/unit and checked totals, and use active scoped selectors. Preserve stable line identities independently of React field-array keys. Removing/replacing a row or supplier selection must not retain hidden incompatible source IDs or address values.

Initialize React Hook Form from the authoritative PO DTO/revision. Background query refresh cannot overwrite dirty values, adopt a newer revision or reprice saved lines. Definitive field/duplicate-product/reference/stale errors preserve useful input and provide inline messages plus a reachable summary.

Issue review explains expected supply only. Receipt review shows ordered, previously received, closed, remaining, arriving now and each destination placement; accept only a deliberate reviewed positive intent. Closure review shows all remaining quantities and requires its reason; cancellation review explains entirely unreceived expectation removal and retained history.

Disable duplicate local submission while pending and block a fresh receipt while its prior outcome is unresolved. Request cancellation/navigation cannot undo a database commit. The common coordinator survives route unmount and records accepted outcome before dependent view refresh.

TanStack Query owns server reads; URL owns applied filters/page/sort. No optimistic PO lifecycle, incoming, balance or movement mutation is selected. After Draft/issue/cancel/close, refresh PO lists/detail, receiving queue, supplier history, outstanding purchase/incoming summaries, relevant dashboard/archive blockers and currency state where affected. Receipt additionally refreshes receipt history, product/bin inventory, movements and dependent current reports.

Distinguish loading, no eligible receipts, empty history, no search matches, unavailable/offline, stale read, definitive rejection, accepted-refresh-failed and uncertain action. A failed PO/inventory read cannot become zero remaining or a successful cancellation/receipt. Snapshot/master display differences must be clearly labeled without implying historical alteration.

Follow documents 07/12/13 for CSRF memory, private/demo QueryClients/access epochs, marker privacy and late completion/toast/navigation guards. Use document 08's keyboard/focus/error/reflow/contrast and responsive table/form requirements; document [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) owns exact screen contracts and supported route details.

## 13. Ownership and acceptance coverage

`backend/src/modules/purchasing/` owns PO/receipt models, scoped repositories/mappers, Draft/issue/receive/cancel/close coordinators and relevant source/audit read operations. Inventory owns balance/movement primitives; products/suppliers/warehouses/workspaces own their eligibility/currency controls. Reuse narrow public collaborators with the caller's transaction session; do not duplicate balances/progress or import sibling controllers/internals.

Document 29 must encode stable PO/receipt/line/placement identity, bounded arrays, frozen snapshots, exact numeric/date/state representation, revisions, source/reference uniqueness, accepted-action/effect linkage and progress constraints. Do not make receipt-to-PO globally unique: one PO must support multiple receipts. Required audit/history must not be a mutable browser list or an unbounded array in the PO.

Shared public schemas/types belong in `packages/contracts/src/`; frontend purchasing/receiving views and query keys follow document 04. The planned [P05-S01 Draft/issue/cancel sprint](Implementation/Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md) and [P05-S02 receipt/closure sprint](Implementation/Phase_05_Purchasing_and_Receiving/P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md) own future execution slices, not authored task counts or completion claims.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-PUR-001; AS-017-C05 | Valid Draft fields/1-100 lines, stable line edits/reorder/replacement, duplicate products, quantity/cost/date/array bounds, scoped selectors and no incoming/stock effect before issue. |
| FR-PUR-002; AS-001-C01 | Issue freezes reviewed snapshots and locks currency atomically; ordered 100 produces open/incoming 100 with on hand/reserved/available unchanged and no movement. |
| FR-PUR-003, FR-PUR-004; AS-001-C02; AS-002-C01 through AS-002-C05 | Receive 60, inspect remaining 40 and positive contributions; receive valid remaining 40, reject 41; split placement, subset/multiple lines, wrong/inactive/foreign bins, sums/bounds, concurrency and injected rollback. |
| FR-PUR-005, FR-PUR-006; AS-002-C06; AS-001-C05 | Draft/Issued unreceived cancellation, post-receipt cancellation denial, partial closure with required reason and retained 100/60/40 values; terminal follow-up denial and no new physical movement. |
| BR-006; AS-009-C01, AS-009-C05; AS-015-C05 | Catalog default 1250→1500, supplier/address removal/default edits and warehouse rename do not rewrite saved/issued PO or posted receipt snapshots; explicit Draft refresh remains deliberate. |
| BR-005; AS-015-C03, AS-015-C04, AS-015-C06 | Exact zero/nonzero minor-unit costs, overflow/precision validation, monetary-Draft data guard and real issue/admission versus currency races. No relabeling or partial lock/source acceptance. |
| BR-021 through BR-023; AS-005 | Same-key accepted receipt/lifecycle replay, conflicting reuse, old revision, lost response/restart/reload and accepted-refresh failure; no duplicate movement/progress or fresh-key guess. |
| BR-007, BR-008; AS-002-C04 through AS-002-C06 | Receipt/receipt, receipt/cancel and receipt/close contention, plus Draft edit/issue race. One valid ordering, bounded received/closed progress and no partly accepted line set. |
| BR-020, BR-024; AS-009-C06 | Supplier/product/unit/warehouse/bin archive/edit versus dependent Draft/issue/receipt admission uses real shared writes. Safe cleanup preserves history without new stock or silent replacement. |
| NFR-003; AS-010-C01 through AS-010-C04 | Foreign source/line/bin/supplier/filter/result IDs and demo owner-cookie misuse disclose/mutate nothing outside the permitted context; supplier/customer identities cannot be swapped. |
| NFR-007, NFR-008; AS-017-C07, AS-017-C08 | Dirty form/progress refetch, stale rejection, route unmount, uncertain receipt and late retired-scope results. No auto-trim/auto-reprice/revision advance or refresh-triggered repost. |
| NFR-006; AS-017-C09, AS-017-C10 | Actual keyboard, labeled line/bin/reason controls, focus/error summary, responsive review/history, contrast/reflow and supported assistive matrix. |
| NFR-005, NFR-012, NFR-015, NFR-018; AS-016; AS-018-C07 | Isolated real replica-set/fault evidence, repeatable coherent PO/receipt seeds and actual requirement/check/evidence mapping. No implementation PASS from authored prose. |

Use Vitest for suitable progress/state/validation policies, Supertest for protected/scoped API outcomes, real isolated MongoDB integration for race/atomicity/replay assertions, and Playwright for forms/review/history/recovery. [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md) owns exact fixtures/procedures; [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) records actual bindings/evidence and limitations.

### Independent purchase oracle

| Branch/accepted action | Ordered | Received | Closed remainder | Open receivable | Additional physical effect |
| --- | ---: | ---: | ---: | ---: | --- |
| Issue | 100 | 0 | 0 | 100 | None. |
| Receipt of 60 | 100 | 60 | 0 | 40 | +60 into accepted bins. |
| Further valid receipt of 40 | 100 | 100 | 0 | 0 | +40; state Received. |
| Instead close after the first 60 | 100 | 60 | 40 | 0 | None; state Closed. |
| Independent entirely unreceived cancellation | 100 | 0 | 0 | 0 | None; state Cancelled. |

The final two branches are independent alternatives, not sequential actions after full receipt. A retry of either accepted receipt creates no additional contribution. Separate multi-line/bin, 1250-minor-unit snapshot, remaining-40 contention and invalid-reference fixtures retain independently asserted expected values.

## 14. Remaining contracts and decision handoff

| Existing question/dependency | Established here | Remaining owning work |
| --- | --- | --- |
| Q-002, Q-003 | Eligible purchase incoming, state-sensitive open quantity, queue/history filter/date/pagination and line-progress semantics. | Exact aggregate/observation/query DTOs, report composition and bounded indexes in 23/29/30/34, preserving document 17. |
| Q-004 | Frozen workspace currency/cost facts, monetary Draft guard and issue first-posting lock. | Actual supported currency/ranges, reviewed-currency DTO and exact stored shared protocol in 29-31. |
| Q-006 | Logical lifecycle, cancellation/closure rules, stable line/receipt/placement/action identity, no assumed Draft replay and honest uncertainty. | Literal enums/reference allocator, exact routes/schemas/key/payload binding/result retention/terminal no-effect and nonphysical-marker classification in 29-31. |
| Q-008 | Nonterminal purchase dependencies block incompatible source archive; terminal history and safe expectation-ending cleanup are retained. | Exact eligibility/state/control fields and tested shared write ordering in owning master specs and 29-31. |
| Q-010, Q-011 | Bounded PO/receipt sizes, required UI/transaction/replay workload checks. | Actual browser/assistive matrix, compatible body/query/resource limits, topology/fault harness and measured results in 29-35. |

Carry these choices into later owning specifications and execution/traceability records when requested. Missing exact storage/API/consistency contracts remain dependencies for affected implementation, not permission to relax receipt bounds or invent return/payment/reopen workflows. Only this document is authored at this step; existing documents and implementation records remain unchanged.

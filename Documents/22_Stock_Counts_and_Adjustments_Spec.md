# 22 - Stock Counts and Adjustments Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/22_Stock_Counts_and_Adjustments_Spec.md`  
> Status: authored count/adjustment domain specification; no count, adjustment or concurrency checks executed.

## 1. Purpose and contract ownership

Define bin/product count scope, trusted expected-stock snapshots, physical quantity entry, variance review, explicit recount, reservation-floor protection, atomic adjustment and retained zero-variance history. This specification elaborates **FR-CNT-001 through FR-CNT-004**, UJ-010 and AS-008 from the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

| Owner | Responsibility |
| --- | --- |
| This document | Q-005 count scope/snapshot/recount decisions, count lifecycle/input/review, floor guards, posting and count-specific audit/history. |
| [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md) | Access/currency lock, trusted context, privacy, security and demo separation. |
| [14](14_Product_Catalog_Spec.md), [16](16_Warehouses_and_Bins_Spec.md) | Product/unit identity, active bin/warehouse parentage and archive/dependency controls. |
| [17_Inventory_Balances_Movements_and_Audit_Spec.md](17_Inventory_Balances_Movements_and_Audit_Spec.md) | Canonical balances/reservations, durable revisions, signed movements, audit and reconciliation. |
| [19](19_Sales_Orders_and_Reservations_Spec.md), [20](20_Picking_and_Shipment_Confirmation_Spec.md), [21](21_Inter_Warehouse_Transfers_Spec.md) | Existing commitments/physical handling/transit; counts cannot release, consume or erase those facts. |
| [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md), [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact fields/enums/indexes, DTOs/paths/errors and conditional-write/key/replay/first-row algorithms. |
| [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [34](34_Testing_Strategy_and_Test_Data.md), [37](37_Requirements_Traceability_Matrix.md) | Actual synthetic fixtures, executable procedures and task/check/evidence bindings. |

Linked future files may be absent. This request creates only this document; it creates no counts, balances, stock, code, sibling specifications or implementation status.

## 2. Included scope and selected decisions

Both Starter and Pro owners can count eligible stock and post justified adjustments. Public demo visitors can browse explicitly supported synthetic count/history views but cannot create, enter, review, recount, cancel or post a count.

The POC counts explicitly selected products in one physical bin. It adds no whole-warehouse count campaign, barcode/device input, blind count, approval hierarchy, stock freeze, fractional units, automatic adjustment, direct balance editor, valuation or transit write-off. A physical count records the owner's observation; software cannot independently verify that the goods were counted.

The local **D22** labels refine existing requirements and Q-005. They are not new feature IDs, tasks or implementation evidence.

| Decision | Selected first-release rule |
| --- | --- |
| D22-01 | One count has one immutable warehouse/bin and 1-100 explicitly selected distinct products with stable count-line IDs. Omitted products are outside scope, not counted zero. |
| D22-02 | Lifecycle is Draft → Reviewed → Posted. Unposted Draft/Reviewed may explicitly become Cancelled to end abandoned work; cancellation never reverses a posting. Literal enums belong in 29/30. |
| D22-03 | Server captures expected **on hand**, durable balance identity and mutation/freshness revision for every line. Reserved/available are context, not the expected physical quantity. |
| D22-04 | Counted value is initially unentered. It must be a deliberately entered nonnegative whole quantity; explicit zero is valid and never inferred from blank. |
| D22-05 | Review uses saved complete entries and the current snapshot generation. Material input edits invalidate review and return the count to Draft. |
| D22-06 | Any snapshot balance/revision change requires explicit whole-count recount: capture a new server generation, clear counted entries/review and physically count again. No automatic baseline refresh or delta rebasing. |
| D22-07 | Post all lines atomically from Reviewed, with a reason if **any** line has nonzero variance, current freshness and counted on hand covering current reservations. |
| D22-08 | Zero-variance completion creates no movement, but still commits count/audit/operation/currency facts and a real balance freshness write to serialize acceptance. |
| D22-09 | Posted history is immutable; accepted post identity is durable. New-key repeat adjustment or balance/history overwrite is forbidden. |

The cancellation support state prevents an abandoned unposted count permanently blocking legitimate master/location archival. It adds no post-Posted cancel/reopen/reversal action. Bounds require compatible API/resource qualification rather than implying unlimited capacity.

## 3. Count identity, scope and input

### 3.1 Domain concepts

These are behavior concepts, not final Mongoose/JSON fields. Documents 29/30 own exact types, references, nullability, stored controls and errors.

| Concept | Required rule |
| --- | --- |
| Identity/reference | Stable count ID, server-derived workspace and server-assigned reference unique within workspace/document family; format/allocator in 29/30, no gap-free promise. |
| Warehouse/bin | One active same-workspace bin with its validated active warehouse parent. Immutable after count creation; no reparent/count-location swap. |
| Product scope | 1-100 distinct active authorized products, each counted in that one bin with a stable count-line ID and required recorded SKU/name/unit context. |
| Expected snapshot | Server-owned balance identity, on hand, stock/commitment freshness revision, capture generation/time and relevant reserved context. Client cannot set/replace expected stock. |
| Counted quantity | Unentered/null until deliberately supplied; thereafter a nonnegative whole quantity within shared checked range. Zero is a valid explicit observation. |
| Variance | Server-calculated signed `counted - expectedOnHand` when entry is complete. Never a client-selected adjustment amount. |
| Reason | Optional while drafting/reviewing; required at posting if any variance is nonzero. Plain text, outer trimmed/NFC-normalized, 1-500 Unicode code points when present; reject invalid Unicode, line breaks/control characters or non-null blank text. |
| Review/post provenance | Trusted owner, server UTC time, source revision/generation and accepted action linkage as applicable. No client actor/backdating/status assignment. |

Physical quantity uses the product's recorded indivisible unit; no box-to-piece conversion or price/currency entry is included. Incoming purchase and transfer transit are not physically in this bin and cannot be counted into expected stock. Money/cost layers are not part of count adjustment.

The fixed scope is explicit. It need not contain every product ever stored in the bin, and an unselected/hidden product is never assumed absent. A selected active product with no prior balance may be counted under the guarded zero-snapshot protocol below. To correct a mistaken bin/product scope, cancel the unposted count and create a properly scoped one; do not reuse line IDs or silently drop a reviewed line.

Reject duplicate products/line IDs, wrong-parent/foreign/archived references, fractional/negative/unsafe quantities, unknown fields and overflow in difference/target calculations atomically. Numeric strings/coercion and explicit clearing of an unposted counted entry follow document 30's shared schema; blank must not become zero.

## 4. Trusted snapshot and durable zero balances

### 4.1 Initial capture

Count creation is an explicit protected write, not an ordinary GET with side effects. Validate current owner/workspace, active product/unit/bin/warehouse and scope, then capture all selected line baselines at one bounded consistent database point. Create the Draft, stable lines and required dependency/audit facts coherently.

For an existing balance, retain its canonical identity and current on-hand/reserved/freshness revision. For an absent product/bin tuple, use inventory's guarded first-row protocol to establish a durable zero balance identity/revision and capture it in the same coordinated creation boundary. Enforce tuple uniqueness; a concurrent first receipt/count cannot create duplicate rows or a phantom zero baseline.

Materializing a zero identity changes no quantity, creates no physical movement/opening adjustment and does not establish the permanent first-posting currency lock. It does create a genuine product/unit/location reference and preserves the required controls under documents 14/16/17. Keep that zero identity after cancellation or quantities later returning to zero.

Derived zeros from inventory list DTOs are not trusted snapshot identities. The client cannot provide an invented balance ID/revision or replace the server capture using a hidden expected-stock field. Document 29/31 must define exact upsert/first-use/transaction ordering before implementation.

### 4.2 Revision meaning

Use a durable monotonic balance freshness revision that detects accepted on-hand **or reserved** changes, including movement away and back to the same numbers. A timestamp, expected numeric quantity or current product/location edit revision is insufficient.

Count posting also advances that balance freshness revision, including zero-variance validation, as the real write needed for count-versus-stock serialization. This adds no physical quantity. Document 29/31 must preserve the same snapshot check across every stock/commitment writer; a separate control implementation must offer equivalent genuine contention, never a no-op update.

Picking alone changes no balance quantity/freshness revision under documents 17/20. A master label change is not a stock change; required active eligibility is checked separately. A new reservation/release invalidates the snapshot even if on hand is unchanged, because the relevant commitment context changed.

Count capture/review does not freeze stock or reserve goods. Other operations may continue; their accepted changes make the old baseline stale. State Reviewed is evidence of a review, not a promise that its baseline remains current forever.

## 5. Entry, review and stale handling

### 5.1 Physical entry and Draft save

Present the fixed product/bin scope and units; counted inputs start unentered, not prefilled with expected on hand. The owner physically counts each selected product and enters actual quantity. Show expected/reserved context honestly without implying that matching it is the goal.

Under the POC picking representation, prepared but unshipped goods remain assigned to their original bin/commitments. Coordinate or restore handled goods before a bin count so the physical observation matches that representation. Do not write off legitimate picked reservations to force a count to post. The app records owner observations, not independent physical verification.

Draft may save a partially entered set of counted values and a permitted reason. Require count `expectedRevision`; persist all submitted allowed fields atomically. Scope, expected quantities, balance identities/revisions and generation are not editable form fields. Material edit to Reviewed entries/reason returns it to Draft and invalidates the active review; an unchanged/no-op policy is fixed in document 30.

Reject stale source-edit revision without overwriting useful input. Background query refresh must not reset dirty values, advance their baseline or compute an accepted new variance behind the owner's back.

### 5.2 Review

Review consumes the current saved Draft entries and its server snapshot generation, using the reviewed count revision. Every line must have an explicit valid counted quantity. If the UI has unsaved edits, save them successfully first; do not show old saved values as the review of new local input.

Recheck active scope/relationships and snapshot freshness at the review observation, calculate each signed variance and show expected, counted, difference, observed/current reserved and any floor blockers. Set Reviewed with exact saved values/generation, trusted actor/time and new count revision. This changes no on-hand/reserved quantity and creates no movement.

A floor-blocked variance can still be reviewed and shown as not postable; final posting must reject it. Reason can remain absent at review, but nonzero posting requires it. Editing a reason/value afterward invalidates review and requires another deliberate review of the saved intent.

Review never silently adopts a different balance revision/expected quantity. A snapshot already stale at review is rejected with a recount path. If stock changes after a valid review observation, the post-time atomic check still rejects that old baseline; a review success does not lock goods.

### 5.3 Explicit recount under Q-005

For either Draft or Reviewed, an explicit Recount action captures a new consistent server baseline for the **same fixed scope**, advances the generation/count revision, clears all counted entries and active review, and returns to Draft. Physically count again before new review. A prior reason may remain visible as Draft input for deliberate reconsideration; it is not approval for the new variance.

This POC requires recount after any relevant snapshot revision change, even when only reserved changed or stock returned to the original numeric quantity. It selects the stricter explicit recount path permitted by the earlier review/recount requirement, rather than automatic rebasing or keeping an old physical observation against new stock.

Preserve original creation baseline and final accepted generation/provenance for posted explanation, with a recount-generation counter and required review/post facts. The exact bounded stored representation belongs in document 29; no unbounded keystroke or every-intermediate-edit history is promised. Never overwrite Posted facts during recount.

A stale review/post rejection leaves quantities/movements unchanged and does not silently execute Recount. Stored Reviewed may remain as a historical review while the read/UI reports it stale/ineligible; only the explicit action changes its baseline/state. A lost response must be reconciled before treating the old action as rejected.

## 6. Variance, reasons and reservation-floor guards

For each complete line at the fresh reviewed baseline:

```text
variance = counted - expectedOnHand
targetOnHand = currentOnHand + variance
freshness requires current balance identity/revision to match the snapshot
therefore targetOnHand = counted
targetOnHand >= currentReserved >= 0
```

A stale count must not apply its old variance to a newer on-hand value. For example, expected 10/count 9 means -1 only while that reviewed snapshot is valid; a receipt of 5 is not permission to subtract 1 from 15 using the old observation. Recount first.

Any nonzero line requires the saved count-level reason at posting; every adjustment movement links to that same required explanation. Zero-variance lines need no physical movement. A multi-line total that happens to cancel numerically does not make the count zero-variance: each product/line is evaluated separately, and unrelated units cannot be netted together.

If target on hand would fall below current reserved, reject the **entire** count with safe per-line product/bin/count/reserved context and bounded authorized blocking-order references. The owner may inspect those orders and use their legitimate cancellation/fulfillment workflow; the count cannot release reservations, choose another order's stock or clamp target to reserved.

On hand 10/reserved 4/count 9 permits -1, giving on hand 9/reserved 4/available 5. Count 3 is floor-blocked and leaves 10/4/6 unchanged. Count zero is valid only when current reservations and other eligibility allow it; a negative counted value is invalid rather than a signed adjustment entry.

If reservations later release, their balance revision change makes the old count stale too. Do not resubmit a previously floor-blocked old review against updated reservations without explicit recount/review. Missing/inconsistent commitment arithmetic is a reconciliation failure, not permission to hide blockers or post anyway.

## 7. Atomic posting and zero-variance completion

### 7.1 Required acceptance boundary

The count coordinator owns one transaction and passes its session into inventory/master/workspace collaborators:

1. Validate current owner/workspace/security and safe action/key/payload identity; reconcile an existing accepted matching post before new-command source/freshness rejection.
2. For a new post, verify Reviewed state, count `expectedRevision`, exact reviewed generation/entries/reason and current active product/unit/bin/warehouse relationships.
3. Reload every canonical balance identity/revision and matching reservation facts under the transaction. Revalidate complete freshness, numeric ranges and every reservation floor; any line failure rejects all lines.
4. Through inventory, apply each nonzero signed difference to on hand, leave reserved unchanged and advance the balance freshness revision. For every zero-variance line, perform the genuine checked freshness revision write without changing quantities.
5. Append one linked signed physical contribution per nonzero line, no zero-delta movement. Set Posted and persist final expected/count/variance/review/actor/time/source facts, required audit and durable accepted post identity.
6. Include document 12's first-posting currency lock/control if needed and required eligibility controls in the same acceptance boundary. Return committed result/movement links only after commit.

All selected products, movements, source/audit/control/operation facts commit or roll back together. No count can partially adjust its valid lines while a later line is stale/floor-blocked. A failure after an intermediate balance/movement write leaves no partial adjustment or accepted post.

### 7.2 Why zero variance still needs a real write

An all-zero-variance count must still complete as Posted with accepted operation identity, trusted review/post provenance and document 12's currency lock when it is the first defined posting. It creates **no physical movement** and leaves on hand/reserved/available unchanged.

Checking balance revision and writing only the count document would not by itself conflict with a concurrent receipt/reservation. The genuine balance freshness revision write serializes post acceptance with the same record used by stock writers. A no-op update or separate snapshot-only read cannot substitute. This freshness advance can make another overlapping count stale even though numeric stock is unchanged.

Document 31 must specify actual conditional updates/retries for both zero and nonzero lines. Distinguish logical stock quantities from validation bookkeeping; do not fabricate opening stock or a zero movement just to obtain a write.

### 7.3 Posted history and later corrections

Posted detail retains fixed scope, original creation baseline, final accepted snapshot generation/identity/revisions, entered quantities, signed variances, reason where required, review/recount/post provenance and movement/result links. Exact required snapshots/field representation belongs in document 29. Current master names/status may supplement, never rewrite recorded facts.

No post-Posted edit, cancel, delete, reopen, recount or new-key second adjustment is allowed. A matching accepted original key remains reconcilable. Physical correction requires a new genuine count/accepted source entry with its own reviewed facts, preserving earlier movements. It cannot rewrite PO received quantity, shipment destination, transfer transit, order price or another workflow's immutable history.

Retain durable zero balance identity/revisions when an adjustment reaches zero, when a zero-variance count completes and after legitimate archive/cancel. Session TTL/log cleanup cannot remove accepted count/effect identity or reopen posting eligibility.

## 8. Unposted cancellation, overlapping counts and archive

Permit explicit cancellation from Draft or Reviewed with current source revision, owner/workspace/security and safe action identity. Set Cancelled and record trusted provenance; retain fixed scope and captured facts, end the open-count dependency and invalidate active review. No stock/reservation/movement/currency-lock effect is created or undone. A previously materialized zero balance remains.

Cancelled is terminal/read only and cannot be Posted/recounted/reactivated. No mandatory cancellation reason is added. This is abandonment of an unposted count, not reversal of an accepted adjustment. Exact retry/no-op/result classification belongs in documents 30/31.

Multiple counts may deliberately overlap the same bin/products; the POC does not introduce a stock-freeze or exclusive counting lock. A winning post changes the shared freshness revision and makes another old snapshot stale, including when the winner has zero variance. Recount the remaining count explicitly before a new review/post; never apply the same discrepancy twice from independent stale observations.

Draft/Reviewed count scope blocks incompatible product/bin/warehouse archive under documents 14/16. Initial capture, recount and review/post/cancel dependency changes participate in the real shared eligibility protocol. Posted/Cancelled history and durable zero rows do not alone block later eligible archive; required historical links persist.

If legacy/test source relationships are inconsistent, reject new adjustment admission into invalid scope and expose a safe reconciliation path. Verified unposted cancellation may retain in-scope archived references while ending only that dependency; it cannot delete history or conceal an already posted physical effect.

## 9. Concurrency, identity and uncertain outcomes

| Competing actions | Required shared obligation |
| --- | --- |
| Count snapshot/first row versus receipt/count first use | Unique canonical product/bin tuple, coordinated first-row/capture and real master controls; no duplicate or invented zero identity. |
| Review/post versus on-hand/reservation change | Same durable balance/freshness revision, actual conditional post write and complete source review generation; changed snapshot requires recount. |
| Count post versus another count post | Matching source/effect uniqueness for repeats; shared balance revision for separate overlapping counts, so one old snapshot cannot apply after another wins. |
| Post versus input edit/recount/cancel | Same count state/revision/review generation; cannot post changed values or cancel an accepted adjustment. |
| Post versus sales/transfer/count floor contention | Current balance/reservation predicates protect every active commitment; no partial adjustment or negative state. |
| Scope/admission versus archive/unit/currency change | Genuine product/unit/location/workspace controls from owning specs; no stale/foreign/orphan or partial currency lock acceptance. |

Document 31 owns actual conditional writes, canonical ordering, uniqueness and bounded transaction retry. Execute database work sequentially with one transaction session. Do not use middleware-only checks, timestamps, schema minima, no-op updates, nested independent commits or unguarded fallback saves to claim correctness.

Count post uses durable action/intent identity and stable count/line/movement contribution identities. One post can create many contributions, so operation ID alone cannot be the unique movement key. A zero-variance post also retains accepted identity despite having no movement to serve as a duplicate marker.

Current authentication/workspace/security and safe payload/key identity precede result disclosure. Reconcile accepted matching post before rejecting its original old count/balance revision as a new stale action; conflicting payload reuse rejects. A new key on a Posted count cannot create another adjustment. Current authorized result reads remain distinct from new command admission.

Freeze the exact reviewed source/generation/intent/key before posting. Use the document 07/13 outcome coordinator and mandatory minimal pre-dispatch journal for count posting, including zero variance. Preserve the 20-entry/2-KiB bounds and safe storage-failure blocking. Markers hold IDs/action/key/time, never expected/count/variance/reason payload, private DTOs, credentials or CSRF.

A timeout, Fetch abort, later auth/state/freshness failure or temporarily absent lookup alone cannot prove that an earlier post failed. Reconcile through bounded current-authorized result/source lookup or exact original replay; if inconclusive, keep unresolved and block a fresh adjustment intent. No new-key guess, auto-recount/post, reconnect queue or repeated physical count instruction is a recovery substitute.

After reload/reauthentication, match principal/workspace before reading/displaying a marker; it cannot reconstruct a lost full intent or grant access. Known accepted posting followed by failed stock/history refresh remains accepted. A required audit failure before commit rolls the post back; diagnostic logging failure after known commit cannot trigger another adjustment.

Create/edit/review/recount/cancel are nonphysical source actions with no assumed blanket automatic retry. Document 30/31 must explicitly define their correlation/no-op/repeated-action/marker coverage. A source or snapshot refresh is never implicit acceptance of the prior uncertain command.

## 10. Lists, detail and API behavior

### 10.1 Count/history reads

Use `/app/counts` under Inventory as the agreed list/create/entry/review/Posted detail entry. Document [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) owns exact suffixes and controls. Lists distinguish Draft/Reviewed/Posted/Cancelled; a stale/incomplete/floor-blocked indicator is derived eligibility context, not a new lifecycle state.

Support lifecycle, warehouse/bin, product and creation-time interval filters plus literal count-reference search. Search is outer trimmed/NFC-normalized, at most 100 Unicode code points and case-insensitive under the shared reference normalization; no raw regex/operator input. Default order is creation time descending/stable count ID. Exact allowed query/sort encodings belong in document 30.

Use existing 1-based page/default 25/max 100 and authorized matching metadata. Source lines are bounded; scope/review/post checks cover the whole count, not a visible page. Parent/product filters narrow authorized context and cannot select another workspace. Independent pages/reads are new observations, not a held stock snapshot.

Detail shows expected physical on hand, entered/missing counted values, signed variance, reserved context, snapshot freshness and review eligibility. Posted detail exposes immutable final facts/reason/provenance and movement links; an all-zero Posted count explicitly explains why there is no movement. Show historical/archived master context safely rather than losing source references.

Creation/review/post event times are server UTC instants displayed in the applicable workspace timezone. Date controls use documented inclusive-start/exclusive-end instant boundaries and timezone conversion, not an unconditional 24-hour UTC day. Document 23 owns operational report composition; no standalone count import/CSV/PDF feature is selected.

### 10.2 API/security boundary

Document 30 must enumerate methods/paths/DTOs under the established `/api/v1/stock-counts` family and supported demo reads. It must distinguish create/capture, entry edit, review, recount, post and unposted cancel. This behavior inventory is not guessed child paths or permission for direct balance/variance/status PATCH.

Use document 06's success envelopes, Problem Details, request correlation and no-store policy. Missing private authentication is `401`; security/demo denial is `403`; missing/out-of-scope source/product/bin uses the non-disclosure `404` family where applicable. Stale source/snapshot/review, reservation floor, terminal state/key/currency/eligibility conflicts use distinct documented `409` classifications. Well-formed invalid quantity/reason/schema input, including missing reason for nonzero posting, is `422`; exact code/context registry belongs in 30.

Validate server-derived workspace/actor, source line/snapshot identity, active product/unit and correct bin/warehouse parentage. Never accept client expected stock, variance, trusted balance revision replacement, arbitrary posting time or raw database updates. Return only bounded authorized floor/order context, never foreign IDs/names, stored private payloads, session internals or raw driver errors.

Both private plans have the included count workflow; do not add a Pro adjustment gate. Demo uses fixed synthetic records/projections and rejects recognized create/edit/review/recount/post/cancel attempts even with an owner cookie/CSRF. Read-only controls do not substitute for direct API enforcement.

## 11. Physical entry, review and client state

Scope selection uses active authorized warehouse/bin/product controls and explicitly lists the selected products before capture. Explain that unselected products are outside this count. After creation scope is read only; cancel/new count is the correction path for wrong scope.

Counted inputs start blank/unentered with visible units and explicit zero support. Do not prefill expected quantity or treat untouched rows as zero. Use React Hook Form/shared Zod schemas, stable form keys separate from count-line identities and useful field errors/summary. Reasons are visibly required for nonzero posting, including mixed positive/negative lines whose numeric sum is zero.

Review shows all selected expected/count/difference/reserved values, original/current generation and stale/floor information. Save local edits before reviewing their saved revision; display any accepted save followed by failed review accurately. A changed input/reason invalidates review, and the UI cannot continue with an older reviewed intent hidden behind new values.

Recount is a deliberate action explaining that it captures new expected stock and clears all entered counts/review. Require physical recount/re-entry and a fresh review, without silently preserving an old physical observation. Background refetch cannot change expected/count/review baseline or auto-post when stock/reservations change.

Show actionable authorized reservation blockers with order links. Do not offer force post, release-reservations, direct balance correction or cancel-shipped-order workarounds. Picking/physical handling guidance must not imply that a checkbox counts goods independently.

TanStack Query owns scoped server reads and URL owns filters/page/sort. No optimistic adjustment/source lifecycle/balance/movement change is selected. After save/review/recount refresh count detail/list; creation/cancellation also refresh relevant archive/dependency context. Posting refreshes count/result, product/bin inventory, reservations/floor/archive context, affected movements/reports/dashboard/low-stock and workspace currency state as applicable. Zero variance refreshes accepted source/freshness/control context without inventing a movement.

Distinguish loading, unentered, real zero, stale snapshot, floor block, invalid reason, unavailable/offline, accepted-refresh-failed and uncertain post. A failed balance query cannot become expected zero or a reason to enable posting. Preserve useful local input on definitive errors while keeping the required explicit recount boundary visible.

Follow documents 07/12/13 for CSRF memory, access epochs/private-demo QueryClients, reload journal and delayed completion/toast/navigation guards. No counted/reason/snapshot payload or private form cache belongs in browser persistent storage. Apply document 08's keyboard/focus/labels/errors, responsive tables/review, contrast/reflow and announcement requirements with actual browser verification.

## 12. Ownership and acceptance coverage

`backend/src/modules/counts/` owns the canonical count model, scope/entry/review/recount/post/cancel coordinators and projections. Inventory owns balance/reservation/movement persistence and genuine freshness operations. Product/location/workspace collaborators expose narrow controls with the same caller transaction; no second balance model or client stock engine is introduced.

Document 29 must encode bounded fixed scope, stable line/snapshot/balance identity, original/final generations/provenance, explicit unentered versus zero, exact reason/state/revision fields, one accepted post per count and stable movement/event/effect identity. Document 31 owns first-row/count-fence/currency/archive/quantity write ordering and retry algorithms. Shared public schemas/types belong in `packages/contracts/src/`; matching frontend count feature/pages follow document 04.

The planned [P09-S01 capture/review/staleness sprint](Implementation/Phase_09_Stock_Counts_and_Adjustments/P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md) and [P09-S02 posting/floor/audit sprint](Implementation/Phase_09_Stock_Counts_and_Adjustments/P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md) own future execution slices. They establish no task count or completion; integrated source/security/recovery qualification remains required.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-CNT-001; AS-017-C01; AS-008-C06 | Fixed single-bin/1-100-product scope, blank versus explicit zero, distinct identities/unit/range/foreign-parent validation, first-use durable zero capture and no physical effect on create/read. |
| FR-CNT-002; BR-015; AS-008-C03, AS-008-C04 | Snapshot/review revision freshness, reserved-only change, away-and-back quantities, explicit whole-count recount clearing entries/review and no automatic rebasing. |
| FR-CNT-003; AS-008-C01, AS-008-C02, AS-008-C06 | Expected 10/reserved 4/count 9 → 9/4/5 with one -1 contribution; count 3 floor denial with blocking orders and unchanged 10/4/6; reason/sign/range/zero validation. |
| FR-CNT-004; BR-017; AS-008-C05 | Count 10 completes Posted with unchanged quantities/no movement, retained review/provenance, accepted identity/currency lock and genuine freshness write preventing a concurrent-stock blind spot. |
| BR-021, BR-022; AS-008-C03 through AS-008-C06 | Real post versus receipt/reservation/count/cancel/recount races, overlapping zero/nonzero counts and multi-line injected rollback; one valid ordering, no partial adjustment or reset zero identity. |
| BR-023; AS-005; AS-008-C06 | Accepted original-key old-revision replay, conflicting key reuse, new-key repeat post, zero-variance duplicate, response-loss/restart/reload and accepted-refresh failure. No second contribution or false no-effect claim. |
| BR-005; AS-015-C03 | First count posting including zero variance participates in currency-control/lock race; capture/review alone does not establish the lock and failed post has no partial lock effect. |
| BR-018, BR-020, BR-024; AS-009-C02, AS-009-C06 | Immutable posted scope/quantities/reason/history; source capture/post/cancel versus product/bin/warehouse archive uses real shared writes, retaining zero balances and historical links. |
| NFR-003; AS-010-C01 through AS-010-C06 | Foreign selectors/line/balance/source/order/result IDs, demo owner-cookie mutation, marker scope and retired-access completions disclose/mutate nothing outside permitted context. |
| NFR-006 through NFR-008; AS-017-C07 through AS-017-C10 | Dirty entry/reason versus refetch, missing values, explicit recount review, floor links, uncertainty, keyboard/focus/errors, responsive layouts and supported contrast/reflow/assistive matrix. |
| NFR-005, NFR-012, NFR-014 through NFR-018; AS-016; AS-018-C03 through AS-018-C07 | Isolated replica-set/fault/reconciliation/restore evidence, safe synthetic quantities/reasons, coherent seed reruns, measured bounds and real task/check/evidence mapping. |

Use Vitest for suitable quantity/reason/state/scope policies, Supertest for protected/scoped input/action outcomes, real isolated MongoDB integration for first-row/freshness/floor/currency/identity races and Playwright for count/review/recount/history/recovery. [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md) owns exact procedures/fixtures; [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) owns actual mappings/evidence/limitations. No check executes through this authoring request.

### Independent count oracle

Start each branch at on hand 10/reserved 4/available 6 unless explicitly different.

| Independent case | Expected result | New physical contribution |
| --- | --- | --- |
| Count 9, fresh review, valid reason | Post on hand 9/reserved 4/available 5. | -1. |
| Count 3, fresh review, valid reason | Floor rejection; retain 10/4/6 and expose authorized blockers. | None. |
| Count 10, fresh review | Post unchanged 10/4/6, retain count/audit and advance freshness revision. | None. |
| Valid stock change away from 10 and back | Old review rejects as stale despite numeric equality; explicit recount required. | None from rejected count. |
| Independent unreserved bin, expected 10/count 0 | Fresh justified post ends on hand/reserved/available 0/0/0. | -10. |
| Independent absent balance, expected 0/count 5 | Guarded zero identity, fresh justified post ends 5/0/5. | +5 count adjustment, not fabricated opening stock. |
| Replay accepted original post | Original accepted result; no additional quantity/revision/movement effect from replay. | None additional. |

Separate fixtures cover mixed positive/negative lines with net numeric zero, missing/nonzero reason, stale reason edit, zero-count reservation floor, all-zero multi-line contention, abandoned unposted cancellation and source mutation after review. Assert expected values independently, not only through the implementation under test.

## 13. Remaining contracts and decision handoff

| Existing question/dependency | Established here | Remaining owning work |
| --- | --- | --- |
| Q-003 | Count list/filter/date/pagination meanings and immutable detailed history. | Exact query/observation/index contracts and measured bounded reads in 29/30/34; report composition remains 23. |
| Q-004 | Count post including zero variance locks currency under document 12; capture/review does not. | Exact lock/provenance/control representation and conditional protocol in 29/31. |
| Q-005 | Fixed bin/selected products, server durable snapshots, unentered/zero distinction, explicit recount generations, reservation-sensitive freshness and genuine zero-post fence. | Exact stored snapshot/revision/generation/first-row types, DTO/error shapes and tested transaction algorithm in 29-31. |
| Q-006 | Reviewed-to-Posted/zero identity and immutable correction boundaries, plus explicit unposted cancellation and no assumed automatic nonphysical replay. | Literal enums/reference allocator, paths/schema/key/payload/result/no-effect and nonphysical action classification in 29-31. |
| Q-008 | Draft/Reviewed scope blocks incompatible archive; Posted/Cancelled history and zero balances remain. | Exact stored eligibility/control/index fields and tested dependency/admission ordering in owning specs and 29-31. |
| Q-010, Q-011 | Selected bounds and real stock/freshness/currency/UI/recovery obligations. | Compatible body/query/concurrency limits, topology/fault harness, supported browser/assistive matrix, backup route and measured qualification in 29-36. |

Carry these choices into later owning specifications and execution/traceability records when requested. Missing exact contracts remain dependencies for affected implementation, not permission to patch balances, silently refresh counted intent, release reservations or waive required physical evidence. Only this document is authored at this step; existing documents and implementation records remain unchanged.

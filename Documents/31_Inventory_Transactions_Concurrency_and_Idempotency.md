# 31 - Inventory Transactions, Concurrency and Idempotency

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and technical-source review: 2026-12-03 (Asia/Calcutta)  
> Location: `Documents/31_Inventory_Transactions_Concurrency_and_Idempotency.md`  
> Status: selected consistency protocol; no transaction runner, repositories, database changes, fault tests or application guarantees implemented or verified.

## 1. Purpose, authority and boundaries

Specify how one accepted business action becomes one coherent database outcome, how competing actions are ordered, and how clients recover without duplicating stock. Implement the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [requirements](02_Features_and_Requirements.md), [acceptance criteria](10_User_Journeys_and_Acceptance_Criteria.md) and [documentation tree](README.md).

[29_Data_Model_Spec.md](29_Data_Model_Spec.md) owns persisted fields, BSON types, revisions, indexes, validators and accepted-operation records. [30_API_Contract_Spec.md](30_API_Contract_Spec.md) owns endpoints, strict input/output schemas, access, error codes, attempt outcomes, client markers and transport budgets. This document implements those contracts; it introduces no collection, endpoint, state, lease, job, distributed lock service or generic stock adjustment. A MongoDB ClientSession is unrelated to the owner's HTTP login session.

Behavior remains owned by [authentication/settings](12_Authentication_Workspace_and_Profile_Spec.md), [isolation/security](13_Security_Privacy_and_Workspace_Isolation.md), [products](14_Product_Catalog_Spec.md), [contacts](15_Suppliers_and_Customers_Spec.md), [locations](16_Warehouses_and_Bins_Spec.md), [inventory/audit](17_Inventory_Balances_Movements_and_Audit_Spec.md), [purchasing](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [sales/reservations](19_Sales_Orders_and_Reservations_Spec.md), [fulfillment](20_Picking_and_Shipment_Confirmation_Spec.md), [transfers](21_Inter_Warehouse_Transfers_Spec.md), [counts](22_Stock_Counts_and_Adjustments_Spec.md), [reports](23_Dashboard_Reports_and_CSV_Export_Spec.md), [plans](24_Subscription_Plans_and_Simulated_Billing_Spec.md) and [public demo](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md). Preserve [client state and recovery](07_State_Management_Architecture.md) and [routes/forms](28_Web_Routes_Screens_and_Form_Behavior.md).

Use the modular monolith and repository boundaries in [03](03_Tech_Stack.md), [04](04_Project_Structure.md), [05](05_Database_Design.md), [06](06_API_Design.md) and [09](09_System_Architecture_and_Data_Flow.md). Planned documents [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [33](33_Development_and_Agent_Coding_Standards.md), [34](34_Testing_Strategy_and_Test_Data.md), [35](35_Deployment_and_Environment_Standards.md), [36](36_Monitoring_Backup_and_Recovery.md) and [37](37_Requirements_Traceability_Matrix.md) supply manifests, implementation standards, actual tests, environment/operations and evidence. Planned links do not assert availability or completion. This request authors this file only.

## 2. Selected consistency decisions

| Decision | Selected v1 protocol |
| --- | --- |
| D31-01 | One caller-owned MongoDB transaction and explicit session for every business mutation affecting source, stock, dependencies, settings or entitlements. All repository work in it is sequential. |
| D31-02 | Use primary reads, snapshot transaction read concern and majority/journaled commit acknowledgement. A standalone server or successful connection cannot qualify this design. |
| D31-03 | Serialize business mutations within each workspace through a genuine increment of its existing eligibilityRevision. Private mutations additionally fence the current owner. This deliberately broad POC boundary protects cross-record predicates and candidate phantoms. |
| D31-04 | Retain the narrower plan, currency, master, source, balance and reservation guards from 29. A workspace fence does not replace quantity bounds, reviewed revisions or installed uniqueness. |
| D31-05 | Preserve frozen input across bounded internal retries. Recompute current facts; never update the owner's reviewed revision, quantity, allocation or decision to make a retry pass. |
| D31-06 | Insert accepted posting_operations evidence in the same transaction as all effects. No pending/failed claim, external reservation engine or accepted-key TTL. |
| D31-07 | Canonical intent version 1 hashes a closed normalized object with sorted object keys and order-preserving arrays. Original reviewed revisions are meaningful. |
| D31-08 | Existing accepted identity precedes new-action plan, lifecycle, master and stock checks, subject to current authorization/security and exact intent equality. |
| D31-09 | A definite transaction abort permits a fresh body attempt within its budget. An ambiguous commit permits only commit reconciliation/retry on that same transaction within the exchange. |
| D31-10 | Durable zero balances survive zero stock. Zero-count posting advances real balance freshness; capture/review/control fencing alone does not claim a quantity change. |
| D31-11 | Accepted evidence settles success. Absence, timeout, later rejection or elapsed polling never settles an earlier unknown attempt. No absence-based no-effect oracle is added. |
| D31-12 | Correctness, resource ceilings and failure recovery require independent replica-set, HTTP and browser evidence. Documentation, mocks and sequential happy paths are not that evidence. |

These are Stockroom implementation choices within the existing POC scope. In particular D31-03 trades write concurrency for a simple, reviewable proof of eligibility ordering. It is suitable for one owner, not a throughput claim. A future removal or subdivision of that boundary requires revised contracts, predicate-specific shared writes and new race evidence before deployment.

## 3. Invariants and units of acceptance

At a coherent observation point, for each workspace/product/bin balance let H=onHand, R=reserved and A=H-R. Maintain `0 <= R <= H <= 1,000,000,000`, with whole-unit quantities. R equals the sum of active, matching reservation quantities. H equals the sum of immutable accepted physical movement deltas for that balance. Begin from a validated, reconciled baseline; ordinary commands maintain these invariants inductively rather than rescanning the entire physical ledger on every request.

Expected purchases and unresolved transfer transit are separate derived quantities. Neither contributes to destination H, R or A. No reservation, release, pick, purchase issue, cancellation or remainder closure creates a physical movement. A movement always represents a nonzero physical contribution with the exact source, line, contribution, leg, actor, timestamp and affected location in 29.

| Accepted action | Physical / commitment effect | Atomic evidence |
| --- | --- | --- |
| opening.post | H+=q for eligible virgin balances; R unchanged | Typed opening source, positive movements, controls/lock and accepted operation |
| purchase.issue / purchase.cancel / purchase.close | No H/R change; issue starts expectation, cancel/close end their eligible expectation | Complete PO transition/stamp/progress; issue currency lock; accepted operation |
| purchase.receive | H+=received placement quantities | PO progress, one receipt, movements, first-use/control facts and accepted operation |
| sales.confirm | R+=full allocation; H unchanged | SO plan, active reservations, reserve event, lock and accepted operation |
| sales.pick | No H/R change | SO pick stamp, full acknowledgement event and accepted operation |
| sales.cancel | R-=this order's active commitments when confirmed/picked; H unchanged | Full release, SO cancellation/returns, event and accepted operation |
| sales.ship | H-=q and R-=q from this order's active commitments | SO, consumed reservations, one shipment, negative movements, event and accepted operation |
| transfer.dispatch | Source H-=q, R unchanged; equivalent transit begins | Frozen source leg, movements, lock/controls and accepted operation |
| transfer.receive | Destination H+=q; full transit ends | Complete destination leg, movements/controls and accepted operation |
| transfer.cancel | No H/R change; Draft only | Transfer cancellation/unfinished controls and accepted operation |
| count.post | H=counted, R unchanged; freshness advances for every line | Reviewed count completion, nonzero movements only, lock and accepted operation |

The transaction covers the whole bounded source action, never one independently committed line. A failed line, required audit insert, control write, result insert or constraint aborts every tentative effect. Counts with positive and negative variances are evaluated per product; a cross-product net zero is not a zero-variance count.

Use 29's BSON Long/native bigint and 30's wire conversions. Input quantities/minor amounts/revisions remain canonical strings until validated conversion; output quantities/money are checked safe JSON integers and output revisions remain strings. Compute quantity/money products and sums with checked exact arithmetic before casting. Guard every increment against Rev exhaustion; never wrap, reset, use a float intermediary or silently clip. A detected stored arithmetic/provenance/control inconsistency is 503 DATA_INTEGRITY, not a reason to patch stock.

## 4. Transaction environment, ownership and bounds

### 4.1 Environment and explicit sessions

Retain document 03's MongoDB 8.0 server line, Mongoose 9.13.1 and direct driver 7.9.1 selection; this specification does not upgrade packages. Inspect the eventual lockfile and resolved client compatibility. Obtain a transaction session from the actual Mongoose business connection/client and use that connection's models/repositories throughout. Do not pass a session from an unrelated connect-mongo/client instance into business repositories.

Select the driver's Core transaction API through that session: explicit startTransaction, commitTransaction, abortTransaction and endSession, with the bounded runner in section 7. Do not nest an automatic withTransaction/Connection.transaction retry loop around it. Use lean/explicit persistence objects and conditional repository methods; discard all attempt-local hydrated objects after abort. This avoids relying on Mongoose wrapper change-tracking reset when choosing manual retry control. Pass `{session}` to every query, aggregate, insert, update and validation lookup. No Promise.all, parallel cursor consumption, nested transaction or fallback write without a session inside a transaction. The [pinned Mongoose transaction guide](https://raw.githubusercontent.com/Automattic/mongoose/9.13.1/docs/transactions.md) describes explicit sessions, parallelism restrictions and wrapper change tracking.

Transaction options are `readPreference:'primary'`, `readConcern:{level:'snapshot'}`, `writeConcern:{w:'majority',j:true}` and `maxCommitTimeMS:2000`. Set these at transaction level, not independently on its writes. Qualify the exact locked driver/host option handling under 34/35. A successful majority commit is the acceptance boundary; an HTTP success, counter write or executed callback before that boundary is insufficient. Snapshot majority guarantees depend on majority commit, as documented by [MongoDB snapshot read concern](https://www.mongodb.com/docs/manual/reference/read-concern-snapshot/).

Install and inspect 29's collections, validators and named indexes before admitting business writes. Use reviewed migrations, not request-time index creation/syncIndexes. Transaction tests require an isolated real replica set; a single-member test set establishes local transaction semantics but not multi-member election/failover or Atlas backup readiness. No paid service, topology change or server parameter change is authorized by this document.

### 4.2 Bounded execution policy

Use one monotonic wall-clock budget per HTTP exchange, starting at validated business admission. Retain 30's 15-second mutation response budget and 20-second client mutation budget. Selected runner bounds are:

| Bound | Rule |
| --- | --- |
| Whole-body attempts | At most 3, including the first; no new body begins after 8 seconds from admission |
| Body work deadline | All attempts share the first 8 seconds; commands/cursors use remaining-time limits and stop scheduling work at that deadline |
| Commit calls | At most 3 per transaction, including the first; a retry always uses the same session/transaction |
| Commit scheduling | Start a commit call only while at least 2.5 seconds remain in the 15-second budget; maxCommitTimeMS is 2 seconds |
| Body retry delay | After definite abort, 25ms then 75ms, plus independent 0-25ms jitter; all delays consume the same budget |
| Commit retry delay | 50ms then 150ms, plus 0-25ms jitter, subject to remaining budget |
| Read deadlines | Ordinary response snapshot 5 seconds; operation lookup 2 seconds; CSV snapshot 5 seconds/preparation 10 seconds, under 23/30 |

Reserve remaining time for bounded cleanup, result reconciliation and encoding. Do not extend deadlines on each attempt or combine hidden automatic transaction loops with these limits. The driver's own protocol-level retry of a commit may issue more than one wire command per application commit call; inspect/instrument that behavior and keep the same overall deadline. No unlimited retry interpretation follows from this table.

Apply actual driver/server selection, pool checkout, command, commit and proxy/client deadlines under 35. The 7.9 API marks session/commit timeoutMS as deprecated with no effect and does not expose timeoutMS in TransactionOptions; do not use those fields as a supposed overall deadline. maxCommitTimeMS bounds server commit execution, not selection, transport or the entire HTTP exchange. Verify the resolved package against the [pinned 7.9.1 session implementation](https://raw.githubusercontent.com/mongodb/node-mongodb-native/v7.9.1/src/sessions.ts) and [7.9 transaction options](https://mongodb.github.io/node-mongodb-native/7.9/interfaces/TransactionOptions.html).

At the response deadline, close further application scheduling and return a classified problem if the connection permits, without waiting indefinitely for an in-flight database command. Keep that command/session owned by the request's tracked cleanup scope until it settles; release cursors/session safely and log a redacted late outcome. This is completion of existing work, not a new posting queue, detached mutation retry or new job service. A timer or Promise.race alone does not cancel database work or prove rollback. Driver-internal completion/retry may outlive the HTTP response; it must remain transport-bounded and observed, and cannot trigger another application body/commit call after deadline. If a command cannot meet the measured bounds, leave qualification open and reconcile the owning limits before release. Do not lower write concern or ignore writes to make a timeout green.

If body work does not complete within its shared 8-second deadline, do not enter commit. Before the first commit invocation, the runner can abandon an attempt without ever sending commit, abort and return a definite failure for that attempt. After commit may have been dispatched, budget/connection expiry is unknown unless an authoritative response establishes acceptance or definitive abort. Best-effort cleanup, endSession, process exit or transaction lifetime expiry is not retrospective proof that a dispatched commit failed.

## 5. Operation identity and canonical intent version 1

### 5.1 Identity domains

The durable identity is exactly `(authorized workspaceId, action, operationKey)`, protected by `uq_operations_action_key`. Keys are 30's canonical lowercase UUIDv4 values. Source ID is included in semantic intent, not in that unique key: reusing the same action/key for another source conflicts. Different actions may use the same key text without sharing identity; clients nevertheless generate a fresh key for every new intent.

Distinguish operation key, generated operation `_id`, source ID/reference, receipt/shipment ID, stable line/allocation/placement/reservation ID, public edit revision, internal control revision, stock freshness revision, HTTP requestId and browser access epoch. None substitutes for another. A key/digest/marker is not authentication. Keys and digests never appear in URLs, public projections or normal diagnostic logs.

The exact durable actions are 29's 13 values. Public actions are all except opening.post. Ordinary master/source Draft CRUD, count capture/entry/review/recount/cancel, profile/workspace/plan changes, reads and CSV preparation are not posting-ledger actions. They still use the relevant transaction/control protocol but cannot claim durable accepted replay; unexpected Idempotency-Key follows 30.

### 5.2 Canonicalization algorithm

After strict route/body/header validation and server workspace resolution, build exactly:

```text
CanonicalIntentV1 = {
  intentVersion: 1,
  workspaceId: lower-case authorized ObjectId string,
  action: exact server route-to-action enum,
  sourceId: lower-case route source ObjectId string,
  input: normalized complete command body
}
intentDigest = lowercaseHex(SHA256(UTF8(canonicalJSON(CanonicalIntentV1))))
```

`input` is 30's declared input object, not Express req, a Mongoose document or current source projection. Apply only its field normalization: validated canonical IDs/quantity/revision strings, field-specific trim/NFC/null rules and exact optional-field semantics. No blanket normalization of passwords/opaque data is introduced; none belongs in this intent. Reject invalid Unicode, undefined, nonfinite numbers, unknown keys and duplicate JSON object member names at ingress, rather than let parser ambiguity determine equality. Detect duplicate member names after JSON escape decoding; return 422 INPUT_INVALID without echoing their values (malformed JSON syntax remains 400). This is an additional parser strictness requirement implementing the closed schemas, not an alternate body shape.

Canonical JSON recursively sorts object property names by ascending Unicode code point; all declared property names are ASCII. Use ECMAScript JSON.stringify string escaping (including its treatment of quotes, backslashes and control characters), literal true/false/null and shortest base-10 integer encoding for the finite integer metadata. Emit no insignificant whitespace, UTF-8 BOM or terminal newline. Do not add HTML escaping or escape every non-ASCII character. Arrays preserve their submitted normalized order; never sort a request array or drop zero/null entries during hashing. Quantity/revision strings stay strings. Object property order/outer permitted whitespace differences therefore compare equal after normalization; reordered lines/placements/acknowledgements compare different. Semantic equality is deliberately stricter than treating arrays as sets. Runtime implementations must verify the baseline below and add Unicode/null/array/boundary vectors under 34 before use; no implicit generic JSON serializer guarantee is accepted.

A synthetic purchase.issue baseline has these exact 157 UTF-8 bytes, with no BOM or newline:

```json
{"action":"purchase.issue","input":{"expectedRevision":"1"},"intentVersion":1,"sourceId":"111111111111111111111111","workspaceId":"aaaaaaaaaaaaaaaaaaaaaaaa"}
```

Its SHA-256 is `fc298749e91e5dfa83cccf30a138d6f3625d307e4d8f95b19c006a20cd2d2c46`. This is a static contract vector, not an executed application request or shared-schema pass. Reordering object properties before canonicalization preserves these bytes; changing the reviewed revision or an ordered array element changes the canonical input.

Include every meaningful request field, including expectedRevision, snapshotGeneration, allocation/bin/balance identities and reviewed revisions, quantities, reasons, trackingReference and return/pick acknowledgements. An accepted replay supplies the original reviewed revision, not today's revision. Exclude transport/session/CSRF/cookies, requestId, operationKey header, actor, server acceptance time, generated operation/receipt/shipment/reservation/placement IDs, derived search keys, response metadata and current plan. Do not join live master data to regenerate the intent digest. Null is meaningful; an omitted allowed optional field remains omitted and is not silently replaced by a newer default.

| Action | `input` hashed under the common envelope |
| --- | --- |
| purchase.issue / purchase.cancel | Exact Expected body |
| purchase.close | Expected plus normalized required reason |
| purchase.receive | Complete ReceiptInput, source-line order and each placement/bin selection/revision/quantity |
| sales.confirm | Complete ConfirmInput, ordered exact reviewed allocations and all their revisions |
| sales.pick | Expected plus complete ordered acknowledgements |
| sales.cancel | Expected plus complete ordered returnAcknowledgements, including [] for Draft/Confirmed |
| sales.ship | Expected plus explicit trackingReference string/null |
| transfer.dispatch / transfer.cancel | Exact Expected body |
| transfer.receive | Complete TransferReceiveInput with ordered lines/placements/bin selections/revisions |
| count.post | Expected plus reviewed snapshotGeneration; saved count entries/reason are bound by source revision, not copied into input |
| opening.post | Frozen internal opening input below; sourceId is its preallocated opening operation ID |

For operator/seed opening only, select a closed internal input: `{reason,lines:[{lineId,product:{productId,expectedRevision},warehouse:{warehouseId,expectedRevision},bin:{binId,expectedRevision},quantity}]}`. Types use 30's canonical IDs/revisions/positive quantity strings and normalized reason; 1-100 lines, distinct product/bin tuples and line IDs. There is no HTTP route for it. Its workspace, operation key, preallocated operation/source ID and full input must be frozen before first dispatch. Reusing accepted identity after master changes uses those original values; normal seed reruns cannot rebuild a different payload using today's revisions. Document 32 owns the stable manifest/seed mapping and 35 the explicitly authorized operator interface. Server-generated snapshots/balance IDs are persisted in 29's OpeningSource, not included as mutable live-data digest input.

### 5.3 Persisted accepted result

Store exactly 29's intentVersion=1, intentDigest, accepted-only status, source and bounded OperationResult. Generate attempt-stable IDs before first body execution; reuse them after definite body abort, including receipt/shipment and source contribution IDs. Attempt-local trusted actor/time and regenerated snapshots are recomputed after retry admission; they are not intent equality inputs. Persist one consistent winning acceptance time across acceptedAt/createdAt, physical postedAt and action stamps, with no exact commit-watermark claim.

For purchase.receive the operation source is its PO, but movements reference the created receipt. For sales.ship the operation source is its SO, but movements reference the created shipment. For opening.post source is the accepted operation itself and opening.reference derives from its ID. Record result IDs in stable source/intent order, with no duplicates and maximum 200 per result array. Do not persist raw payloads, response envelopes, historical after-balances or pending claims. A future intentVersion change must preserve comparison/replay support for retained version-1 evidence; never rewrite old digests or expire accepted identity.

## 6. Genuine conflict writes and canonical ordering

### 6.1 Shared workspace admission boundary

Every business mutation in an existing workspace, including Draft/metadata saves, count actions, archive, plan/currency changes and operator/seed postings, uses this boundary. Public demo requests never reach it; a trusted explicitly targeted seed context may write the demo under 32/35 using the same workspace/inventory protocol.

For a private mutation, first conditionally findOneAndUpdate the configured user using `_id`, workspaceId, active status/membership, current session authVersion and a non-exhausted eligibilityRevision; genuinely `$inc` that eligibilityRevision and obtain its post-image. Then conditionally findOneAndUpdate the designated active workspace, checking kind/private binding and non-exhausted controls; genuinely increment its eligibilityRevision, plus required planControlRevision/currencyControlRevision below, obtaining authoritative values. Use BSON Long increments. No `$set` of an unchanged value, read-then-unrelated-write, in-memory mutex or update whose matchedCount is treated as modifiedCount substitutes for these changes.

An operator/seed context has no fabricated owner/user session: validate trusted target/provenance, then acquire the workspace boundary directly. Existing-workspace operator status/credential/seed/migration writers must participate in the corresponding user/workspace ordering and controls; bypass writes invalidate the proof. First workspace/owner provisioning uses 12/29 uniqueness and a coherent provisioning transaction because no existing workspace fence exists yet; it is not an inventory posting or implicit startup action.

All reads used for new-action predicates occur **after** these genuine writes in the same attempt. Reads before the boundary may discover IDs or return an already accepted result, but cannot authorize new effects. The source ID and bounded input determine the participating masters; additional candidates are discovered inside this boundary. MongoDB snapshot reads alone can be stale; a real conflicting write is required for this design's ordering. [MongoDB transaction production considerations](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/) explains stale reads and genuine findOneAndUpdate conflict acquisition.

Every participating writer of workspace business state changes this existing workspace record. Thus a concurrent bin/balance/PO/transfer insertion cannot be a phantom invisible to an admitted predicate while committing independently. Either it orders before this attempt and is seen after retry, or it orders after. The gate lasts only for the bounded database transaction, never for owner review, physical picking/counting or file transfer. It is a database conflict boundary, not a persisted lock-owner/lease field. Different workspaces have distinct boundaries; no transaction spans two workspaces.

After a contention error, discard the old snapshot and retry only as section 15 permits. Never keep a pre-conflict candidate list/canonical count while acquiring a new fence. A known already accepted replay performs no new stock/source/control mutation: use the read path or abort provisional fences before returning it.

### 6.2 Control participation matrix

| Existing field / target | Required participating writers and predicates |
| --- | --- |
| users.eligibilityRevision / authVersion | All private business mutation admission fences current identity; controlled disable/membership/credential changes conflict there and advance authVersion as 12/29 require. Normal stock work does not change authVersion. |
| workspaces.eligibilityRevision | Every workspace business mutation and controlled workspace eligibility change. Recheck active/private binding for owner work; trusted sample seed uses validated demo binding. |
| workspaces.planControlRevision | Plan command, warehouse create/archive, and every transfer create/edit/dispatch/receive/cancel; read canonical usage/unfinished facts after this control write. No persisted usage counters. |
| workspaces.currencyControlRevision | Effective currency edits, product creation/price-context edit, monetary PO/SO Draft admission and the designated lock-establishing postings; predecessor-dependent receipts/shipments/transfer receipt also recheck locked context. |
| Master eligibilityRevision | Each metadata/archive writer plus every dependent admission/state/dependency change touching that product/contact/warehouse/bin; retained snapshots still require the owning current eligibility checks. |
| Product unitLocked | Set monotonically with first saved operational reference, count scope or materialized balance; never clear on zero/cancel/archive. First false-to-true material change advances product public revision once; subsequent control-only touches do not. |
| Source revision / status | Final whole-source CAS includes original expectedRevision and permitted old state, with all new fields/revision/stamps in the same update. No preliminary invalid source revision-only write. |
| Balance controlRevision | Every balance materialization/use, stock/reservation change, count scope capture/recount/review/cancel and opening exclusion check; increment at most once per affected existing row per command. |
| Balance revision | Every H/R change and every accepted count-post line, including zero variance. Scope/control-only activity does not advance this freshness revision. |
| Reservation revision / status | Exact existing active reservation transition on release/consume; never a generic reserved-total edit. |

Changing unitLocked is a visible monotonic use fact, distinct from a control-only fence. Preserve the product snapshot's reviewed descriptive version before this server use change; do not reject the command for its own lock advancement or rewrite the reviewed unit/price. Later selectors can refresh the new product revision. Current product unit must agree with retained operational unit under the monotonic lock; an impossible discrepancy is DATA_INTEGRITY.

Ordinary non-price product metadata edits still acquire currency control if they submit price context; no effective currency choice is inferred. A workspace settings save with unchanged currency need not establish a lock or run an effective-change guard, but its whole save remains atomic. Same-value profile/settings/plan/archive saves may commit internal eligibility/control changes to establish an ordering; `changed=false` means no material edit/revision/time/plan provenance advancement, not a promise that internal counters were never touched.

### 6.3 Sequential repository order

Use this order consistently, sorting distinct records within each stage by lowercase ObjectId, and never acquiring a workspace after dependent records:

1. Validate HTTP security/current session outside the transaction; resolve only trusted workspace/principal and frozen input. For a new transaction, user fence first when applicable.
2. Workspace eligibility and applicable plan/currency controls in one checked workspace update; then accepted-key recheck before new-action gates.
3. Read scoped source and complete state/line facts; evaluate source-key constraints and original reviewed revision without modifying it yet.
4. Read all required linked masters/candidates, then acquire genuine master controls in collection order products, suppliers, customers, warehouses, bins, each by ID. A replacement uses the union of old, retained and newly selected dependencies, so removing a reference also participates in its old master's boundary. Validate current lifecycle/parents and explicit new selections; an owning permitted removal/cleanup is distinct from admitting a new active reference. No unbounded copy of related history.
5. Ensure allowed missing balance identities, then read/fence/update balances sorted by productId/binId. Group all effects for the same balance into one checked action update. Read associated commitment facts in the same session.
6. Insert/transition reservations in stable order; apply final whole-source CAS with every material field and its valid new state/revision. Counts review/post must write consistent review-generation/revision fields together to satisfy 29 validators.
7. Insert bounded receipt/shipment, movements and required sales event/typed audit evidence, ordered by their source/contribution identities. Complete conditional workspace currencyLock if required using the already fenced workspace.
8. Insert the immutable accepted operation last for a durable action; prevalidate all BSON/DTO bounds before commit. Commit once through the runner; map and encode success only after accepted evidence is established.

A collaborator receives a nonoptional transaction context with session, workspace, trusted actor, monotonic deadline and checked numeric helpers. It may not start/commit its own transaction or independently reload outside the caller's session. Ordered bulk writes are permitted only with identical guards, checked per-write results and whole-command failure handling. A failed/zero-match required update aborts; there is no catch-and-continue line or unguarded fallback save.

## 7. Durable command coordinator

All public commands classified K(action) in 30 follow this logical protocol. The following is normative control flow, not executable application code:

```text
validate current HTTP security/session, strict body/key and scoped source identity
freeze normalized input; compute V1 digest; allocate attempt-stable generated IDs
read accepted identity through current-authorized majority evidence path
  matching source/version/digest -> return recorded accepted result
  same action/key with conflicting source/digest -> KEY_REUSE

within bounded body-attempt loop:
  create fresh transaction snapshot; acquire user/workspace controls
  recheck accepted identity inside this transaction
    found -> validate identity, abort provisional fences,
             reconfirm through fresh current-authorized majority evidence before returning
  revalidate current source and new-action plan/master/revision/stock predicates
  compute complete result and all guarded changes using original frozen intent
  perform all sequential source/quantity/reservation/history/control changes
  insert accepted posting_operations record in this same transaction
  prevalidate record and bounded response projection
  commit through bounded commit-only loop
    acknowledged -> return recorded accepted data
    definitive abort -> eligible whole-body retry or definite current-attempt problem
    ambiguous -> commit-only retry / authoritative evidence lookup; otherwise unknown
```

The preflight accepted read is an optimization, not the uniqueness or concurrency mechanism. The in-transaction recheck after the shared boundary is mandatory. If that check finds evidence, abort its provisional fence writes and reconfirm the result through a fresh primary majority evidence read before returning success. An aborted snapshot transaction alone has not established the majority-commit read guarantee; missing/unavailable evidence at reconfirmation remains unresolved rather than a replay success. Do not commit new control changes merely to manufacture a replay. If another request accepted the key while this request waited, return its immutable summary before comparing today's plan/state/master/source revision with old input. Verify digest before revealing that accepted result; lookup without payload uses 30's separately authorized, source-bound lookup contract instead.

At the source check, a different key for an action protected by `uq_operations_single_source_action` cannot create a second acceptance or become an alias for the first. Return 409 ALREADY_POSTED with permitted StateContext when existing accepted source-action evidence establishes it; other invalid source transitions use STATE_CONFLICT. A fresh purchase.receive is deliberately different: several genuine receipts per PO are allowed, so it must satisfy current revision/remaining checks and cannot be deduplicated merely by equal quantities.

The final source CAS filters trusted workspace, exact ID, expected old state and original expectedRevision. Include exact review generation for count post and all checked terminal constraints. Source revision advances once per material transition. Internal retries never replace the expectedRevision with the reloaded revision. A changed revision can therefore become the final 409 after an aborted contention attempt; that is correct owner-review feedback, not a reason to silently retry a different decision.

Required business audit is 29's finite source stamps, immutable accepted records/movements and sales_order_events, not a new audit collection. Failure to write any required evidence aborts the action. Optional redacted diagnostic logging after commit cannot undo acceptance, create another posting or turn a known accepted operation into an unknown outcome. Do not send HTTP success, mutate Query caches, save files, emit external communications or invoke a payment/carrier service inside retryable work.

## 8. Balance identities and guarded inventory primitives

### 8.1 Materializing an absent balance

Only an authorized write workflow needing a durable row may create one: positive intake/opening, explicit count capture, and other documented operational use. Under the workspace/master boundary, query the exact `(workspaceId,productId,binId)` tuple and validate bin parent. If absent, insert one complete 29 Mutable zero record with fresh `_id`, revision=1, controlRevision=1, H=0, R=0 and firstUse=null. A later positive effect in that same transaction advances freshness from that established baseline. The zero intermediate is never externally visible if the action aborts or posts stock in the same transaction.

`uq_balances_tuple` is mandatory. Use checked find-then-insert under the boundary, not a broad upsert that can invent a second identity or reset existing fields. On a duplicate-key insert, abort the attempt and follow section 15; do not catch it inside an aborted transaction and continue. New independent retry reads the winning row. Never overwrite existing zero row IDs/revisions/firstUse, clear a row at zero, use a browser displayKey as identity or materialize known zeros from GET/report rendering.

Confirmation cannot invent availability from absence; a missing balance has no allocatable units. Transfer Draft may retain null balanceId for an unstocked source plan, but dispatch must resolve a real existing eligible balance with sufficient A, not create stock. Counts always store real durable balance IDs and freshness, even for an initially absent zero.

### 8.2 Checked row changes

For an existing affected row, read H/R/revision/controlRevision and validate its complete tuple. Before a stock/commitment transition, verify active matching reservation sums for affected balances and the source's exact reservation relations under this transaction; missing/inconsistent commitments fail DATA_INTEGRITY. Use bounded set-based reads/aggregates over all relevant matching records, not the visible page. A resource deadline failure is unavailable, not a partial sum or invented zero. Full movement-history reconciliation remains the independent oracle in section 17, not a ledger scan inserted into every command.

Compute target quantities/revisions with bigint and prevalidate bounds. The update predicate contains `_id`, trusted workspaceId, productId, warehouseId, binId, observed revision/controlRevision, observed H/R and the action-specific inequality below. Apply the checked target plus genuine revision/control increments and trusted material metadata atomically. Comparisons/increments use BSON Long constants, not JS number casts. Compare both matched and modified results; exactly one row must change. An unexpected zero match aborts and is re-evaluated only from a fresh attempt; never continue with other lines committed.

| Primitive | Additional guarded predicate | Target H/R and freshness |
| --- | --- | --- |
| Intake q | q>0; H<=MAX_QTY-q | H'=H+q, R'=R, revision+1 |
| Reserve q | q>0; H-R>=q | H'=H, R'=R+q, revision+1 |
| Release q | Exact own active reservation set; R>=q | H'=H, R'=R-q, revision+1 |
| Ship q | Exact own active reservation set; H>=q and R>=q | H'=H-q, R'=R-q, revision+1 |
| Dispatch q | q>0; H-R>=q | H'=H-q, R'=R, revision+1 |
| Count target c | Exact snapshot identity/revision/H/R; c>=R, c<=MAX_QTY | H'=c, R'=R, revision+1 even if c=H |
| Scope/control fence | Exact tuple/control baseline and valid current H/R | H/R/revision unchanged; controlRevision+1 only |

All existing-row primitives genuinely increment controlRevision once for that command. If a row requires both a scope check and a stock effect, combine the control increment with the final guarded effect rather than double incrementing or reusing an obsolete expected control. Mongo `$expr` may express H-R>=q using bounded Long subtraction; a checked full-baseline CAS is still required. Schemas and runValidators do not replace operator guards or checked arithmetic.

Set firstUse only if currently null and only for the accepted allowed action, with its operationId/time. Never replace prior firstUse on later receipts, reservations, transfers or counts. Capture/review/cancel does not set it. A positive intake at maximum H rejects the entire action, not just one overflowing placement. A zero-count post does change the real freshness/control values; it cannot be optimized into an unchanged H-only update.

Reservations are immutable identities after confirmation. Create one complete active record per accepted SO allocation with quantity, source IDs, balance tuple and confirmationOperationId. Consumption/release predicates include trusted workspace, reservation ID, exact source/order/line/allocation/balance/quantity, active status and current reservation revision. Update to consumed/released with matching terminal ActionStamp and revision+1. Never decrement arbitrary reservations until a numeric total happens to fit.

## 9. Purchase transitions and partial receiving

### 9.1 Draft admission, issue, cancellation and closure

PO create/complete Draft replacement is a non-keyed transaction. Validate required supplier/product/warehouse selections and currency, preserve allowed retained snapshots, assign new line identities only where 30 permits, and acquire all dependency/use controls. Saved Draft establishes product use and the monetary-data guard but no physical stock/expectation/lock. Issue requires Draft and the original revision, freezes the saved reviewed commercial/location facts, sets Issued/issued stamp and establishes the permanent currency lock. It creates no movement or receipt.

New purchase.cancel accepts only Draft/Issued with every received/closedRemainder still zero; retain whether issue occurred, add cancellation stamp and accepted identity, leave H/R unchanged. New purchase.close accepts only partiallyReceived with a positive received quantity and positive outstanding remainder; require saved normalized reason, set each closedRemainder to ordered-received, set Closed/closure and leave original quantities/costs intact. Both end expectation without physical effects. Source controls order issue/edit/cancel/close/receive races; cancellation is never a substitute for closing a partially received PO.

### 9.2 Atomic receipt

For a new purchase.receive:

1. Under shared admission, require eligible Issued/Partially Received source and original source revision; enforce the already locked currency and active in-scope supplier/products/warehouse/selected bins.
2. Validate every submitted source line once, positive received-now quantity and exact placement sum. At most 100 source lines/200 placements overall; bins unique per line and correct parent. Omitted lines receive nothing. Explicit BinSelect revision checks cannot be refreshed silently.
3. Read canonical cumulative PO progress. For each included line require receivedNow<=ordered-received-closedRemainder. On progress/revision conflict return 30's ReceiptContext/RevisionContext as applicable, never receive the old stale amount speculatively.
4. Preallocate one receipt and stable receipt line/placement identities. Resolve/make durable balances only for actual placements, check all H bounds and apply positive intake primitives. Preserve PO snapshot cost/product/warehouse on receipt.
5. Update every included PO received quantity together. New status is received only when every line is fully received; otherwise partiallyReceived. Freeze all original commercial fields. Source revision advances once regardless of placement count.
6. Insert one immutable receipt and one positive movement per placement. Movement source is receipt, sourceLineId its receipt line, contributionId its placement, leg=receipt/type=purchaseReceipt; reason/counterpart null. Commit accepted summary with receiptId and movement IDs.

Two distinct receipts reviewed at the same PO revision cannot both be accepted using that old revision, even if their arithmetic would fit. The loser refreshes/reviews before another genuine receipt. For PO100 with received60, a new 40 is legal; 41 is not. Receive versus close/cancel has one source ordering; no accepted state can simultaneously treat the same remainder as received and closed. Same accepted key returns its recorded receipt after later receipts/closure without adding quantity.

## 10. Sales allocation, picking, shipment and cancellation

### 10.1 Candidate safety and whole-order confirmation

SO Draft create/replacement is non-keyed and atomic like PO Draft, including currency/use/dependency controls and one required draftCreated/draftUpdated event per material source revision. A same-value save creates no event/revision. The saved shipping address may be null in Draft; confirmation requires the complete saved shipping snapshot. No current-master default or address replacement occurs during confirmation.

Confirmation preview is a bounded read-only snapshot. It uses active product/warehouse/bins, current available stock, canonical bin code ascending then bin ID, greedily taking min(unfilled,A) for each unique product line. It provides a complete ready plan or full shortage information without partial allocations/holds. Its absence of writes gives no stock guarantee.

A new sales.confirm repeats that computation **inside** the shared workspace boundary. Candidate discovery includes the full eligible source set, not only submitted bins or the first 200 candidates. Every writer that can add stock/bins or change eligibility also acquires the boundary; therefore a newly earlier eligible bin/stock row either participates in this recomputation or orders after the confirmation. This is the explicit predicate/phantom protection for allocation policy. Do not rely solely on CAS of the originally submitted balances.

Evaluate all source lines before applying effects. If insufficient anywhere, STOCK_SHORTAGE with authorized short-line context leaves the entire SO Draft and all H/R, reservations, events, lock and operation evidence unchanged. If sufficient but the full plan, selected bin revision or balance identity/freshness differs from the reviewed input, ALLOCATION_STALE; require new review. More than 200 required allocations is ALLOCATION_LIMIT, not shortage and not a reason to truncate or choose another bin policy. Request array order binds intent identity, but plan verification matches unique source-line/bin facts against the deterministic computation, without accepting duplicates or treating a different client order as extra stock.

For a ready matching plan, generate stable allocation/reservation IDs, reserve every complete quantity through checked balance primitives and create the matching active reservation rows. Set Confirmed/frozen allocations/confirmed stamp, set first-use/lock facts, append one confirmed event with reserve effect/full plan and insert accepted operation. No physical movement or shipment is created. Full multi-line failure rolls back every earlier tentative reservation.

### 10.2 Pick acknowledgement

sales.pick requires Confirmed, original revision and complete exact per-allocation quantities. Validate same-scope source/master relationships and the order's intact active reservations. Persist Picked/picked stamp and one picked event with full acknowledgements, reservationEffect=none; accepted operation result links that event. H/R, balance freshness and physical movement history remain unchanged. Do not test free A>=the already reserved order quantity: that would incorrectly exclude its own commitment. No partial pick state or prechecked header boolean is selected.

### 10.3 Full shipment

sales.ship requires Picked and original revision. Verify complete frozen destination, line/price/currency facts and every exact own active reservation against the accepted plan. Group quantities by affected balance; verify local invariants/current matching reservation sums, then apply H-=q/R-=q with the exact full source set. Transition all own reservations to consumed with the same ship operation stamp. No other order's reservation may be consumed, and low free availability caused by other orders is not itself a shipping shortage when this order's own commitments remain intact.

Create one full shipment with immutable source snapshots and optional plain-text trackingReference; set SO Shipped/shipmentId/shipped stamp. Append one negative movement per shipment allocation (source=shipment, sourceLineId=shipment line, contributionId=original allocation, leg=shipment/type=salesShipment) and one shipped event with consume/full allocation/shipment links. Enforce uq_shipments_order, operation and movement constraints in addition to source CAS. Required effect/record failure rolls everything back. No partial shipment, new picking allocation, tracking provider call or post-ship edit is added.

### 10.4 Pre-shipment cancellation

Draft cancellation has no reservations to release, requires returnAcknowledgements=[] and creates a cancellation event with no reservation effect. Confirmed cancellation requires [] and releases the complete own active set. Picked cancellation requires the exact complete original-bin return checklist after the owner actually returns goods; retain those acknowledgements in cancellation/event. Both release R only, leaving H unchanged. There is no positive return movement because picking never deducted stock.

Missing reservation/quantity/source relations fail safely rather than releasing an approximate total. A verified cleanup cancellation may retain same-scope archived source references as document 19 permits; do not use that exception for new confirmation/shipment or replace absent identities. Shipped/Cancelled reject new cancellation. Ship versus cancel and pick versus cancel share original source revision/status and controls: one valid state wins, never a mixture of released/consumed reservations or missing goods. Software acceptance does not coordinate concurrent human handling; discrepancies require honest physical/source investigation under 36, not an invented reversal.

## 11. Transfer dispatch and full receipt

Transfer Draft create/complete replacement is non-keyed, current Pro and original revision protected. Check distinct active same-workspace warehouses, selected source bins, complete source allocation sums, at most 100 distinct product lines/200 source allocations, master selections and unit-use/dependency controls. A Draft may plan above current A without reserving units. Draft and In Transit both count as unfinished; every new transfer mutation, including cancel, participates in planControlRevision and requires current Pro.

For transfer.dispatch, require Draft/original revision and full saved source plan. Recheck current Pro, active products/warehouses/bins and each actual source balance with A>=its full grouped dispatch. Resolve Draft null balance IDs only to the real eligible tuple; no substitute bin/allocation or stock creation. Apply negative H changes leaving R unchanged; populate accepted real balance IDs, freeze source facts, set In Transit/dispatch stamp and currency lock if needed. Append one negative movement per source allocation with source=transfer, sourceLineId=transfer line, contributionId=source allocation, leg=dispatch/type=transferDispatch, counterpart=destination warehouse. Insert accepted operation atomically.

For transfer.receive, require In Transit/original revision, current Pro, intact dispatch facts and full destination input. Each dispatched source line appears exactly once; destination placements sum to its entire quantity, bins belong to active fixed destination, maximum 200 placements overall. Recheck BinSelect revisions and all range/relationship constraints. Preallocate destination placement IDs, resolve/create destination balances and apply positive intake. Save all placements, Received/receipt stamp and accepted operation; append positive movements with the same transfer source/line, destination contribution, leg=transferReceipt/type=transferReceipt, counterpart=source warehouse. No separate PO receipt or sales shipment is created.

At a coherent point for an otherwise isolated transfer product contribution, source decrease plus destination increase plus unresolved transit equals zero change in owned units: dispatched q is wholly transit until Received, then destination holds q and transit is zero. Dispatch and receipt are separate accepted transactions; transit is a derivation of the source state, never an independently patched counter. Neither warehouse can spend transit. Destination placement may differ from source allocation count but line totals conserve exactly.

Draft-only transfer.cancel commits no stock movement and ends unfinished status under the plan boundary. In Transit has no cancel/delete/reverse/write-off path. Partial or damaged actual arrival cannot be falsely submitted as full receipt. Same-key replay for either accepted leg uses its recorded result even after source completion/downgrade; a genuinely new mutation on Starter is denied. Multiple-warehouse and unfinished-work downgrade blockers remain independent checks, including the labeled anomaly-policy fixture in 24.

## 12. Stock-count capture, freshness and posting

### 12.1 Capture and explicit recount

Count creation is an explicit non-keyed write transaction. Validate one active fixed warehouse/bin, 1-100 selected distinct active products and their selected revisions. Set monotonic product use, ensure each real balance identity and acquire its control boundary. Capture a single coherent H/R/revision baseline across all lines; store the same initialSnapshot/snapshot and initial/current capture time, generation=1, counted/variance=null, Draft and no review/post/cancel. Commit zero materialization/count/dependency facts together. A GET-derived zero or failed query cannot be its baseline.

Entry/reason PATCH validates the original source revision and complete fixed line identity set when entries is supplied. Null counted remains unentered; explicit zero is valid. Calculate variance=counted-snapshot.H exactly or null. A material edit invalidates Reviewed to Draft with review=null; it never updates balance snapshots or H/R, and does not need to pretend an old physical observation is current. Same-value fresh save has no source edit; a stale baseline still conflicts.

Explicit recount accepts Draft/Reviewed at original revision under the shared boundary. Fence fixed masters/balance controls, capture all current real balance snapshots coherently, increment source revision and snapshotGeneration, set capturedAt, clear every counted/variance and active review, return Draft; preserve initialSnapshot/initialCapturedAt and fixed scope/line IDs. Reason may remain Draft input for deliberate reconsideration. Do not change balance freshness/H/R/firstUse. No automatic recount, retained old counts or new product scope is hidden in a stale failure path.

### 12.2 Review and reservation floor

Review consumes saved complete Draft entries and original revision. Under source/master/workspace and balance-control boundaries, require exact stored snapshot identity/revision/H/R for every line, not only numeric equality; reject stale with COUNT_STALE. On success set Reviewed with a ReviewStamp whose generation equals snapshotGeneration and reviewedRevision equals the **new** source revision in that same update. No H/R/freshness/movement or permanent lock effect occurs. A reviewed nonzero variance may still lack reason or be below reservations; it is visibly not postable until a legitimate new saved/reviewed intent exists.

For post eligibility, counted>=current R for every line. Query all affected active reservations/orders under the same observation to provide 30's safe blockers/counts and paged floor read. Never clamp counted to R or silently release commitments. A later reservation change, including release, advances balance freshness: the old review then requires explicit recount/re-entry/review, even if it would now pass the floor. Away-and-back H/R is stale for the same reason.

### 12.3 New count.post

1. Reconcile original accepted key first. For new work, require Reviewed, original expectedRevision, exact snapshotGeneration and saved ReviewStamp binding. Require current eligible fixed masters and reason if any line variance!=0.
2. Reload every real balance and active commitment context under the boundary. Validate stored initial/current identity, snapshot revision/H/R, complete counted/variance arithmetic, generation/review and all floors. Evaluate all lines; any stale/floor/integrity failure aborts the entire count.
3. Apply H=counted, leave R unchanged, and advance balance revision/controlRevision for **every** line with exact baseline CAS. Set firstUse if null. A zero variance line has a genuine changed revision, not a no-op H assignment.
4. For each nonzero line insert one signed movement with source=stockCount, sourceLineId=contributionId=count line, leg=adjustment/type=countAdjustment and saved count reason. Zero lines create no movement. A mixed positive/negative count retains both contributions regardless of numeric net.
5. Set Posted/post stamp, advance source revision once, retain complete original/final snapshots/review/generation and enforce `source.revision=review.reviewedRevision+1`. Establish currency lock if absent, and insert accepted count operation/result, including movementIds=[] for an all-zero count.

Two overlapping counts may exist; no physical stock freeze is selected. One accepted post advances shared freshness, making the other's original snapshot stale, including when the winner has zero variance. An overlapping receipt/reserve/release/count follows the same ordering. A count that wins before a receipt is a valid earlier observation; a receipt that wins first prevents the stale count from overwriting it. Never add an old variance to new H.

Unposted count cancellation is non-keyed, Draft/Reviewed plus original revision. Set Cancelled/cancel provenance with no active posting eligibility, retain 29's permitted historical review context and fixed facts, and end open dependencies under master/balance controls. No H/R/freshness/movement/lock changes or balance deletion. Posted/Cancelled are terminal; corrections require a new actual count, not editing accepted history.

## 13. Guarded opening stock and repeatable seed effects

Opening is a trusted operator/seed action only. Validate explicit authorized target/manifest, frozen identities and positive quantities before entering the same runner. Its prospective self-source ID is bound to that trusted manifest; a new opening does not require its not-yet-created operation record to exist. Zero initial stock contributes no opening line; an all-zero setup creates no posting, movement or lock. No startup, install, normal GET, sample visit or owner provisioning runs it implicitly.

For new opening, acquire workspace/currency/master controls and resolve each real balance. Require H=0, R=0, firstUse=null, no accepted physical/commitment/completed-count history and no open conflicting count/allocation/dependency for that tuple. A cancelled capture with only a never-used zero is not by itself a physical contribution, but inspect retained history/dependencies rather than treating any zero as virgin. Check the documented source/history predicates under the shared boundary; a concurrent capture/receipt/reference writer cannot bypass it. Ordinary prior stock use returning to zero never restores opening eligibility.

Apply each positive quantity through checked intake, set firstUse for opening, and form 29's typed OpeningSource in this accepted operation with recorded product/location/balance snapshots. Each movement references source=opening with this operation ID/reference, sourceLineId=contributionId=opening line, leg/type=opening and required reason. Source evidence, all effects, lock and accepted identity commit together. An intermediate failure leaves no partial stock, use fact, key or lock from that posting.

Normal seed reruns reconcile original stable accepted identity before today's first-use/master/stock checks. An altered manifest with the same action/key conflicts; a fresh key cannot open an already-used balance. Seed identity indexes prevent duplicate source/master records independently of operation keys. Document 32 must retain the original execution descriptors needed for exact replay; reconstructing a changed input from current revisions is not replay. If one seed consists of several explicit bounded postings, each is atomic separately; the whole seed is not claimed atomic. Preserve user edits/private owner credentials and keep explicit destructive reset outside this normal protocol.

## 14. Master, currency, plan and access races

### 14.1 Selection, archive and historical snapshots

Every new/retained dependency admission and removal acquires the applicable master eligibility increments under the workspace boundary. Explicit new select validates its reviewed current public revision and address/bin parent; a winning metadata edit yields MASTER_CHANGED instead of implicit reselection. Retain mode preserves already saved snapshots while rechecking current owning lifecycle/unit rules; later name/address/default changes do not reprice/rewrite a saved source. Product unit edit requires unitLocked=false under the product control; first reference setting true and unit edit cannot win independently.

Archive is a non-keyed revision-protected transaction. Read all applicable predicates across the whole authorized scope after controls, not filtered UI pages. Fail closed on relationship/reservation inconsistencies. Use these exact nonterminal families:

| Source | Nonterminal / dependency states | Terminal history retained |
| --- | --- | --- |
| PO | draft, issued, partiallyReceived | received, cancelled, closed |
| SO | draft, confirmed, picked, plus active matching reservations | shipped, cancelled with consumed/released reservations |
| Transfer | draft, inTransit, for both warehouses/product/source bin as actually referenced | received, cancelled |
| Count | draft, reviewed for fixed product/bin/warehouse | posted, cancelled |

Product archive also requires every H/R zero, no unmatched active reservation, positive incoming or unresolved transit. Supplier archive checks related nonterminal PO; customer archive checks nonterminal SO/active commitments. Bin archive checks all physical/commitment rows and **direct** saved bin references/open counts; an unallocated warehouse-level PO or transfer destination does not name every bin. Warehouse archive additionally requires all child bins legitimately archived and no nonterminal dependency anywhere beneath it. Zero A with nonzero H/R blocks. Terminal history/zero balances alone do not block. Archive never cascades deletion, frees codes, resets use/freshness or fabricates resolution stock actions.

A competing dependency accepted first makes archive see its blocker; archive accepted first makes new dependency fail eligibility. If both read preflight eligibility before admission, that preflight is discarded under the real boundary. Same-value fresh archive of an already archived eligible identity returns changed=false as 30 specifies; it does not reactivate history.

### 14.2 Currency and first posting

An effective different currency requires original workspace settings revision, no currencyLock and no persisted currency-bearing products/PO/SO, including zero-valued, archived, cancelled and Draft records. Increment currencyControlRevision before querying canonical existence/counts. No counters, numeric-value heuristic or UI preview grants eligibility. If blocked, all submitted settings/name/timezone changes roll back together with control changes; return 30's typed currency blockers.

Product monetary admission and PO/SO Draft saves acquire the same control and compare their supplied Currency with the authoritative workspace. If currency change wins, stale old-currency admission fails without saving values under the new currency. If data admission wins, the effective currency edit fails with data blockers. Use exact paired code/minorUnit metadata; no conversion/repricing/reset is introduced.

PO issue, SO confirmation, opening, transfer dispatch and count post (including zero variance) establish the first permanent currencyLock if null, in that same accepted transaction. Use trusted source/operation/actor/time, preserve an existing lock unchanged and never replace its first provenance. Receipt/shipment/transfer receipt require a consistent already locked predecessor context; a missing impossible lock is DATA_INTEGRITY, not permission to choose/repair currency. Cancel, close, archive, plan change and zero stock do not unlock. A failed posting creates no new lock. Currency lock does not advance settings revision as if the owner edited name/timezone; 29's separate currency control/lock fields convey it.

### 14.3 Plan and canonical usage

Under planControlRevision, count canonical active warehouses and canonical Draft/In Transit transfers. Starter cap=1, Pro cap=3; empty active warehouses consume capacity, archived/bins/history do not. Two final-slot creates cannot both be admitted: the later transaction sees updated usage/plan and returns PLAN_LIMIT, not an extra warehouse. Warehouse archive updates status and releases capacity atomically while preserving all archival guards.

Every genuinely new transfer mutation requires current Pro, including Draft cancellation. Effective Pro-to-Starter requires exactly one active warehouse and zero unfinished transfers, with all blocker categories/counts reported. Zero is not a valid downgrade shortcut. PlanInput compares original planRevision, not workspace settings revision. A material plan change increments only the proper public planRevision/lastPlanChange plus its internal controls; a fresh current-target no-op changes no plan provenance. Away-and-back plan changes still invalidate the reviewed revision.

Valid unfinished transfers normally require two active warehouses; both downgrade blockers coexist. Exercise the independent unfinished-only policy check using 24's explicitly labeled anomaly/policy fixture, never by illegally archiving an unfinished transfer warehouse. Ending unfinished work does not bypass the later legitimate warehouse-archive requirement. Starter anomalies remain readable/diagnosable, not silently repaired/upgraded or granted new transfer writes. Accepted original-key history remains recoverable after a legal downgrade before new-action gates.

CSV is a protected Pro read preparation, not a stock transaction. Check Pro on admission and freshly revalidate current session/workspace/Pro at the final pre-header checkpoint after encoding/releasing its snapshot under 23/30. A downgrade visible before that checkpoint discards output; an already admitted file may complete. No stock/plan locks are held for browser transfer; public demo CSV is denied independently of sample Pro.

### 14.4 Access linearization and session limits

Before every new body attempt, verify the authoritative HTTP session and its absolute expiry/CSRF context under 12/13, then check current user/workspace eligibility through the transaction fences. A controlled disable/credential/membership change uses the same user conflict target and authVersion; it either orders before admission and denies it or orders after that transaction. Workspace disable uses its corresponding boundary. Actor/plan is never trusted from an old session DTO or client ID.

HTTP session storage remains 29's adapter-owned schema. This protocol does not add business revision/claim fields there or treat connect-mongo writes as part of a stock transaction. Logout cannot undo an already admitted/committed stock action, as 12 specifies. Session regeneration/destruction, resave/touch race prevention and preventing old-session resurrection remain actual 12/35 verification obligations; admitting a later new request on a destroyed session is forbidden. Reauthentication establishes current access but never automatically replays a business intent.

## 15. Retry, conflict and outcome classification

### 15.1 Distinguish body retry from commit retry

Use structured driver error labels/codes and index names, not message substring guesses. The [MongoDB driver transaction protocol](https://www.mongodb.com/docs/manual/core/transactions-in-applications/) distinguishes a whole-transaction retry for TransientTransactionError from a commit retry for UnknownTransactionCommitResult. Individual transaction writes are not made safely independent by retryWrites. The [Node.js Core API guide](https://www.mongodb.com/docs/drivers/node/current/crud/transactions/transaction-core/) leaves explicit error handling to the application.

| Observation | Required handling |
| --- | --- |
| Domain/schema/revision/shortage/floor/plan denial before commit | Abort tentative work; return its typed 30 problem. No automatic owner-decision retry. |
| TransientTransactionError before commit, definite aborted transaction | Abort/clean up; within limits start a new snapshot/body with identical frozen input/key/IDs, fresh authoritative reads and all controls again. |
| Commit response definitively aborts with retryable transaction classification, no prior unresolved commit | Whole-body retry only if budget/attempt count permits; preserve original reviewed baseline. |
| UnknownTransactionCommitResult or transport loss after possible commit dispatch | Keep the same session/transaction; retry commit only within bounds or query authoritative accepted evidence. Do not rerun body in this exchange. |
| Ambiguous commit followed by a non-success error | Preserve uncertainty unless the locked driver/server protocol establishes definitive abort; a generic NoSuchTransaction/timeout cleanup message alone is insufficient proof after ambiguity. Conservatively do not restart body in this exchange. |
| Majority commit acknowledged | Acceptance is known. Failed response delivery/DTO refresh/diagnostic logging cannot change it; recover via recorded accepted summary. |
| Retry/body/deadline exhausted before any commit could be sent | Stop new work and abort; definite no-new-effect for this attempt, using 503 SERVICE_UNAVAILABLE or appropriate known failure. |
| Budget exhausted after commit may have been sent, evidence lookup inconclusive | Return 503 SERVICE_UNAVAILABLE with attemptOutcome=unknown if response remains possible; client treats transport loss the same way. Never synthesize acceptance or no-effect. |

If both labels appear, ambiguous-commit handling takes precedence once commit may be in flight. No fresh body starts on the mere absence of an operation result. Do not retry transaction-too-large/cache, invalid schema, unsupported topology or repeated permanent constraint failures indefinitely. Snapshot-history/read deadline failures require a new bounded observation or unavailable response, not continued partial data. Log only safe correlation/action/outcome/attempt timing; never raw session, key, digest, contact payload or driver command dumps.

The selected loop caps application retries even where general driver examples repeat until success/different error. On early definite abort it may return a definite current-attempt failure; on unresolved commit it returns unknown instead of making a false claim. Any driver-internal retry/timeout behavior that escapes these deadlines is a qualification failure to fix in 34/35, not permission to expose success without evidence.

### 15.2 Unique conflicts and guarded zero matches

| Installed constraint / conflict | Translation after abort and fresh authorized reconciliation |
| --- | --- |
| uq_operations_action_key | Fresh majority accepted read by exact workspace/action/key. Matching source/version/digest returns replay; conflicting intent KEY_REUSE; absent/unavailable evidence remains unresolved if another commit may exist. No in-transaction continuation after duplicate-key error. |
| uq_operations_single_source_action | Original matching key still replays; otherwise existing accepted source-action means ALREADY_POSTED/StateContext, with no new alias/result/key or second effect. |
| uq_balances_tuple | Abort; bounded fresh body retry reads canonical row. Repeated conflict under the shared gate suggests bypass/integrity failure, not a reason to overwrite/reset it. |
| Reservation, shipment, receipt-operation, event or movement effect uniqueness | Reconcile original accepted key/source first. Existing effect without coherent accepted/source evidence is DATA_INTEGRITY/unknown investigation; never skip duplicate effect rows and commit the remainder. |
| Master canonical code/SKU uniqueness | DUPLICATE_IDENTITY with safe same-workspace target, not a stock replay. Global owner/email provisioning conflicts cannot reveal a foreign binding. |
| Conditional source/balance/reservation/control update matches zero | Abort all work. Fresh attempt may diagnose original revision/state, shortage, stale allocation/count, floor, plan or integrity failure. Do not replace old revisions, release another reservation or bypass the condition. |

Do not assume an upsert duplicate is automatically retried by the server/driver; explicit duplicate handling is required. Reconciliation uses a new read context after abort because the failed transaction's snapshot may not see the winning evidence. If no budget remains, return an honest classified failure/unresolved result, not a partially filled response. Never classify every E11000 as KEY_REUSE; identify the installed named index/validated key pattern safely.

### 15.3 What attemptOutcome proves

Use 30's exact notAdmitted/rolledBack/unknown/notApplicable enum. `notAdmitted` and `rolledBack` describe this HTTP attempt only; neither settles an earlier timed-out request or another request using the key. A definitively aborted body with no possible commit has no new effects even if abort cleanup communication fails; distinguish that causal fact from an abort issued after uncertain commit. Reads use notApplicable. Maintain explicit runner state such as commitNotSent/commitMayBeSent/commitAcknowledged internally so exception translation cannot invent a rollback.

One accepted operation and all its effects survive restart through MongoDB storage. There is no claim expiry that turns old stock intent into fresh work. A restored database is a separate operational hazard: restoring a snapshot that omits previously acknowledged postings can invalidate client expectations. Document 36 must stop writes, reconcile coherent backup scope and accepted-result/marker expectations and handle session invalidation before reopening; do not blindly accept stale client keys against a rewound database.

## 16. Authorized reads, recovery and client coordination

### 16.1 Coherent read observations

For a composite response, use one bounded primary snapshot for rows, total counts, grouped full-matching summaries, source context and timezone. When multiple queries are required, one explicit read-only snapshot transaction with majority commit and the same session supplies that observation; it performs no business/control writes. Single-query aggregates must provide the same scoped predicates and checked numeric handling. Do not label observedAt as a commit token or hold a transaction across pages/owner review. A later page, refetch or export has its own observation under 23/30.

Private reads resolve current authoritative session/user/workspace access under 12/13; scope every linked join. Read admission may order before an overlapping eligibility change and cannot recall already disclosed data. A failed required query is unavailable, never a zero count, safe-to-archive proof or partial successful report. Derive known zeros without insertion; low stock compares full active product/warehouse A<=threshold before bin narrowing. Report quantity groups/full-match metadata and CSV output remain 23/30's exact bounded projections.

Accepted lookup must use primary majority evidence, current authorized source binding and 30's exact protected POST body; never query a secondary/cache or expose keys in query strings. If multiple authority/source/evidence reads are composed, use the same bounded snapshot observation. [MongoDB majority read concern](https://www.mongodb.com/docs/manual/reference/read-concern-majority/) describes durable majority-visible reads; it does not turn a missing record into proof that a concurrent commit cannot complete.

### 16.2 Recovery decision table

| Current-authorized observation | Client/server conclusion and next action |
| --- | --- |
| Accepted summary with matching key/source, or known successful original result | Record acceptance once, retire matching unresolved intent, refresh current source/inventory separately. Never rerun physical procedure or post because refresh failed. |
| Key bound to another source/meaningful payload | KEY_REUSE; reveal no stored payload/digest. Retain any separately unknown original intent for its own reconciliation. |
| No accepted evidence visible | 30 LookupResult unresolved with terminal=false. Keep uncertainty; never return terminal no-effect based on absence/time. |
| Current 401/403, stale source, missing key/result or read outage | Stop unauthorized/unavailable recovery and re-resolve access as appropriate; no conclusion about original commit. |
| Original exact in-memory payload/key remains, owner explicitly chooses allowed replay | Dispatch same frozen intent/key after current security validation; server shared boundary/accepted checks prevent duplicate effects even if the original is still completing. No new key or revised body masquerading as retry. |
| Payload was lost but minimal marker survives reload | Read-only lookup/current source/history/operator investigation. Do not reconstruct allocations, reasons, returns or quantities from today's form/source. |
| Non-keyed create/edit/review/plan/archive response lost | Inspect authoritative canonical identity/state/revision/provenance; deliberate next action only after review. Do not fabricate stock-ledger identity or assume equal values identify the lost create. |

After an unknown original attempt, even a later syntactically invalid same-key request with notAdmitted proves only its own rejection. The unresolved original marker remains. A caller cannot infer no-effect from source revision, terminal state or equal current H because independent actions may have advanced/returned values. Accepted result/source lookup is evidence, not permission to modify immutable history.

### 16.3 Minimal marker and UI obligations

Use exactly 30's `stockroom.operations.v1` sessionStorage marker shape/bounds: version, principalId, workspaceId, action, sourceId, operationKey, submittedAt and nullable operationId; maximum 20 unresolved entries/2KiB each. Every public K action, including issue/pick/cancel/close and zero count post, writes/validates its minimal marker **before** dispatch. No raw input, count/receipt amounts, addresses, reasons, DTOs, password/session/CSRF or digest enters it. Storage unavailable/full blocks new required dispatch, not safe existing-result inspection.

Ordinary UI disables repeated action while pending, never optimistically changes authoritative H/R/status and keeps a frozen in-memory intent separate from edits. TanStack mutations do not automatically retry or queue offline/reconnect work. Recovery performs 30's at most four read-only inspections after 1/2/4/8 seconds, respecting Retry-After and stopping for access/unavailability; exhaustion remains unresolved. Deliberate recheck is a new bounded inspection. Safe explicit same-key replay is not automatic transaction-body retry from the browser.

Advance/validate captured access epochs for every response/cache write/toast/navigation under 07/13. Retire private forms/caches/tokens on logout/demo transitions while keeping only hidden correctly scoped markers; owner cookies never elevate demo. Reauthenticate/resolve matching principal/workspace before revealing/reconciling its markers. Known acceptance with a late retired response cannot repopulate a new scope. Public demo has no mutation marker, operation lookup or CSV proxy.

Persistent uncertainty goes to 36's controlled investigation: establish current authorization, quiesce relevant new writes when necessary, inspect coherent source/operation/movement/reservation evidence and real in-flight/commit state, and record an authorized resolution with its limits. This document supplies no unproved time-based no-effect procedure, generic force-unlock endpoint or direct balance repair. If evidence cannot settle it, retain unresolved rather than guess a replacement posting.

## 17. Verification matrix and independent oracles

All runtime checks below are **NOT RUN** by this authoring task. Later implementation must record actual results, revision/environment/commands, expected/actual assertions and limitations under [34](34_Testing_Strategy_and_Test_Data.md), [37](37_Requirements_Traceability_Matrix.md) and the planned evidence conventions. Use isolated synthetic databases/workspaces; no destructive setup against private/deployed data. Tests must observe raw BSON/installed metadata and independent arithmetic, not merely call the service's own total helper twice.

| Check | Coverage | Required observable result |
| --- | --- | --- |
| V31-01 Atomic fault boundary | BR-021; NFR-005; AS-002 through AS-008 | Inject failure after first balance, reservation, source, movement/event and operation insert, and before commit. Every definite abort leaves no partial quantities/source/evidence/lock/control use from that attempt. |
| V31-02 Last available unit | BR-009, BR-022; AS-003 | Overlapping distinct SO confirmations each want the last unit. Exactly one reserves; loser remains Draft with actionable shortage/stale outcome. Same fixture versus transfer dispatch cannot double-spend. |
| V31-03 Candidate phantom/policy | BR-022; AS-003; Q-001 | Pause confirmation admission while an earlier-code bin is created/stocked or existing candidate stock changes. One valid ordering; new plan is recomputed, never silently accepted from submitted bins only. |
| V31-04 Receipt and terminal source races | BR-007, BR-008; AS-002 | Concurrent old-revision receipts, receipt versus close/cancel and issue versus edit have one valid source ordering; cumulative received never exceeds ordered, no received/closed double use. |
| V31-05 Key and source uniqueness | BR-023, BR-025; AS-005 | Identical same-key overlap/restart/replay yields one accepted operation/effect set; changed source/amount/revision/order/reason key reuse conflicts. Fresh key cannot repeat protected source action, including zero count. Genuine successive PO receipts remain allowed. |
| V31-06 Commit ambiguity | BR-023; AS-005; NFR-016 | Suppress response after majority commit, inject UnknownTransactionCommitResult/network loss and delay evidence visibility. Commit-only retry uses same transaction; body is not rerun on ambiguity. Inconclusive lookup remains unresolved; accepted refresh failure remains accepted. |
| V31-07 Ship/pick/cancel | BR-010 through BR-012; AS-004, AS-006 | Only exact own active reservations consume/release; one terminal action wins. Picked cancellation needs full original-bin acknowledgement. No physical pick/return movement or partial shipment. |
| V31-08 Transfer conservation | BR-013, BR-014; AS-007 | Full dispatch negative effects plus transit, full receipt positive effects exactly once. Partial/foreign/archived input rejects atomically; no transit spending or post-dispatch cancel. |
| V31-09 Durable first row/opening | BR-018, BR-025; FR-INV-004; AS-016 | Competing opening/capture/intake has one canonical balance identity. Replay original opening after later use does not add stock. Fresh-key reopening after zero rejects; all-zero manifest creates no operation/lock/movement. |
| V31-10 Count freshness/floor | BR-015 through BR-017; AS-008 | Reserved-only and away-and-back changes are stale; explicit recount clears all entries/generation review. Multi-line floor/stale failure rolls back all. Zero post genuinely advances freshness and stales overlapping counts without movement. |
| V31-11 Archive/use predicates | BR-020, BR-024; AS-009 | Unit edit versus first reference, parent archive versus child creation, stock/reference versus archive, and removal versus archive order through real controls; no active orphan, hidden stock or reset identity. |
| V31-12 Currency/plan predicates | BR-005, BR-026, BR-027; AS-011, AS-012, AS-015 | Effective currency versus data/first-posting; final warehouse slot versus create/plan; transfer work versus downgrade. Correct exact-one/all-category blockers, lock provenance and no partial save. |
| V31-13 Authorization/demo | NFR-001 through NFR-003; AS-010, AS-014 | All secondary references/session versions/CSRF/current eligibility enforced, direct demo writes/results/CSV denied, operator bypass not exposed. Later auth failure does not erase unknown original outcome. |
| V31-14 Snapshot/read/export | NFR-010, NFR-017; AS-013 | Inject posting between internal reads: one response remains coherent; separate pages/export are new observations. Matching 26-row export includes all 26, independent of page; final Pro checkpoint and encoding/partial-output rules hold. |
| V31-15 Numeric/canonical limits | BR-003, BR-004; NFR-004 | Exact Long/BigInt/minor/bounds, zero/blank, revision exhaustion, BSON/response caps and golden canonical bytes/digests; reject duplicate JSON members, reordered changed intent and wrong types safely. |
| V31-16 Recovery/browser lifecycle | NFR-007, NFR-008; AS-017 | Marker unavailable/full, lost payload, reload/relogin/demo, late old-epoch responses and four bounded lookups remain safe. No new-key guess, persisted private payload or automatic mutation queue. |
| V31-17 Host/restart/restore | NFR-012, NFR-015 through NFR-018; AS-016, AS-018 | Installed constraints/validators, actual deadlines/driver retry limits, idempotent seeds, restart persistence and coherent restore qualification; multi-member failover evidence distinguished from single-member local tests. |

For overlap tests use synchronization barriers **before** fence acquisition or pause the first transaction while the competitor attempts admission. Do not wait for two transactions to reach an internal stage that the workspace gate correctly serializes; that creates a test deadlock or accidentally converts a race into sequential calls. Assert both requests overlapped, the observed retry/denial ordering and the invariant from independent final reads. No expectation that both may read stock inside the fenced mutation is required.

Independent physical/commitment oracle at one snapshot: group all immutable movement deltas by workspace/product/bin and compare to every stored H (including zeros); group all active matching reservations and compare to R, verifying source/allocation states/quantities. Verify PO received totals against immutable receipt placements; shipped source/reservations against its one shipment; transfers' exact negative/positive legs plus transit; count original/final generations/floors and per-line signed effects; operation result IDs/stamps/source/effect uniqueness. Absent rows with zero contributions are legitimate; nonzero orphan contributions/reservations are not. Never calculate these from paginated UI rows.

Retain document 17's proposal oracle as a separate fixture with no opening: PO100, receipt60, reserve30, pick/ship30, close40, count29. Final H=29/R=0/A=29/openPO=0 and exactly three physical contributions: +60 receipt, -30 shipment, -1 count. Separate tests cover opening, multiple bins, shortage rollback, cancellation, transit, all-zero count and same-key replay; do not change the oracle to accommodate an implementation error.

Use Vitest for pure canonical/state/arithmetic policy, Supertest for real protected API behavior and Playwright for explicit review/recovery/cache/download flows. Replica-set integration exercises real transactions, indices, contention and injected faults. A local single-member set cannot simulate a successful election; use an isolated multi-member test deployment for step-down/majority recovery evidence if that guarantee is claimed. Keep external mocks and actual database outcomes clearly distinguished.

## 18. Implementation ownership and handoff

Source coordinators in purchasing/sales/transfers/counts own action lifecycle; inventory owns checked balance/reservation/movement primitives and operation-evidence collaboration. Workspace/auth/master modules expose narrow control collaborators with the same caller session. Follow 04's existing infrastructure/common transaction locations and module public interfaces; inspect eventual code before selecting helper filenames. Do not centralize every domain rule into a transaction utility or duplicate canonical models/controllers.

The planned [P00-S02 contract baseline](Implementation/Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md) and [P01-S02 replica-set/test foundation](Implementation/Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) establish the runner/constraint qualification dependency. Domain sprints consume it rather than postpone consistency until final integration. Documents 32/34/35/36 must preserve the same seed/driver/host/recovery assumptions; 37 binds real task/check IDs and evidence without treating V31 check definitions as passed tests or competing sprint tasks.

| Existing question | Fixed by this document | Remaining owning work |
| --- | --- | --- |
| Q-001 | Whole-warehouse candidate recomputation, real phantom boundary, exact reviewed allocation and all-or-none reservation. | Implement finite queries/guards and independent candidate/last-unit tests; measure representative candidate workload in 34/35. |
| Q-002, Q-003 | Stock/source conservation, primary coherent snapshots, genuine controls and exact arithmetic; no duplicate persisted totals. | Actual query plans/dataset volumes/aggregate conversions and report/CSV qualification in 32/34/35. |
| Q-004 | Effective currency/data/first-posting ordering, zero-count lock, precise frozen monetary context and permanent provenance. | Implement shared exact converters/controls and race evidence; no currency migration/reset implied. |
| Q-005 | Durable first rows, scope/review/recount/post ordering, freshness/floors and genuine all-zero post writes. | Implement source/balance validators and real overlapping-count/receipt/reservation tests. |
| Q-006 | Canonical intent V1, scoped accepted identity, source/effect constraints, bounded body/commit distinction and honest unknown recovery. | Golden byte/digest fixtures, actual driver fault behavior, result/marker browser verification and controlled operator investigation under 34/36. |
| Q-007 through Q-009 | No public CSV, full archive dependencies, canonical plan usage/unfinished control and retained accepted history. | Implement explicit demo/private projections, all mutation participation and archive/plan/export race evidence. |
| Q-010 through Q-012 | Selected transaction/retry boundaries, safe session/seed interaction and measurable evidence obligations. | Actual driver/host/topology/limiter/session/seed/restore procedures, workload measurements and release evidence in 32-37. |

Technical sources above were reviewed on 2026-12-03. The pinned source supports the selected Mongoose version; current official MongoDB driver/server guides support protocol semantics, not a claim that a future host or uninstalled lockfile has been verified. Runtime assertions, golden fixtures and all V31 checks remain NOT RUN until implementation provides evidence.

Carry selected contracts and limitations into later requested seed/testing/operations documents and implementation records. This step creates only this file; existing specifications/index, application/configuration, databases and implementation records remain unchanged.

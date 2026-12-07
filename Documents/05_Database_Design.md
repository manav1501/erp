# 05 - Database Design

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and technical-source review: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/05_Database_Design.md`  
> Status: selected database architecture; no schemas, indexes, migrations, databases or verification evidence created.

## 1. Purpose, inputs and boundaries

This document defines Stockroom's database organization, collection ownership, relationships, embedding/reference strategy, consistency boundaries, index intentions and lifecycle approach. It turns the required operational workflows into a coherent persistence design without duplicating the exact model specification.

The requirements baseline is the [proposal](../Stockroom_ERP_Project_Proposal.md) and [02_Features_and_Requirements.md](02_Features_and_Requirements.md), supported by the [overview](01_Project_Overview.md). Technology versions remain owned by [03_Tech_Stack.md](03_Tech_Stack.md), source/module ownership by [04_Project_Structure.md](04_Project_Structure.md), and project guardrails by [AGENTS.md](../AGENTS.md).

This file selects the logical collection layout and persistence principles. [29_Data_Model_Spec.md](29_Data_Model_Spec.md) must define exact field names, BSON types, nullability, enums, ranges, snapshots, revisions, index declarations and validators. [30_API_Contract_Spec.md](30_API_Contract_Spec.md) owns DTOs and errors; [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md) owns executable transaction, conflict, retry and operation-key protocols. Those specifications must implement the guarantees here rather than replace them with incompatible behavior.

Source paths and collection names below are design selections, not observations of implemented models. Other linked documents are planned unless independently present. This request creates only `Documents/05_Database_Design.md`.

## 2. Persistence architecture and environments

| Concern | Selected architecture |
| --- | --- |
| Database family | MongoDB, using the MongoDB 8.0 server line selected in document 03. |
| Deployed persistence | MongoDB Atlas; actual tier, region, managed version, access configuration and available backup route belong in documents 35/36. |
| Server access | Mongoose through the owning backend module repositories. The selected MongoDB driver also supports connect-mongo integration. |
| Initial topology | Replica-set deployment; local development/integration uses the real replica-set setup selected in document 03. |
| Application database | One application database per environment, with workspace-scoped business collections. Exact database names and connection inputs belong in document 35. |
| Private/demo separation | Distinct workspace records and scoped documents; a second cluster is not required to enforce the application boundary. |
| Test isolation | Dedicated run-owned database/fixtures and explicit target checks; no reset against private or deployed data. |
| Operational state | Durable current balances/reservations and immutable physical movements, updated together by stock-posting services. |
| Browser access | Through the authorized API only. No database credentials or direct database access in the frontend. |

Replica-set transactions are required for multi-document posting. A standalone server, a mock database or a successful connection cannot establish the required atomicity and race behavior. Record the actual local server patch and Atlas-managed version during setup; do not change the stack or assume production characteristics from local tests. [MongoDB transaction considerations](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/).

Use a small modular data model aligned with access patterns. Embed bounded data read and changed with its parent; reference independently managed entities and growing histories. This follows MongoDB's access-oriented modeling approach. [MongoDB data modeling](https://www.mongodb.com/docs/manual/data-modeling/).

## 3. Collection inventory and canonical ownership

Use explicit plural snake_case collection names in Mongoose model configuration so naming does not depend on implicit pluralization. Each record type has one canonical module owner under `backend/src/modules/`, as selected in document 04.

| Logical collection | Module/adapter owner | Contents and persistence boundary |
| --- | --- | --- |
| `users` | `auth/` | Configured owner identity, password hash, status and workspace membership. No supplier/customer accounts or invitation system. |
| `workspaces` | `workspaces/` | Workspace profile, currency/timezone, current simulated plan/status and consistency-control state needed by posting/plan rules. |
| `products` | `products/` | Workspace catalog and product defaults/thresholds; referenced by operational lines and balances. |
| `suppliers` | `suppliers/` | Supplier business/contact records and addresses. |
| `customers` | `customers/` | Customer business/contact records and shipping addresses. |
| `warehouses` | `warehouses/` | Workspace warehouse records and active/archive state. |
| `bins` | `warehouses/` | Warehouse-owned storage locations, independently addressable by balances and operational allocations. |
| `purchase_orders` | `purchasing/` | Purchase header, bounded lines, lifecycle, ordered/received/closed progress and relevant snapshots. |
| `receipts` | `purchasing/` | Individual posted purchase receipts and their line-to-bin placements, linked to source PO lines. Multiple receipts per PO are allowed. |
| `sales_orders` | `sales/` | Customer order header, bounded lines, fulfillment warehouse, commercial snapshots and lifecycle/picking state. |
| `reservations` | `inventory/` | Durable allocations linking sales-order lines to product/bin quantities and their consumption/release state. |
| `shipments` | `sales/` | Full shipment record linked to its sales order, allocations and optional tracking reference. |
| `transfers` | `transfers/` | Source/destination warehouses, bounded lines/allocations, dispatch/receipt lifecycle and transit evidence. |
| `stock_counts` | `counts/` | Count scope, expected snapshot/revision, entered quantity, review and posted variance result. |
| `stock_balances` | `inventory/` | One durable current balance per workspace/product/bin, with quantities and a mutation revision. |
| `stock_movements` | `inventory/` | Append-only physical quantity changes, one affected bin/product contribution per movement, linked to the source posting. |
| `sales_order_events` | `sales/` | Append-only order timeline events, including reservation and release; separate from physical movements. |
| `posting_operations` | `inventory/`, consumed by operation coordinators | Durable stock-posting identity, payload identity and committed-result linkage for retries/reconciliation under document 31. |
| `sessions` | `infrastructure/sessions/` with connect-mongo | Adapter-managed login session data and expiration. This is not a business record collection or a stock transaction session. |

The additional support collections implement required timeline, idempotency and session behavior; they do not add user-facing modules. Exact support schemas and adapter collection configuration must be captured in document 29. A migration journal may be introduced by the chosen migration tooling when needed, with explicit ownership, rather than treating it as a new business entity.

The simulated current plan lives on `workspaces`; there is no payment ledger. In-transit quantities live with the transfer's committed state/allocations, not a second inventory balance collection or a fake warehouse. Dashboard and reports query canonical records rather than maintain independently editable stock totals.

Categories and units remain product attributes under the current requirements. Do not introduce separate category/unit administration collections, staff membership tables, serial/lot collections or accounting records without the owning specification and scope decision.

## 4. Relationships and document identity

The diagram describes principal business relationships; it is not an executable schema or a claim of database-enforced foreign keys. Session and posting-support internals are omitted for clarity.

```mermaid
erDiagram
    WORKSPACES ||--o| USERS : has_configured_owner
    WORKSPACES ||--o{ PRODUCTS : scopes
    WORKSPACES ||--o{ SUPPLIERS : scopes
    WORKSPACES ||--o{ CUSTOMERS : scopes
    WORKSPACES ||--o{ WAREHOUSES : scopes
    WAREHOUSES ||--o{ BINS : contains
    PRODUCTS ||--o{ STOCK_BALANCES : identifies
    BINS ||--o{ STOCK_BALANCES : locates
    SUPPLIERS ||--o{ PURCHASE_ORDERS : supplies
    WAREHOUSES ||--o{ PURCHASE_ORDERS : receives_for
    PURCHASE_ORDERS ||--o{ RECEIPTS : receives_in_parts
    CUSTOMERS ||--o{ SALES_ORDERS : orders
    WAREHOUSES ||--o{ SALES_ORDERS : fulfills
    SALES_ORDERS ||--o{ RESERVATIONS : commits
    BINS ||--o{ RESERVATIONS : allocates_from
    SALES_ORDERS ||--o| SHIPMENTS : ships_in_full
    SALES_ORDERS ||--o{ SALES_ORDER_EVENTS : records
    WAREHOUSES ||--o{ TRANSFERS : dispatches_from
    WAREHOUSES ||--o{ TRANSFERS : receives_into
    BINS ||--o{ STOCK_COUNTS : counted_in
    PRODUCTS ||--o{ STOCK_MOVEMENTS : changes
    BINS ||--o{ STOCK_MOVEMENTS : affects
```

All business records also carry their authorized workspace relationship, even where the diagram shows only a more specific parent. A supplier/customer is referenced by its applicable order; a receipt references the PO and stable source line identities; shipment/reservation records reference the sales order and its line identities. Transfer allocations distinguish source and destination bin roles.

Select MongoDB ObjectId identities for application documents and references, with their public string representation defined in document 30. Human SKU/bin/document identifiers and idempotency keys are separate concepts, not substitutes for internal record identity. Adapter-managed session IDs are opaque and follow the session adapter rather than the ObjectId convention.

Order/count/transfer lines need stable identities that survive draft editing and are retained in posted references. Document 29 must specify their representation and uniqueness validation within each parent. An array position is not a durable line identifier. An embedded-line identifier does not make that line independently queryable as a top-level document.

The owner membership belongs with the current user identity record; the sample workspace requires no public user account. The one-owner seat rule must be explicit in the identity model/provisioning constraints. It does not introduce an additional-user or self-service tenant-onboarding feature.

## 5. Embedding, references and historical snapshots

| Data | Storage approach | Reason and boundary |
| --- | --- | --- |
| Product, contact, warehouse and bin master records | Referenced documents | Independently managed identity/state and reusable relationships. |
| Order/receipt/shipment/transfer/count lines | Bounded embedded structures in their parent record | Keep one operational document coherent; exact allocation nesting and size limits belong in document 29. |
| Order prices, quantities and necessary descriptive/address snapshots | Embedded historical values alongside master references | Later master changes must not rewrite posted commercial/operational history. Freeze points belong in documents 18-20/29. |
| Current bin/product balances | Dedicated documents | Efficient guarded updates for competing stock operations. |
| Reservations | Dedicated documents | Trace commitments to source order lines/bins and identify blocking orders for counts. |
| Physical movements and sales timeline events | Separate append-only documents | Avoid growing an unbounded history array on a balance or order. |
| Accepted posting identity/result linkage | Dedicated support record plus stable source-document linkage | Retry/reconciliation must survive process restart and response loss. |

Do not embed all products in a workspace, all bins in a warehouse, or all receipts/movements in an order. Parent arrays must have documented bounds; exceeding them must fail validation rather than relying on eventual database-size errors. Document 29 must define limits before consumers assume arbitrarily large orders.

Keep reference identity and historical snapshots distinct. A product rename can affect current catalog views while an issued/posted line retains the required recorded values. A contact address edit must not silently change a preserved shipment/order address. Exact fields and freeze points remain owning-domain decisions, not an instruction to snapshot every master field.

## 6. Workspace scope, types and validation layers

### 6.1 Scope and linked-resource integrity

Every business read, update, delete/archive, aggregate and export must constrain the authorized workspace. Load a record by workspace plus identity; do not load by guessed identity and assume the caller owns it. Join/look-up stages and secondary reference fetches must preserve the same scope.

Validate both ownership and relationship: a receipt's bin is active in its receiving warehouse; a reservation uses the order's fulfillment warehouse; a transfer's warehouses are distinct and in the same workspace. ObjectId references and Mongoose population do not establish those guarantees. Private context comes from the server session; demo context is bound server-side to the sample workspace.

Sessions are adapter-managed security state, so do not force an invented workspace field into their storage schema. Session resolution must establish user/workspace access through the authentication service. Demo reads never acquire an owner session or an owner-capable database context.

### 6.2 Numeric and time representation

- Whole-unit stock quantities and nonnegative balances/reservations follow BR-001/BR-003. Movement deltas are signed physical effects, not negative balances.
- Money is integer minor units in one workspace base currency, with safe conversion/arithmetic and supported range checks. Document 29 must choose the precise BSON representation and document 30 its serialization; Mongoose's default number mapping is not an implicit money-design decision.
- Store event timestamps as UTC instants. Distinguish calendar dates from instants, and define report day boundaries using workspace timezone rules. Do not infer currency/timezone from the demo cities or subscription USD prices.
- Use explicit lifecycle/status values and appropriate mutation revisions. Exact enums, defaults, nullability, value ranges and version fields belong in document 29.

### 6.3 Layered enforcement

Zod validates request/DTO boundaries; Mongoose schemas validate persisted shapes; database validators/indexes enforce applicable storage constraints; services enforce relationships and lifecycle rules; conditional updates and transactions protect races. No layer substitutes for all the others. Database schema validation can constrain field types/ranges, but the application must still enforce cross-document access and business relationships. [MongoDB schema validation](https://www.mongodb.com/docs/manual/core/schema-validation/).

Mongoose's `unique` option describes an index, not a validation rule. Update validation also has operator limitations, including `$inc`. Do not rely on a schema minimum alone to prevent overselling through atomic increments: use guarded updates, checked arithmetic and the storage constraints specified in documents 29/31. Translate database duplicate-key conflicts into the documented application result rather than reporting success. [Mongoose validation guidance](https://mongoosejs.com/docs/validation.html).

## 7. Current stock, commitments and physical history

### 7.1 Canonical roles and reconciliation

| Record | Role |
| --- | --- |
| `stock_balances` | Transactionally maintained current quantities used for guarded operational writes and current-stock reads. |
| `reservations` | Durable order commitments; active remaining quantities reconcile to the balance's reserved amount. |
| `stock_movements` | Immutable physical deltas, including opening adjustments, that explain on-hand changes. |
| `transfers` | Authoritative dispatch/receipt evidence for stock temporarily outside bin balances. |
| Source operations/documents | Explain why an effect was allowed, which lines it affected and which committed result a retry refers to. |

For a workspace/product/bin, the intended reconciliations are:

```text
available = onHand - reserved
reserved = sum of remaining active reservation quantities for this balance
onHand = sum of recorded signed physical movement deltas, including opening stock
```

These are consistency obligations, not instructions to sum the entire movement history during each reservation request. Current balances, reservations and movements commit together; they are not independently editable sources of conflicting truth. A mismatch triggers investigation and the documented correction/recovery process, not a silent balance overwrite.

Do not persist a separate mutable available balance or independently maintained incoming total without an owning-specification requirement. Incoming purchase quantities derive from eligible order lines and their received/closed progress; canceled quantities must not remain incoming. Transit derives from the transfer's accepted dispatch/receipt state, with exact aggregation in documents 17/21/23/29.

### 7.2 Expected effects by action

| Action | On-hand effect | Reserved effect | Physical movement / related record |
| --- | --- | --- | --- |
| Issue purchase order | None | None | No physical movement; expected supply becomes visible. |
| Post receipt | Increase receiving bins | None | Receipt-linked positive movement per affected bin/product contribution. |
| Confirm sales order | None | Increase complete order allocations | Reservation records and sales timeline events; no physical movement. |
| Mark picked | None | None | Preparation state/event only. |
| Cancel unshipped sales order | None | Release its remaining allocations | Release events; picked goods follow the required return-to-bin workflow. |
| Ship full order | Decrease allocated bins | Consume matching allocations | Shipment-linked negative movements. |
| Close/cancel eligible PO remainder | None | None | Preserve quantity/reason history; no physical movement. |
| Dispatch transfer | Decrease source bins | None | Dispatch-leg negative movements and equivalent committed transit quantity. |
| Receive transfer | Increase destination bins | None | Receipt-leg positive movements and transit resolution. |
| Post nonzero count variance | Apply signed variance | None | Reasoned count-linked movement, subject to reservation floor. |
| Complete zero-variance count | None | None | Completed count record; no physical movement. |

Transfer dispatch and receipt are different postings, not one immediate source-to-destination balance swap. For transfer-only changes, total bin on hand plus transit remains conserved when measured at a consistent database point. Never double-count the dispatch and destination receipt as two independent additions.

Each movement needs an unambiguous source document/line, posting identity, affected bin/product, signed quantity, actor/time and type/reason context. One posting may create multiple movements; operation identity alone cannot be a unique key for every movement. Exact leg/line/allocation identity and correction references belong in documents 17/29/31.

### 7.3 Stable balances and count freshness

Retain a durable balance identity and monotonic mutation revision through normal operations, including when quantities reach zero. Normal posting must not delete/recreate a zero row and reset its revision. A count snapshot must represent the relevant balance identity/revision so a stock change followed by a return to the same quantity is still detected.

Document 29/31 must define guarded first-row creation and how a count of previously absent stock establishes a durable snapshot identity. This may materialize a zero balance without a physical movement; it must not fabricate an opening adjustment. Capture the relevant mutation revision, not only the numeric expected quantity or an unreliable timestamp comparison. Counts and reservation floors are checked again atomically at posting.

## 8. Transactions and concurrency coordination

### 8.1 Transaction ownership

The owning backend operation service begins one database transaction and passes its session through its document repositories and inventory public operations. Stock writes, reservations, movements, required source/timeline records and accepted posting linkage must commit together or roll back together. Collaborators do not start separate transactions or commit early. Keep callbacks safe to retry and execute operations sequentially within one session. [Mongoose transaction guidance](https://mongoosejs.com/docs/transactions.html).

Select primary reads, snapshot read concern and majority write concern as the initial posting-transaction policy, subject to verification on the selected local/Atlas topology. Exact driver/Mongoose options, timeouts and bounded retry behavior belong in document 31. Do not depend on lagging secondary reads for stock admission or downgrade decisions. [MongoDB consistency guidance](https://www.mongodb.com/docs/manual/core/read-isolation-consistency-recency/).

### 8.2 Required conflict boundaries

Transactions do not automatically serialize a predicate read when competing requests write different documents. The design therefore requires shared, genuinely modified control/revision records for rules involving absence, totals or mutable master eligibility. A no-op update or a transaction that only reads a workspace is not the coordination mechanism. MongoDB documents stale reads within transactions and write-conflict behavior; document 31 must turn these constraints into tested protocols. [MongoDB transaction conflicts and stale reads](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/).

| Race-sensitive rule | Required shared conflict target / architectural obligation |
| --- | --- |
| Last unit, transfer dispatch or negative count | The affected balance document(s), guarded by quantity/revision/state conditions; competing changes must conflict or fail the predicate. |
| Concurrent partial receipts / remainder closure | The same source PO line/progress state plus affected balances, so total received/closed cannot exceed ordered. |
| Ship versus cancel / duplicate fulfillment | Sales-order lifecycle and its reservation/balance records; at most one eligible terminal action can consume/release them. |
| Count review versus stock/reservation changes | The durable balance identity/revision captured by the count, checked again with the count state. |
| Currency edit versus first posting | Workspace currency/posting control state; both operations must coordinate on a real workspace write so the lock cannot be bypassed. |
| Warehouse creation/activation versus plan changes | Workspace eligibility/usage control state; enforce limit checks and usage changes under a shared write boundary. |
| Transfer admission/state versus downgrade | The same workspace control boundary used by downgrade, plus transfer state; a concurrent unfinished transfer cannot be missed. |
| Archive versus new dependent operation | Relevant product/contact/warehouse/bin eligibility control, touched by archive and dependent admission under the defined domain protocol. |

Prefer narrowly scoped revision/control state on the affected canonical records. The POC does not introduce a generic distributed-lock service or a separate locking collection. Document 29 must expose the required stored controls; document 31 must specify write ordering, actual conditional updates and conflict-result handling. If an aggregate usage counter is chosen, define transactional updates and reconciliation rather than maintaining an unchecked second total.

Use expected-state/revision/quantity predicates and inspect matched/modified results. An insufficient-stock branch must roll back all earlier line allocations. A balance update must never fall back to an unguarded save after a conflict. MongoDB single-document writes support conditional atomic updates; multi-document invariants still need the coordinated transaction. [Atomicity and conditional writes](https://www.mongodb.com/docs/manual/core/write-operations-atomicity/).

## 9. Durable posting identity and retry results

`posting_operations` supports BR-023. Its logical identity combines authorized workspace, operation/action scope and the client operation key under document 31; exact fields and scoping remain contract decisions. Retain payload identity and stable committed-result/document linkage so a repeated request can be recognized after restart or response loss without storing secrets or arbitrary request bodies.

The baseline architecture records accepted operation identity in the same transaction as its stock/document effects. If document 31 introduces a pre-transaction claim/lease, it must also define crash recovery and must not confuse an abandoned claim with a committed posting. Matching retries return the committed result; conflicting key reuse is rejected. A duplicate-key conflict is not permission to return another caller's result without verifying scope and payload identity.

Source-document state and unique logical effect identities provide a second boundary against repeating the same posting under a new request key. Receipt identity cannot be only PO identity because one PO has multiple partial receipts. A full sales order can have only one accepted shipment in this release. Transfers need distinct dispatch and receipt identities. Count posting must not create another variance movement on retry.

No automatic TTL is selected for accepted posting identity or posted business history. Any later retention window must preserve permanent duplicate-effect protection and explain old-key retry behavior. Deleting operation records must never make a previously posted action eligible to apply again. Exact result lookup, response projection, retention and error contracts belong in documents 29-31 under Q-006.

## 10. Index design and query support

### 10.1 Required uniqueness intentions

The following are logical key intentions, not executable field/index definitions. Document 29 must provide canonical key normalization, actual key order/options, partial-filter conditions where applicable and stable index names. Unique indexes enforce the declared tuple in the database; pre-insert application checks alone cannot protect concurrent writes. [MongoDB unique indexes](https://www.mongodb.com/docs/manual/core/index-unique/).

| Collection / identity | Uniqueness intention |
| --- | --- |
| Owner login | Unique documented login lookup identity; normalization belongs in document 12/29. |
| Product SKU | Workspace + canonical SKU, with archival/reuse semantics explicit in document 14/29. |
| Bin lookup key | Workspace + warehouse + documented bin identifier; labels in different warehouses must not become the same location. |
| Stock balance | Workspace + product + bin. This must prevent duplicate rows during concurrent first use. |
| Human document number, if used | Workspace + document family + number, under Q-006; do not require global uniqueness across unrelated document types. |
| Reservation allocation | Stable order-line/bin allocation identity that prevents duplicate commitment records without blocking legitimate multi-bin allocation. |
| Posted full shipment | At most one accepted shipment per workspace/sales order; exact index treatment of any nonposted states belongs in document 29. |
| Accepted posting operation | Workspace + decided action/key scope; the key must not collide with legitimate different actions. |
| Physical posting contribution | Stable posting + line/allocation/bin/leg identity so retries cannot duplicate an individual effect while a posting can have many movements. |
| Sales timeline event identity | A defined logical event identity prevents a retried action from appending the same reservation/release event twice. |
| Seed-managed identity | Stable seed lookup identity within its appropriate scope where document 32 requires it; never substitute duplicate stock creation for a seed rerun. |

Do not declare receipt-to-PO uniqueness, unique product-to-warehouse balances that ignore bins, or a movement index unique only on operation ID. Do not assume a multikey index validates every embedded line's local uniqueness; document 29 must validate line identities within the parent as well.

### 10.2 Read index intentions

| Query family | Candidate index prefix / access pattern |
| --- | --- |
| Catalog lists and lookups | Workspace + canonical SKU; additional workspace/status/name support based on specified search semantics. |
| Warehouse/bin lists | Workspace + active/archive state; workspace + warehouse for bin lists. |
| Inventory by product/warehouse/bin | Workspace with product/bin lookup and a warehouse-oriented path where the balance model stores a validated warehouse reference. |
| Purchase/receiving queues | Workspace + receiving warehouse + lifecycle/expected date, with stable identity for tie-breaking. |
| Supplier/customer detail links | Workspace + supplier/customer + order date/identity. |
| Sales/pick/shipment queues | Workspace + fulfillment warehouse + lifecycle/ship date, and source-order linkage on shipments. |
| Reservation blockers | Workspace + product/bin + active allocation state; order lookup for release/consume. |
| Transfers and downgrade blockers | Workspace + source/destination warehouse as needed; workspace + lifecycle for unfinished work. |
| Counts | Workspace + warehouse/bin + lifecycle/time. |
| Movements | Workspace + movement time + stable identity; product/warehouse/type paths for frequent combined filters. |
| Sales timeline | Workspace + sales order + event sequence/time + stable identity. |
| Retry/result lookup | The exact indexed operation-key scope plus source-document linkage. |

These are starting access patterns, not an instruction to build every filter permutation. Select concrete indexes using real query shapes and representative data, inspect execution plans, and record workload limits in documents 23/34. Define deterministic ordering and matching pagination indexes. Do not claim an ordinary index accelerates every arbitrary substring search or require Atlas Search without a specified need.

For absent/optional keys, document 29 must choose appropriate required/partial-index behavior rather than accidentally enforcing uniqueness on missing values. Build required indexes before relevant seed/test/live writes and verify they exist. Production setup must use reviewed index migration commands rather than an implicit startup index drop/rebuild.

## 11. Reports, projections and read consistency

Dashboard/report queries must read authorized canonical collections using the same filters and aggregation semantics as their API results. Available stock derives from balances; open purchase quantities derive from PO progress/state; transit derives from transfer state; movement reports read physical history. Counts and reservations must not be mistaken for receipts or physical movement rows.

Return explicit projections/DTOs, especially for public demo reads. Include workspace constraints in aggregation pipelines and joined collections, not only the initial browser route. Do not expose credentials/session fields or arbitrary populated documents. Read-only cross-collection repositories remain owned by dashboard/reports under document 04 and never become a second write model.

A multi-query report can otherwise mix observations from different commits. Document 23/30 must define the report's observation semantics and, where required, use a bounded consistent read/snapshot so totals and rows are meaningful together. Do not hold a posting transaction open while a user reviews a form, a browser downloads a large export or screenshots are captured.

CSV uses the same authorized matching-row query across pages, not the current frontend page. Define export eligibility's admission point and concurrent plan-change behavior in document 24/31; reading plan once long before export is not an unspecified permanent authorization. Public demo export availability remains Q-007. No materialized report collection or background projection worker is selected for the initial POC.

## 12. History, archive, sessions and retention

Archive master records under their domain rules while retaining references/history. Warehouse/bin archival requires cleared stock and open operations; product/contact eligibility and key reuse remain Q-008. Do not cascade-delete posted orders, movements, reservations, shipments or transit evidence because a master record is archived.

Posted receipts, shipments, movements and completed counts retain their accepted facts. Corrections are new documented entries, not an edit to the original physical delta. Reservation terminal state and timeline events remain available to explain a shipment/cancellation. This design does not create the deferred returns workflow or a generic reversal operation.

Session expiration follows express-session/connect-mongo configuration and may use its TTL index. Expired sessions must be rejected by the session/application logic even if the database has not deleted the record yet: TTL deletion is asynchronous. Business history and posting identity must not inherit session retention. [MongoDB TTL behavior](https://www.mongodb.com/docs/manual/core/index-ttl/).

Database credentials, password hashes, session data, private contact details and raw operation payloads must not appear in public DTOs, log dumps or evidence files. Use separate deployment credentials/privileges for operational administration where available. The application should have only required data access; immutable-history guarantees also need application write boundaries and reviewed administrative procedures. Do not claim an ordinary collection is inherently tamper-proof against privileged administrators.

## 13. Schema evolution, seeds and recovery

### Schema and index changes

Keep model code under its owning module and reviewed database setup/migration utilities under `backend/src/scripts/database/`. Document migrations with prerequisites, safe target identity, affected versions/indexes, forward steps, verification and rollback/recovery limits. Prefer compatible additive changes, explicit backfills and then tightened validation after existing data is reconciled.

Do not let an application start silently reset databases, rebuild unique indexes destructively or rewrite historical snapshots. Before a uniqueness constraint is added, detect and reconcile incompatible records under an authorized migration; do not discard duplicates to make index creation pass. A rollback must not erase movements or recreate already consumed stock effects.

### Seed design

Document 32 owns deterministic sample master data and operational scenarios for the office-accessories demo in Surat/Ahmedabad. Use stable seed identities and inventory posting services with the same transaction/operation protections as ordinary stock changes. Opening balances have adjustment movements; a second normal seed run must not add stock again.

Keep provisioning of the real owner separate from synthetic sample population. Preserve existing credentials and private/user-edited records on normal reruns. Test fixtures use run-owned databases and independently expected assertions, not private dumps. Destructive reset requires explicit target checks and authorization and is never an install/startup side effect.

### Backup, restore and reconciliation

Documents 35/36 must establish the actual available backup route, consistency scope, protected storage and restore verification. Restore related business, reservation, movement and operation-identity data coherently; a collection-by-collection copy taken at unrelated times is not proof of a consistent restore. Define how restored sessions are invalidated or handled before reopening owner access.

After restore, verify quantity invariants, order progress, transfer transit, reservation totals, source/movement linkage and operation-key uniqueness before allowing writes. Do not repair a failed check by directly overwriting balances or deleting operation identities. Local transaction tests and successful backup-file creation do not prove recovery readiness.

## 14. Qualification obligations and unresolved contracts

| Design obligation | Required future verification | Existing requirements/scenarios |
| --- | --- | --- |
| Unique scoped identities and valid references | Concurrent duplicate SKU/balance/operation creation; foreign workspace and wrong-bin linkage rejected. | BR-024, BR-025; AS-002, AS-010. |
| Correct stock/history roles | Proposal receive-to-ship sequence reconciles balances/reservations/movements; nonphysical actions create no physical delta. | BR-001, BR-002, BR-010, BR-018, BR-019; AS-001. |
| Atomic multi-document posting | Inject failure after intermediate writes and verify no partial committed effects on the real replica set. | BR-021; AS-002, AS-005, AS-008. |
| Safe contention and stale counts | Last-unit race, competing receipts, ship/cancel race, count revision and reservation-floor checks. | BR-007, BR-009, BR-011, BR-012, BR-015, BR-016, BR-022; AS-002 through AS-008. |
| Transfer conservation and one-time receipt | Source/transit/destination reconcile at a consistent point, including duplicate requests and denied dispatched cancellation. | BR-013, BR-014, BR-023; AS-007. |
| Predicate/control coordination | Currency edit/first posting, create/downgrade, transfer/downgrade and archive/admission races cannot violate policy. | BR-005, BR-020, BR-026, BR-027; AS-009, AS-011, AS-012, AS-015. |
| Retry durability | Response-loss/restart and conflicting-key cases return a safe result without duplicate stock or timeline events. | BR-023; AS-005. |
| Scoped reports and preserved history | Snapshot/history, filter/export and demo projection checks, including datasets spanning pages. | BR-006, BR-018; NFR-003, NFR-010; AS-009, AS-010, AS-013. |
| Repeatable seeds and recoverable state | Normal seed reruns preserve edits/credentials; restore rehearsal validates related state before writes resume. | FR-SED-001, FR-SED-002; NFR-015, NFR-016; AS-016, AS-018. |

These checks have not been run. Document 34 owns actual fixtures/procedures and document 37 must bind requirements to real tasks/checks/evidence. Do not invent task IDs, mark progress or create evidence/control files while authoring this document.

Before dependent implementation, the owning specifications must resolve:

- Document 29: exact collection fields/types, line identities, snapshots, numeric bounds, revision/control state, validators, index definitions and support-record schemas.
- Document 31: guarded first balance creation, mutation/control write ordering, concern options, retry bounds, operation-identity lifecycle, result lookup and race-safe archive/plan/currency protocols.
- Documents 14-24: SKU/bin normalization and archive/reuse policies, allocation algorithm, count scope/freshness, transfer receipt representation, reporting metrics and unfinished-transfer classification.
- Documents 12/13/30: identity/session policy, authorized query/context shapes, DTO projection and conflict/error contracts.
- Documents 32/34-36: exact seed/test scenarios, server patch/setup, workload/index qualification, deployment privileges and backup/restore objectives.

These correspond to the existing Q items in document 02; collection design does not silently close their remaining details. Keep the selected module/collection ownership and the [agreed documentation inventory](README.md) consistent as those files are authored individually.
